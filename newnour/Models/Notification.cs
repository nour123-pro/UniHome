using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Notification
    {
        [Key]
        public Guid NotificationId { get; set; }

        public Guid UserId { get; set; }

        
        public User user { get; set; }

        public Guid? UserIdToNotify { get; set; }

       
        public User userToNotify { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public bool isDeleted { get; set; } = false;
        public string? NotificationNotes { get; set; }
        public string? NotificationTitle { get; set; }
        public string? NotificationColor { get; set; }
        public DateTime? SchduledAt { get; set; }
        public bool? isUrgent { get; set; }
    }
}
