using ArifBlog.Application.DTOs;

namespace ArifBlog.Application.Interfaces;

public interface IProjectService
{
    Task<List<ProjectDto>> GetAllProjectsAsync();
    Task<ProjectDto?> GetProjectByIdAsync(int id);
    Task CreateProjectAsync(ProjectDto projectDto);
    Task UpdateProjectAsync(ProjectDto projectDto);
    Task DeleteProjectAsync(int id);
}