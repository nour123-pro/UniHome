namespace newnour.Models.Requests
{
    public class ExamSaveRequest
    {
        public string? Id{ get; set; }
        public string CourseOfferingId{
            get; set;
        }
        public string examType{ get; set; }
        public string DurationMinutes{ get; set; }
        public string examDate{ get; set; }

    }
}