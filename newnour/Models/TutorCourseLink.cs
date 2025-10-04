using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class TutorCourseLink
    {
        [Key]
        public Guid Id { get; set; }
        [ForeignKey("TutorId")]
        public Guid TutorId { get; set; }
        public Tutor tutor{ get; set; }
        [ForeignKey("CourseId")]
        public Guid CourseId{ get; set; }
        public Course course{ get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public bool isDeleted { get; set; } = false;
        public bool isApproved { get; set; } = false;



    }
}