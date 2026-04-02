using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ArifBlog.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class Mig_About_And_Skills_Relation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Skills",
                table: "Abouts");

            migrationBuilder.AddColumn<int>(
                name: "AboutId",
                table: "Skills",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "CvUrl",
                table: "Abouts",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Abouts",
                type: "text",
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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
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

            migrationBuilder.DropColumn(
                name: "CvUrl",
                table: "Abouts");

            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "Abouts");

            migrationBuilder.AddColumn<string>(
                name: "Skills",
                table: "Abouts",
                type: "text",
                nullable: false,
                defaultValue: "");
        }
    }
}
