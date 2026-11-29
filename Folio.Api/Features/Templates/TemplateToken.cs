namespace Folio.Api.Features.Templates;

public class TemplateToken
{
    public Guid Id { get; init; } = Guid.NewGuid();
    public DateTimeOffset CreatedAt { get; init; } = DateTimeOffset.UtcNow;
    public required string Name { get; set; }
    public required string TokenHash { get; set; }
    public bool IsActive { get; set; } = true;
}
