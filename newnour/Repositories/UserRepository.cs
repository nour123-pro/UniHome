using newnour.Models;
using newnour.Data;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
namespace newnour.Repositories
{
    public class UserRepository:GenericRepository<User>
    {
         public UserRepository(ApplicationDbContext dbContext) : base(dbContext)
        {
        }

        public async Task SaveChangesAsync2(){
            await _context.SaveChangesAsync();
        }

        public async Task<User> GetAdmin(){
            var user = await _context.Users.FirstOrDefaultAsync(u => u.isDeleted == false && u.role == Role.Admin);
            return user;
        }
    }
}