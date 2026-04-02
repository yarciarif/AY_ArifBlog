using System;

namespace ArifBlog.Application.Dtos.Admin
{
    public class RegisterDto
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}