using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using Microsoft.Identity.Client;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
namespace newnour.Controllers
{
    
    [ApiController]
    [Route("api/Course")]
    public class CourseController:ControllerBase
    {
        private readonly CourseRepository _courseRepository;
        private readonly ProgramRepository _programRepository;
        private readonly DepartmentRepository _departmentRepository;
        private readonly StudentRepository _studentRepository;
        private readonly EnrollmentRepository _enrollmentRepository;
        private readonly TutorRepository _tutorRepository;

        public CourseController(CourseRepository courseRepository,ProgramRepository programRepository,DepartmentRepository departmentRepository,StudentRepository studentRepository,EnrollmentRepository enrollmentRepository){
            _courseRepository = courseRepository;
            _programRepository = programRepository;
            _studentRepository = studentRepository;
            _departmentRepository = departmentRepository;
            _enrollmentRepository = enrollmentRepository;
        }
        [HttpGet("AllCourses")]
        public async Task<IActionResult> GetAllCourses(){
            var datasent = await _courseRepository.GetAllWithNavigationEntities();
            return Ok(new { message = "Fetched Successfully", data = datasent });
        }
        [Authorize(Policy = "AdminOnly")]
        [HttpGet("CoursesByProgramId")]
        public async Task<IActionResult> GetCoursesByProgramId([FromBody] GetRequest getRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var selectedprogram = await _programRepository.GetByIdAsync(Guid.Parse(getRequest.Id));
            if(selectedprogram==null||selectedprogram.isDeleted==true){
                return NotFound(new { message = "Program Selected not found in database" });
            }

            var datasent = await _courseRepository.GetCoursesByProgramId(Guid.Parse(getRequest.Id));
             
            return Ok(new { message = "Fetched Successfully", data = datasent });
        }

        [HttpPost("GetCourseById")]
        public async Task<IActionResult> GetCourseById([FromBody] GetRequest getRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var selectedentity = await _courseRepository.GetCourseWithNavigationsEntity(Guid.Parse(getRequest.Id));
            if(selectedentity==null||selectedentity.isDeleted==true){
                return NotFound(new { message = "Course not found in database" });
            }
            return Ok(new { message = "Fetched Successfully", data = selectedentity });

        }

        [Authorize(Roles ="Admin")]
        [HttpPost("SaveCourse")]
        public async Task<IActionResult> SaveCourse([FromBody] SaveCourseRequest saveCourseRequest){

             var userName = User.Identity?.Name;  // Should not be null if token is valid
    if (userName == null)
    {
        return Unauthorized("User not authenticated");
    }
            Console.WriteLine("nout here: " + JsonSerializer.Serialize(saveCourseRequest));
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
              if (!Guid.TryParse(saveCourseRequest.DepartmentId, out var departmentId))
        return BadRequest(new { message = "Invalid DepartmentId format." });
         Console.WriteLine("nout here dep" + departmentId);
             if (!Guid.TryParse(saveCourseRequest.ProgramId, out var programId))
        return BadRequest(new { message = "Invalid ProgramId format." });
            Console.WriteLine("nout here dep" + programId);
            try
            {
                 var dep = await _departmentRepository.GetByIdAsync(departmentId);
            }
            catch (Exception error)
            {

                 return StatusCode(500, new 
    { 
        message = error.Message,
        stackTrace =error.StackTrace
    });
            }
           
            //Console.WriteLine("nout here dep" + dep);
           // if(dep==null || dep.isDeleted==true){
             //   return NotFound(new { message = "Department not found in Database" });
            //}
            var program=await _programRepository.GetByIdAsync(programId);
            Console.WriteLine("nout here program" + program);
            if(program==null||program.isDeleted==true){
                return NotFound(new { message = "Program not found in database" });
            }
            Console.WriteLine("nout here" + saveCourseRequest);
            Tutor tutorselected=null;
            if(saveCourseRequest.TutorId!=null ){
                if(!Guid.TryParse(saveCourseRequest.TutorId,out Guid tutorid)){
                    return BadRequest();
                }
                tutorselected=await _tutorRepository.GetByIdAsync(tutorid);
                if(tutorselected==null || tutorselected.isDeleted==true){
                    return NotFound();
                }
            }
            if(string.IsNullOrEmpty(saveCourseRequest.Id)){
                try
                {
                    Course course = new Course
            {
                CourseName = saveCourseRequest.Name,
                CourseCode = saveCourseRequest.Code,
                Credits =  int.TryParse(saveCourseRequest.CreditNumber, out var credits) ? credits : 0,
                ProgramId = Guid.Parse(saveCourseRequest.ProgramId),
                DepartmentId = Guid.Parse(saveCourseRequest.DepartmentId),
                Title = saveCourseRequest.Title,
        };
        if(tutorselected!=null){
                        //course.TutorId = tutorselected.TutorId;
                    }
                    if(saveCourseRequest.level!=null){
                        if(!Enum.TryParse<Level>(saveCourseRequest.level,false,out Level levelselected)){
                            return BadRequest();
                        }
                        course.level = levelselected;

                    }
                
                 Console.WriteLine("nout here" + course);
                await _courseRepository.AddAsync(course);
               }
                catch (Exception error)
                {
                    return BadRequest(new { message = error });

                }
         return Ok(new { message = "Course Saved Successfully" });
               
            }
            else{
                var course = await _courseRepository.GetByIdAsync(Guid.Parse(saveCourseRequest.Id));
                if(course==null||course.isDeleted==true){
                    return NotFound(new { message = "Course not found in database" });
                }
                course.CourseCode = saveCourseRequest.Code;
                course.CourseName = saveCourseRequest.Name;
                course.Credits = int.TryParse(saveCourseRequest.CreditNumber, out var credits) ? credits : 0;
                course.DepartmentId = Guid.Parse(saveCourseRequest.DepartmentId);
                course.ProgramId = Guid.Parse(saveCourseRequest.ProgramId);
                course.Title = saveCourseRequest.Title;

                await _courseRepository.UpdateAsync(course);
                return Ok(new { message = "Course Saved Successfully" });
            }

          
        }

[Authorize]
[HttpPost("DeleteCourse")]
    public async Task<IActionResult> DeleteCourse([FromBody] newnour.Models.Requests.DeleteRequest deleteRequest){
       if(!ModelState.IsValid){
            return BadRequest(new { message = ModelState });
        }
            var course = await _courseRepository.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            if(course==null){
                return NotFound(new { message = "Course Not Found in database" });
            }
            course.isDeleted = true;
            await _courseRepository.UpdateAsync(course);
            return Ok(new{message="Course Deleted Successfully"});
    }

     [HttpPost("GetCoursesForStudent")]
    public  async Task<IActionResult> GetCourseForStudent([FromBody] GetRequest getRequest ){
     if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }

            var studentselected = await _studentRepository.GetByIdAsync(Guid.Parse(getRequest.Id));
            if(studentselected==null|| studentselected.isDeleted==true){
                return NotFound(new { message = "Student Selected Not Found In Database" });
            }
            var result =await  _enrollmentRepository.GetCoursesForStudentByStudentId(Guid.Parse(getRequest.Id));
            return Ok(new { data = result });



        }

    [HttpPost("GetCoursesBySemester")]
    public async Task<IActionResult> GetCoursesForStudentBySemester([FromBody] CoursesRequestbySemester coursesRequestbySemester){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var result = await _enrollmentRepository.GetCoursesForStudentBySemester(Guid.Parse(coursesRequestbySemester.StudentId), Guid.Parse(coursesRequestbySemester.SemesterId));
            return Ok(new { data = result });
        }    


        

    }

   

    
}