using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Schema;
using System.Text.Json.Serialization.Metadata;
using Microsoft.Agents.AI;
using Microsoft.Extensions.AI;

namespace Folio.Api.Features.Documents;

public class DocumentProcessorAgent
{
    private readonly AIAgent _client;

    public DocumentProcessorAgent(IChatClient apiClient)
    {
        _client = apiClient.AsAIAgent(
            description: "An agent that takes a file, a json schema, and some rules, and parses the content of the file into the schema and validates the rules (boolean) based on the file.",
            instructions: "Parse the file's content into the provided schema and validate the rules (boolean), choose the most appropriate status, then return the response in the form of the required payload"
        );
    }

    public async Task<AgentResponse> ProcessDocumentAsync(ProcessDocumentRequest request, IFormFile file, CancellationToken ct)
    {
        using var memoryStream = new MemoryStream();
        await file.CopyToAsync(memoryStream, cancellationToken: ct);
        byte[] fileBytes = memoryStream.ToArray();
        var fileContent = new DataContent(fileBytes, file.ContentType);

        var serializerOptions = new JsonSerializerOptions(JsonSerializerDefaults.Web)
        {
            TypeInfoResolver = new DefaultJsonTypeInfoResolver()
        };

        JsonObject root = serializerOptions.GetJsonSchemaAsNode(typeof(ProcessDocumentResponse), new JsonSchemaExporterOptions()).AsObject();
        root["type"] = "object";
        root["properties"]!["content"] = JsonNode.Parse(request.Schema);
        //SanitizeJson(root);


        Console.WriteLine(root.ToJsonString());

        AgentRunOptions runOptions = new()
        {
            ResponseFormat = ChatResponseFormat.ForJsonSchema(schema: JsonSerializer.SerializeToElement(root))
        };

        ChatMessage[] messages =
        [
            new(ChatRole.System, $"Here's the description of the template, if not blank and if the uploaded document does not match this, you must set the status accordingly and return an empty ({{}}) content body: {request.Description}"),
            new(ChatRole.System, $"Here are the rules for validation, if any: {JsonSerializer.Serialize(request.Rules).ToString()}"),
            new(ChatRole.User, [fileContent])
        ];

        return await _client.RunAsync(messages, options: runOptions, cancellationToken: ct);
    }

//     static void SanitizeJson(JsonNode? node)
//     {
//         if (node is JsonObject obj)
//         {
//             obj.Remove("$schema");
//             obj.Remove("title"); // optional, keeps schema lean
//
//             if (obj["type"] is JsonArray typeArr)
//             {
//                 // Pick the first non-null type string (e.g., ["string", "null"] -> "string")
//                 var nonNullType = typeArr
//                     .Select(x => x?.GetValue<string>())
//                     .FirstOrDefault(t => !string.IsNullOrEmpty(t) && t != "null");
//
//                 if (nonNullType is not null)
//                 {
//                     obj["type"] = nonNullType;
//                 }
//             }
//
//             foreach (var kvp in obj.ToList())
//             {
//                 SanitizeJson(kvp.Value);
//             }
//         }
//         else if (node is JsonArray arr)
//         {
//             foreach (var item in arr)
//             {
//                 SanitizeJson(item);
//             }
//         }
//     }
}
