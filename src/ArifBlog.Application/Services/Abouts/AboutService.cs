using ArifBlog.Application.Dtos;
using ArifBlog.Application.Interfaces;
using ArifBlog.Application.Interfaces.About;
using ArifBlog.Application.Interfaces.Abouts;
using ArifBlog.Domain.Entities;
using AboutEntity = ArifBlog.Domain.Entities.About;

namespace ArifBlog.Application.Services.Abouts;

public class AboutService : IAboutService
{
    private readonly IAboutRepository _aboutRepository;
    private readonly IGenericRepository<Skill> _skillRepository;

    public AboutService(IAboutRepository aboutRepository, IGenericRepository<Skill> skillRepository)
    {
        _aboutRepository = aboutRepository;
        _skillRepository = skillRepository;
    }

    public async Task<AboutDto?> GetAboutDetailsAsync()
    {
        // Gelen tipin 'AboutEntity' olduğundan emin oluyoruz
        AboutEntity? about = await _aboutRepository.GetAboutWithSkillsAsync();

        if (about == null) return null;

        return new AboutDto
        {
            Id = about.Id,
            Title = about.Title,
            Description = about.Description,
            ImageUrl = about.ImageUrl,
            CvUrl = about.CvUrl,
            Skills = about.Skills?.Select(s => s.Name).ToList() ?? new List<string>()
        };
    }

    public async Task UpdateAboutAsync(AboutDto aboutDto)
    {
        AboutEntity? existingAbout = await _aboutRepository.GetAboutWithSkillsAsync();

        var allSkills = await _skillRepository.GetAllAsync();
        var selectedSkills = allSkills.Where(s => aboutDto.Skills.Contains(s.Name)).ToList();

        if (existingAbout != null)
        {
            existingAbout.Title = aboutDto.Title;
            existingAbout.Description = aboutDto.Description;
            existingAbout.ImageUrl = aboutDto.ImageUrl;
            existingAbout.CvUrl = aboutDto.CvUrl;
            existingAbout.Skills = selectedSkills;

            await _aboutRepository.UpdateAsync(existingAbout);
        }
        else
        {
            var newAbout = new AboutEntity
            {
                Title = aboutDto.Title,
                Description = aboutDto.Description,
                ImageUrl = aboutDto.ImageUrl,
                CvUrl = aboutDto.CvUrl,
                Skills = selectedSkills
            };
            await _aboutRepository.AddAsync(newAbout);
        }
    }
}