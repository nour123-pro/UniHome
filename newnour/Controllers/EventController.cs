using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    
    [ApiController]
    [Route("api/Event")]
    public class EventController:ControllerBase

    {
        private readonly EventRepository _eventRespository;
        private readonly UserRepository _userRepository;
        public EventController(EventRepository eventRepository,UserRepository userRepository){
            _eventRespository = eventRepository;
            _userRepository = userRepository;
        }
        [HttpGet("AllEvents")]
        public  async Task<IActionResult> GetAllEvents(){
            var data = await _eventRespository.GetAllAysc();
            return Ok(new { data = data });
        }
        [HttpPost("SaveEvent")]
        public async Task<IActionResult> SaveEvent([FromBody] SaveEventRequest saveEventRequest){
           if(!ModelState.IsValid){
                return BadRequest(new{message=ModelState});
            }
            if(!Guid.TryParse(saveEventRequest.UI,out Guid userid)){
                return BadRequest(new{message="Invalid UI format"});
            }
            var userselected = await _userRepository.GetByIdAsync(userid);
            if(userselected==null||userselected.isDeleted==true){
                return NotFound(new { message = "Invalid UI" });
            }
            Event e = new Event
            {
                Title = saveEventRequest.Title,
                Description = saveEventRequest.Description,
                UserId = userid,
                ScheduledAt=DateTime.Parse(saveEventRequest.Date)
            };
            await _eventRespository.AddAsync(e);
            return Ok(new { message = "Event Created Successfully" });

        }
       // http://localhost:5000/api/Event/GetEventsForUser
        [HttpPost("GetEventsForUser")]
        public async Task<IActionResult> GetEventsForUser([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid userid)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var user = await _userRepository.GetByIdAsync(userid);
            if(user==null||user.isDeleted==true){
                return NotFound(new { message = "UID NOT VALID" });
            }
            var data=await _eventRespository.GetUserEvents(userid);
            return Ok(new { data = data, success = true });

        }

    }
}