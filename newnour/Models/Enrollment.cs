using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Enrollment
    {
        [Key]
        public Guid EnrollmentId { get; set; }= Guid.NewGuid();
        [ForeignKey("StudentId")]
        public Guid StudentId { get; set; }
        public Student student { get; set; }
        [ForeignKey("CourseOfferingId")]
        public Guid CourseOfferingId { get; set; }
        public CourseOffering courseOffering { get; set; }

        public DateTime EnrollDate { get; set; } = DateTime.UtcNow;

        public double? Grade { get; set; }
         public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
          public Boolean isDeleted { get; set; } = false;



    }
}