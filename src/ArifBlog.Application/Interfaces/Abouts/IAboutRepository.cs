using ArifBlog.Domain.Entities;

namespace ArifBlog.Application.Interfaces.Abouts;

public interface IAboutRepository : IGenericRepository<ArifBlog.Domain.Entities.About>
{
    Task<ArifBlog.Domain.Entities.About?> GetAboutWithSkillsAsync();
}