using ArifBlog.Application.Interfaces;
using ArifBlog.Domain.Entities.Admin;

namespace ArifBlog.Application.Interfaces.Admin
{
    public interface IAuthRepository : IGenericRepository<User>
    {
        Task<User?> GetByUsernameAsync(string username);
    }
}