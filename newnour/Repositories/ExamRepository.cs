using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;
using newnour.Models.Requests;

namespace newnour.Repositories
{
    public class ExamRepository:GenericRepository<Exam>
    {
        public ExamRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public  async Task<List<Exam>> GetAllWithNavigations(){
            var data = await _context.Exams.Include(e => e.CourseOffering).ThenInclude(co => co.Course).Where(e=>e.isDeleted==false).ToListAsync();
            return data;
        }

        public async Task<List<Exam>> GetExamsForCourseOffering(Guid courseofferId){
            var data = await _context.Exams.Where(e => e.CourseOfferingId == courseofferId).ToListAsync();
            return data;
        }
    }
}