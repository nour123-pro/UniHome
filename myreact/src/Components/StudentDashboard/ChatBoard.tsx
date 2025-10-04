import React, { useEffect, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import ChatUI from './ChatUI';
import Navbar from '../Navbar';
import Navbar2 from './Navbar';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../data/interfaces';
import SideBar from '../SideBar';
import { DeleteCommunitySubsciption, FetchCommunities, FetchUserCommunitiesForUser, FetchUsersCommunities, SaveCommunityEnrollment } from '../../Services/AuthServices';
import Swal from 'sweetalert2';

type Account2 = {
  userId: string;
 // accountName: string;
  //accountProfileImage?: string;
};





 
export type ChatMessage = {
    chatMessageId: string;
  content: string;
  accountId?:string;
  createdAt: string;
  userId:string;
  user?:User;
  account?:any;
};

const ChatApp = () => {
    const [selectedCommunityId, setSelectedCommunityId] = useState<string>(""); // initialize with community user selected
    const [searchItem, setSearchItem] = useState('')
 
  const [connection, setConnection] = useState<signalR.HubConnection | null>(null);
  const [connectionId, setConnectionId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  const[communities,setcommunities]=useState<any[]>([]);
  const[expand,setexpand]=useState<boolean>(true);
  const[usercommunities,setusercommunites]=useState<any[]>([]);
  const[currentusercommunities,setcurrentusercommunities]=useState<any[]>([]);
  const[filteredcommunities,setfilteredcommunities]=useState<any[]>();
  const[filteredcommunitiescurrent,setfilteredcommunitiecurrent]=useState<any[]>();
  const[refresh,setrefresh]=useState<boolean>(false);
  // Simulate current logged-in user account
  const users = [
    { firstName: "John", id: 1 },
    { firstName: "Emily", id: 2 },
    { firstName: "Michael", id: 3 },
    { firstName: "Sarah", id: 4 },
    { firstName: "David", id: 5 },
    { firstName: "Jessica", id: 6 },
    { firstName: "Daniel", id: 7 },
    { firstName: "Olivia", id: 8 },
    { firstName: "Matthew", id: 9 },
    { firstName: "Sophia", id: 10 }
  ]

  const ui = localStorage.getItem("ui");
  const username=localStorage.getItem("username");
  const account: Account2 = {
    userId: ui?ui:""
  };
  const [filteredUsers, setFilteredUsers] = useState(users)
 

  useEffect(() => {
    if (!selectedCommunityId) return; // don't connect if no community selected yet
   
    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5000/chatHub')
      .withAutomaticReconnect()
      .build();
  
    newConnection.start()
      .then(async () => {
        console.log('Connected to SignalR');
  
        const id = await newConnection.invoke<string>("GetConnectionId");
        setConnectionId(id);
  
        // Listen for messages only for this community
        newConnection.on("LoadMessages", (data: ChatMessage[]) => {
          setMessages(data);
        });
  
        newConnection.on("ReceiveMessage", (account, msg, messageId, timestamp, userselected) => {
          setMessages(prev => [
            ...prev,
            {
              chatMessageId: messageId,
              content: msg,
              userId: account.userId,
              createdAt: timestamp,
              user: userselected
            }
          ]);
        });
  
        // Join the community group on the server
        await newConnection.invoke("JoinCommunity", selectedCommunityId);
  
        // Load messages for this community
        await newConnection.invoke("LoadMessages", selectedCommunityId);
      })
      .catch(e => console.error('Connection failed: ', e));
  
    setConnection(newConnection);
  
    return () => {
      newConnection.stop();
    };
  }, [selectedCommunityId]);  // rerun this effect if community changes
  
  
 
  // This will be passed to ChatUI to send messages
  const sendingMessage = (msg: string) => {
    if (connection) {
      const messageId = crypto.randomUUID(); // or any unique ID generator
      const timestamp = new Date().toISOString();
      
      connection.invoke("SendMessage", account, msg, messageId, timestamp,selectedCommunityId)
        .catch(e => console.error(e));

        setrefresh((prev) => !prev); 
   
  };
}
useEffect(()=>{
   console.log("data",messages);
  
},[messages]);
const handleSelectCommunity = (communityId: string) => {
    setSelectedCommunityId(communityId);
    setMessages([]); // clear old messages when switching community
  };

  const fetchdata=async ()=>{
    if(ui==null) return;
    const[d,b,m]=await Promise.all([
      FetchCommunities(),
      FetchUsersCommunities(),
      FetchUserCommunitiesForUser(ui)
    ])
  
    
    setcommunities(d?.data.data);
    setusercommunites(b?.data.data);
    setcurrentusercommunities(m?.data.data);

    setfilteredcommunities(d?.data.data);
    setfilteredcommunitiecurrent(m?.data.data)

   
   

  };
  useEffect(()=>{
     fetchdata();
     const datawanted=usercommunities.filter(l=>l.userId==ui);
     console.log("datawanted",datawanted);
  },[]);

  const HandleEnrollmnet=async (communityId: any)=>{
    const ui=localStorage.getItem("ui");
    if(ui==null) return;
    const payload={
      CID:communityId,
      UID:ui
    }
    const reponse=await SaveCommunityEnrollment(payload);
    if(reponse?.status==200){
      Swal.fire({
        title:"Success",
        text:"Thank you for Joining the club",
        icon:"success",
        
      }).then(()=>{
        fetchdata()
      })

    }
    
    
  }


  const handleInputChange = (e) => { 
    const searchTerm = e.target.value;
    setSearchItem(searchTerm)

    

    const filteredcommunities=communities.filter((community)=>
    community.communityName.toLowerCase().includes(searchTerm.toLocaleLowerCase()))

    //const filteredcommunities2=usercommunities.filter((community)=>
      //community.communityName.toLowerCase().includes(searchTerm.toLocaleLowerCase()))
    console.log("here i am clciking the element",usercommunities);
    const filteredcommunities3 = currentusercommunities.filter((community) =>
      community.community &&
      community.community.communityName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    console.log("here i am clciking the element",filteredcommunities3);
    setfilteredcommunities(filteredcommunities);
    setfilteredcommunitiecurrent(filteredcommunities3);
  }

  const WithdrawEnrollment=async (comunityid:string)=>{
    const ui=localStorage.getItem("ui");
    if(ui==null) return;
     const payload={
      CID:comunityid,
      UID:ui

     };
     const result=await DeleteCommunitySubsciption(payload);
     if(result?.status==200){
      Swal.fire({
        title:"Success",
        text:"Canceled Community Subscription",
        icon:"success"
        
      }).then(()=>{
        fetchdata();
      })
     }else{
      Swal.fire({
        title:'Failed',
        text:"Failed In Canceling Community Subscription",
        icon:"error"
      })
     }
  }

 
  return (
    <div className='container1  '>
      <Navbar2 refresh={refresh}></Navbar2>
     
      <div className='fullwidth flex-row 'style={{width:'100%',height:'100%'}}  >
     
   

         {/* Left Sidebar */}
         <div className={`sidechatbar  ${expand?"expand":''}`  }>
    <div className="flex-item mb-4 ">
        <div className="IconDiv icon blackcolor" onClick={()=>setexpand(!expand)}>
            <i className="fi fi-ts-arrow-left-from-arc" ></i>
        </div>
        <div>
            <div className="font-semibold"></div>
            <div className={`text-sm text-gray-500  ${expand==true?"notvisible":""}`}>
              {ui?(
                   `Welcome ${username}`
              ):(
              <p>Welcome</p>
              )}
              
            </div>
        </div>
    </div>

    <div className="search-container">
        <input className="search-input" placeholder="Search message" type="text"  onChange={handleInputChange} />
        <i className="fas fa-search search-icon"></i>
    </div>
   

    <div className="message-container">
    <div className="message-list-container">
      {filteredcommunitiescurrent && filteredcommunitiescurrent.length>0?(
        filteredcommunitiescurrent.map((cu:any)=>(
          <div 
          className={`message-item ${selectedCommunityId === cu.communityId ? 'selected1' : ''}`} 
          key={cu.communityId} 
          onClick={() => {
            handleSelectCommunity(cu.communityId)
          }}
        >
         
                
                <div className='icon rounded-img graytext'>{cu.community.communityName.charAt(0)}</div>
                
                <div className={`message-content graytext ${expand==true?" notvisible ":""}`}>
                  <div className="message-title">📖 {cu.community.communityName}</div>
                  <div className="message-description">
                    🏔️ {cu.community.chatRoomDescription}
                  </div>
                </div>
                
                <div className={`message-meta  ${expand==true?" notvisible ":""}`} style={{display:'flex',flexDirection:'column'}}>
                  <span className="message-time">
                    {new Date(cu.community.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                
                  <div className='icon  smallfont graytext status-yellow flex-row status-blue'
                  onClick={()=>WithdrawEnrollment(cu.communityId)}
                  >Enrolled
                  <i className="fas fa-comments text-gray-400"></i>
                  </div>
                </div>
              </div>
))
     
           
      ):(
       <div className='fullwidth flex-row centered'><span
       className='icon' style={{whiteSpace:'nowrap'}}
       >Not enrolled yet</span></div>
      )}
      <div className='border'></div>
  {filteredcommunities && filteredcommunities.length > 0 ? (
   filteredcommunities.filter(c => 
    !currentusercommunities?.find(communi => communi.communityId === c.communityId)
  ).map((chatroom: any)  => (
      <div 
  className={`message-item   ${selectedCommunityId === chatroom.communityId ? 'selected1' : ''}`} 
  key={chatroom.communityId} 
  onClick={() => {
    handleSelectCommunity(chatroom.communityId)
  }}
>
 
        
        <div className='icon rounded-img graytext'>{chatroom.communityName.charAt(0)}</div>
        
        <div className={`message-content graytext ${expand==true?" notvisible ":""}`}>
          <div className="message-title">📖 {chatroom.communityName}</div>
          <div className="message-description">
            🏔️ {chatroom.chatRoomDescription}
          </div>
        </div>
        
        <div className={`message-meta  ${expand==true?" notvisible ":""}`} style={{display:'flex',flexDirection:'column'}}>
          <span className="message-time">
            {new Date(chatroom.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        
          <div className='icon purple-background smallfont graytext'
          onClick={()=>HandleEnrollmnet(chatroom.communityId)}
          >Enroll
          <i className="fas fa-comments text-gray-400"></i>
          </div>
        </div>
      </div>
    ))
  ) : (
    <div className="text-center py-4 text-gray-500">
      No chat rooms available
    </div>
  )}
</div>

        

       
    </div>
</div>
    
      <ChatUI
        account={account}
        messages={messages}
        sendingMessage={sendingMessage}
        expand={expand}
      />
      </div>
    </div>
  );
};

export default ChatApp;
