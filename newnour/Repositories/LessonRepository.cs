using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class LessonRepository:GenericRepository<Lesson>
    {
        public LessonRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<Lesson>> AllWithNavigationEntity(){
            var data = await _context.Lessons.Include(l => l.course).ToListAsync();
            return data;
        }

        public async Task<List<Lesson>> LessonsForCourse(Guid courseid){
            var data = await _context.Lessons.Where(l => l.CourseId == courseid).Include(l => l.course).ToListAsync();
            return data;
        }
    }
}