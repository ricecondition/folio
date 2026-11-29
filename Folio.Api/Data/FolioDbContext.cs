using Folio.Api.Features.Documents;
using Folio.Api.Features.Templates;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Folio.Api.Data;

public class FolioDbContext(DbContextOptions<FolioDbContext> options) : IdentityDbContext(options)
{
    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        // configurationBuilder.Properties<string>().UseCollation("NOCASE");
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Template>().ComplexCollection(p => p.Rules, p => p.ToJson());
        modelBuilder.Entity<Template>().ComplexCollection(p => p.Tokens, p => p.ToJson());
        modelBuilder.Entity<Document>().ComplexCollection(p => p.Evaluations, p => p.ToJson());
    }

    public DbSet<Template> Templates { get; set; }
    public DbSet<Document> Documents { get; set; }
}
