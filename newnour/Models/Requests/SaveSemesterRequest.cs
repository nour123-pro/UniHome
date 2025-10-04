using System.ComponentModel.DataAnnotations;
using Microsoft.Identity.Client;

namespace newnour.Models.Requests
{
    public class SaveSemesterRequest
    {
         public string? SemesterId { get; set; }
         [Required]
                 public string SemesterType{ get; set; }
          [Required]
          public string SemesterName{ get;set; }
          [Required]
          public string StartingDate{ get; set; }
           [Required]         
            public string EndingDate{ get; set; }
    }
}