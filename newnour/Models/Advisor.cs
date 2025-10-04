using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Advisor
    {
        [Key]
        public Guid AdvisorId { get; set; }= Guid.NewGuid();
         public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
         public Boolean isDeleted { get; set; } = false;
         [ForeignKey("UserId")]
         public Guid UserId{ get; set; }
         public User user{ get; set; }
         [ForeignKey("DepartmentId")]
         public Guid DepartmentId{ get; set; }
         public Department department{ get; set; }

    }
}