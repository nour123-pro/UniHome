using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Department
    {
        [Key]
        public Guid DepartmentId{ get; set; }= Guid.NewGuid();
        public string Name{ get; set; }
        [ForeignKey("FacultyId")]
        public Guid FacultyId{ get; set; }
        public Faculty faculty{ get; set; }
        public string Building{ get; set; }
          public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
           public Boolean isDeleted { get; set; } = false;

    }
}