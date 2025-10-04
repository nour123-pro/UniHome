using System;
using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class StudentSaveRequest
    {
        public string? UserId{ get; set; }
        public string? Id { get; set; }  // Optional for update; null for create

        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        [Required]
        public string DateOfBirth { get; set; }

        [Required]
        public string Gender { get; set; }

        [Required]
        public string PhoneNumber { get; set; }

        [Required]
        public string ProgramId { get; set; }

       
        public string ?DepartmentId { get; set; }

        public string? AdvisorId { get; set; } // Optional (can be assigned later)
    }
}
