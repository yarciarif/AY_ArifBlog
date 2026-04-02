using ArifBlog.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ArifBlog.Domain.Entities
{
    public class Project : BaseEntity
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public List<string> Tags { get; set; } = new();
        public string? Link { get; set; }
        public string? Github { get; set; }
        public string Status { get; set; } = "In Progress"; // Production, Beta, vb.
    }
}
