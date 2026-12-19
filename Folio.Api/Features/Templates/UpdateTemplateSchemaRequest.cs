using System.Text.Json.Nodes;

namespace Folio.Api.Features.Templates;

public class UpdateTemplateSchemaRequest
{
       public required JsonNode Schema { get; set; }
}
