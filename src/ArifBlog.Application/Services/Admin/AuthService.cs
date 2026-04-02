using ArifBlog.Application.Dtos.Admin;
using ArifBlog.Application.Interfaces;
using ArifBlog.Application.Interfaces.Admin;
using ArifBlog.Domain.Entities.Admin;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BC = BCrypt.Net.BCrypt;

namespace ArifBlog.Application.Services.Admin
{
    public class AuthService : IAuthService
    {
        private readonly IGenericRepository<User> _userRepository;
        private readonly IConfiguration _configuration;

        public AuthService(IGenericRepository<User> userRepository, IConfiguration configuration)
        {
            _userRepository = userRepository;
            _configuration = configuration;
        }

        // Giriş İşlemi
        public async Task<string?> LoginAsync(LoginDto loginDto)
        {
            // 1. Kullanıcıyı ara
            var users = await _userRepository.GetAllAsync();
            var user = users.FirstOrDefault(u => u.Username == loginDto.Username);

            // 2. Kullanıcı yoksa veya şifre yanlışsa null dön
            if (user == null || !BC.Verify(loginDto.Password, user.PasswordHash))
                return null;

            // 3. Her şey doğruysa Token üret
            return CreateToken(user);
        }

        // Yeni Kayıt İşlemi (Swagger'dan ilk kullanıcıyı eklemek için)
        public async Task<bool> RegisterAsync(RegisterDto registerDto)
        {
            // Kullanıcı adı kontrolü
            var users = await _userRepository.GetAllAsync();
            if (users.Any(u => u.Username == registerDto.Username))
                return false;

            var newUser = new User
            {
                Username = registerDto.Username,
                PasswordHash = BC.HashPassword(registerDto.Password),
                Role = "Admin",
                CreatedDate = DateTime.UtcNow 
            };

            await _userRepository.AddAsync(newUser);
            return true;
        }

        // JWT Token Üretme Mantığı
        private string CreateToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Role, user.Role)
            };

            // AppSettings içindeki gizli anahtarı oku
            var keyString = _configuration.GetSection("AppSettings:Token").Value;
            if (string.IsNullOrEmpty(keyString))
                throw new Exception("JWT Token anahtarı bulunamadı (AppSettings:Token).");

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyString));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.Now.AddDays(1), // 24 saat geçerli
                SigningCredentials = creds
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);

            return tokenHandler.WriteToken(token);
        }
    }
}