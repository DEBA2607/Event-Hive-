using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;

namespace dotnetapp.Models
{
    public class ApplicationUser : IdentityUser<int>
    {
        [MaxLength(30)]
        public string Name { get; set; } = string.Empty;
    }
}