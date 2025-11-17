using Microsoft.EntityFrameworkCore;
using Velora.Server.Data;
using Velora.Server.Services;
using Velora.Server.Hubs;

var builder = WebApplication.CreateBuilder(args);

// ------------------------------------
// FIXED DATABASE PATH (Required)
// ------------------------------------
var dbPath = Path.Combine(builder.Environment.ContentRootPath, "velora.db");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite($"Data Source={dbPath}"));

// ------------------------------------
// SERVICES
// ------------------------------------
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<PostService>();
builder.Services.AddScoped<FriendService>();
builder.Services.AddScoped<ChatService>();
builder.Services.AddHttpClient();

builder.Services.AddRazorPages();
builder.Services.AddServerSideBlazor();
builder.Services.AddSignalR();

var app = builder.Build();

// ------------------------------------
// AUTO-MIGRATE DATABASE
// ------------------------------------
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

// ------------------------------------
// PIPELINE
// ------------------------------------
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();

// ------------------------------------
// HUBS
// ------------------------------------
app.MapHub<ChatHub>("/chathub");
app.MapHub<WatchHub>("/watchhub");   // ❗ all lowercase required

// ------------------------------------
// BLAZOR SERVER ROUTING
// ------------------------------------
app.MapBlazorHub();
app.MapFallbackToPage("/_Host");  // Only one fallback

app.Run();
