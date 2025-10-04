using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Community")]
    public class CommunityController:ControllerBase
    {
        private readonly CommunityRepository _communityrepo;
        private readonly UserRepository _userrepo;
        private readonly UserCommunityLinkRepository _usercommunityrepo;
        public CommunityController(CommunityRepository communityRepository,UserRepository userRepository,UserCommunityLinkRepository userCommunityLinkRepository){
            _communityrepo = communityRepository;
            _userrepo = userRepository;
            _usercommunityrepo = userCommunityLinkRepository;
        }

        [HttpGet("ALLCommunities")]
        public async Task<IActionResult> GetAllCommunities(){
            var data = await _communityrepo.GetAllAysc();
            return Ok(new { data = data });
        }
   
        [Authorize]
        [HttpPost("EnrollInCommunity")]
        public async Task<IActionResult> EnrollmentInCommunity([FromBody] EnrollInCommunityRequest enrollInCommunityRequest ){
           if(!ModelState.IsValid){
                return BadRequest();
            }
           if(!Guid.TryParse(enrollInCommunityRequest.CID,out Guid communityid)||!Guid.TryParse(enrollInCommunityRequest.UID,out Guid Userid)){
return BadRequest(new { message = "Invalid Guid Format" });
            }

            var user=await _userrepo.GetByIdAsync(Userid);
           if(user==null||user.isDeleted==true){
                return NotFound();
            }
            var community = await _communityrepo.GetByIdAsync(communityid);
            if(community==null||community.isDeleted==true){
                return NotFound();
            }
            UserCommunityLink userCommunityLink = new UserCommunityLink
            {
                UserId = user.Id,
                CommunityId = community.CommunityId
            };
            await _usercommunityrepo.AddAsync(userCommunityLink);
            return Ok(new { message = "Enrolled In Community Successfully" });



        }
    }
}