using System.Text.Json.Nodes;

namespace Folio.Api.Features.Templates;

public class UpdateTemplateRequest
{
    public required string Name { get; set; }
    public required string Description { get; set; }
    public required double LaplacianVarianceThreshold { get; set; }
}
