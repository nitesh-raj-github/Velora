using Microsoft.EntityFrameworkCore;
using Velora.Server.Data;
using Velora.Server.Models;

namespace Velora.Server.Services
{
    public class ChatService
    {
        private readonly AppDbContext _db;
        public ChatService(AppDbContext db) => _db = db;

        public async Task AddMessageAsync(ChatMessage msg)
        {
            _db.ChatMessages.Add(msg);
            await _db.SaveChangesAsync();
        }

        public async Task<List<ChatMessage>> GetRecentAsync(int take = 50)
        {
            return await _db.ChatMessages
                .OrderByDescending(m => m.SentAt)
                .Take(take)
                .ToListAsync();
        }
    }
}
