using System.ComponentModel.DataAnnotations;

namespace newnour.Models
{
    public class Community
    {
        [Key]
        public Guid CommunityId{ get; set; }

        public bool isDeleted { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string? Description{ get; set; }
        public Topic[]? topics{ get; set; }
        public string? CommunityName{ get; set; }



    }
}