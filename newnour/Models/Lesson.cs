using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class Lesson
    {
        [Key]
        public Guid LessonId { get; set; }

        [ForeignKey("CourseId")]
        public Guid CourseId { get; set; }
        public Course course { get; set; }

        public string Title { get; set; }
        public string Description { get; set; }
        public string VideoUrl { get; set; }
        public string ThumbnailUrl { get; set; }

        public int Order { get; set; }           // Sort order in course
        public int DurationMinutes { get; set; } // Lesson length

        public bool IsPublished { get; set; }
        public DateTime PublishDate { get; set; }

        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public bool IsDeleted { get; set; }
    }
}
