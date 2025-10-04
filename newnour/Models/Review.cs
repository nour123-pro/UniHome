using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Runtime.Serialization;
using System.Text.Json.Serialization;
using System.Data.Common;
using Microsoft.AspNetCore.Authentication.Google;
namespace newnour.Models
{
    public class Review
    {
        [Key]
        public Guid ReviewId{ get; set; }
        [ForeignKey("StudentId")]
        public Guid StudentId{ get; set; }
        public Student student{ get; set; }

        public Guid CourseId{ get; set; }
        public Course course{ get; set; }
        public bool isDeleted { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string ReviewComment{ get; set; }
        public Rating rating { get; set; } = Rating.Bad;


    }
}
public enum Rating{
    Good=1,
    Excellent=2,
    Bad=0
}