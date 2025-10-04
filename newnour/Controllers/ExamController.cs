using Azure.Storage.Blobs.Models;
using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Repositories;
using newnour.Models.Requests;
using System.Diagnostics.CodeAnalysis;
namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Exam")]
    public  class ExamController:ControllerBase
    {
        private readonly ExamRepository _examrepo;
        private readonly CourseOfferingRepository _courseofferingrepo;
        public  ExamController(ExamRepository examRepository,CourseOfferingRepository courseOfferingRepository){
            _examrepo = examRepository;
            _courseofferingrepo = courseOfferingRepository;
        }
        [HttpGet("AllExams")]
        public async  Task<IActionResult> GetAllExams(){
            var data = await _examrepo.GetAllWithNavigations();
            return Ok(new { data = data });

        }

        [HttpPost("SaveExam")]
        public async Task<IActionResult> SaveExam([FromBody] ExamSaveRequest examSaveRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(examSaveRequest.Id==null){
                var courseoffered = await _courseofferingrepo.GetByIdAsync(Guid.Parse(examSaveRequest.CourseOfferingId));
                if(courseoffered==null || courseoffered.isDeleted==true){
                    return NotFound(new { message = "Course Offered not found in database" });
                }
                Exam exam = new Exam
                {
                    CourseOfferingId = Guid.Parse(examSaveRequest.CourseOfferingId),
                    DurationMinutes = int.Parse(examSaveRequest.DurationMinutes),
                    examType = (ExamType)Enum.Parse(typeof(ExamType), examSaveRequest.examType),
                   ExamDate=DateTime.Parse(examSaveRequest.examDate),

                };
                await _examrepo.AddAsync(exam);
                return Ok(new { message = "Exam Created Successfully" });
            }else{
             var courseoffered = await _courseofferingrepo.GetByIdAsync(Guid.Parse(examSaveRequest.CourseOfferingId));
                if(courseoffered==null || courseoffered.isDeleted==true){
                    return NotFound(new { message = "Course Offered not found in database" });
                }
                var examselected = await _examrepo.GetByIdAsync(Guid.Parse(examSaveRequest.Id));
                if(examselected==null||examselected.isDeleted==true){
                    return NotFound(new { message = "Exam Selected not found in database" });
                }
                examselected.CourseOfferingId = Guid.Parse(examSaveRequest.CourseOfferingId);
                examselected.DurationMinutes = int.Parse(examSaveRequest.DurationMinutes);
                examselected.examType = (ExamType)Enum.Parse(typeof(ExamType), examSaveRequest.examType);
                examselected.ExamDate = DateTime.Parse(examSaveRequest.examDate);
                await _examrepo.UpdateAsync(examselected);
                return Ok(new { message = "Exam Saved Successfully" });
            }

        }

        [HttpPost("DeleteExam")]
        public async Task<IActionResult> DeleteExam([FromBody] DeleteRequest deleteRequest){
              if(!ModelState.IsValid){
                return BadRequest(new{message=ModelState});
            }
            var examselected = await _examrepo.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            examselected.isDeleted = true;
            await _examrepo.UpdateAsync(examselected);
            return Ok(new { message = "Deleted Exam Successfully" });



        }

        [HttpPost("GetExamsForCourseOffering")]
        public async Task<IActionResult> GetExamsForCourseOffering([FromBody] DeleteRequest deleteRequest){
            var courseofferingselected = await _courseofferingrepo.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            var data=await _examrepo.GetExamsForCourseOffering(Guid.Parse(deleteRequest.Id));
            return Ok(new { data = data });
        }
    }
}