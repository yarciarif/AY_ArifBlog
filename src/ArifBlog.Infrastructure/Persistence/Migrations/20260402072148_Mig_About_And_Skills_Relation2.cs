using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ArifBlog.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class Mig_About_And_Skills_Relation2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Skills_Abouts_AboutId",
                table: "Skills");

            migrationBuilder.DropIndex(
                name: "IX_Skills_AboutId",
                table: "Skills");

            migrationBuilder.DropColumn(
                name: "AboutId",
                table: "Skills");

            migrationBuilder.CreateTable(
                name: "AboutSkill",
                columns: table => new
                {
                    AboutsId = table.Column<int>(type: "integer", nullable: false),
                    SkillsId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AboutSkill", x => new { x.AboutsId, x.SkillsId });
                    table.ForeignKey(
                        name: "FK_AboutSkill_Abouts_AboutsId",
                        column: x => x.AboutsId,
                        principalTable: "Abouts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_AboutSkill_Skills_SkillsId",
                        column: x => x.SkillsId,
                        principalTable: "Skills",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_AboutSkill_SkillsId",
                table: "AboutSkill",
                column: "SkillsId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AboutSkill");

            migrationBuilder.AddColumn<int>(
                name: "AboutId",
                table: "Skills",
                type: "integer",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Skills_AboutId",
                table: "Skills",
                column: "AboutId");

            migrationBuilder.AddForeignKey(
                name: "FK_Skills_Abouts_AboutId",
                table: "Skills",
                column: "AboutId",
                principalTable: "Abouts",
                principalColumn: "Id");
        }
    }
}
