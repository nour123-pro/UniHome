using System.ComponentModel;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion.Internal;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class TutorRepository:GenericRepository<Tutor>
    {
        public TutorRepository(ApplicationDbContext dbContext):base(dbContext){

        }
        public async Task<List<Tutor>> GetAllWithNavigationEntities(){
            var data = await _context.Tutors.Include(t => t.user).ToListAsync();
            return data;
        }

        public async Task<Tutor> GetTutorWithNavigationEntities(Guid tutorid){
            var selected = _context.Tutors.Include(t=>t.user).FirstOrDefault(c => c.TutorId == tutorid);
            return selected;
        }

        public async Task<Boolean> CreateNotificationPositive(bool ispositive,Guid tutorid,Guid userid){
            Notification notification;
            if(ispositive==true){
notification = new Notification
            {
                UserIdToNotify = tutorid,
                UserId = userid,
                NotificationTitle = "Congrats",
                NotificationNotes = "You are validate as our Website Tutor",
                NotificationColor = "blue",
            };
            }else{
                notification = new Notification
            {
                UserIdToNotify = tutorid,
                UserId = userid,
                NotificationTitle = "Failed",
                NotificationNotes = "You didnot validate as our Website Tutor",
                NotificationColor = "red",
            };
            }
            
            await _context.Notifications.AddAsync(notification);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<Tutor>> GetTutorsForStudent(Guid studentid){
            var Enrollments = await _context.Enrollments.Where(e => e.StudentId == studentid).Include(e=>e.courseOffering).ThenInclude(c=>c.Course).ToListAsync();
            var enrolledCourseIds = Enrollments
    .Select(e => e.courseOffering.Course.CourseId)
    .Distinct()
    .ToList();

           var tutorCourses = await _context.TutorCourseLinks
    .Where(c => enrolledCourseIds.Contains(c.CourseId))
    .ToListAsync();

    var tutorIds = tutorCourses
    .Select(tc => tc.TutorId)
    .Distinct()
    .ToList();

// Step 2: Query Tutors with those IDs
var tutors = await _context.Tutors
    .Where(t => tutorIds.Contains(t.TutorId))
    .ToListAsync();

            return tutors;


        }
    }
}