using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace newnour.Migrations
{
    /// <inheritdoc />
    public partial class nothere : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CommunityName",
                table: "Communities",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CommunityName",
                table: "Communities");
        }
    }
}
