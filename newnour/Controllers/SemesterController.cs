using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Semester")]
    public class SemesterController : ControllerBase
    {
        private readonly SemesterRepository _semesterRepository;
        public SemesterController(SemesterRepository semesterRepository)
        {
            _semesterRepository = semesterRepository;
        }

        [HttpGet("AllSemesters")]
        public async Task<IActionResult> GetAllSemesters()
        {
            var datafetched = await _semesterRepository.GetAllAysc();
            var datafiltered = datafetched.Where(d => d.isDeleted == false);
            return Ok(new { data = datafiltered});
        }

        [HttpPost("SaveSemester")]
        public async Task<IActionResult> SaveSemester([FromBody] SaveSemesterRequest saveSemesterRequest)
        {
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var semestertype=SemesterType.Fall;
            if(saveSemesterRequest.SemesterType=="Fall"){
                semestertype = SemesterType.Fall;
            }else if(saveSemesterRequest.SemesterType=="Spring"){
semestertype = SemesterType.Spring;
            }else{
                semestertype = SemesterType.Summer;
            }

            if(saveSemesterRequest.SemesterId==null){
                Semester semester = new Semester
                {
                    SemesterType = semestertype,
                    SemesterName=saveSemesterRequest.SemesterName,
                    StartingDate=DateTime.Parse(saveSemesterRequest.StartingDate),
                    EndingDate=DateTime.Parse(saveSemesterRequest.EndingDate)
                    
                };
                await _semesterRepository.AddAsync(semester);
                return Ok(new { message = "Successfully Saved" });
            }else{

                var semester = await _semesterRepository.GetByIdAsync(Guid.Parse(saveSemesterRequest.SemesterId));
                var semestertype2=SemesterType.Fall;
            if(saveSemesterRequest.SemesterType=="Fall"){
                semestertype2 = SemesterType.Fall;
            }else if(saveSemesterRequest.SemesterType=="Spring"){
semestertype2 = SemesterType.Spring;
            }else{
                semestertype2 = SemesterType.Summer;
            }

                semester.SemesterType = semestertype2;
                semester.SemesterName = saveSemesterRequest.SemesterName;
                semester.StartingDate = DateTime.Parse(saveSemesterRequest.StartingDate);
                semester.EndingDate = DateTime.Parse(saveSemesterRequest.EndingDate);
                await _semesterRepository.UpdateAsync(semester);
                return Ok(new { message = "Successfully Saved" });
            }
             
        }





     [HttpPost("DeleteSemester")]
     public async Task<IActionResult> DeleteSemester([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var semester=await _semesterRepository.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            if(semester==null || semester.isDeleted==true){
                return BadRequest(new { message = "Semester not found in database" });
            }
            semester.isDeleted = true;
            await _semesterRepository.UpdateAsync(semester);
            return Ok(new { message = "Semester Deleted Successfully" });

        }


    }
}