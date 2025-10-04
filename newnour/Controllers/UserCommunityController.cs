using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using newnour.Migrations;
using newnour.Models.Requests;
using newnour.Repositories;
///http://localhost:5000/api/UserCommunity/GetUserCommunities
namespace newnour.Controllers
{
    [ApiController]
    [Route("api/UserCommunity")]
    public class UserCommunityController:ControllerBase
    {
        private readonly UserCommunityLinkRepository _userCommunityLinkRepository;
        private readonly UserRepository _userrepo;
        private readonly CommunityRepository _communityRepos;
        public UserCommunityController(UserCommunityLinkRepository userCommunityLinkRepository,UserRepository userRepository,CommunityRepository communityRepository){
            _userCommunityLinkRepository = userCommunityLinkRepository;
            _userrepo = userRepository;
            _communityRepos = communityRepository;
        }

        [HttpGet("AllUsersCommunities")]
        public async Task<IActionResult> GetAllUsersCommunities(){
            var data = await _userCommunityLinkRepository.GetAllWithNavigationEntities();
            return Ok(new { data = data });

        }

        ///http://localhost:5000/api/UserCommunity/GetUserCommunities
       
        [HttpPost("GetUserCommunities")]
        public async Task<IActionResult> GetUserCommunitiesforuser([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
               return BadRequest(new{message=ModelState});

            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid userid)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }

            var user = await _userrepo.GetByIdAsync(userid);
            if(user==null||user.isDeleted==true){
                return NotFound(new { message = "UID INVALID" });
            }
            var data = await _userCommunityLinkRepository.GetUserCommunityLinksAsyncForUser(user.Id);
            return Ok(new { data = data });
        }


       [Authorize]
        [HttpPost("CancelCommunitySubscription")]
        public async Task<IActionResult> CancelSubscription([FromBody] CancelSubsRequest cancelSubsRequest ){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }

            if(!Guid.TryParse(cancelSubsRequest.UId,out Guid userid)||!Guid.TryParse(cancelSubsRequest.CID,out Guid communityid)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var user=await _userrepo.GetByIdAsync(userid);
            if(user==null||user.isDeleted==true){
                return NotFound();
            }
            var community = await _communityRepos.GetByIdAsync(communityid);
            if(community==null||community.isDeleted==true){
                 return NotFound();
            }

            var result = await _userCommunityLinkRepository.CheckIfExits(communityid, userid);

            if(result==null){
                return NotFound(new { message = "UserCommunitylink not found" });
            }
          
                
             result.isDeleted=true;
                await _userCommunityLinkRepository.UpdateAsync(result);
                return Ok(new { message = "Canceled Subscription Successfully" });
            
         
        }

    }
}