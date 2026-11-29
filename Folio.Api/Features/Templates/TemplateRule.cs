namespace Folio.Api.Features.Templates;

public class TemplateRule
{
    public Guid Id { get; init; } = Guid.NewGuid();
    public required string Identifier { get; set; }
    public required string Text { get; set; }
    public bool IsActive { get; set; } = true;
}
