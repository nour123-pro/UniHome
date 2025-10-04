using System;
using System.ComponentModel.DataAnnotations;
namespace newnour.Models.Requests
{
    public class SaveUserRequest
    {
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
        public string Role{ get; set; }
    }
}