using System.Security.Cryptography;
using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class EnrollmentRepository:GenericRepository<Enrollment>
    {
        public EnrollmentRepository(ApplicationDbContext dbContext):base(dbContext){

        }
        public async  Task<List<Course>> GetCoursesForStudentByStudentId(Guid Id){
            List<Course> courses = await _context.Courses
                                                    .Where(c => _context.Enrollments.Any(e => e.courseOffering.CourseId == c.CourseId&& e.StudentId==Id)).Include(c=>c.program).Include(c=>c.department).ToListAsync();
                                                // .Where(c => _context.Enrollments.Any(e => e.courseOffering.CourseId == c.CourseId&& e.StudentId==Id)).Include(c=>c.tutor).ThenInclude(t=>t.user).Include(c=>c.program).Include(c=>c.department).ToListAsync();
            return courses;

        }

        public async Task<List<Course>> GetCoursesForStudentBySemester(Guid StudentId,Guid SemesterId){
            
                List<Course> courses = await _context.Courses
                                                 .Where(c => _context.Enrollments.Include(e=>e.courseOffering).Any(e => e.courseOffering.CourseId == c.CourseId&& e.StudentId==StudentId && e.courseOffering.SemesterId==SemesterId)).ToListAsync();
            return courses;
        }


        public async Task<List<Enrollment>> GetAllWithNavigationEntities(){
           var data=await _context.Enrollments.Include(e=>e.courseOffering).ThenInclude(co=>co.Course).Include(e=>e.courseOffering).ThenInclude(c=>c.Semester).Include(c=>c.student).ThenInclude(s=>s.user).Where(e=>e.isDeleted==false).ToListAsync();
            return data;
        }

    }
}