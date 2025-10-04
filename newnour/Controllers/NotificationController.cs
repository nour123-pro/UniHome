using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.EntityFrameworkCore.ChangeTracking.Internal;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using Microsoft.EntityFrameworkCore.Query.SqlExpressions;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
    [ApiController]
    [Route("api/Notification")]
    public class NotificationController:ControllerBase
    {
        private readonly NotificationRepository _notificationRepository;
        private readonly UserRepository _userRepository;
        public NotificationController(NotificationRepository notificationRepository,UserRepository userRepository){
            _notificationRepository = notificationRepository;
            _userRepository = userRepository;
        }
        [Authorize]
        [HttpGet("AllNotification")]
        public async Task<IActionResult> GetNotification(){
            var data = await _notificationRepository.GetALLNotifications();
            return Ok(new { data = data });
        }

        [HttpPost("NotificationForUser")]
        public async Task<IActionResult> GetNotificationForUser([FromBody] DeleteRequest deleteRequest)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new { message = ModelState });
            }
            if (!Guid.TryParse(deleteRequest.Id, out Guid UserId))
            {
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var user = await _userRepository.GetByIdAsync(UserId);
            if (user == null || user.isDeleted == true)
            {
                return NotFound(new { message = "Invalid Id" });
            }
            var data = await _notificationRepository.GetNotificationsForUser(UserId);
            return Ok(new { data = data });
        }


        [HttpPost("SaveNotification")]
        public async  Task<IActionResult>  SaveNotification([FromBody] NotificationSaveRequest notificationSaveRequest ){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }


              if(!Guid.TryParse(notificationSaveRequest.UserId,out Guid userid)){
                    return BadRequest(new { message = "Invalid Guid Format" });
                }

                if(notificationSaveRequest.UserIdToNotify!=null){
                     if(!Guid.TryParse(notificationSaveRequest.UserIdToNotify,out Guid usertonotifyid)){
                    return BadRequest(new { message = "Invalid Guid Format" });
                }
                }

                var user = await _userRepository.GetByIdAsync(userid);
            if (user == null || user.isDeleted == true)
            {
                return NotFound(new { message = "Invalid Id" });
            }
             if(notificationSaveRequest.UserIdToNotify!=null){
var usertonotify = await _userRepository.GetByIdAsync(Guid.Parse(notificationSaveRequest.UserIdToNotify));

   if (usertonotify == null || usertonotify.isDeleted == true)
            {
                return NotFound(new { message = "Invalid Id" });
            }
                }
            if(notificationSaveRequest.NotificationId==null){
             



                Notification notification = new Notification
                {
                    UserId = userid,
                    NotificationTitle = notificationSaveRequest.NotificationTitle,
                    NotificationNotes = notificationSaveRequest.NotificationNotes,
                    NotificationColor = notificationSaveRequest.NotificationColor != null ? notificationSaveRequest.NotificationColor : null,
                    UserIdToNotify = notificationSaveRequest.UserIdToNotify != null ? Guid.Parse(notificationSaveRequest.UserIdToNotify) : null,
                    SchduledAt = notificationSaveRequest.SchduledAt != null ? DateTime.Parse(notificationSaveRequest.SchduledAt) : null,
                    isUrgent = notificationSaveRequest.isUrgent != null ? Boolean.Parse(notificationSaveRequest.isUrgent) : null,


                };

                await _notificationRepository.AddAsync(notification);
                return Ok(new { message = "Notification Saved Successfully", success = true });
              




            }else{
                 if(!Guid.TryParse(notificationSaveRequest.NotificationId,out Guid notificationid)){
                    return BadRequest(new { message = "Invalid Guid Format" });
                }

                var notification = await _notificationRepository.GetByIdAsync(notificationid);
                if(notification!=null||notification.isDeleted==true){
                    return NotFound(new { message = "Invalid Id" });
                }
                notification.UserId = userid;
                notification.NotificationTitle = notificationSaveRequest.NotificationTitle;
                notification.NotificationNotes = notificationSaveRequest.NotificationNotes;
                notification.NotificationColor = notificationSaveRequest.NotificationColor != null ? notificationSaveRequest.NotificationColor : null;
                notification.UserIdToNotify = notificationSaveRequest.UserIdToNotify != null ? Guid.Parse(notificationSaveRequest.UserIdToNotify) : null;
                notification.SchduledAt = notificationSaveRequest.SchduledAt != null ? DateTime.Parse(notificationSaveRequest.SchduledAt) : null;
                notification.isUrgent = notificationSaveRequest.isUrgent != null ? Boolean.Parse(notificationSaveRequest.isUrgent) : null;

                await _notificationRepository.UpdateAsync(notification);
                 return Ok(new { message = "Notification Saved Successfully", success = true });
            }
        }
   
   
   
        [HttpPost("DeleteNotification")]
        public async Task<IActionResult> DeleteNotification([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }

            if(!Guid.TryParse(deleteRequest.Id,out Guid notificationid)){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var notification = await _notificationRepository.GetByIdAsync(notificationid);
            if(notification!=null||notification.isDeleted==true){
                return NotFound(new { message = "Invalid Id" });
            }
            notification.isDeleted = true;
            await _notificationRepository.UpdateAsync(notification);
            return Ok(new { message = "Notification Deleted Successfully" });
        }
    }


       
}