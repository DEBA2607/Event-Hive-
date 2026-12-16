namespace dotnetapp.Models
{
    public class ErrorLog
    {
        public int Id { get; set; }
        public string ErrorMessage { get; set; } = string.Empty;
        public string? StackTrace { get; set; }
        public string? ControllerName { get; set; }
        public string? ActionName { get; set; }
        public DateTime LoggedAt { get; set; }
    }
}
