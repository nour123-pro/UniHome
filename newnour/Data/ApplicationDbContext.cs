using System.Collections.Concurrent;
using AutoMapper.Features;
using Azure.Storage.Blobs.Models;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using newnour.Models;



namespace newnour.Data
{
    public class ApplicationDbContext : IdentityDbContext<User, IdentityRole<Guid>, Guid>
    {


        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }
        public DbSet<User> Users { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Course> Courses { get; set; }
        public DbSet<CourseOffering> CourseOfferings { get; set; }
        public DbSet<Department> Departments { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }
        public DbSet<Exam> Exams { get; set; }
        public DbSet<ExamResult> ExamResults { get; set; }
        public DbSet<Faculty> Faculties { get; set; }
        public DbSet<Fee> Fees { get; set; }
        public DbSet<Instructor> Instructors { get; set; }
        public DbSet<Payment> Payments { get; set; }
        public DbSet<newnour.Models.Program> Programs { get; set; }
        public DbSet<Semester> Semesters { get; set; }
        public DbSet<DateAndTime> DateAndTimes { get; set; }
        public DbSet<Advisor> Advisors { get; set; }
        public DbSet<Tutor> Tutors{ get; set; }
        public DbSet<Lesson> Lessons{ get; set; }
        public DbSet<Event> Events{ get; set; }
        public DbSet<TutorCourseLink> TutorCourseLinks{ get; set; }
        public DbSet<Notification> Notifications{ get; set; }
        public DbSet<Review> Reviews{ get; set; }
        public DbSet<ChatMessage> ChatMessages{ get; set; }

        public DbSet<Community> Communities{ get; set; }
        public DbSet<Topic> Topics{ get; set; }
        public DbSet<UserCommunityLink> UserCommunityLinks{ get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CourseOffering>()
                .HasMany(co => co.Schedule)
                .WithOne(s => s.courseOffering)
                .HasForeignKey(s => s.CourseOfferingId)
                .OnDelete(DeleteBehavior.Cascade);


            modelBuilder.Entity<Notification>()
        .HasOne(n => n.user)
        .WithMany()
        .HasForeignKey(n => n.UserId)
        .OnDelete(DeleteBehavior.Restrict);

    modelBuilder.Entity<Notification>()
        .HasOne(n => n.userToNotify)
        .WithMany()
        .HasForeignKey(n => n.UserIdToNotify)
        .OnDelete(DeleteBehavior.Restrict);     
         

        }

    }
    
}