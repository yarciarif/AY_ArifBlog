using ArifBlog.Application.Interfaces.Projects;
using ArifBlog.Domain.Entities;
using ArifBlog.Infrastructure.Persistence;

namespace ArifBlog.Infrastructure.Persistence.Repositories;

public class ProjectRepository : GenericRepository<Project>, IProjectRepository
{
    public ProjectRepository(BlogDbContext context) : base(context)
    {
    }

    // Özel metodların implementasyonu buraya gelecek.
}