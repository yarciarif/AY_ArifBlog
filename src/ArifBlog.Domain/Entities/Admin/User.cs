namespace ArifBlog.Domain.Entities.Admin
{
    using ArifBlog.Domain.Common;
    using System.ComponentModel.DataAnnotations;

    public class User : BaseEntity
    {
        [Required]
        public string Username { get; set; }

        [Required]
        public string PasswordHash { get; set; }

        // Admin, Editor, vb. Roller için
        public string Role { get; set; } = "Admin";

        // Yarın bir gün "Aktif mi?" kontrolü için
        public bool IsActive { get; set; } = true;
    }
}