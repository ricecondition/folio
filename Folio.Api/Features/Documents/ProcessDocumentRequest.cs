namespace Folio.Api.Features.Documents;

public class ProcessDocumentRequest
{
    public required string Description { get; set; }
    public required string Schema { get; set; }
    public required List<DocumentRule> Rules { get; set; }
}
