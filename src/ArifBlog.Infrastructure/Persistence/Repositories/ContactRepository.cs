using ArifBlog.Application.Interfaces.Contacts;
using ArifBlog.Domain.Entities;
using ArifBlog.Infrastructure.Persistence;

namespace ArifBlog.Infrastructure.Persistence.Repositories;

public class ContactRepository : GenericRepository<ContactMessage>, IContactRepository
{
    public ContactRepository(BlogDbContext context) : base(context)
    {
    }
}