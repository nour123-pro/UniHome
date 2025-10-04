using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using newnour.Controllers;
using newnour.Models;

namespace newnour.Models{
    public class ChatMessage
    {
        [Key]
        public Guid ChatMessageId{ get; set; }

        [ForeignKey("UserId")]
        public Guid UserId{ get; set; }
        public User user{ get; set; }
        [ForeignKey("AccountId")]
        public Guid? AccountId { get; set; }
        public Account account{ get; set; }

          public string Content { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        [ForeignKey("CommunityId")]
        public Guid? CommunityId{get;set;}
        public Community community{ get; set; }
    }
}