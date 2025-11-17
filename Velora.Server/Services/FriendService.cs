using Microsoft.EntityFrameworkCore;
using Velora.Server.Data;
using Velora.Server.Models;

namespace Velora.Server.Services
{
    public class FriendService
    {
        private readonly AppDbContext _db;
        public FriendService(AppDbContext db) => _db = db;

        public async Task<bool> FollowAsync(int followerId, int followedId)
        {
            if (followerId == followedId) return false;
            if (await _db.Follows.AnyAsync(f => f.FollowerId == followerId && f.FollowedId == followedId)) return false;

            _db.Follows.Add(new Follow { FollowerId = followerId, FollowedId = followedId });
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UnfollowAsync(int followerId, int followedId)
        {
            var f = await _db.Follows.FirstOrDefaultAsync(x => x.FollowerId == followerId && x.FollowedId == followedId);
            if (f == null) return false;
            _db.Follows.Remove(f);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<int> FollowerCountAsync(int userId) =>
            await _db.Follows.CountAsync(x => x.FollowedId == userId);

        public async Task<int> FollowingCountAsync(int userId) =>
            await _db.Follows.CountAsync(x => x.FollowerId == userId);

        public async Task<bool> IsFollowingAsync(int followerId, int followedId) =>
            await _db.Follows.AnyAsync(x => x.FollowerId == followerId && x.FollowedId == followedId);
    }
}
