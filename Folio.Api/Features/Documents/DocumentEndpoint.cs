using System.Text.Json;
using System.Text.Json.Nodes;
using Folio.Api.Data;
using Folio.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.AI;
using PDFtoImage;

namespace Folio.Api.Features.Documents;

public static class DocumentEndpoint
{
    public static void MapDocumentEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/documents", async (FolioDbContext db) =>
        {
            var payload = await db.Documents
                .AsNoTracking()
                .Select(d => new
                {
                    d.Id,
                    d.FileName,
                    d.Status,
                    d.ExceptionMessage,
                    d.InputTokenUsage,
                    d.OutputTokenUsage,
                    d.Content,
                    d.Evaluations,
                    TemplateName = d.Template.Name,
                    d.CreatedAt
                })
                .ToListAsync();

            return Results.Ok(payload);
        });
    }

    public static void MapDocumentPublicEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapPost("/documents", async ([FromForm] Guid templateId, [FromForm] IFormFile file, HttpContext httpContext, FolioDbContext db, DocumentProcessorAgent agent, CancellationToken ct) =>
        {
            if (!httpContext.Request.Headers.TryGetValue("X-Integration-Token", out var headerValue)) return Results.Unauthorized();
            var token = headerValue.ToString().Trim();
            if (string.IsNullOrEmpty(token)) return Results.Unauthorized();

            var template = await db.Templates.Where(d => d.Id == templateId).FirstOrDefaultAsync(ct);
            if (template is null) return Results.NotFound();
            if (!template.Tokens.Any(t => t.TokenHash == token && t.IsActive)) return Results.Unauthorized();

            var agentInstructions = new ProcessDocumentRequest
            {
                Schema = template.Schema,
                Rules = template.Rules.Where(r => r.IsActive).Select(r => new DocumentRule() { Identifier = r.Identifier, Text = r.Text }).ToList(),
                Description = template.Description,
            };

            using var memoryStream = new MemoryStream();
            await file.CopyToAsync(memoryStream, cancellationToken: ct);
            byte[] fileBytes = memoryStream.ToArray();
            
            try
            {
                var fileType = FileFormatRecognitionService.Detect(fileBytes);
                
                if(fileType == FileType.Image)
                {
                    if(ImageService.IsBlurred(fileBytes)) throw new ImageIsBlurryException("Image is blurry");
                }
                else if(fileType == FileType.Pdf)
                {
                    memoryStream.Position = 0;
                    #pragma warning disable CA1416 // Validate platform compatibility
                    foreach(var bitmap in Conversion.ToImages(memoryStream, leaveOpen: true, options: new RenderOptions(Dpi: 150)))
                    #pragma warning restore CA1416 // Validate platform compatibility
                    {
                        using(bitmap)
                        {
                            if(ImageService.IsBlurred(bitmap)) throw new ImageIsBlurryException("Image is blurry");
                        }
                    }
                }
                else
                {
                    throw new Exception("File type not supported");
                }
                
                

                var fileContent = new DataContent(fileBytes, file.ContentType);
                var agentResponse = await agent.ProcessDocumentAsync(agentInstructions, fileContent, ct);

                var options = new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true,
                };

                var agentResponsePayload = JsonSerializer.Deserialize<ProcessDocumentResponse>(agentResponse.Text, options) ?? throw new Exception("no valid payload returned");
                var inputTokenUsage = agentResponse.Usage?.InputTokenCount ?? 0;
                var outputTokenUsage = agentResponse.Usage?.OutputTokenCount ?? 0;

                var document = new Document()
                {
                    TemplateId = template.Id,
                    FileName = file.FileName,
                    Content = agentResponsePayload.Content.ToString(),
                    Evaluations = agentResponsePayload.Evaluations,
                    Status = agentResponsePayload.Status,
                    InputTokenUsage = inputTokenUsage,
                    OutputTokenUsage = outputTokenUsage
                };

                await db.Documents.AddAsync(document, ct);
                await db.SaveChangesAsync(ct);

                return Results.Ok(
                    new
                    {
                        FileName = document.FileName,
                        Evaluations = document.Evaluations,
                        Status = document.Status,
                        Content = agentResponsePayload.Content
                    }
                );
            }
            catch(Exception e)
            {

                var isBlurry = e is ImageIsBlurryException;
      
                var document = new Document()
                {
                    TemplateId = template.Id,
                    FileName = file.FileName,
                    Status = isBlurry ? DocumentProcessingStatus.Blurry : DocumentProcessingStatus.ExceptionThrown,
                    ExceptionMessage = isBlurry ? null : e.Message
                };
                

                await db.Documents.AddAsync(document,ct);
                await db.SaveChangesAsync(ct);

                return Results.Problem(e.Message);
            }
        }).DisableAntiforgery();
    }
}
