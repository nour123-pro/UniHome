namespace newnour.Models.Requests
{
    public class SaveTutorRequest
    {
        public string? TID{ get; set; }
        public string UID{ get; set; }
        public string[] CIDs;
        public string Bio;
         
        public string[]? Languages{ get; set; }
        public string? LinkedinLink{ get; set; }
        public string? PortfolioLink{ get; set; }
        public string? ProfileImage{ get; set; }
        public string[]? LevelsOfTeaching{ get; set; }
        
    }
}