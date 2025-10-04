using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace newnour.Models
{
    public class Exam
    {
        [Key]
        public Guid ExamId { get; set; }= Guid.NewGuid();

        [ForeignKey("CourseOfferingId")]
        public Guid CourseOfferingId { get; set; }
        public CourseOffering CourseOffering { get; set; }
        public ExamType examType { get; set; }
        public int DurationMinutes { get; set; }
        public List<double>? TotalMarks { get; set; }
         public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
          public Boolean isDeleted { get; set; } = false;
          public DateTime ExamDate{ get; set; }

    }
    public enum ExamType{
        Final,
        Midterm,
        Quiz
    }
}