using newnour.Models;
using System.ComponentModel;
using Microsoft.AspNetCore.JsonPatch.Internal;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query.Internal;
using newnour.Data;
using newnour.Models;
namespace newnour.Repositories
{
    public class DateAndTimeRepository:GenericRepository<DateAndTime>
    {
        public DateAndTimeRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        //Schedule for Specific course
        public async Task<List<DateAndTime>> GetSchduleForCourse(Guid courseofferingid){
            var data = await _context.DateAndTimes.Where(d => d.CourseOfferingId == courseofferingid).ToListAsync();
            return data;
        }

    }
}