using dotnetapp.Services;
using dotnetapp.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace dotnetapp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventController : ControllerBase
{
    
private readonly EventService _services;
private readonly ErrorLogService _errorLogService;

    public EventController(EventService services ,ErrorLogService errorLogService)
    {
       _services=services;
        _errorLogService = errorLogService;
    }
    [HttpGet] 
    // [Authorize]
    public async Task<ActionResult<IEnumerable<Event>>> GetAllEvents()
        {
            try
            {

                var events = await _services.GetAllEvents();
                return Ok(events);

            }
            catch (Exception ex)
            {
                await _errorLogService.LogErrorAsync(ex, "EventController", "GetAllEvents");
                return StatusCode(500, new { message = "The request could not be completed." });

            }
        }

    [HttpGet("{id:int}")]
    [Authorize(Roles = "Organizer")]
    public async Task<IActionResult> GetEventById(int id){
        
       try
            {

                var ev = await _services.GetEventById(id);
                if (ev is null)
                    return NotFound(new { message = "Cannot find any event" });

                return Ok(ev);

            }

        catch (Exception ex)
            {
                await _errorLogService.LogErrorAsync(ex, "EventController", "GetEventById");

               return StatusCode(500, new { message = "The request could not be completed." });

    }

    }
       

    [HttpPost]
    [Authorize(Roles = "Organizer")]
    public async Task<IActionResult> AddEvent([FromBody] Event eventObj)
    {
       try
            {

                if (eventObj == null)
                    return BadRequest(new { message = "Invalid event payload" });

                var result = await _services.AddEvent(eventObj);
                if (result)
                    return Ok(new { message = "Event added successfully" });

                return StatusCode(500, new { message = "Failed to add event" });

            }
            
        catch (Exception ex)
            {
                 await _errorLogService.LogErrorAsync(ex, "EventController", "AddEvent");
                return StatusCode(500, new { message = "The request could not be completed." });

            }

            }

    

    [HttpPut("{eventId}")]
    [Authorize(Roles = "Organizer")]
    public async Task<ActionResult> UpdateEvent(int eventId, [FromBody] Event eventObj){
        
        
        try
            {
                if (eventId <= 0)
                    return BadRequest(new { message = "Invalid event payload" });

                var updated = await _services.UpdateEvent(eventId, eventObj);
                if (updated)
                    return Ok(new { message = "Event updated successfully" });

                return NotFound(new { message = "Cannot find any event" });
            }

            catch (Exception ex)

            {
                 await _errorLogService.LogErrorAsync(ex, "EventController", "UpdateEvent");
                return StatusCode(500, new { message = "The request could not be completed." });
            }

    }
       

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Organizer")]
    public async Task<IActionResult> DeleteEvent(int id){
        
        
        try
            {

                var deleted = await _services.DeleteEvent(id);
                if (deleted)
                    return Ok(new { message = "Event deleted successfully" });

                return NotFound(new { message = "Cannot find any event" });

            }

        catch (Exception ex)
            {
                await _errorLogService.LogErrorAsync(ex, "EventController", "DeleteEvent");

                return StatusCode(500, new { message = "The request could not be completed." });

            }

    }
    
}
