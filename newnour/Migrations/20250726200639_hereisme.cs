using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace newnour.Migrations
{
    /// <inheritdoc />
    public partial class hereisme : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "UserCommunityLinks",
                columns: table => new
                {
                    UserCommunityLinkId = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci"),
                    UserId = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci"),
                    CommunityId = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserCommunityLinks", x => x.UserCommunityLinkId);
                    table.ForeignKey(
                        name: "FK_UserCommunityLinks_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_UserCommunityLinks_Communities_CommunityId",
                        column: x => x.CommunityId,
                        principalTable: "Communities",
                        principalColumn: "CommunityId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_UserCommunityLinks_CommunityId",
                table: "UserCommunityLinks",
                column: "CommunityId");

            migrationBuilder.CreateIndex(
                name: "IX_UserCommunityLinks_UserId",
                table: "UserCommunityLinks",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserCommunityLinks");
        }
    }
}
