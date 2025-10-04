using Microsoft.AspNetCore.Mvc;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using newnour.Models.Requests;
using newnour.Models;
using newnour.Repositories;
using Microsoft.AspNetCore.Authorization;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/student")]
    public class StudentController : ControllerBase
    {

        private readonly StudentRepository _studentRepository;
        private readonly ProgramRepository _programRepository;
        private readonly DepartmentRepository _departmentRepository;
        private readonly UserRepository _userrepo;
        public StudentController(StudentRepository studentRepository,UserRepository userRepository,ProgramRepository programRepository,DepartmentRepository departmentRepository){
            _studentRepository = studentRepository;
            _userrepo = userRepository;
            _departmentRepository = departmentRepository;
            _programRepository = programRepository;
        }

        [HttpGet("GetAllStudents")]
        public async Task<IActionResult> GetAllStudents(){
            var data = await _studentRepository.GetStudentsWithNavigationEntities();
            var filtered = data.Where(s => s.isDeleted == false);
            return Ok(new { data = filtered });
        }

        [HttpPost("SaveStudent")]
        public async Task<IActionResult> SaveStudent([FromBody] StudentSaveRequest studentSaveRequest ){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(studentSaveRequest.Id!=null){
                var element = await _studentRepository.GetByIdAsync(Guid.Parse(studentSaveRequest.Id));
                if(element==null || element.isDeleted==true){
                    return NotFound(new { message = "Student Data not found in database" });
                }
                newnour.Models.Program program = await _programRepository.GetByIdAsync(Guid.Parse(studentSaveRequest.ProgramId));
                if(program==null || program.isDeleted==true){
                    return NotFound(new { message = "Program Selected Invalid" });
                }
                

                
                //element.AdvisorId = Guid.TryParse(studentSaveRequest.AdvisorId,o);
                var user = await _userrepo.GetByIdAsync(Guid.Parse(studentSaveRequest.UserId));
                if(user==null){
                return NotFound(new { message = "User not found" });
                }
                user.FirstName = studentSaveRequest.FirstName;
    user.LastName = studentSaveRequest.LastName;
    user.DateOfBirth = DateOnly.Parse(studentSaveRequest.DateOfBirth);
    user.gender = Gender.Female;
    user.PhoneNumber = studentSaveRequest.PhoneNumber;
                await _userrepo.SaveChangesAsync2();
                element.ProgramId = Guid.Parse(studentSaveRequest.ProgramId);
    element.DepartmentId = program.DepartmentId;

                await _studentRepository.UpdateAsync(element);
                return Ok(new { message = "User Created Successfully" });



            }else{

                var emailGenerated = studentSaveRequest.FirstName + "123@gmail.com";
                User user = new User
{
   
    UserName = emailGenerated,
    Email = emailGenerated,
    FirstName = studentSaveRequest.FirstName,
    LastName = studentSaveRequest.LastName,
    DateOfBirth = DateOnly.Parse(studentSaveRequest.DateOfBirth),
    gender = Gender.Female,
    PhoneNumber = studentSaveRequest.PhoneNumber,
    CreatedAt = DateTime.UtcNow,
   
};
await _userrepo.AddAsync(user);
await _userrepo.SaveChangesAsync2();
Guid? advisorId = null;
if (!string.IsNullOrEmpty(studentSaveRequest.AdvisorId) && Guid.TryParse(studentSaveRequest.AdvisorId, out var parsedAdvisorId))
{
    advisorId = parsedAdvisorId;
}
  newnour.Models.Program program = await _programRepository.GetByIdAsync(Guid.Parse(studentSaveRequest.ProgramId));
                if(program==null || program.isDeleted==true){
                    return NotFound(new { message = "Program Selected Invalid" });
                }
                

Student? student = new Student
{

   
    UserId = user.Id,
    CreatedAt = DateTime.UtcNow,
    StudentId = Guid.NewGuid(),
    //Id = user.Id, // Link to identity user
    
    ProgramId = Guid.Parse(studentSaveRequest.ProgramId),
    DepartmentId = program.DepartmentId,
    //AdvisorId = advisorId,
    // CreatedAt = DateTime.UtcNow,
};

await _studentRepository.AddAsync(student);
return Ok(new { message = "Successfully Saved Student Data" });








            }

        }
    
    
       [HttpPost("DeleteStudent")]
       public async Task<IActionResult> DeleteStudent([FromBody] DeleteRequest deleteRequest)
       {
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var element = await _studentRepository.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            if(element==null ||element.isDeleted==true){
                return NotFound(new { message = "Student not found in database" });
            }
            element.isDeleted = true;
            await _studentRepository.UpdateAsync(element);
            return Ok(new { message = "Student Deleted Succeeded" });

        }
    
      
      [HttpPost("GetStudentById")]
      public async Task<IActionResult> GetStudentByItsUserId([FromBody] DeleteRequest deleteRequest){
        if(!ModelState.IsValid){
                return BadRequest();
            }

            if(!Guid.TryParse(deleteRequest.Id,out Guid userid)){
                return BadRequest(new { message = "Invalid Guid format" });
            }
            var user = await _userrepo.GetByIdAsync(userid);
            if(user==null || user.isDeleted==true){
                return NotFound();
            }
            var student = await _studentRepository.getstudentbyuserid(userid);
            if(student==null){
                return NotFound();
            }
            return Ok(new { data = student });
        }
    
    }
}