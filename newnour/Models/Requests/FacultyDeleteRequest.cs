using System.ComponentModel.DataAnnotations;
using Newtonsoft.Json.Serialization;

namespace newnour.Models.Requests
{
    public class FacultyDeleteRequest
    {
        [Required(ErrorMessage ="Id is Required")]
       
        public string Id{ get; set; }
    }
}