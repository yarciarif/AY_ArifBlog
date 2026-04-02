using ArifBlog.Domain.Entities;

namespace ArifBlog.Application.Interfaces.Contacts;

public interface IContactRepository : IGenericRepository<ContactMessage>
{
}