using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace newnour.Models
{
    public class UserCommunityLink
    {
        [Key]
        public Guid UserCommunityLinkId{ get; set; }
       [ForeignKey("UserId")]
        public Guid UserId{ get; set; }
        public User user{ get; set; }
         [ForeignKey("CommunityId")]
        public Guid CommunityId{ get; set; }
        public Community community{ get; set; }

        public bool isDeleted { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}