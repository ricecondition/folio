using System.Text.Json.Serialization;

namespace Folio.Api.Features.Documents;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum DocumentProcessingStatus
{
    NotProcessed = 0,
    Blurry = 1,
    NotMatchingDescription = 2,
    ExceptionThrown = 3,
    Processed = 4
};
