using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Folio.Api.Migrations;

/// <inheritdoc />
public partial class _20261218182939_AddedLaplacianVarianceThresholdToTemplate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterColumn<string>(
            name: "Schema",
            table: "Templates",
            type: "TEXT",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "jsonb");

        migrationBuilder.AddColumn<double>(
            name: "LaplacianVarianceThreshold",
            table: "Templates",
            type: "REAL",
            nullable: false,
            defaultValue: 0.0);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "LaplacianVarianceThreshold",
            table: "Templates");

        migrationBuilder.AlterColumn<string>(
            name: "Schema",
            table: "Templates",
            type: "jsonb",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "TEXT");
    }
}
