using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class ProgramRepository:GenericRepository<newnour.Models.Program>
    {
        public ProgramRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<newnour.Models.Program>> GetAllWithNavigations(){
            var data = await _context.Programs.Include(p => p.department).Where(p=>p.isDeleted==false).ToListAsync();
            return data;
        }
    }
}