namespace Shared.Common.Extensions;

public static class DateTimeExtensions
{
    public static DateTime StartOfDay(this DateTime date) => date.Date;
    
    public static DateTime EndOfDay(this DateTime date) => date.Date.AddDays(1).AddTicks(-1);
    
    public static DateTime StartOfMonth(this DateTime date) => new DateTime(date.Year, date.Month, 1);
    
    public static DateTime EndOfMonth(this DateTime date) => date.StartOfMonth().AddMonths(1).AddTicks(-1);
    
    public static bool IsBetween(this DateTime date, DateTime start, DateTime end) => date >= start && date <= end;
    
    public static string ToIso8601(this DateTime date) => date.ToString("yyyy-MM-ddTHH:mm:ss.fffZ");
}

