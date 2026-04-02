using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces.About;
using ArifBlog.Domain.Entities;
using ArifBlog.Infrastructure.Persistence.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace ArifBlog.WebAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AboutController : ControllerBase
{
    private readonly IAboutService _aboutService;
    public AboutController(IAboutService aboutService)
    {
        _aboutService = aboutService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAbout()
    {
        var result = await _aboutService.GetAboutDetailsAsync();
        return result != null ? Ok(result) : NotFound("Hakkımda bilgisi henüz eklenmemiş.");
    }

    [HttpPut] // HttpPost yerine HttpPut (Güncelleme ağırlıklı olduğu için)
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateAbout([FromBody] AboutDto aboutDto)
    {
        if (aboutDto == null) return BadRequest("Veri boş olamaz.");

        await _aboutService.UpdateAboutAsync(aboutDto);

        return Ok(new { message = "Hakkımda bilgisi başarıyla güncellendi." });
    }
}