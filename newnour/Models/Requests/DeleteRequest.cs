using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class DeleteRequest
    {
        [Required(ErrorMessage ="Id is Required")]
        public string Id{ get; set; }
    }
}