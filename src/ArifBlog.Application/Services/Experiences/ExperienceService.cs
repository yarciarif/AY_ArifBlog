using AutoMapper;
using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces.Experiences;
using ArifBlog.Domain.Entities;

namespace ArifBlog.Application.Services.Experiences;

public class ExperienceService : IExperienceService
{
    private readonly IExperienceRepository _repository;
    private readonly IMapper _mapper;

    public ExperienceService(IExperienceRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<List<ExperienceDto>> GetAllExperiencesAsync()
    {
        var experiences = await _repository.GetAllAsync();
        return _mapper.Map<List<ExperienceDto>>(experiences.OrderByDescending(x => x.StartDate));
    }

    public async Task CreateExperienceAsync(CreateExperienceDto dto)
    {
        var experience = _mapper.Map<Experience>(dto);
        await _repository.AddAsync(experience);
    }

    public async Task UpdateExperienceAsync(ExperienceDto dto)
    {
        var existingExperience = await _repository.GetByIdAsync(dto.Id);
        if (existingExperience != null)
        {
            _mapper.Map(dto, existingExperience);
            existingExperience.UpdatedDate = DateTime.UtcNow;
            await _repository.UpdateAsync(existingExperience);
        }
    }

    public async Task DeleteExperienceAsync(int id)
    {
        var experience = await _repository.GetByIdAsync(id);
        if (experience != null)
        {
            await _repository.DeleteAsync(experience);
        }
    }
}