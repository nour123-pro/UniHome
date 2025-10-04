using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.UI.V4.Pages.Account.Internal;
using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Storage.Json;
using newnour.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using newnour.requests;
using newnour.Repositories;
using newnour.Data;
using System.Text;

namespace newnour.Controllers
{
    
    [ApiController]
    [Route("api/[controller]")]
    public class AccountController:ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly SignInManager<User> _signinmanager;
        private readonly UserRepository _userrepos;
        private readonly ApplicationDbContext _context;
        private readonly StudentRepository _studentrepo;
        private readonly AdvisorRepository _advisorrepo;
        private readonly TutorRepository _tutorrepos;
        private readonly IConfiguration _configuration;

        public AccountController(UserManager<User> userManager,SignInManager<User> signInManager,UserRepository userRepository,ApplicationDbContext dbContext,  IConfiguration configuration,StudentRepository studentRepository){
            _userManager = userManager;
            _signinmanager = signInManager;
            _userrepos = userRepository;
            _context = dbContext;
             _configuration = configuration;
            _studentrepo = studentRepository;


        }
        [HttpPost("Register")]
        public async Task<IActionResult> Register([FromBody] RegisterModell model){
             if (model == null)
    {
        return BadRequest(new { message = "Invalid request. Please provide user details." });
    }

    if (string.IsNullOrWhiteSpace(model.Email) || string.IsNullOrWhiteSpace(model.Password))
    {
        return BadRequest(new { message = "Username and Password are required." });
    }

            if(!ModelState.IsValid){
              return BadRequest(ModelState);
            }

           
    if (!DateOnly.TryParse(model.DateOfBirth, out var dateOfBirth))
    {
        return BadRequest(new { message = "Invalid date format for DateOfBirth." });
    } 
            User? user = new User
            {
                UserName =model.Email ?? string.Empty,
                Email = model.Email ?? string.Empty,
                FirstName = model.FirstName,
                LastName = model.LastName,
                DateOfBirth = DateOnly.Parse(model.DateOfBirth),
                gender = Gender.Female,
                PhoneNumber = "961819"


            };
            var result = await _userManager.CreateAsync(user, model.Password);
            if(result.Succeeded){
                await _signinmanager.SignInAsync(user, isPersistent: false);
                return Ok(new{message="User Registered Succeeded"});
            }
            return BadRequest(new{message="Failed User Registered"});
        }




        [HttpPost("Registerme")]


        public async Task<IActionResult> Register3([FromBody] RegisterModell model)
        {
            // Validation
            if (model == null)
                return BadRequest(new { message = "Invalid request" });

            if (string.IsNullOrWhiteSpace(model.Email) || string.IsNullOrWhiteSpace(model.Password))
                return BadRequest(new { message = "Email and Password are required" });

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (!DateOnly.TryParse(model.DateOfBirth, out var dateOfBirth))
                return BadRequest(new { message = "Invalid date format" });

            // Create user object
            var user = new User
            {
                UserName = model.Email ?? string.Empty,
                Email = model.Email ?? string.Empty,
                FirstName = model.FirstName ?? string.Empty,
                LastName = model.LastName ?? string.Empty,
                DateOfBirth = dateOfBirth,
                gender = Gender.Female,
                PhoneNumber = "123456",
                EmailConfirmed = true,
                PhoneNumberConfirmed = true,
                SecurityStamp = Guid.NewGuid().ToString(),
                role = Enum.Parse<Role>(model.Role)

            };
             
             var result = await _userManager.CreateAsync(user, model.Password);
             
            if (!result.Succeeded)
            {
                return BadRequest(new
                {
                    message = "Registration failed",
                    errors = result.Errors.Select(e => e.Description)
                });
            }
             
            if (user != null)
            {

                Console.WriteLine($"hereeeeeeeeeeeeeUser: { user.Id+ user?.UserName}, Email: {user?.Email},Security:{user?.SecurityStamp}");
                if(user.role==Role.Student){
 var resultk = await _userManager.AddToRoleAsync(user, "Student");
                }else if(user.role==Role.Tutor){
                     var resultk = await _userManager.AddToRoleAsync(user, "Tutor");
                }else if(user.role==Role.Advisor){
                    var resultk = await _userManager.AddToRoleAsync(user, "Advisor");
                }else if(user.role==Role.Admin){
                     var resultk = await _userManager.AddToRoleAsync(user, "Admin");
                }
              
                 var principal = await _signinmanager.CreateUserPrincipalAsync(user);
foreach (var claim in principal.Claims)
{
    Console.WriteLine($"hereeeeeeeeeeeeeUserClaim: {claim.Type} = {claim.Value}");
}

                try
                {

                    await _signinmanager.SignInAsync(user, isPersistent: false);

                }
                catch (Exception ex)
                {

                    return StatusCode(500, new { message = "Internal error during sign in", details = ex.Message });
                }
            }
            else{
                  return BadRequest(new { message = "User Created is null" });
            }
           



             User? user2 = await _userManager.FindByEmailAsync(model.Email);
    var userInfo = new {
        user.Id,
        user.Email,
        user.FirstName,
        user.LastName,
        user.role
    };
            // Now that user is definitely saved, add claims
            if(user.role==Role.Student){

               await  _studentrepo.AddNewStudentWithoutProgram(user);
            }
            return Ok(new { message = "User Created Succeeded",user=user2 });

        }
    
       
        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromBody] LoginModell loginModell  ){
            if(!ModelState.IsValid){
                return BadRequest(new { message = ModelState });
            }
            var result = await _signinmanager.PasswordSignInAsync(loginModell.email, loginModell.password, isPersistent: true,false);
            
            if(result.Succeeded){
    User? user = await _userManager.FindByEmailAsync(loginModell.email);
    var roles = await _userManager.GetRolesAsync(user);
Console.WriteLine("Here I ammmmmmmmmmmmmmm"+string.Join(",", roles)); // should contain "Admin"

    var userInfo = new {
        user.Id,
        user.Email,
        user.FirstName,
        user.LastName,
        user.role
    };
    return Ok(new { success = true, user = userInfo,roles=roles });
}

            return Unauthorized(new{message="Invalid login",success=false});
        }


        [HttpPost("Loginme")]
