using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.OpenApi.Any;
using newnour.Models;
using newnour.Models.Requests;
using newnour.Repositories;

namespace newnour.Controllers
{
   
    [ApiController]
    [Route("api/Review")]
    public class ReviewController:ControllerBase
    {
        private readonly ReviewRepository _reviewrepository;
        private readonly CourseRepository _courserepository;
        private readonly StudentRepository _studentrepository;
        public ReviewController(ReviewRepository reviewRepository,CourseRepository courseRepository,StudentRepository studentRepository){
            _reviewrepository = reviewRepository;
            _courserepository = courseRepository;
            _studentrepository = studentRepository;
        }
        [Authorize]
        [HttpGet("AllReviews")]
        public async Task<IActionResult> GetAllReviews(){
            var data = await _reviewrepository.GetReviewsWithNavigationEntities();
            return Ok(new { data = data });

        }
        
        [HttpPost("ReviewsForCourse")]
        public async Task<IActionResult> GetReviewsForCourse([FromBody] DeleteRequest deleteRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if(!Guid.TryParse(deleteRequest.Id,out Guid courseid)){
                return BadRequest("Invalid Guid format");
            }
            var course = await _courserepository.GetByIdAsync(courseid);
            if(course==null){
                return NotFound(new { message = "Invalid Id" });
            }
            var data = await _reviewrepository.GetReviewsForCourseById(courseid);
            return Ok(new { data = data });
        }

         [Authorize(Roles="Student")]
         //http://localhost:5000/api/Review/SaveNewReview
         [HttpPost("SaveNewReview")]
        public async Task<IActionResult> SaveNewReview([FromBody] ReviewSaveRequest reviewSaveRequest){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            if((!Guid.TryParse(reviewSaveRequest.CId,out Guid CourseId))||(!Guid.TryParse(reviewSaveRequest.SId,out Guid StudentId))){
                return BadRequest(new { message = "Invalid Guid Format" });
            }
            var student = await _studentrepository.GetByIdAsync(StudentId);
            if(student==null||student.isDeleted==true){
                return NotFound();
            }
            var course = await _courserepository.GetByIdAsync(CourseId);
            if(course==null||course.isDeleted==true){
                return NotFound();
            }
            if(reviewSaveRequest.RT!=null){
if(!Enum.TryParse<Rating>(reviewSaveRequest.RT,out Rating ratingg)){
                return NotFound();
            }

            }
            

            if(reviewSaveRequest.Id==null){
                Review review = new Review
                {
                    StudentId = StudentId,
                    CourseId = CourseId,
                    rating = reviewSaveRequest.RT != null ? Enum.Parse<Rating>(reviewSaveRequest.RT) : Rating.Bad,
                    ReviewComment = reviewSaveRequest.RC,




                };
                await _reviewrepository.AddAsync(review);
                return Ok(new { message = "Review Saved Succeefully" });
            }else{
                if(!Guid.TryParse(reviewSaveRequest.Id,out Guid ReviewId)){
                    return BadRequest();
                }

                var review = await _reviewrepository.GetByIdAsync(ReviewId);
                if(review==null||review.isDeleted==true){
                    return NotFound();
                }
                review.rating = reviewSaveRequest.RT != null ? Enum.Parse<Rating>(reviewSaveRequest.RT) : Rating.Bad;
                review.ReviewComment = reviewSaveRequest.RC;
                await _reviewrepository.UpdateAsync(review);
                 return Ok(new { message = "Review Saved Succeefully" });



            }
        }

    
       [Authorize(Roles ="Admin")]
       [HttpPost("DeleteReviewForCourse")]
       public async Task<IActionResult> DeleteReviewForCourse([FromBody] DeleteRequest deleteRequest){
        if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }


              if(!Guid.TryParse(deleteRequest.Id,out Guid ReviewId)){
                    return BadRequest();
                }

                var review = await _reviewrepository.GetByIdAsync(ReviewId);
                if(review==null||review.isDeleted==true){
                    return NotFound();
                }
            review.isDeleted = true;


            await _reviewrepository.UpdateAsync(review);
                 return Ok(new { message = "Review Deleted Successfully" });
            
       }
    }
}