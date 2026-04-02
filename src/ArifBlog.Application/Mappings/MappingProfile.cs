using ArifBlog.Application.Dtos;
using ArifBlog.Application.DTOs;
using ArifBlog.Domain.Entities;
using AutoMapper;

namespace ArifBlog.Application.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<About, AboutDto>().ReverseMap();
        CreateMap<Project, ProjectDto>().ReverseMap();
        CreateMap<ContactMessage, ContactDto>().ReverseMap();
        CreateMap<ContactMessage, ContactMessageDto>().ReverseMap();
        CreateMap<Experience, ExperienceDto>()
            .ForMember(dest => dest.Company, opt => opt.MapFrom(src => src.CompanyName));

        CreateMap<ExperienceDto, Experience>()
            .ForMember(dest => dest.CompanyName, opt => opt.MapFrom(src => src.Company))
            .ForMember(dest => dest.Duration, opt => opt.MapFrom(src => src.Duration))
            .ForMember(dest => dest.StartDate, opt => opt.MapFrom(src => src.StartDate))
            .ForMember(dest => dest.EndDate, opt => opt.MapFrom(src => src.EndDate));

        CreateMap<CreateExperienceDto, Experience>();
    }
}