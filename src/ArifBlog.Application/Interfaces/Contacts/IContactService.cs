using ArifBlog.Application.Dtos;

namespace ArifBlog.Application.Interfaces.Contacts;

public interface IContactService
{
    Task SendMessageAsync(ContactDto contactDto);
    Task<List<ContactMessageDto>> GetAllMessagesAsync(); // Admin paneli için ileride kullanacağız
}