using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Fee
    {
        [Key]
        public Guid FeeId  { get; set; } = Guid.NewGuid();
        [ForeignKey("StudentId")]
        public Guid StudentId  { get; set; }
        public Student Student  { get; set; }

        public double Amount  { get; set; }
        public FeeType feeType  { get; set; }
        public DateOnly DueDate  { get; set; }
        public bool isPaid  { get; set; }
          public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
          public Boolean isDeleted { get; set; } = false;
        






    }

    public enum FeeType{
        Tuition,
        Library,
        Hostel

    }
}