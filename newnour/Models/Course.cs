using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;

namespace newnour.Models
{
    public class Course
    {
        [Key]
        public Guid CourseId{ get; set; } = Guid.NewGuid();
        public string CourseName { get; set; }
        public string CourseCode{ get; set; }
        
        public string Title{ get; set; }
        public int Credits{ get; set; }
        [ForeignKey("DepartmentId")]
        public Guid DepartmentId { get; set; }
        public Department department { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Boolean isDeleted { get; set; } = false;
        [ForeignKey("ProgramId")]
        public Guid ProgramId{ get; set; }
        public Program program{ get; set; }
        [ForeignKey("TutorId")]

        //public Guid? TutorId{ get; set; }
        //public Tutor? tutor{ get; set; }
        public Level? level{ get; set; }
        public ICollection<Lesson> Lessons { get; set; } = new List<Lesson>();


    }
    public enum Level{
        Beginner,
        Advanced,
        MidLevel

    }
    
}