using System.Security.Claims;
using Folio.Api.Data;
using Folio.Api.Features.Documents;
using Folio.Api.Features.Templates;
using Google.GenAI;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.AI;
using Scalar.AspNetCore;
using Microsoft.EntityFrameworkCore.Sqlite;




var builder = WebApplication.CreateBuilder(args);
var llmApiKey = builder.Configuration.GetValue<string>("GeminiApiKey") ?? throw new ArgumentNullException("LLM API key not provided");

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddDbContext<FolioDbContext>(options => options.UseSqlite("Data Source=folio.db"));
builder.Services.AddIdentityApiEndpoints<IdentityUser>().AddEntityFrameworkStores<FolioDbContext>();
builder.Services.AddAuthorization();
builder.Services.AddAuthentication();

builder.Services.AddSingleton<IChatClient>(sp => new Client(apiKey: llmApiKey).AsIChatClient("gemini-3.5-flash-lite"));

builder.Services.AddScoped<SchemaExtractorAgent>();
builder.Services.AddScoped<DocumentProcessorAgent>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
}

app.UseStaticFiles();
app.MapOpenApi();
app.MapScalarApiReference();

using (var scope = app.Services.CreateScope())
{
    using var ef = scope.ServiceProvider.GetService<FolioDbContext>() ?? throw new Exception("FolioDbContext cannot be fetched from app service scope");
    if (ef.Database.HasPendingModelChanges()) throw new Exception("Database and model mistmatch");
    ef.Database.Migrate();
}

app.UseHttpsRedirection();


var publicApi = app.MapGroup("/api");
publicApi.MapIdentityApi<IdentityUser>();
publicApi.MapDocumentPublicEndpoints();

var api = app.MapGroup("/api").RequireAuthorization();

api.MapGet("/whoami", async (ClaimsPrincipal claims) => claims.FindFirstValue(ClaimTypes.Email));

api.MapTemplateEndpoints();
api.MapDocumentEndpoints();

app.MapFallbackToFile("index.html");

app.Run();
