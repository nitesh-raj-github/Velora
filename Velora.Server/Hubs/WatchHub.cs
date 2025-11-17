using Microsoft.AspNetCore.SignalR;

namespace Velora.Server.Hubs
{
    public class WatchHub : Hub
    {
        public async Task SendChat(string msg)
            => await Clients.Others.SendAsync("ReceiveChat", msg);

        public async Task LoadVideo(string url)
            => await Clients.Others.SendAsync("LoadVideo", url);

        public async Task PlayVideo(string time)
            => await Clients.Others.SendAsync("PlayVideo", time);

        public async Task PauseVideo(string time)
            => await Clients.Others.SendAsync("PauseVideo", time);

        public async Task SeekVideo(string time)
            => await Clients.Others.SendAsync("SeekVideo", time);
    }
}
