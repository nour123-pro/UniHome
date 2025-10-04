import React, { useEffect, useState } from 'react';
import { IconButton, Badge, Popover, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import type { User } from '../../data/interfaces';
import { FetchNotificationsForUser } from '../../Services/AuthServices';
import { data } from 'react-router-dom';
export interface Notification {
    notificationId: string;
    userId: string;
    user?: User;  // define User interface separately
    userIdToNotify?: string | null;
    userToNotify?: User | null;
    createdAt: string;  // ISO string from API (DateTime serialized)
    isDeleted: boolean;
    notificationNotes?: string | null;
    notificationTitle?: string | null;
    notificationColor?: string | null;
    schduledAt?: string | null;
    isUrgent?: boolean | null;
  }
const NotificationButton = ({refresh}:{refresh:boolean}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const[notificationdata,setnotificationdata]=useState<Notification[]>([]);
  const[notifications,setnotification]=useState<any[]>([]);
  const HandleInitialization=async ()=>{
      const userid=localStorage.getItem("ui");
      if(userid!=null){
        const data=await FetchNotificationsForUser(userid);
        if(data?.status==200){
            setnotificationdata(data.data.data);
        }
        
      }
     

      const notificationss = notificationdata?.map((element: Notification) => ({
        id: element.notificationId,
        title: element.notificationTitle || 'No Title',
        createdAt: element.createdAt,
      })) || [];
      setnotification(notificationss);
      
     
  };
  const [ui, setUi] = useState(localStorage.getItem("ui"));

  useEffect(() => {
    if (ui==null) return;
    const handleStorageChange = () => {
      setUi(localStorage.getItem("ui"));
    };
  
    window.addEventListener("storage", handleStorageChange);
  
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);
   
  useEffect(() => {
    const HandleInitialization = async () => {
      if (!ui) return;
  
      const data = await FetchNotificationsForUser(ui);
      if (data?.status === 200) {
        setnotificationdata(data.data.data);
        const freshData =data.data.data;
        const notificationss = freshData.map((element: Notification) => ({
          id: element.notificationId,
          title: element.notificationTitle || 'No Title',
          createdAt: element.createdAt,
        }));
        setnotification(notificationss);
      }
    };
  
    HandleInitialization();
  }, [ui]);
  const HandleInitializationmain = async () => {
    if (!ui) return;

    const data = await FetchNotificationsForUser(ui);
    if (data?.status === 200) {
      setnotificationdata(data.data.data);
      const freshData =data.data.data;
      const notificationss = freshData.map((element: Notification) => ({
        id: element.notificationId,
        title: element.notificationTitle || 'No Title',
        createdAt: element.createdAt,
      }));
      setnotification(notificationss);
    }
  };
  useEffect(()=>{
    HandleInitializationmain();
  },[refresh]);
  const handleClick = (event: { currentTarget: React.SetStateAction<null>; }) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
    
      <IconButton 
    aria-label={"yiu have "}  
    className="icon status-purple" 
    style={{ color: 'var(--purple-lightest)' }}
    onClick={handleClick}
  >
     <Badge badgeContent={notifications.length} color="error">
          <MailIcon />
        </Badge>
    </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
       
      >
        <List sx={{ minWidth: 250 }} >
          {notifications.length === 0 ? (
            <ListItem>
              <ListItemText primary="No notifications" />
            </ListItem>
          ) : (
            notifications.map((notification) => (
              <ListItem key={notification.id} divider className=' smallfont'>
                 <ListItemText
    primary={notification.title}
    secondary={new Date(notification.createdAt).toLocaleString()}
    className='smallfont'
    primaryTypographyProps={{ fontSize: '10px' }}
    secondaryTypographyProps={{ fontSize: '7px', color: 'gray' }}
  />
   <ListItemIcon>
    <NotificationsIcon style={{ fontSize: '20px', color: 'var(--purple-lightest)' }} />
  </ListItemIcon>
               
              </ListItem>
            ))
          )}
        </List>
      </Popover>
    </>
  );
};

export default NotificationButton;
