using System.ComponentModel.DataAnnotations;

namespace dotnetapp.Models
{
    public class User
    {
        public int UserId { get; set; } // not required for registration request

        [Required]
        public string Username { get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        public string MobileNumber { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        [Required]
        public string UserRole { get; set; } = string.Empty; 
        public bool IsApproved { get; set; } = false;
    }
}