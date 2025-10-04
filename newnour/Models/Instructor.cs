using System.ComponentModel.DataAnnotations;

namespace newnour.Models
{
    public class Instructor
    {
       [Key]
        public Guid InstructorId  { get; set; }= Guid.NewGuid();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Boolean isDeleted { get; set; } = false;
        public Guid UserId{ get; set; }
        public User user{ get; set; }

    }
}