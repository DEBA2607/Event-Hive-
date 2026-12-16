using dotnetapp.Data;
using dotnetapp.Models;

public class ErrorLogService
{
    private readonly ApplicationDbContext _context;

    public ErrorLogService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task LogErrorAsync(Exception ex, string controller, string action)
    {
        var log = new ErrorLog
        {
            ErrorMessage = ex.Message,
            StackTrace = ex.StackTrace,
            ControllerName = controller,
            ActionName = action,
            LoggedAt = DateTime.UtcNow
        };

        _context.ErrorLogs.Add(log);
        await _context.SaveChangesAsync();
    }
}
