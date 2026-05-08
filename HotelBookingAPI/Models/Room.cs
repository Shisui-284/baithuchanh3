namespace HotelBookingAPI.Models
{
    public class Room
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty; // Standard, Deluxe, Suite...
        public decimal Price { get; set; }
        public bool IsAvailable { get; set; } = true;
    }
}