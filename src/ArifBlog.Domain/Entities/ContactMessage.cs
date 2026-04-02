using ArifBlog.Domain.Common;

namespace ArifBlog.Domain.Entities;

public class ContactMessage : BaseEntity
{
    public string Name { get; set; }
    public string Email { get; set; }
    public string Subject { get; set; }
    public string Message { get; set; }
    public bool IsRead { get; set; } = false; // Mesajı okuyup okumadığını takip etmek için
}