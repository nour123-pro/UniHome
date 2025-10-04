using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class GetRequest
    {
        [Required(ErrorMessage ="Id is required")]
        public string Id{ get; set; }
    }
}