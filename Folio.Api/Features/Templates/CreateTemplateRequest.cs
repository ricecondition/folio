using System.Text.Json.Nodes;

namespace Folio.Api.Features.Templates;

public class CreateTemplateRequest
{
    public required string Name { get; set; }
    public required JsonNode Schema { get; set; }
    public required string Description { get; set; }
    public List<TemplateRule> Rules { get; set; } = [];
}
