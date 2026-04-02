using ArifBlog.Application.DTOs;
using ArifBlog.Application.Interfaces;
using ArifBlog.Application.Interfaces.Projects;
using ArifBlog.Domain.Entities;
using AutoMapper;

namespace ArifBlog.Application.Services.Projects;

public class ProjectService : IProjectService
{
    private readonly IProjectRepository _repository;
    private readonly IMapper _mapper;

    public ProjectService(IProjectRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<List<ProjectDto>> GetAllProjectsAsync() =>
        _mapper.Map<List<ProjectDto>>(await _repository.GetAllAsync());

    public async Task<ProjectDto?> GetProjectByIdAsync(int id)
    {
        var project = await _repository.GetByIdAsync(id);
        return project != null ? _mapper.Map<ProjectDto>(project) : null;
    }

    public async Task CreateProjectAsync(ProjectDto dto)
    {
        var project = _mapper.Map<Project>(dto);
        await _repository.AddAsync(project);
    }

    public async Task UpdateProjectAsync(ProjectDto dto)
    {
        var existingProject = await _repository.GetByIdAsync(dto.Id);
        if (existingProject == null) throw new KeyNotFoundException("Proje bulunamadı.");

        // DTO'dan gelen verileri mevcut entity üzerine yansıtıyoruz
        _mapper.Map(dto, existingProject);

        await _repository.UpdateAsync(existingProject);
    }

    public async Task DeleteProjectAsync(int id)
    {
        var project = await _repository.GetByIdAsync(id);
        if (project != null) await _repository.DeleteAsync(project);
    }
}