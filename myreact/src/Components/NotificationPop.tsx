import * as React from 'react';
import { useNotifications } from '@toolpad/core/useNotifications';
import Button from '@mui/material/Button';

export default function NotificationPopUp({text}:{text:string}) {
  const notifications = useNotifications();
  React.useEffect(()=>{
    notifications.show(text, { autoHideDuration: 1000 });
  });
 
}