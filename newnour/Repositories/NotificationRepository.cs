using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class NotificationRepository:GenericRepository<Notification>
    {
        public NotificationRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<Notification>> GetALLNotifications(){
            var data = await _context.Notifications.Include(n => n.user).Include(n => n.userToNotify).ToListAsync();
            return data;
        }


        public async Task<List<Notification>> GetNotificationsForUser(Guid userid){
            var data = await _context.Notifications.Where(e => e.UserIdToNotify == userid).Include(e => e.user).Include(e => e.userToNotify).ToListAsync();
            return data;
        }
    }
}