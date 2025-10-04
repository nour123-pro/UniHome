using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class SaveProgramRequest
    {
        public string? Id{ get; set; }
        [Required]
        public string Name{ get; set; }
        [Required]
        public string DurationYears{ get; set; }
        public string DepartmentId{ get; set; }
        public string DegreeType{ get; set; }

    }
}