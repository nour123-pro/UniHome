using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using newnour.Repositories;
using newnour.Models.Requests;
using newnour.Models;

using System.Text.Json;
using System.Text.Json;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc.NewtonsoftJson;
namespace newnour.Controllers

{
    [ApiController]
    [Route("api/Tutor")]
    public class TutorController:ControllerBase
    {
        private readonly TutorRepository _tutorRepository;
        private readonly TutorCourseLinkRepository _tutorCourseRepos;
        private readonly UserManager<User> _userManager;
        private readonly UserRepository _userepo;
        private readonly StudentRepository _studentrepo;

        public TutorController(TutorRepository tutorRepository,TutorCourseLinkRepository tutorCourseLinkRepository,UserManager<User> userManager,UserRepository userRepository,StudentRepository studentRepository){
            _tutorRepository = tutorRepository;
            _tutorCourseRepos = tutorCourseLinkRepository;
            _userManager = userManager;
            _userepo = userRepository;
            _studentrepo = studentRepository;
        }

        [HttpGet("GetAllTutors")]
        public async Task<IActionResult> GetAllTutors(){
            var data = await _tutorRepository.GetAllWithNavigationEntities();
            return Ok(new { data = data });
        }

        [HttpPost("SaveTutor")]
        public async Task<IActionResult> SaveTutor([FromBody] SaveTutorRequest saveTutorRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(saveTutorRequest.TID==null){
                if (saveTutorRequest.Languages == null || saveTutorRequest.Languages.Length == 0)
    return BadRequest(new { message = "Languages are required" });

if (saveTutorRequest.LevelsOfTeaching == null || saveTutorRequest.LevelsOfTeaching.Length == 0)
    return BadRequest(new { message = "LevelsOfTeaching are required" });

if (saveTutorRequest.CIDs == null || saveTutorRequest.CIDs.Length == 0)
    return BadRequest(new { message = "Courses (CIDs) are required" });

                if(!Guid.TryParse(saveTutorRequest.UID,out Guid userid)){
                    return BadRequest(new{message="Invalid Guid format"});
                }
                List<Languages> languagesteached = new List<Languages>();
                foreach ( string language in saveTutorRequest.Languages)
              {
                if(!Enum.TryParse<Languages>(language,true,out Languages parvlanguage)){
                        return BadRequest(new { message = "Invalid Enum format" });
                    }
                    languagesteached.Add(parvlanguage);
                }
                 List<Level> levelsteached = new List<Level>();
                foreach ( string level in saveTutorRequest.LevelsOfTeaching)
              {
                if(!Enum.TryParse<Level>(level,true,out Level levelteached)){
                        return BadRequest(new { message = "Invalid Enum format" });
                    }
                    levelsteached.Add(levelteached);
                }
                Guid idcreated = Guid.NewGuid();
                Tutor tutor = new Tutor
                {
                    TutorId = idcreated,
                    UserId = userid,
                    Languages = languagesteached,
                    LevelsOfTeaching = levelsteached,
                    LinkedinLink = saveTutorRequest.LinkedinLink,
                    PortfolioLink = saveTutorRequest.PortfolioLink,
                    // ProfileImage = saveTutorRequest.ProfileImage,
                    Biography = saveTutorRequest.Bio

                };

                await _tutorRepository.AddAsync(tutor);

                




                //handle logic of the courses 
                if (saveTutorRequest.CIDs != null && saveTutorRequest.CIDs.Length > 0)
{
    foreach (string courseid in saveTutorRequest.CIDs)
    {
        if (!Guid.TryParse(courseid, out Guid Courseid))
        {
            return BadRequest(new { message = "Invalid Guid format" });
        }
        if (idcreated == null)
        {
            return BadRequest(new { message = "Id created is null" });
        }

        TutorCourseLink tutorCourseLink = new TutorCourseLink
        {
            CourseId = Courseid,
            TutorId = idcreated
        };
                        Console.WriteLine("here i am " + tutorCourseLink);

                        await _tutorCourseRepos.AddAsync(tutorCourseLink);
    }
}

                
                return Ok(new { message = "Tutor Request Created Successfully" });
            }else{
return Ok(new{message="retunred empty"});
            }
            
        }

