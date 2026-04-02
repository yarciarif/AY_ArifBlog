using ArifBlog.Application.Interfaces.Admin;
using ArifBlog.Domain.Entities.Admin;
using ArifBlog.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace ArifBlog.Infrastructure.Persistence.Repositories.Admin
{
    public class AuthRepository : GenericRepository<User>, IAuthRepository
    {
        private readonly BlogDbContext _context;
        public AuthRepository(BlogDbContext context) : base(context)
        {
            _context = context;
        }

        public async Task<User?> GetByUsernameAsync(string username)
        {
            // DbContext'teki DbSet adın AdminUser olduğu için:
            return await _context.Users.FirstOrDefaultAsync(u => u.Username == username);
        }
    }
}