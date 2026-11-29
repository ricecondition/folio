using System.Text.Json.Nodes;
using Microsoft.Agents.AI;
using Microsoft.Extensions.AI;

namespace Folio.Api.Features.Templates;

public class SchemaExtractorAgent
{
    private readonly AIAgent _client;

    public SchemaExtractorAgent(IChatClient apiClient)
    {
        _client = apiClient.AsAIAgent(
            description: "An agent that analyzes documents and outputs clean IETF compliant json schemas that can be used by other agents to parse the content of the document into",
            instructions: @"Generate compliant valid json to define schema describing the skeleton of the data in the document.
            Do not collect the data itself, just output the schema, no words, just valid IETF schema for another agent to use.
            camel-case by default, unless specified otherwise"
        );
    }

    public async Task<JsonNode> ExtractJsonSchemaAsync(string userInstruction, IFormFile file, CancellationToken ct)
    {
        using var memoryStream = new MemoryStream();
        await file.CopyToAsync(memoryStream, cancellationToken: ct);
        byte[] fileBytes = memoryStream.ToArray();

        var fileContent = new DataContent(fileBytes, file.ContentType);

        var runOptions = new AgentRunOptions
        {
            ResponseFormat = ChatResponseFormat.Json
        };

        var response = await _client.RunAsync(new ChatMessage(ChatRole.User, [
            new TextContent(userInstruction),
            fileContent
        ]), options: runOptions, cancellationToken: ct);

        return JsonNode.Parse(response.Text ?? "{}") ?? new JsonObject();
    }
}
