using Microsoft.EntityFrameworkCore;
using Velora.Server.Data;
using Velora.Server.Models;

namespace Velora.Server.Services
{
    public class PostService
    {
        private readonly AppDbContext _db;
        public PostService(AppDbContext db) => _db = db;

        public async Task CreatePostAsync(string caption, string videoUrl, int userId)
        {
            var p = new Post
            {
                Caption = caption,
                VideoUrl = videoUrl,  // full URL (/uploads/abc.mp4)
                UserId = userId,
                CreatedAt = DateTime.UtcNow
            };

            _db.Posts.Add(p);
            await _db.SaveChangesAsync();
        }


        public async Task<List<Post>> GetAllPostsAsync() =>
            await _db.Posts.OrderByDescending(p => p.CreatedAt).ToListAsync();

        public async Task<List<Post>> GetUserPostsAsync(int userId) =>
            await _db.Posts.Where(p => p.UserId == userId).OrderByDescending(p => p.CreatedAt).ToListAsync();
    }
}
