using ArifBlog.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ArifBlog.Domain.Entities;

public class Skill : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public int? Percentage { get; set; }
    public string? Icon { get; set; }
    public virtual ICollection<About> Abouts { get; set; } = new List<About>();
}
