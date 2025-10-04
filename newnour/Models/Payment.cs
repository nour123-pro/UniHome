using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Xml;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace newnour.Models
{
    public class Payment
    {
        [Key]
        public Guid PaymentId  { get; set; }= Guid.NewGuid();
        [ForeignKey("FeeId")]
        public Guid FeeId  { get; set; }
        public Fee fee  { get; set; }
        public double PaidAmount  { get; set; }
        public DateOnly PaymentDate  { get; set; }
        public PaymentMethod paymentMethod  { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Boolean isDeleted { get; set; } = false;
    }
    public enum PaymentMethod{
        Card,
        Cash,
        Transfer
    }
}