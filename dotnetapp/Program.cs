using System;
using System.Text;
using dotnetapp.Data;
using dotnetapp.Models;
using dotnetapp.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddScoped<ErrorLogService>();
builder.Services.AddControllers();

var sqlite = builder.Configuration.GetConnectionString("Sqlite");
if (builder.Environment.IsDevelopment() && !string.IsNullOrEmpty(sqlite))
    builder.Configuration["JWT:Key"] = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(64));
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    if (!string.IsNullOrEmpty(sqlite))
        options.UseSqlite(sqlite);
    else
        options.UseSqlServer(builder.Configuration.GetConnectionString("myconnstring"));
});

// Identity (with int key roles)
builder.Services
    .AddIdentityCore<ApplicationUser>(options =>
    {
        options.User.RequireUniqueEmail = true;

        options.Password.RequireDigit = false;
        options.Password.RequireNonAlphanumeric = false;
        options.Password.RequireUppercase = false;
        options.Password.RequireLowercase = false;
        options.Password.RequiredLength = 8;
    })
    .AddRoles<IdentityRole<int>>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddSignInManager()
    .AddDefaultTokenProviders();

// Swagger/OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Event API", Version = "v1" });

    var securityScheme = new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Description = "Enter 'Bearer {your JWT token}'",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT"
    };

    c.AddSecurityDefinition("Bearer", securityScheme);

    c.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("Bearer", document)] = []
    });
});

builder.Services.AddScoped<EventService>();
builder.Services.AddScoped<IAuthService, AuthService>();

// JWT Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;

}).AddJwtBearer(options =>
{
    options.RequireHttpsMetadata = false;
    options.SaveToken = true;

    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = builder.Configuration["JWT:Issuer"],
        ValidAudience = builder.Configuration["JWT:Audience"],

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["JWT:Key"]!)
        ),

        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true
    };
});

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
        // Do NOT call .AllowCredentials() unless you truly need cookies or SignalR auth over websockets.
    });
});

var app = builder.Build();


// ✅ Apply migrations + ✅ Seed Admin role/user
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    if (db.Database.IsSqlite() || !db.Database.GetMigrations().Any())
        await db.Database.EnsureCreatedAsync();
    else
        await db.Database.MigrateAsync();

    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<int>>>();
    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();

    // 1) Ensure Admin role exists
    if (!await roleManager.RoleExistsAsync(UserRoles.Admin))
    {
        await roleManager.CreateAsync(new IdentityRole<int>(UserRoles.Admin));
    }

    // Only seed an administrator when a password is supplied on first run.
    var adminEmail = "admin@eventhive.com";
    var adminUser = await userManager.FindByEmailAsync(adminEmail);

    var initialPassword = builder.Configuration["SeedAdminPassword"];
    if (adminUser == null && !string.IsNullOrWhiteSpace(initialPassword))
    {
        adminUser = new ApplicationUser
        {
            Email = adminEmail,
            UserName = "admin",
            Name = "Admin"
        };

        // Must match your password rules (length >= 8)
        var createRes = await userManager.CreateAsync(adminUser, initialPassword);

        if (createRes.Succeeded)
        {
            await userManager.AddToRoleAsync(adminUser, UserRoles.Admin);

            // Add to your custom Users table too (because your Login reads from _context.Users)
            db.Users.Add(new User
            {
                UserId = adminUser.Id,
                Email = adminEmail,
                Username = "admin",
                MobileNumber = "9999999999",
                UserRole = UserRoles.Admin,
                Password = adminUser.PasswordHash ?? "",
                IsApproved = true
            });

            await db.SaveChangesAsync();
        }
    }
}


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

if (!app.Environment.IsDevelopment()) app.UseHttpsRedirection();
app.UseCors();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
if (app.Environment.IsDevelopment() && !string.IsNullOrEmpty(sqlite))
{
    app.UseStaticFiles();
    app.MapFallbackToFile("index.html");
}

app.Run();


