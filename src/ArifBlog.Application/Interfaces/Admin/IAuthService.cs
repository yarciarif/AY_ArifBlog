using ArifBlog.Application.Dtos.Admin;

namespace ArifBlog.Application.Interfaces.Admin
{
    public interface IAuthService
    {
        // Giriş yapıp Token döner
        Task<string?> LoginAsync(LoginDto loginDto);

        // Yeni kullanıcı kaydeder
        Task<bool> RegisterAsync(RegisterDto registerDto); // Bu satırı ekledik
    }
}