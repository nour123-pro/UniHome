using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Razor.Language.Extensions;
using System.Text.Json.Serialization;
namespace newnour.Models
{
    public class Faculty
    {
        [Key]
        public Guid FacultyId  { get; set; } =Guid.NewGuid();
        public string FacultyName  { get; set; }
        
        public string Title  { get; set; }
        public string Email  { get; set; }
        public string PhoneNumber  { get; set; }
       public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Boolean isDeleted { get; set; } = false;
         [JsonIgnore] 
        public List<Department> Departments { get; set; } = new();
    }
}