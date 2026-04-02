namespace ArifBlog.Application.Dtos;

public class AboutDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public string? ImageUrl { get; set; } // Yeni: Profil resmi yolu
    public string? CvUrl { get; set; }    // Yeni: CV linki
    public List<string> Skills { get; set; } = new();
}