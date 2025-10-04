using Microsoft.AspNetCore.Mvc;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/User")]
    public class UserController:ControllerBase
    {
        private readonly UserRepository _userrepository;
        public UserController(UserRepository userRepository){
            _userrepository = userRepository;
        }

        [HttpGet("AllUsers")]
        public async Task<IActionResult> GetAllUsers(){
            var data = await _userrepository.GetAllAysc();
            return Ok(new { data = data });
        }
        
    }
}