using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ArifBlog.Domain.Common;

namespace ArifBlog.Domain.Entities;

public class About : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public string? CvUrl { get; set; }
    public virtual ICollection<Skill> Skills { get; set; } = new List<Skill>();
}