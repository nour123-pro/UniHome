using System.ComponentModel.DataAnnotations;

namespace newnour.requests
{
    public class RegisterModell
    {
        [Required]
        public string Email{ get; set; }
        [Required]
        public string Password{ get; set; }
        [Required]
        public string FirstName{ get; set; }
        [Required]
        public string LastName{ get; set; }
        [Required]
        public string DateOfBirth{ get; set; }

        [Required] 
        public string Role{ get; set; }

    }
}