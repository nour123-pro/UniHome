using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Account
    {
        [Key]
        public Guid AccountId{ get; set; }
        [ForeignKey("UserId")]
        public Guid UserId{ get; set; }

        public User user{ get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public bool isDeleted { get; set; } = false;
    }
}