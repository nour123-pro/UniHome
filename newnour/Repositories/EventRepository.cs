using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class EventRepository:GenericRepository<Event>
    {
        public EventRepository(ApplicationDbContext dbContext):base(dbContext){}


        public async Task<List<Event>> GetUserEvents(Guid userid){
            var data = await _context.Events.Where(e => e.UserId == userid).Include(e => e.user).ToListAsync();
            return data;
        }
    }


}