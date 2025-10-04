namespace newnour.Models.Requests
{
    public class CourseOfferSavingRequest
    {
        public string? Id{ get; set; }
        public string AcademicYear{ get; set; }
        public string Room{ get; set; }
        public string SemesterId{ get; set; }
        public SchduleRequest[] Schedule { get; set; }
        public string CourseId{ get; set; }

    }
}