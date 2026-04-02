using ArifBlog.Application.DTOs;
using ArifBlog.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ArifBlog.WebAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ProjectsController : ControllerBase
{
    private readonly IProjectService _projectService;

    public ProjectsController(IProjectService projectService) => _projectService = projectService;

    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await _projectService.GetAllProjectsAsync());

    [HttpPost]
    [Authorize]
    public async Task<IActionResult> Create([FromBody] ProjectDto dto)
    {
        await _projectService.CreateProjectAsync(dto);
        return Ok(new { message = "Proje eklendi." });
    }

    [HttpPut]
    [Authorize]
    public async Task<IActionResult> Update([FromBody] ProjectDto dto)
    {
        await _projectService.UpdateProjectAsync(dto);
        return Ok(new { message = "Proje başarıyla güncellendi." });
    }

    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> Delete(int id)
    {
        await _projectService.DeleteProjectAsync(id);
        return Ok(new { message = "Proje silindi." });
    }
}