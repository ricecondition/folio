using System.Security.Cryptography;
using System.Text.Json;
using Folio.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Folio.Api.Features.Templates;

public static class TemplateEndpoint
{
    public static void MapTemplateEndpoints(this IEndpointRouteBuilder app)
    {
        // Using raw SQL because the SQLite EF Core provider doesn't support native DateTimeOffset comparison
        app.MapGet("/templates", async (FolioDbContext db) => await db.Templates.FromSqlRaw("SELECT * FROM Templates ORDER BY UpdatedAt DESC").AsNoTracking().ToListAsync());

        app.MapGet("/templates/{id}", async (Guid id, FolioDbContext db) =>
        {
            var template = await db.Templates
                .AsNoTracking()
                .Where(t => t.Id == id)
                .Select(t => new
                {
                    t.Name,
                    t.Description,
                    t.LaplacianVarianceThreshold,
                    t.CreatedAt,
                    t.UpdatedAt,
                    t.Rules,
                    t.Tokens
                })
                .FirstOrDefaultAsync();

            return template is null ? Results.NotFound() : Results.Ok(template);
        });

        app.MapPost("/templates", async (CreateTemplateRequest payload, FolioDbContext db) =>
        {
            var template = new Template()
            {
                Name = payload.Name,
                Description = payload.Description,
                Schema = payload.Schema.ToJsonString(),
                LaplacianVarianceThreshold = payload.LaplacianVarianceThreshold,
            };

            await db.Templates.AddAsync(template);
            await db.SaveChangesAsync();

            return Results.Ok(template);
        });

        app.MapPatch("/templates/{id}", async (UpdateTemplateRequest payload, Guid id, FolioDbContext db) =>
        {
            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);

            if (template is null) return Results.NotFound();

            template.Name = payload.Name;
            template.Description = payload.Description;
            template.LaplacianVarianceThreshold = payload.LaplacianVarianceThreshold;
            template.UpdatedAt = DateTimeOffset.UtcNow;

            await db.SaveChangesAsync();

            return Results.Ok();
        });


        app.MapPost("/templates/{id}/rules", async (Guid id, CreateTemplateRuleRequest payload, FolioDbContext db) =>
        {
            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);
            if (template is null) return Results.NotFound();

            var existingRule = template.Rules.FirstOrDefault(r => r.Identifier == payload.Identifier);
            if (existingRule is not null) return Results.Conflict("A rule with the same identifier already exists for this template");

            TemplateRule rule = new()
            {
                Identifier = payload.Identifier,
                Text = payload.Text,
            };

            template.Rules.Add(rule);
            await db.SaveChangesAsync();

            return Results.Ok();
        });

        app.MapPut("/templates/{id}/rules/{ruleId}", async (Guid id, Guid ruleId, UpdateTemplateRuleRequest payload, FolioDbContext db) =>
        {
            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);
            if (template is null) return Results.NotFound();

            var rule = template.Rules.FirstOrDefault(r => r.Id == ruleId);
            if (rule is null) return Results.NotFound();

            if (rule.Identifier != payload.Identifier)
            {
                if (template.Rules.Any(r => r.Identifier == payload.Identifier)) return Results.Conflict("A rule with the same identifier already exists for this template");
                rule.Identifier = payload.Identifier;
            }

            if (rule.Text != payload.Text) rule.Text = payload.Text;
            if (rule.IsActive != payload.IsActive) rule.IsActive = payload.IsActive;

            await db.SaveChangesAsync();

            return Results.Ok();
        });

        app.MapDelete("/templates/{id}/rules/{ruleId}", async (Guid id, Guid ruleId, FolioDbContext db) =>
        {
            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);
            if (template is null) return Results.NotFound();

            if (!template.Rules.Any(r => r.Id == ruleId)) return Results.NotFound();

            template.Rules = template.Rules.Where(r => r.Id != ruleId).ToList();
            await db.SaveChangesAsync();

            return Results.Ok();
        });

        app.MapPost("/templates/{id}/tokens", async (CreateTemplateTokenRequest payload, Guid id, FolioDbContext db) =>
        {
            if (String.IsNullOrWhiteSpace(payload.Name)) return Results.Problem("Name cannot be empty");

            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);
            if (template is null) return Results.NotFound();

            if (template.Tokens.Any(t => t.Name == payload.Name)) return Results.Conflict("A token with the same name exists");

            var token = new TemplateToken
            {
                Name = payload.Name,
                TokenHash = Convert.ToHexString(RandomNumberGenerator.GetBytes(32)).ToLowerInvariant()
            };

            template.Tokens.Add(token);
            await db.SaveChangesAsync();
            return Results.Created();
        });

        app.MapDelete("/templates/{id}/tokens/{tokenId}", async (Guid id, Guid tokenId, FolioDbContext db) =>
        {
            var template = await db.Templates.FirstOrDefaultAsync(t => t.Id == id);
            if (template is null) return Results.NotFound();

            template.Tokens = template.Tokens.Where(t => t.Id != tokenId).ToList();

            await db.SaveChangesAsync();
            return Results.Ok();

        });

        app.MapGet("/templates/{id}/schema", async (Guid id, FolioDbContext db) =>
        {
            var templateSchema = await db.Templates.AsNoTracking().Where(t => t.Id == id).Select(t => t.Schema).FirstOrDefaultAsync();
            if(templateSchema is null) return Results.NotFound();

            var schema = new {Schema = JsonDocument.Parse(templateSchema).RootElement.Clone()};

            return Results.Ok(schema);
        });

        app.MapPatch("/templates/{id}/schema", async (Guid id, UpdateTemplateSchemaRequest payload, FolioDbContext db) =>
        {
            var template = await db.Templates.Where(t => t.Id == id).FirstOrDefaultAsync();
            if(template is null) return Results.NotFound();

            template.Schema = payload.Schema.ToJsonString();
            template.UpdatedAt = DateTimeOffset.UtcNow;

            try
            {
                await db.SaveChangesAsync();
                return Results.Ok();
            }
            catch(Exception e)
            {
                return Results.Problem(e.Message);
            }

        });

        app.MapPost("/schemas", async ([FromForm] string userInstruction, [FromForm] IFormFile file, SchemaExtractorAgent agent, CancellationToken ct) =>
        {
            try
            {
                var schema = await agent.ExtractJsonSchemaAsync(userInstruction, file, ct);
                return Results.Ok(schema);
            }
            catch (Exception ex)
            {
                return Results.Problem(ex.Message);
            }
        }).DisableAntiforgery();
    }
}
