using newnour.Models;
using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;
namespace newnour.Repositories
{
    public class SemesterRepository:GenericRepository<Semester>
    {
        public SemesterRepository(ApplicationDbContext dbContext):base(dbContext){

        }

       
    }
}