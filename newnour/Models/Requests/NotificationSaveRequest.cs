namespace newnour.Models.Requests
{
    public class NotificationSaveRequest
    {
      
        public string? NotificationId{ get; set; }
       

        public string UserId{ get; set; }
        

     
       

        public string? UserIdToNotify{ get; set; }
       
        public string? NotificationNotes{ get; set; }
        public string? NotificationTitle{ get; set; }
        public string? NotificationColor{ get; set; }
        public string? SchduledAt{ get; set; }
        public string? isUrgent{ get; set; }
    }
}