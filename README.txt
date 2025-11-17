
Velora Server - Backend + Realtime demo
======================================

This package includes:
- Blazor Server project (Velora.Server) using .NET 8
- SQLite via EF Core (velora.db)
- Simple AuthService (register/login) with SHA256 hashing (demo only)
- ChatHub (SignalR) at /chathub with a Messages page using SignalR JS client
- Auto-migrate on startup (creates DB and tables)

Run steps:
1. Ensure .NET 8 SDK installed.
2. In project folder Velora.Server run:
   dotnet restore
   dotnet build
   dotnet run
3. App will auto-migrate and create velora.db (if not present).
4. Open https://localhost:5001

Notes:
- For production use, replace SHA256 with BCrypt and secure secrets.
- If you want a pre-populated velora.db (sample users + messages), ask and I will include it.
