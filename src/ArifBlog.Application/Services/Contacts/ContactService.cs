using AutoMapper;
using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces.Contacts;
using ArifBlog.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ArifBlog.Application.Services.Contacts;

public class ContactService : IContactService
{
    private readonly IContactRepository _repository;
    private readonly IMapper _mapper;

    public ContactService(IContactRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task SendMessageAsync(ContactDto contactDto)
    {
        var message = _mapper.Map<ContactMessage>(contactDto);

        message.CreatedDate = DateTime.UtcNow;
        message.IsRead = false;

        await _repository.AddAsync(message);
    }

    public async Task<List<ContactMessageDto>> GetAllMessagesAsync()
    {
        // Tüm mesajları çekiyoruz
        var messages = await _repository.GetAllAsync();

        var orderedMessages = messages.OrderByDescending(x => x.CreatedDate).ToList();

        return _mapper.Map<List<ContactMessageDto>>(orderedMessages);
    }
}