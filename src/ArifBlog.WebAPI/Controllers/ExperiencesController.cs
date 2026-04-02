using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces.Experiences;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ArifBlog.WebAPI.Controllers;

[Route("api/Experiences")]
[ApiController]
public class ExperienceController : ControllerBase
{
    private readonly IExperienceService _experienceService;

    public ExperienceController(IExperienceService experienceService)
    {
        _experienceService = experienceService;
    }

    [HttpGet]
    public async Task<IActionResult> GetExperiences()
    {
        var result = await _experienceService.GetAllExperiencesAsync(); //
        return Ok(result);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(CreateExperienceDto dto)
    {
        await _experienceService.CreateExperienceAsync(dto); //
        return Ok(new { message = "Deneyim başarıyla eklendi." });
    }

    [HttpPut]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(ExperienceDto dto)
    {
        await _experienceService.UpdateExperienceAsync(dto); //
        return Ok(new { message = "Deneyim başarıyla güncellendi." });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        await _experienceService.DeleteExperienceAsync(id); //
        return Ok(new { message = "Deneyim başarıyla silindi." });
    }
}