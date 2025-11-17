using Microsoft.EntityFrameworkCore;
using Velora.Server.Data;
using Velora.Server.Models;

namespace Velora.Server.Services
{
    public class AuthService
    {
        private readonly AppDbContext _db;
        public User? CurrentUser { get; private set; }

        public AuthService(AppDbContext db) => _db = db;

        public async Task<(bool ok, string? error)> LoginAsync(string email, string password)
        {
            // 1. Get user by email only
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);

            if (user == null)
                return (false, "Invalid email");

            // 2. Compare entered password with hashed password
            bool passwordOk = BCrypt.Net.BCrypt.Verify(password, user.Password);

            if (!passwordOk)
                return (false, "Wrong password");

            // 3. Success
            CurrentUser = user;
            return (true, null);
        }

        public async Task<(bool ok, string? error)> RegisterAsync(string username, string email, string password, string displayName)
        {
            if (await _db.Users.AnyAsync(u => u.Email == email)) return (false, "Email already exists");
            var hashed = BCrypt.Net.BCrypt.HashPassword(password);

            var user = new User
            {
                UserName = username,
                Email = email,
                Password = hashed,
                DisplayName = displayName
            };


            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            CurrentUser = user;
            return (true, null);
        }

        public async Task<User?> GetUserAsync(int id) =>
            await _db.Users.Include(u => u.Posts).FirstOrDefaultAsync(u => u.Id == id);
    }
}
