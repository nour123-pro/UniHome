using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Tutor
    {
        [Key]
        public Guid TutorId{ get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Boolean  isDeleted{ get; set; }
        [ForeignKey("UserId")]
        public Guid UserId{ get; set; }
        public User user{ get; set; }
        public bool isApproved { get; set; } = false;
        public string Biography{ get; set; }
        public List<Languages> Languages{ get; set; }
        public string? LinkedinLink{ get; set; }
        public string? PortfolioLink{ get; set; }
        public byte[]? ProfileImage{ get; set; }
        public List<Level>? LevelsOfTeaching{ get; set; }
        

    }
}