using System.Text;
using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using newnour.Data;
using newnour.Models;
using newnour.Repositories;

var builder = WebApplication.CreateBuilder(args);

// ✅ Configure Database Context (MySQL)
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        ServerVersion.AutoDetect(builder.Configuration.GetConnectionString("DefaultConnection"))
    ));

// ✅ Configure Identity with Guid as PK
builder.Services.AddIdentity<User, IdentityRole<Guid>>(options =>
{
    options.SignIn.RequireConfirmedAccount = false;
})
.AddEntityFrameworkStores<ApplicationDbContext>()
.AddDefaultTokenProviders()
.AddRoles<IdentityRole<Guid>>()
.AddSignInManager<SignInManager<User>>()
.AddUserManager<UserManager<User>>();

// ✅ JWT Authentication Settings
var jwtSettings = builder.Configuration.GetSection("JWT");
var key = Encoding.UTF8.GetBytes(jwtSettings["Secret"]);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings["ValidIssuer"],
        ValidAudience = jwtSettings["ValidAudience"],
        IssuerSigningKey = new SymmetricSecurityKey(key)
    };
});

// ✅ Authorization Policy
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy =>
        policy.RequireRole("Admin"));
});

// ✅ MVC + JSON
builder.Services.AddControllersWithViews()
    .AddNewtonsoftJson(options =>
    {
        options.SerializerSettings.ReferenceLoopHandling = Newtonsoft.Json.ReferenceLoopHandling.Ignore;
    });

builder.Services.AddSwaggerGen();

// ✅ CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader()
               .AllowCredentials()); // <== Needed for SignalR
});

// ✅ Repositories
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<UserRepository>();
builder.Services.AddScoped<FacultyRepository>();
builder.Services.AddScoped<DepartmentRepository>();
builder.Services.AddScoped<ProgramRepository>();
builder.Services.AddScoped<StudentRepository>();
builder.Services.AddScoped<CourseRepository>();
builder.Services.AddScoped<CourseOfferingRepository>();
builder.Services.AddScoped<EnrollmentRepository>();
builder.Services.AddScoped<SemesterRepository>();
builder.Services.AddScoped<DateAndTimeRepository>();
builder.Services.AddScoped<ExamRepository>();
builder.Services.AddScoped<AdvisorRepository>();
builder.Services.AddScoped<TutorRepository>();
builder.Services.AddScoped<LessonRepository>();
builder.Services.AddScoped<EventRepository>();
builder.Services.AddScoped<TutorCourseLinkRepository>();
builder.Services.AddScoped<NotificationRepository>();
builder.Services.AddScoped<ReviewRepository>();
builder.Services.AddSignalR();
builder.Services.AddScoped<ChatMessageRepository>();
builder.Services.AddScoped<CommunityRepository>();
builder.Services.AddScoped<UserCommunityLinkRepository>();
var app = builder.Build();

// ✅ Development Tools
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// ✅ Middleware Order
app.UseCors("AllowReactApp");
app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();  // 🔐 JWT authentication
app.UseAuthorization();
app.MapHub<ChatHub>("/chatHub");
// ✅ Routing
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Site}/{action=Index}/{id?}");

// ✅ Create Roles on Startup
using var scope = app.Services.CreateScope();
var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<Guid>>>();

string[] roles = new[] { "Admin", "Student", "Tutor", "Advisor" };
foreach (var role in roles)
{
    if (!await roleManager.RoleExistsAsync(role))
    {
        await roleManager.CreateAsync(new IdentityRole<Guid> { Name = role, NormalizedName = role.ToUpper() });
    }
}

app.Run();
