using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace newnour.Migrations
{
    /// <inheritdoc />
    public partial class herenoww : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "CreatedAt",
                table: "UserCommunityLinks",
                type: "datetime(6)",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<bool>(
                name: "isDeleted",
                table: "UserCommunityLinks",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "UserCommunityLinks");

            migrationBuilder.DropColumn(
                name: "isDeleted",
                table: "UserCommunityLinks");
        }
    }
}
