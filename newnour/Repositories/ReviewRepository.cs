using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class ReviewRepository:GenericRepository<Review>
    {
        public ReviewRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<Review>> GetReviewsWithNavigationEntities(){
            var data = await _context.Reviews.Include(r => r.student).ThenInclude(s=>s.user).Include(l=>l.course).ToListAsync();
            return data;
        }


        public async Task<List<Review>> GetReviewsForCourseById(Guid courseid){
            var data = await _context.Reviews.Where(r => r.CourseId == courseid).Include(r => r.student).ThenInclude(s => s.user).Include(l => l.course).ToListAsync();
            return data;
        }
    }
}