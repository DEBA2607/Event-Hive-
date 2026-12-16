using System;
using System.Threading.Tasks;
using dotnetapp.Models;
using dotnetapp.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;


namespace dotnetapp.Controllers;

[ApiController]
[Route("api/")]
public class AuthenticationController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly ErrorLogService _errorLogService;
    public AuthenticationController(IAuthService authService,ErrorLogService errorLogService)
    {

        _authService = authService;
         _errorLogService = errorLogService;

    }


    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<IActionResult> Login(LoginModel model)
    {


        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        try
        {
            
            var (status, result) = await _authService.Login(model);

            if (status == 1)
            {

                return Ok(result);
            }
            
            return Unauthorized(new { message = result });

        }
        catch (Exception ex)

        {
            await _errorLogService.LogErrorAsync(ex, "AuthenticationController", "Login");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "The request could not be completed." });
        }

        

    }

    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<IActionResult> Register(User model)
    {


        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        try
        {

            var (status, message) = await _authService.Registration(model, model.UserRole);

            if (status == 1)
                return Ok(new { message });


            return BadRequest(new { message });
        }


        catch (Exception ex)
        {
            await _errorLogService.LogErrorAsync(ex, "AuthenticationController", "Register");
            return StatusCode(StatusCodes.Status500InternalServerError,
                new { message = "The request could not be completed." });
        }


    }

}
