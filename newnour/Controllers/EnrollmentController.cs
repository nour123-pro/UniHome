using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Enrollment")]
    public class EnrollmentController:ControllerBase
    {
        private readonly EnrollmentRepository _enrollmentrepo;
        private readonly CourseOfferingRepository _courseofferingrepo;
        private readonly StudentRepository _studentrepo;
        public EnrollmentController(EnrollmentRepository enrollmentRepository,CourseOfferingRepository courseOfferingRepository,StudentRepository studentRepository){
            _enrollmentrepo = enrollmentRepository;
            _courseofferingrepo = courseOfferingRepository;
            _studentrepo = studentRepository;
        }

        [HttpGet("GetAllEnrollments")]
        public async Task<IActionResult> GetAllEnrolllments(){
            var datafetched = await _enrollmentrepo.GetAllWithNavigationEntities();
            return Ok(new { data = datafetched });
        }

        [HttpPost("SaveEnrollment")]
        public async Task<IActionResult> SaveEnrollment([FromBody] SaveEnrollmentRequest saveEnrollmentRequest ){
             if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(saveEnrollmentRequest.Id==null){
                var courseoffered = await _courseofferingrepo.GetByIdAsync(Guid.Parse(saveEnrollmentRequest.CourseOfferingId));
                if(courseoffered==null || courseoffered.isDeleted==true){
                    return NotFound(new { message = "Course CourseOffering is not found in database" });
                }
                var student = await _studentrepo.GetByIdAsync(Guid.Parse(saveEnrollmentRequest.StudentId));
                if(student==null||student.isDeleted==true){
                    return NotFound(new { message = "Student is not found in database" });
                }

                Enrollment enrollment = new Enrollment
                {
                    CourseOfferingId = Guid.Parse(saveEnrollmentRequest.CourseOfferingId),
                    StudentId = Guid.Parse(saveEnrollmentRequest.StudentId),


                };
                await _enrollmentrepo.AddAsync(enrollment);
                return Ok(new { message = "Enrollment Successfully Added" });
            }else{
                var courseoffered = await _courseofferingrepo.GetByIdAsync(Guid.Parse(saveEnrollmentRequest.CourseOfferingId));
                if(courseoffered==null || courseoffered.isDeleted==true){
                    return NotFound(new { message = "Course CourseOffering is not found in database" });
                }
                var student = await _studentrepo.GetByIdAsync(Guid.Parse(saveEnrollmentRequest.StudentId));
                if(student==null||student.isDeleted==true){
                    return NotFound(new { message = "Student is not found in database" });
                }

                var enrollment = await  _enrollmentrepo.GetByIdAsync(Guid.Parse(saveEnrollmentRequest.Id));
                if(enrollment==null || enrollment.isDeleted==true){
                    return NotFound(new { message = "Enrollment Not found in database" });
                }
                enrollment.CourseOfferingId = Guid.Parse(saveEnrollmentRequest.CourseOfferingId);
                 return Ok(new { message = "Enrollment Successfully Added" });
            }
        }

    
        [HttpPost("DeleteEnrollment")]
        public async Task<IActionResult> DeleteEnrollment([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            try
            {
                 var enrollment = await _enrollmentrepo.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            if(enrollment==null || enrollment.isDeleted==true){
                return NotFound(new { message = "Enrollment not found in database" });
            }
            enrollment.isDeleted = true;
            await _enrollmentrepo.UpdateAsync(enrollment);
            return Ok(new { message = "Enrollment Deleted Successfully" });
            }
            catch (Exception error)
            {
                return BadRequest(new{message=error});

        }
           
        }
    
    
    
        [HttpPost("EnrollmentsForStudent")]
        public async Task<IActionResult> GetEnrollmentsForUser([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            
           if( !Guid.TryParse(deleteRequest.Id,out Guid studentId)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var studentselected = await _studentrepo.GetByIdAsync(studentId);
            if(studentselected==null || studentselected.isDeleted==true){
                return NotFound(new { message = "Invalid Request" });
            }
            var data = await _enrollmentrepo.GetCoursesForStudentByStudentId(studentId);
            return Ok(new { data = data });
        }
    
    }
}