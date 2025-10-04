using System.ComponentModel.DataAnnotations;
using Azure.Storage.Blobs.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
namespace newnour.Models
{
    public class Event
    {
        [Key]
        public Guid EventId{ get; set; }
        public string Title{ get; set; }
        public string Description{ get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime ScheduledAt{ get; set; }
        public bool isDeleted { get; set; } = false;
        [ForeignKey("UserId")]
        public Guid UserId{ get; set; }
        public User user{ get; set; }


    }
}