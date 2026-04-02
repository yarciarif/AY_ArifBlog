using ArifBlog.Application.Interfaces.Experiences;
using ArifBlog.Domain.Entities;
using ArifBlog.Infrastructure.Persistence;

namespace ArifBlog.Infrastructure.Persistence.Repositories;

public class ExperienceRepository : GenericRepository<Experience>, IExperienceRepository
{
    public ExperienceRepository(BlogDbContext context) : base(context)
    {
    }
}