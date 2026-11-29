namespace Folio.Api.Features.Documents;

public class DocumentRuleEvaluation
{
    public required string RuleIdentifier { get; set; }
    public required string RuleText { get; set; }
    public required bool Passed { get; set; }
}
