using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class CancelSubsRequest
    {
        [Required]
        public string UId{get; set; }

        [Required]
        public string CID{ get; set; }
    }
}