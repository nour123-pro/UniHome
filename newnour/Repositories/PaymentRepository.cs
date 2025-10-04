using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class PaymentRepository:GenericRepository<Student>
    {
        public PaymentRepository(ApplicationDbContext dbContext):base(dbContext){

        }
    }
}