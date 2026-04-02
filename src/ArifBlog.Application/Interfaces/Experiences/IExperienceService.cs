using ArifBlog.Application.Dtos;

namespace ArifBlog.Application.Interfaces.Experiences;

public interface IExperienceService
{
    Task<List<ExperienceDto>> GetAllExperiencesAsync();
    Task CreateExperienceAsync(CreateExperienceDto dto);
    Task DeleteExperienceAsync(int id);
    Task UpdateExperienceAsync(ExperienceDto dto);
}