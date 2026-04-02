using ArifBlog.Application.Dtos.Admin;
using ArifBlog.Application.Interfaces.Admin;
using Microsoft.AspNetCore.Mvc;

namespace ArifBlog.WebAPI.Controllers.Admin
{
    [ApiController]
    [Route("api/admin/[controller]")] // URL: api/admin/auth
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        // Yeni Admin Kaydı (Swagger'dan ilk kullanıcıyı oluşturmak için kullanacağız)
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto registerDto)
        {
            var result = await _authService.RegisterAsync(registerDto);

            if (!result)
                return BadRequest("Bu kullanıcı adı zaten alınmış.");

            return Ok("Kullanıcı başarıyla oluşturuldu.");
        }

        // Login ve Token Alma
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto loginDto)
        {
            var token = await _authService.LoginAsync(loginDto);

            if (token == null)
                return Unauthorized("Kullanıcı adı veya şifre hatalı.");

            // Token'ı bir nesne içinde dönüyoruz ki React tarafında kolayca okuyasın
            return Ok(new { token });
        }
    }
}