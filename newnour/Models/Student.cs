using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Razor.Language.Extensions;

namespace newnour.Models
{
   public class Student
{
    [Key]
    public Guid StudentId { get; set; } = Guid.NewGuid();



        public DateTime EnrollmentDay { get; set; } = DateTime.Now;

        [ForeignKey("ProgramID")]
        public Guid? ProgramId{ get; set; } 
        public Program? program{ get; set; }

         [ForeignKey("DepartmentID")]
        public Guid? DepartmentId{ get; set; }
        public Department? department{ get; set; }


          [ForeignKey("AdvisorId")]
        public Guid? AdvisorId{ get; set; }
        public Advisor Advisor { get; set; }
         public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

public Boolean isDeleted { get; set; } = false;

        public Guid UserId { get; set; }
        public User user{ get; set; }


    } 
}


