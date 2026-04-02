using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ArifBlog.Application.Dtos
{
    public class CreateExperienceDto
    {
        public string Title { get; set; } = null!;
        public string CompanyName { get; set; } = null!;
        public string Description { get; set; } = null!;
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
    }
}
