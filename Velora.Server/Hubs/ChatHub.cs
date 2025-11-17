using Microsoft.AspNetCore.SignalR;
using Velora.Server.Models;

namespace Velora.Server.Hubs
{
    public class ChatHub : Hub
    {
        public async Task SendMessage(string user, string message)
        {
            var m = new ChatMessage { UserName = user, Message = message };
            await Clients.All.SendAsync("ReceiveChat", m.UserName + ": " + m.Message);
        }
    }
}
