using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces.Contacts;
using Microsoft.AspNetCore.Mvc;

namespace ArifBlog.WebAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ContactController : ControllerBase
{
    private readonly IContactService _contactService;

    public ContactController(IContactService contactService)
    {
        _contactService = contactService;
    }

    [HttpPost]
    public async Task<IActionResult> Post(ContactDto dto)
    {
        await _contactService.SendMessageAsync(dto);
        return Ok("Mesajınız başarıyla iletildi.");
    }

    [HttpGet]
    public async Task<IActionResult> GetAllMessages()
    {
        // IContactService içinde daha önce tanımladığımız metodu çağırıyoruz
        var messages = await _contactService.GetAllMessagesAsync();
        return Ok(messages);
    }
}