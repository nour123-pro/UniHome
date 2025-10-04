using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class StudentRepository:GenericRepository<Student>
    {
        public StudentRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<IEnumerable<Student>> GetStudentsWithNavigationEntities(){
            var Result= await _context.Students.Include(s => s.Advisor).Include(s => s.department).Include(s => s.program).Include(s=>s.user).ToListAsync();
            return Result;
        }


        public async Task AddNewStudentWithoutProgram(User user){
            Student? student = new Student
            {
                UserId = user.Id,

            };
             _context.Students.Add(student);
            await _context.SaveChangesAsync();
        }


        public async Task<Student> getstudentbyuserid(Guid userid){
            var student = await _context.Students.FirstOrDefaultAsync(s => s.UserId == userid && s.isDeleted == false);
            return student;
        }
    }
}