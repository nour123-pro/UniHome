using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class SaveCourseRequest
    {
        public string? Id{ get; set; }
        [Required]
            public string Name{ get; set; }
             [Required]
        public string Code{ get; set; }
         [Required]
        public string Title{ get; set; }
         [Required]
        public string CreditNumber{ get; set; }
         [Required]

        public string DepartmentId{ get; set; }
         [Required]
        public string ProgramId{ get; set; }

       
        public string? TutorId{ get; set; }
        public string? level{ get; set; }
    }
}