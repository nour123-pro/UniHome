using System.ComponentModel.DataAnnotations;

namespace newnour.Models.Requests
{
    public class DepartmentSaveRequest
    {
        public string? Id{ get; set; }

       [Required(ErrorMessage="Department Name is Required")]
        public string Name{ get; set; }
      [Required(ErrorMessage="Faculty Id is Required")]
        public string FacultyId{ get; set; }
        [Required(ErrorMessage="Building Name is Required")]
        public string Building{ get; set; }
         
         

    }
}