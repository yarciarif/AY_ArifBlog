using ArifBlog.Application.Interfaces.Abouts;
using ArifBlog.Domain.Entities;
using ArifBlog.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace ArifBlog.Infrastructure.Persistence.Repositories;

public class AboutRepository : GenericRepository<ArifBlog.Domain.Entities.About>, IAboutRepository
{
    private readonly BlogDbContext _context;
    public AboutRepository(BlogDbContext context) : base(context)
    {
        _context = context;
    }

    public async Task<ArifBlog.Domain.Entities.About?> GetAboutWithSkillsAsync()
    {
        return await _context.Abouts
            .Include(x => x.Skills)
            .FirstOrDefaultAsync();
    }
}