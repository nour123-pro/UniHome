using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class CommunityRepository:GenericRepository<Community>
    {
        public CommunityRepository(ApplicationDbContext dbContext):base(dbContext){
            
        }
    }
}