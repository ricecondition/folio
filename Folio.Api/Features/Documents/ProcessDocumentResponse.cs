using System.ComponentModel;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Folio.Api.Features.Documents;

public class ProcessDocumentResponse
{
    [Description("Results of validating rules")]
    public List<DocumentRuleEvaluation> Evaluations { get; set; } = [];
    [Description("The extracted data according to the given schema")]
    public JsonElement Content { get; set; }
    [Description("Status of the processing by the LLM")]
    public DocumentProcessingStatus Status { get; set; } = DocumentProcessingStatus.NotProcessed;
}
