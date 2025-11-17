using Microsoft.AspNetCore.SignalR;

public class CallHub : Hub
{
    public async Task CallUser(string targetUser)
    {
        await Clients.User(targetUser).SendAsync("IncomingCall", Context.UserIdentifier);
    }

    public async Task AcceptCall(int caller)
    {
        await Clients.User(caller.ToString()).SendAsync("CallAccepted");
    }

    public async Task SendOffer(string offer, string target)
    {
        await Clients.User(target).SendAsync("ReceiveOffer", offer);
    }

    public async Task SendAnswer(string answer, string target)
    {
        await Clients.User(target).SendAsync("ReceiveAnswer", answer);
    }

    public async Task SendIce(string ice, string target)
    {
        await Clients.User(target).SendAsync("ReceiveIce", ice);
    }

    public async Task EndCall()
    {
        await Clients.Others.SendAsync("CallEnded");
    }

    public async Task SendChat(string msg)
    {
        await Clients.Others.SendAsync("ReceiveChat", msg);
    }
}
