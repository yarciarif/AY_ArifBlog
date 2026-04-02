using ArifBlog.Application.Dtos;

namespace ArifBlog.Application.Interfaces.About;

public interface IAboutService
{
    Task<AboutDto?> GetAboutDetailsAsync();
    Task UpdateAboutAsync(AboutDto aboutDto);
}