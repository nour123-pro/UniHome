using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class UserCommunityLinkRepository:GenericRepository<UserCommunityLink>
    {
       public UserCommunityLinkRepository(ApplicationDbContext dbContext):base(dbContext){

       }

       public async Task<List<UserCommunityLink>> GetAllWithNavigationEntities(){
            var data = await _context.UserCommunityLinks.Include(c => c.community).Include(c => c.user).ToListAsync();
            return data;
        }       

        public async Task<List<UserCommunityLink>> GetUserCommunityLinksAsyncForUser(Guid userid){
            var data = await _context.UserCommunityLinks.Where(c => c.UserId == userid).Include(c => c.user).Include(c => c.community).Where(c=>c.isDeleted==false).ToListAsync();
            return data;
        } 


        public async Task<UserCommunityLink> CheckIfExits(Guid communityid,Guid userid){
         var result = await _context.UserCommunityLinks
    .FirstOrDefaultAsync(c => c.CommunityId == communityid && c.UserId == userid);
            return result ;
        }
    }
}