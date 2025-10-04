using System.ComponentModel;
using Microsoft.AspNetCore.JsonPatch.Internal;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query.Internal;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class CourseRepository:GenericRepository<Course>
    {
        public CourseRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<Course> > GetCoursesByProgramId(Guid Id){
            List<Course> courses = await _context.Courses.Where(c => c.ProgramId == Id).ToListAsync();
            return courses;
        }

        public async Task<List<Course>> GetAllWithNavigationEntities(){
            //var data = await _context.Courses.Include(c => c.program).Include(c => c.department).Where(c=>c.isDeleted==false).Include(c=>c.tutor).ThenInclude(t=>t.user).ToListAsync();
           var data = await _context.Courses.Include(c => c.program).Include(c => c.department).Where(c=>c.isDeleted==false).ToListAsync();
            return data;
        }

        public async Task<List<Course>> GetCourseLesssons(Guid courseid){
            var data = await _context.Courses.Include(c => c.Lessons).ToListAsync();
            return data;
        }
       public async Task<Course> GetCourseWithNavigationsEntity(Guid courseid){
            var course = await _context.Courses.Where(c => c.CourseId == courseid).Include(c => c.program).ThenInclude(p => p.department).FirstOrDefaultAsync();
            return course;
        }
        

    }
}