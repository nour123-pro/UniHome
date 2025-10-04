using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.VisualBasic;

namespace newnour.Models
{
    public class CourseOffering
    {
        [Key]
        public Guid CourseOfferingId { get; set; }= Guid.NewGuid();

        [ForeignKey("CourseId")]
        public Guid CourseId { get; set; }
        public Course Course { get; set; } = null!;

        [ForeignKey("SemesterId")]
        public Guid SemesterId { get; set; }
        public Semester Semester { get; set; } = null!;

        public String AcademicYear { get; set; }

        

        public string Room { get; set; } = string.Empty;

        public List<DateAndTime> Schedule { get; set; } = new List<DateAndTime>();
    
          public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
           public Boolean isDeleted { get; set; } = false;
    }
}