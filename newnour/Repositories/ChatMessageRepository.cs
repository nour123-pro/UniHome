using Microsoft.EntityFrameworkCore;
using newnour.Data;
using newnour.Models;

namespace newnour.Repositories
{
    public class ChatMessageRepository:GenericRepository<ChatMessage>
    {
        public ChatMessageRepository(ApplicationDbContext dbContext):base(dbContext){

        }

        public async Task<List<ChatMessage>> AllWithNavigation(){
            var data = await _context.ChatMessages.Include(cm => cm.user).ToListAsync();
            return data;
        }

        public async Task<List<ChatMessage>> GetMessagesByCommunityAsync(Guid communityId)
{
    return await _context.ChatMessages
        .Where(m => m.CommunityId == communityId)
        .Include(m => m.user)
        .OrderBy(m => m.CreatedAt)
        .ToListAsync();
}


    public async Task CreateNotificationForMessage(Guid communityid,string message,Guid adminId){
            Console.WriteLine("adminid"+ adminId);
           // var admin = await _context.Users.c(adminId);  // could be null
    var community = await _context.Communities.FindAsync(communityid); // could be null

    //if (admin == null )
    //{
        // Log and return or throw a custom exception
      //  Console.WriteLine("Admin not found");
       // return;
    //}

    if (community == null )
    {
        // Log and return or throw a custom exception
        Console.WriteLine("Community not found");
        return;
    }

            var userCommunityLinks = await _context.UserCommunityLinks.Where(c=>c.CommunityId==communityid && c.isDeleted==false).ToListAsync();
           foreach (var item in userCommunityLinks)
           {
             Notification notification=new Notification{
            UserIdToNotify=item.UserId,
            NotificationTitle="New message in community"+item.community.CommunityName,
            NotificationNotes=message,
            UserId=adminId
           };
            await _context.Notifications.AddAsync(notification);
           
        };
           
            await _context.SaveChangesAsync();

        }

    }
}