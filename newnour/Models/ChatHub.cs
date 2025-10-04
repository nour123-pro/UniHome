using Microsoft.AspNetCore.SignalR;
using System.Threading.Tasks;
using newnour.Models;
using newnour.Repositories;
using Microsoft.Identity.Client;
using Microsoft.AspNetCore.Authorization;

public class ChatHub : Hub
{
   
    private readonly ChatMessageRepository _chatmessagerepo;
    private readonly UserRepository _userrepository;
   

    public ChatHub(ChatMessageRepository chatMessageRepository,UserRepository userRepository){
        _chatmessagerepo = chatMessageRepository;
        _userrepository = userRepository;
    }
    public Task<string> GetConnectionId()
    {
        
        return Task.FromResult(Context.ConnectionId);
    }
    
    public async Task SendMessage(ChatUser user, string message, string messageId, string timestamp,string communityId)
    {
        // Broadcast full message details to all clients
         var parsedCommunityId = Guid.Parse(communityId);
        ChatMessage? chatMessage = new ChatMessage
        {
            UserId = Guid.Parse(user.UserId),
            Content = message,
            CommunityId=parsedCommunityId

        };
        Console.WriteLine("here ia mmmmmm"+chatMessage.UserId);
        await _chatmessagerepo.AddAsync(chatMessage);
        var wanted = await _userrepository.GetAdmin();
        if(wanted!=null&&wanted.isDeleted==false){
 await _chatmessagerepo.CreateNotificationForMessage(Guid.Parse(communityId), "New message in community", wanted.Id);
        }else{
            Console.WriteLine("admin not found here i am ");
        }
       
        var userselected = await _userrepository.GetByIdAsync(Guid.Parse(user.UserId));
       
        await Clients.Group(communityId).SendAsync("ReceiveMessage", user, message, messageId, timestamp,userselected);
    }

    public async Task LoadMessages(string communityId){
       var communityGuid = Guid.Parse(communityId);
    var data = await _chatmessagerepo.GetMessagesByCommunityAsync(communityGuid);

    // Send only to clients in this community group
    await Clients.Group(communityId).SendAsync("LoadMessages", data);
        
    }

    public async Task JoinCommunity(string communityId){
          await Groups.AddToGroupAsync(Context.ConnectionId, communityId);

    }

   
}

public class ChatUser
{
    public string UserId { get; set; } 
    public string? AccountId { get; set; }
    
   
}
