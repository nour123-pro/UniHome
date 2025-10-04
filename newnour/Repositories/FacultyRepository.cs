using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class FacultyRepository:GenericRepository<Faculty>
    {
        public FacultyRepository(ApplicationDbContext dbContext):base(dbContext){

        }

       
    }
}