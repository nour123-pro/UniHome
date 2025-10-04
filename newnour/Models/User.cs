using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace newnour.Models

{
    public class User:IdentityUser<Guid>
    {
      
        [Required]
      
        public string FirstName{ get; set; }
         [Required]
        public string LastName{ get; set; }
         [Required]
        public DateOnly DateOfBirth{ get; set; }
         [Required]
        public Gender gender{ get; set; }
         [Required]
        public string PhoneNumber{ get; set; }

          public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public Boolean isDeleted { get; set; } = false;
        public Role role { get; set; } = Role.Student;

    }    
    public enum Gender{
        Female=0,
        Male=1
    }
    public enum Role{
        Student,
        Tutor,
        Admin,
        Advisor
    }
}