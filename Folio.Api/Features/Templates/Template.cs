using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Nodes;
using Folio.Api.Features.Documents;

namespace Folio.Api.Features.Templates;

public class Template
{
    public Guid Id { get; set; }
    public required string Name { get; set; }
    public required string Description { get; set; }
    public required double LaplacianVarianceThreshold { get; set; }
    public required string Schema { get; set; }
    public DateTimeOffset CreatedAt { get; init; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public List<TemplateRule> Rules { get; set; } = [];
    public List<TemplateToken> Tokens { get; set; } = [];
    public List<Document> Documents { get; set; } = [];
}
