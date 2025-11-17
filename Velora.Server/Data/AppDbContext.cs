using Microsoft.EntityFrameworkCore;
using Velora.Server.Models;

namespace Velora.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options) { }

        public DbSet<User> Users { get; set; } = null!;
        public DbSet<Post> Posts { get; set; } = null!;
        public DbSet<Follow> Follows { get; set; } = null!;
        public DbSet<ChatMessage> ChatMessages { get; set; } = null!;
    }
}
