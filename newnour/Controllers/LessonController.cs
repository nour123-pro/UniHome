using Microsoft.AspNetCore.Mvc;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Lesson")]
    public class LessonController:ControllerBase
    {
        private readonly LessonRepository _lessonrepo;
        private readonly CourseRepository _courserepo;
        public LessonController(LessonRepository lessonRepository,CourseRepository courseRepository){
            _lessonrepo = lessonRepository;
            _courserepo = courseRepository;
        }


        [HttpGet("AllLessons")]
        public async Task<IActionResult> AllLessons(){
            var data = await _lessonrepo.AllWithNavigationEntity();
            return Ok(new { data = data });
        }

        [HttpPost("LessonsForCourse")]
        public async Task<IActionResult> LessonsForCourse([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new{message=ModelState});
            }

            if(!Guid.TryParse(deleteRequest.Id,out Guid courseid)){
                return BadRequest();
            }
            var course = await _courserepo.GetByIdAsync(courseid);
            if(course==null||course.isDeleted==true){
                return NotFound();
            }
            var data = await _lessonrepo.LessonsForCourse(courseid);
            return Ok(new { data = data });


        }

    }
}