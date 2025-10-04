using System.Globalization;
using Azure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity.UI.V4.Pages.Internal;
using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
   
    [ApiController]
    [Route("api/faculty")]
    public class FacultyController:ControllerBase
    {
        private readonly FacultyRepository _facultyrepo;
        public FacultyController(FacultyRepository facultyRepository){
            _facultyrepo = facultyRepository;
        }

        [HttpGet("AllFaculties")]
        public async Task<IActionResult> GetAllFaculties(){
            var data=await  _facultyrepo.GetAllAysc();
            var datafiltered = data.Where(ele => ele.isDeleted == false);
            return Ok(new{message="Succeeded",data=datafiltered});
        }


        [HttpPost("SaveFaculty")]
        public async Task<IActionResult> SaveFaculty([FromBody] FacultySaveRequest facultySaveRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            try
            {
                if(!string.IsNullOrEmpty(facultySaveRequest.Id)){
                    var element = await _facultyrepo.GetByIdAsync(Guid.Parse(facultySaveRequest.Id));
                    Console.WriteLine("hereeeeeeeeeeeeeUser" + element);
                    if(element==null){
                        return NotFound(new { message = "Unable to edit element not found in database" });
                    }
                    element.FacultyName = facultySaveRequest.FacultyName;
                    element.Email = facultySaveRequest.Email;
                    element.PhoneNumber = facultySaveRequest.PhoneNumber;
                element.Title = facultySaveRequest.Title;
    

                    await _facultyrepo.UpdateAsync(element);
                    
                    return Ok(new { message = "successfully Saved Faculty" });

                }else if(string.IsNullOrEmpty(facultySaveRequest.Id)){
                    Faculty faculty = new Faculty
                    {
                       
                        FacultyName = facultySaveRequest.FacultyName,
                        Email = facultySaveRequest.Email,
                        Title = facultySaveRequest.Title,
                        PhoneNumber = facultySaveRequest.PhoneNumber
                    };
                    await _facultyrepo.AddAsync(faculty);
                    return Ok(new { message = "successfully Saved Faculty" });

                }else{
                    return BadRequest();
                }
            }
            catch (Exception error)
            {

                return BadRequest(new { message =error.Message  });
            }
        }

       [HttpPost("DeleteFaculty")]
       public async Task<IActionResult> DeleteFaculty([FromBody] FacultyDeleteRequest facultyDeleteRequest){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
        
            var element = await _facultyrepo.GetByIdAsync(Guid.Parse(facultyDeleteRequest.Id));
            if(element==null){
                return NotFound(new{message="Faculty not found"});

            }
            if(!element.isDeleted){
                element.isDeleted = true;
                await _facultyrepo.UpdateAsync(element);
                return Ok(new { message = "Faculty Deleted Successfully" });
            }
            return Ok();

        }
    }
}