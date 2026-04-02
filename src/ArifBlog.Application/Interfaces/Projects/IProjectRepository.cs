using ArifBlog.Domain.Entities;

namespace ArifBlog.Application.Interfaces.Projects;

public interface IProjectRepository : IGenericRepository<Project>
{
    // IGenericRepository'den gelen temel (CRUD) metodlar dışında
    // Projelere özel bir metod gerekirse buraya yazabilirsin.
    // Örn: Task<IEnumerable<Projects>> GetFeaturedProjectsAsync();
}