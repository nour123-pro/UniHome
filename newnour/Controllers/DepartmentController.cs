using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Department")]
    public class DepartmentController:ControllerBase
    {
        private readonly DepartmentRepository _departmentrepository;
        public DepartmentController(DepartmentRepository departmentRepository){
            _departmentrepository = departmentRepository;
        }

        [HttpGet("AllDepartments")]
        public async Task<IActionResult> GetAllDepartments(){
            var result = await _departmentrepository.GetAllWithFacultuties();
            var filtered = result.Where(el => el.isDeleted == false);
            
            return Ok(new { data = filtered });
        }
        [HttpPost("SaveDepartment")]
        public async Task<IActionResult> SaveDepartment([FromBody] DepartmentSaveRequest departmentSaveRequest){
          if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            //saving for new entity
            if(string.IsNullOrEmpty(departmentSaveRequest.Id)){
                Department department = new Department
                {
                    Name = departmentSaveRequest.Name,
                    Building = departmentSaveRequest.Building,
                    FacultyId = Guid.Parse(departmentSaveRequest.FacultyId),

                };
                await _departmentrepository.AddAsync(department);
                return Ok(new { message = "Successfully Saved Department" });
            }else{

                var element = await _departmentrepository.GetByIdAsync(Guid.Parse(departmentSaveRequest.Id));
                if(element==null || element.isDeleted==true){
                    return NotFound(new { message = "Faculty Entity not found in database" });
                }
                element.Name = departmentSaveRequest.Name;
                element.FacultyId = Guid.Parse(departmentSaveRequest.FacultyId);
                element.Building = departmentSaveRequest.Building;

                await _departmentrepository.UpdateAsync(element);
                  return Ok(new { message = "Successfully Saved Department" });
            }
        }

        [HttpPost("DeleteDepartment")]
        public async Task<IActionResult> DeleteDepartment([FromBody] DepartmentDeleteRequest departmentDeleteRequest) {
              if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var element = await _departmentrepository.GetByIdAsync(Guid.Parse(departmentDeleteRequest.Id));
                if(element==null ){
                    return NotFound(new { message = "Faculty Entity not found in database" });
                }
            element.isDeleted = true;
            await _departmentrepository.UpdateAsync(element);
            return Ok(new { message = "Deleted Successfully Department" });
        }


        [HttpPost("GetProgramsForDepartment")]
        public async Task<IActionResult> GetProgramsForDepartment([FromBody] GetRequest getRequest){
             if(!ModelState.IsValid)
{
                return BadRequest(new { message = ModelState });

            }   
            try
            {
                var department = await _departmentrepository.GetByIdAsync(Guid.Parse(getRequest.Id));
                if(department.isDeleted==true){
                    return NotFound(new { message = "Department not found in database" });
                }
                var datafetched = await _departmentrepository.GetProgramsForDepartment(department.DepartmentId);
                return Ok(new { data = datafetched });

            }
            catch (Exception error)
            {
                return BadRequest(new { message = error });

            }


            
            
                 }
    }
}