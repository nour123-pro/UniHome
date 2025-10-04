using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.Extensions.Localization;
using Microsoft.Identity.Client;

namespace newnour.Models
{
    public class Program
    {

        [Key]
        public Guid ProgramId { get; set; }= Guid.NewGuid();
        public string Name{ get; set; }
        public  DegreeType DegreeType { get; set; }
        public int DurationYears{ get; set; }
        [ForeignKey("DepartmentId")]
        public Guid DepartmentId { get; set; }
        public Department department{ get; set; }
          public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
          public Boolean isDeleted { get; set; } = false;


    }
    public enum DegreeType{
        MSC,
        BSC,
        PHD
    }
}