using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class TutorCourseLinkRepository:GenericRepository<TutorCourseLink>
    {
        public TutorCourseLinkRepository(ApplicationDbContext dbContext):base(dbContext){
            
        }
    }
}