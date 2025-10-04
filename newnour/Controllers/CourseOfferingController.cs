using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers

{
    [ApiController]
    [Route("api/CourseOffering")]
    public class CourseOfferingController:ControllerBase
    {
        private readonly CourseOfferingRepository _courseOfferingRepository;
        private readonly CourseRepository _courserepository;
        private readonly SemesterRepository _semesterrepository;
        private readonly DateAndTimeRepository _dateandtimerepo;
        public CourseOfferingController(CourseOfferingRepository courseOfferingRepository,CourseRepository courseRepository,SemesterRepository semesterRepository,DateAndTimeRepository dateAndTimeRepository){
            _courseOfferingRepository = courseOfferingRepository;
            _courserepository = courseRepository;
            _semesterrepository = semesterRepository;
            _dateandtimerepo = dateAndTimeRepository;
        }
        [HttpGet("GetAllCourseOffering")]
        public async Task<IActionResult> GetAllCoursesOffering(){
            var data = await _courseOfferingRepository.GetAllWithNavigationsEntity();
           
            return Ok(new { data = data });
        }


        [HttpPost("SaveCourseOffering")]
       public async  Task<IActionResult> SaveCourseOffering([FromBody] CourseOfferSavingRequest courseOfferSavingRequest ){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
         if(courseOfferSavingRequest.Id==null){
                var courseselected = await _courserepository.GetByIdAsync(Guid.Parse(courseOfferSavingRequest.CourseId));
                if(courseselected==null || courseselected.isDeleted==true){
                    return NotFound(new { message = "Course Selected Not found in Database" });
                }
                var semesterselected = await _semesterrepository.GetByIdAsync(Guid.Parse(courseOfferSavingRequest.SemesterId));
                if(semesterselected==null || semesterselected.isDeleted==true){
                     return NotFound(new { message = "Semester Selected Not found in Database" });
                }
                List<DateAndTime> data = new List<DateAndTime>([]);
                Console.WriteLine("helloeeeeeeeeeeeeeee"+ courseOfferSavingRequest.Schedule);
                foreach (SchduleRequest item in courseOfferSavingRequest.Schedule)
                {
                                      DayOfWeek day;
if (!Enum.TryParse<DayOfWeek>(item.day, true, out day))
{
    day = DayOfWeek.Monday; // fallback default
}
    if (!TimeOnly.TryParse(item.startTime, out var startTime))
{
    throw new ArgumentException("Start time is missing or invalid.");
}

if (!TimeOnly.TryParse(item.endTime, out var endTime))
{
    throw new ArgumentException("End time is missing or invalid.");
}

                    DateAndTime dateAndTime = new DateAndTime
                    {

                        Day = day,
                        EndTime =endTime,
                        StartTime =startTime
                    };
                  // await  _dateandtimerepo.AddAsync(dateAndTime);
                    data.Add(dateAndTime);
                }
                CourseOffering courseOffering = new CourseOffering
                {
                    CourseId = Guid.Parse(courseOfferSavingRequest.CourseId),
                    SemesterId = Guid.Parse(courseOfferSavingRequest.SemesterId),
                    Schedule = data,
                    Room = courseOfferSavingRequest.Room,
                    AcademicYear = courseOfferSavingRequest.AcademicYear
                };
                await _courseOfferingRepository.AddAsync(courseOffering);
                return Ok(new { message = "Course Offering Saved Successfully" });
            }else{
                var courseselected = await _courserepository.GetByIdAsync(Guid.Parse(courseOfferSavingRequest.CourseId));
                if(courseselected==null || courseselected.isDeleted==true){
                    return NotFound(new { message = "Course Selected Not found in Database" });
                }
                var semesterselected = await _semesterrepository.GetByIdAsync(Guid.Parse(courseOfferSavingRequest.SemesterId));
                if(semesterselected==null || semesterselected.isDeleted==true){
                     return NotFound(new { message = "Semester Selected Not found in Database" });
                }
                List<DateAndTime> data = new List<DateAndTime>([]);
                foreach (SchduleRequest item in courseOfferSavingRequest.Schedule)
                {
                    DayOfWeek day;
if (!Enum.TryParse<DayOfWeek>(item.day, true, out day))
{
    day = DayOfWeek.Monday; // fallback default
}
                    DateAndTime dateAndTime = new DateAndTime
                    {

                        Day = day,
                        EndTime = TimeOnly.Parse(item.endTime),
                        StartTime = TimeOnly.Parse(item.endTime)
                    };
                     //await  _dateandtimerepo.AddAsync(dateAndTime);
                    data.Add(dateAndTime);
                }
                var courseOffering = await _courseOfferingRepository.GetByIdAsync(Guid.Parse(courseOfferSavingRequest.Id));
                courseOffering.AcademicYear = courseOfferSavingRequest.AcademicYear;
                courseOffering.CourseId = Guid.Parse(courseOfferSavingRequest.CourseId);
                courseOffering.SemesterId = Guid.Parse(courseOfferSavingRequest.SemesterId);
                courseOffering.Schedule = data;
                courseOffering.Room=courseOfferSavingRequest.Room;
                await _courseOfferingRepository.UpdateAsync(courseOffering);
                return Ok(new { message = "Successfully Saved Course Offering" });

            }


        }


       [HttpPost("GetSchduleCourse")]
       public async Task<IActionResult> GetSchduleForCourse([FromBody] DeleteRequest deleteRequest){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var data = await _dateandtimerepo.GetSchduleForCourse(Guid.Parse(deleteRequest.Id));
            return Ok(new { data = data });

        }
    
    
    
    }
}