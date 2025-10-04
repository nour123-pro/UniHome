using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class ExamResult
    {
        [Key]
        public Guid ExamResultId { get; set; }= Guid.NewGuid();
        [ForeignKey("ExamId")]
        public Guid ExamId { get; set; }
        public Exam exam { get; set; }
        [ForeignKey("StudentId")]
        public Guid StudentId { get; set; }
        public Student student { get; set; }
        public double Score { get; set; }
         public DateAndTime CreatedAt{ get; set; }
          public Boolean isDeleted { get; set; } = false;

    }
}