        [Authorize(Roles ="Admin")]
        [HttpPost("ApproveTutor")]
        public async Task<IActionResult> ApproveTutor([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid tutorid)){
                return BadRequest(new { message = "Guid invalid Format" });
            }
            var tutorselected = await _tutorRepository.GetByIdAsync(tutorid);
           
            if(tutorselected==null||tutorselected.isDeleted==true){
                return NotFound(new { message = "TID IS NOT VALID" });
            }

            if(tutorselected.isApproved==true){
                return Ok(new { message = "Created Succeeded", success = true });
            }
            tutorselected.isApproved = true;
            
            await _tutorRepository.UpdateAsync(tutorselected);
             var user = await _userManager.GetUserAsync(User);
             if(user==null){
                return BadRequest(new { message = "User is null" });
            }
            Console.WriteLine("tutor selected"+ tutorselected.TutorId);
            Console.WriteLine("user action  selected"+ user.Id);
            var result=await _tutorRepository.CreateNotificationPositive(true,tutorselected.UserId,user.Id);
            if(result==true){
                 return Ok(new { message = "Created Succeeded", success = true });
            }
            return BadRequest();

        }
     
         [Authorize(Roles ="Admin")]
         [HttpPost("TerminateTutor")]
        public async Task<IActionResult> TerminateTutor([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid tutorid)){
                return BadRequest(new { message = "Guid invalid Format" });
            }
            var tutorselected = await _tutorRepository.GetByIdAsync(tutorid);
            if(tutorselected==null||tutorselected.isDeleted==true){
                return NotFound(new { message = "TID IS NOT VALID" });
            }

            if(tutorselected.isApproved==false){
                return Ok(new { message = "Created Succeeded", success = true });
            }
            tutorselected.isApproved = false;
            await _tutorRepository.UpdateAsync(tutorselected);
            return Ok(new { message = "Created Succeeded", success = true });

        }

        [Authorize(Roles ="Admin")]
        [HttpPost("DeleteTutor")]
        public async Task<IActionResult> DeleteTutor([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid tutorid)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var selected = await _tutorRepository.GetByIdAsync(tutorid);
            if(selected==null||selected.isDeleted==true){
                return NotFound(new { message = "TID NOT FOUND IN DATABASE" });
            }
            selected.isDeleted = true;
            await _tutorRepository.UpdateAsync(selected);
            return Ok(new { message = "Succeefully Deleted Tutor", success = true });
        }


        [HttpPost("GetTutor")]
        public async Task<IActionResult> GetTutor([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new{message=ModelState});

            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid tutorId)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var selected = await _tutorRepository.GetTutorWithNavigationEntities(tutorId);
            if(selected==null||selected.isDeleted==true){
                return NotFound(new { message = "TID NOT FOUND IN DATABASE" });
            }
            return Ok(new{data=selected});

        }

       


       [HttpPost("TutorsForStudent")]
       public async Task<IActionResult> GetTutorsForStudent([FromBody] DeleteRequest deleteRequest){
        if(!ModelState.IsValid){
                return BadRequest();
        }

        if(!Guid.TryParse(deleteRequest.Id,out Guid userid)){
                return BadRequest(new { message = "Guid formate not VALID" });
        }

            var user = await _userepo.GetByIdAsync(userid);
            if(user==null||user.isDeleted==true||user.role!=Role.Student){
          return BadRequest(new { message = "ID NOT VALID" });
            }
            var Student = await _studentrepo.getstudentbyuserid(userid);
            if(Student==null||Student.isDeleted==true){
                return NotFound();
            }

            var Tutors = await _tutorRepository.GetTutorsForStudent(Student.StudentId);
            return Ok(new { data = Tutors });







        }
        


        

    }
}