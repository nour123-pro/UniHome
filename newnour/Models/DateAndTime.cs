
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.Identity.Client;
namespace newnour.Models
{
    public class DateAndTime
{
    [Key]
    public Guid Id { get; set; }= Guid.NewGuid();

    public DayOfWeek Day { get; set; }
    public TimeOnly StartTime { get; set; }
    public TimeOnly EndTime { get; set; }
    [ForeignKey("CourseOfferingId")]
    public Guid CourseOfferingId{ get; set; }
    public CourseOffering courseOffering{ get; set; }

    }

}