using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class CourseOfferingRepository:GenericRepository<CourseOffering>
    {
        public CourseOfferingRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<CourseOffering>> GetAllWithNavigationsEntity(){
            var data = await _context.CourseOfferings.Include(c => c.Course).Include(c => c.Semester).Where(c => c.isDeleted == false).ToListAsync();
            return data;
        }
    }
}