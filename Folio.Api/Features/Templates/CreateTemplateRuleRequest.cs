namespace Folio.Api.Features.Templates;

public class CreateTemplateRuleRequest
{
    public required string Identifier { get; set; }
    public required string Text { get; set; }
}