public async Task<IActionResult> Login2([FromBody] LoginModell loginModell)
{
    if (loginModell == null || string.IsNullOrEmpty(loginModell.email) || string.IsNullOrEmpty(loginModell.password))
    {
        return BadRequest("Email and password are required");
    }

    // Find user by email instead of username if needed
    var user = await _userManager.FindByEmailAsync(loginModell.email);
    if (user == null)
    {
        return Unauthorized("Invalid login attempt");
    }

    // Verify user properties that will be used for claims
    if (string.IsNullOrEmpty(user.Email) || string.IsNullOrEmpty(user.UserName))
    {
        // Handle missing required claim values
        user.Email = user.Email ?? user.UserName;
        user.UserName = user.UserName ?? user.Email;
        await _userManager.UpdateAsync(user);
    }

    var result = await _signinmanager.PasswordSignInAsync(
        user.UserName, 
        loginModell.password, 
        isPersistent: false, 
        lockoutOnFailure: false);

    if (result.Succeeded)
    {
        return Ok("Login successful");
    }

    return Unauthorized("Invalid login attempt");
}






[HttpPost("Loginme3")]
public async Task<IActionResult> Login3([FromBody] LoginModell loginModell)
{
    if (loginModell == null || string.IsNullOrEmpty(loginModell.email) || string.IsNullOrEmpty(loginModell.password))
    {
        return BadRequest("Email and password are required");
    }

    var user = await _userManager.FindByEmailAsync(loginModell.email);
    if (user == null || !await _userManager.CheckPasswordAsync(user, loginModell.password))
    {
        return Unauthorized("Invalid login attempt");
    }

    // Get roles to include in JWT
    var roles = await _userManager.GetRolesAsync(user);

    var authClaims = new List<Claim>
    {
         new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.UserName),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
    };

    // Add role claims
    foreach (var role in roles)
    {
        authClaims.Add(new Claim(ClaimTypes.Role, role));
    }

    // JWT settings - make sure these match your configuration
    var authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["JWT:Secret"]));
    var token = new JwtSecurityToken(
        issuer: _configuration["JWT:ValidIssuer"],
        audience: _configuration["JWT:ValidAudience"],
        expires: DateTime.UtcNow.AddHours(1),
        claims: authClaims,
        signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
    );

    var tokenString = new JwtSecurityTokenHandler().WriteToken(token);

    return Ok(new
    {
        token = tokenString,
        expiration = token.ValidTo,
        user=user,
        success=true

    });
}





[Authorize(Policy = "AdminOnly")]
[HttpGet("OnlyAdmin")]
public IActionResult SecretAdminPanel()
{
    return Ok("You are an Admin 🎉");
}

    }
}