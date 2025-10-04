using System.ComponentModel.DataAnnotations;

namespace newnour.Models
{
    public class Topic
    {
        [Key]
        public Guid TopicId{ get; set; }
        public string TopicName{ get; set; }
    }
}