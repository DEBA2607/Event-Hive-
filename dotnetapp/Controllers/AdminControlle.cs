using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = UserRoles.Admin)]
    public class AdminController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public AdminController(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        //  Get all pending organizers who has the status IsApproved status as false
        [HttpGet("pending-organizers")]
        public async Task<IActionResult> PendingOrganizers()
        {
            var pending = await _context.Users
                .Where(u => u.UserRole == UserRoles.Organizer && !u.IsApproved)
                .Select(u => new
                {
                    u.UserId,
                    u.Username,
                    u.Email,
                    u.MobileNumber,
                    u.IsApproved
                })
                .ToListAsync();

            return Ok(pending);
        }

        //Approve organizer by Admin 
        [HttpPut("approve-organizer/{id}")]
        public async Task<IActionResult> ApproveOrganizer(int id)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.UserId == id && u.UserRole == UserRoles.Organizer);
            if (user == null)
                return NotFound(new { message = "Organizer not found" });

            user.IsApproved = true;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Organizer approved successfully" });
        }

        //Reject organizer & delete from custom Users + Identity Users
        [HttpDelete("reject-organizer/{id}")]
        public async Task<IActionResult> RejectOrganizer(int id)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.UserId == id && u.UserRole == UserRoles.Organizer);
            if (user == null)
                return NotFound(new { message = "Organizer not found" });

            // remove customUser  row from UserTable
            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            // remove identity user also
            var identityUser = await _userManager.FindByIdAsync(id.ToString());
            if (identityUser != null)
                await _userManager.DeleteAsync(identityUser);

            return Ok(new { message = "Organizer rejected successfully" });
        }
    }
}