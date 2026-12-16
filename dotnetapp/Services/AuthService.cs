using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace dotnetapp.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole<int>> _roleManager;
        private readonly IConfiguration _configuration;
        private readonly ApplicationDbContext _context;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            RoleManager<IdentityRole<int>> roleManager,
            IConfiguration configuration,
            ApplicationDbContext context)
        {
            _userManager = userManager;
            _roleManager = roleManager;
            _configuration = configuration;
            _context = context;
        }

        public async Task<(int, string)> Registration(User model, string role)
        {
            
            if (role != UserRoles.Organizer && role != UserRoles.Attendee)
                return (0, "Invalid role");

            if (await _userManager.FindByEmailAsync(model.Email) != null)
                return (0, "User already exists");

            if (await _context.Users.AnyAsync(u => u.Email == model.Email))
                return (0, "User already exists");

            if (!await _roleManager.RoleExistsAsync(role))
            {
                var roleCreate = await _roleManager.CreateAsync(new IdentityRole<int>(role));
                if (!roleCreate.Succeeded)
                    return (0, "User creation failed! Please check user details and try again");
            }

            var identityUser = new ApplicationUser
            {
                Email = model.Email,
                UserName = model.Username,
                PhoneNumber = model.MobileNumber,
                Name = model.Username
            };

            var createResult = await _userManager.CreateAsync(identityUser, model.Password);
            if (!createResult.Succeeded)
                return (0, "User creation failed! Please check user details and try again");

            var addRoleResult = await _userManager.AddToRoleAsync(identityUser, role);
            if (!addRoleResult.Succeeded)
            {
                await _userManager.DeleteAsync(identityUser);
                return (0, "User creation failed! Please check user details and try again");
            }

            try
            {
                var customUser = new User
                {
                    UserId = identityUser.Id,
                    Email = model.Email,
                    Username = model.Username,
                    MobileNumber = model.MobileNumber,
                    UserRole = role,
                    Password = identityUser.PasswordHash ?? "",

        //Attendee auto-approved & Organizer need to take approval from admin to change the state
                    IsApproved = role == UserRoles.Attendee
                };

                _context.Users.Add(customUser);
                await _context.SaveChangesAsync();
            }
            catch
            {
                await _userManager.DeleteAsync(identityUser);
                return (0, "User creation failed! Please check user details and try again");
            }

            // organizer will register successfully but cannot login until admin approves
            return (1, "User created successfully!");
        }

        public async Task<(int, object)> Login(LoginModel model)
        {
            var identityUser = await _userManager.FindByEmailAsync(model.Email);
            if (identityUser == null)
                return (0, "Invalid email");

            var passOk = await _userManager.CheckPasswordAsync(identityUser, model.Password);
            if (!passOk)
                return (0, "Invalid password");

            var customUser = await _context.Users.FirstOrDefaultAsync(u => u.UserId == identityUser.Id);
            if (customUser == null)
                return (0, "User profile not found");

            // Need to take permission of Org
            if (customUser.UserRole == UserRoles.Organizer && !customUser.IsApproved)
                return (0, "Organizer approval pending from admin");

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, identityUser.Id.ToString()),
                new Claim(ClaimTypes.Name, customUser.Username),
                new Claim(ClaimTypes.Role, customUser.UserRole),
                new Claim("email", customUser.Email)
            };

            var token = GenerateToken(claims);

            return (1, new
            {
                token,
                role = customUser.UserRole,
                userName = customUser.Username,
                userId = customUser.UserId
            });
        }

        private string GenerateToken(IEnumerable<Claim> claims)
        {
            var jwtSection = _configuration.GetSection("JWT");
            var secret = jwtSection["Key"] ?? throw new Exception("JWT Secret missing");
            var issuer = jwtSection["Issuer"];
            var audience = jwtSection["Audience"];

            var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                expires: DateTime.UtcNow.AddHours(6),
                claims: claims,
                signingCredentials: new SigningCredentials(signingKey, SecurityAlgorithms.HmacSha256)
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}