namespace newnour.Models.Requests
{
    public class SaveEnrollmentRequest
    {
        public string? Id{get;set;}
        public string StudentId{ get; set; }
        public string CourseOfferingId{ get; set; }
        
    }
}