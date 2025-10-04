using Microsoft.AspNetCore.Mvc;

using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Advisor")]
    public class AdvisorController:ControllerBase
    {
        private readonly AdvisorRepository _advisorrepo;
        private readonly UserRepository _userrepo;
        private readonly DepartmentRepository _departmentrepo;
        public AdvisorController(AdvisorRepository advisorRepository,UserRepository userRepository,DepartmentRepository departmentRepository){
            _advisorrepo = advisorRepository;
            _userrepo = userRepository;
            _departmentrepo = departmentRepository;
        }
        [HttpGet("AllAdvisors")]
        public async Task<IActionResult> GetAllAdvisors(){
            var data = await _advisorrepo.GetAllWithNavigationEntities();
            return Ok(new { data = data });
        }

        [HttpPost("SaveAdvisor")]
        public async Task<IActionResult> SaveAdvisor([FromBody] AdvisorSaveRequest advisorSaveRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(advisorSaveRequest.Id==null){
                var userselected = await _userrepo.GetByIdAsync(Guid.Parse(advisorSaveRequest.UId));
                if(userselected==null || userselected.isDeleted==true){
                    return NotFound(new { message = "Uid not found in database" });
                }
                var departmentselected = await _departmentrepo.GetByIdAsync(Guid.Parse(advisorSaveRequest.DID));
                if(departmentselected==null||departmentselected.isDeleted==true){
                    return NotFound("DID NOT FOUND IN DATABASE");
                }

              
               

                Advisor advisor = new Advisor
                {
                    UserId = Guid.Parse(advisorSaveRequest.UId),
                    DepartmentId=Guid.Parse(advisorSaveRequest.DID)
               
                };
                await _advisorrepo.AddAsync(advisor);
                return Ok(new { message = "Advisor Info Saved Successfully" });
            }else{
                 var userselected = await _userrepo.GetByIdAsync(Guid.Parse(advisorSaveRequest.UId));
                if(userselected==null || userselected.isDeleted==true){
                    return NotFound(new { message = "Uid not found in database" });
                }
                var departmentselected = await _departmentrepo.GetByIdAsync(Guid.Parse(advisorSaveRequest.DID));
                if(departmentselected==null||departmentselected.isDeleted==true){
                    return NotFound("DID NOT FOUND IN DATABASE");
                }

                var advisorselected = await _advisorrepo.GetByIdAsync(Guid.Parse(advisorSaveRequest.Id));
                if(advisorselected==null|| advisorselected.isDeleted==true){
                    return NotFound(new { message = "ID NOT FOUND IN DATABASE" });
                }
                advisorselected.DepartmentId = Guid.Parse(advisorSaveRequest.DID);
                await _advisorrepo.UpdateAsync(advisorselected);
                return Ok(new { message = "Advisor Info Saved Successfully" });
            }
        }
          


        [HttpPost("DeleteAdvisor")]
        public async Task<IActionResult> DeleteAdvisor([FromBody] DeleteRequest deleteRequest ){
           if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var advisorselected = await _advisorrepo.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            advisorselected.isDeleted = true;
            await _advisorrepo.UpdateAsync(advisorselected);
            return Ok(new { message = "Advisor Deleted Successfully" });
        }  


        [HttpPost("AllAdvisorsForDepartment")]
        public async Task<IActionResult> AllAdvisorsForDepartment([FromBody] DeleteRequest deleteRequest){
           if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var departmentselected = await _departmentrepo.GetByIdAsync(Guid.Parse(deleteRequest.Id));
            if(departmentselected==null|| departmentselected.isDeleted==true){
                return NotFound(new { message = "DID NOT FOUND IN DATABASE" });
            }
            var data = await _advisorrepo.GetAllAdvisorsForDepartment(departmentselected.DepartmentId);
            return Ok(new { data = data });
        }



   
    }
}