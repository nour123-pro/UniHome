using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class ExamResultRepository:GenericRepository<Student>
    {
        public ExamResultRepository(ApplicationDbContext dbContext):base(dbContext){

        }
    }
}