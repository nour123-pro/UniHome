using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Program")]
    public class ProgramController:ControllerBase
    {
        private readonly ProgramRepository _programrepositroy;
        private readonly DepartmentRepository _departmentrepository;
        public ProgramController(ProgramRepository programRepository,DepartmentRepository departmentRepository){
            _programrepositroy = programRepository;
            _departmentrepository = departmentRepository;
        }

        [HttpGet("AllPrograms")]
        public async Task<IActionResult> GetAllPrograms(){
            var result = await _programrepositroy.GetAllWithNavigations();
            return Ok(new { data = result });
        }

        [HttpPost("SaveProgram")]
        public async Task<IActionResult> SaveProgram([FromBody] SaveProgramRequest saveProgramRequest ){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(saveProgramRequest.Id==null){
                var department =await _departmentrepository.GetByIdAsync(Guid.Parse(saveProgramRequest.DepartmentId));
                if(department==null || department.isDeleted==true){
                    return NotFound(new { message = "Department Not Found In Database" });
                }
                if (Enum.TryParse<DegreeType>(saveProgramRequest.DegreeType, out var degree))
{
                    newnour.Models.Program program = new newnour.Models.Program
                    {
                        Name = saveProgramRequest.Name,
                        DepartmentId = Guid.Parse(saveProgramRequest.DepartmentId),
                        DurationYears = int.Parse(saveProgramRequest.DurationYears),
                        DegreeType = degree

                    };
                    await _programrepositroy.AddAsync(program);
                    return Ok(new { message = "Program Created Successfuly" });
                }
else
{
                    return BadRequest(new { message = "DegreeType Invalid" });
                }



            }else{
              var department =await _departmentrepository.GetByIdAsync(Guid.Parse(saveProgramRequest.DepartmentId));
                if(department==null || department.isDeleted==true){
                    return NotFound(new { message = "Department Not Found In Database" });
                }
                if (Enum.TryParse<DegreeType>(saveProgramRequest.DegreeType, out var degree))
{



                    var program = await _programrepositroy.GetByIdAsync(Guid.Parse(saveProgramRequest.Id));
                    if(program==null || program.isDeleted==true){
                        return NotFound(new { message = "Program Not Found In Database" });
                    }
                    program.Name = saveProgramRequest.Name;
                    program.DurationYears = int.Parse(saveProgramRequest.DurationYears);
                    program.DepartmentId = Guid.Parse(saveProgramRequest.DepartmentId);
                    program.DegreeType = degree;
                    await _programrepositroy.UpdateAsync(program);
                    return Ok(new { message = "Program Saved Successfuly" });
                }
else
{
                    return BadRequest(new { message = "DegreeType Invalid" });
                }

            }
        }

    
    
    
       [HttpPost("DeleteProgram")]
       public async Task<IActionResult> DeleteProgram([FromBody] DeleteRequest deleteRequest){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var program = await _programrepositroy.GetByIdAsync(Guid.Parse(deleteRequest.Id));
           if(program==null||program.isDeleted==true){
                return NotFound(new { message = "Program not found in database" });
            }
            program.isDeleted = true;
            await _programrepositroy.UpdateAsync(program);
            return Ok(new { message = "Program Deleted Successfuly" });
        }
    }
}