using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class AdvisorSaveRequest
    {
        public string? Id{ get; set; }
        [Required(ErrorMessage ="UID IS REQUIRED")]
        public string UId{ get; set; }
         [Required(ErrorMessage ="DID IS REQUIRED")]
        public string? DID{ get; set; }

    }
}