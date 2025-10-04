using System.ComponentModel.DataAnnotations;
using System.Runtime.Serialization;
using System.Text.Json.Serialization;

namespace newnour.Models
{
    public class Semester
    {
        [Key]
        public Guid SemesterId { get; set; } = Guid.NewGuid();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public bool isDeleted { get; set; } = false;

        public SemesterType SemesterType { get; set; }

        public string SemesterName { get; set; }

        public DateTime StartingDate { get; set; }

        public DateTime EndingDate { get; set; }
    }

    [JsonConverter(typeof(JsonStringEnumConverter))] // ✅ Correct attribute placement
    public enum SemesterType
    {
        Fall,
        Spring,
        Summer
    }
}
