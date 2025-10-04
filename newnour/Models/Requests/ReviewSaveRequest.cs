using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class ReviewSaveRequest
    {
        public string? Id{ get; set; }
        [Required]
        public string SId{ get; set; }
      
 [Required]
        public string CId{ get; set; }
        [Required]
       
        public string RC{ get; set; }
         
        public string? RT{ get; set; }
    }
}