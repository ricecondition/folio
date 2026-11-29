namespace Folio.Api.Features.Templates;

public class UpdateTemplateRuleRequest
{
    public required string Identifier { get; set; }
    public required string Text { get; set; }
    public required bool IsActive { get; set; }
}
