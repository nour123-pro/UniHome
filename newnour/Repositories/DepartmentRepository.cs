using newnour.Data;
using newnour.Models;
using Microsoft.EntityFrameworkCore;

namespace newnour.Repositories
{
    public class DepartmentRepository:GenericRepository<Department>
    {
        public DepartmentRepository(ApplicationDbContext dbContext):base(dbContext){

        }

         public async Task<IEnumerable<Department>> GetAllWithFacultuties(){
            var data = await _context.Departments.Include(d => d.faculty).ToListAsync();
            return data;
        }
        public async Task<List<newnour.Models.Program>> GetProgramsForDepartment(Guid departmentid){
            var data = await _context.Programs.Where(p => p.DepartmentId == departmentid).ToListAsync();
            return data;
        }
    }
}