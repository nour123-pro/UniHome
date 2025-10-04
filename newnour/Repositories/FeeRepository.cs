using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class FeeRepository:GenericRepository<Student>
    {
        public FeeRepository(ApplicationDbContext dbContext):base(dbContext){

        }
    }
}