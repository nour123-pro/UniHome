using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class AdvisorRepository : GenericRepository<Advisor>
    {
        public AdvisorRepository(ApplicationDbContext applicationDbContext) : base(applicationDbContext)
        {
        }

        public async Task<List<Advisor>> GetAllWithNavigationEntities(){
            var data = await _context.Advisors.Include(a => a.user).Include(a=>a.department).Where(a => a.isDeleted == false).ToListAsync();
            return data;

        }

        public async Task<List<Advisor>> GetAllAdvisorsForDepartment(Guid departmentId){
            var data = await _context.Advisors.Where(a => a.DepartmentId == departmentId).ToListAsync();
            return data;
        }
    }
}