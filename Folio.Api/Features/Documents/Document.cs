using System.ComponentModel.DataAnnotations.Schema;
using Folio.Api.Features.Templates;

namespace Folio.Api.Features.Documents;

public class Document
{
    public Guid Id { get; set; }
    public required Guid TemplateId { get; set; }
    public string FileName { get; set; } = string.Empty;
    public required DocumentProcessingStatus Status { get; set; }
    public string? ExceptionMessage { get; set; }
    public long InputTokenUsage { get; set; } = 0;
    public long OutputTokenUsage { get; set; } = 0;
    [Column(TypeName = "jsonb")]
    public string? Content { get; set; }
    public List<DocumentRuleEvaluation> Evaluations { get; set; } = []!;
    public Template Template { get; set; } = default!;
    public DateTimeOffset CreatedAt { get; init; } = DateTimeOffset.UtcNow;
}
