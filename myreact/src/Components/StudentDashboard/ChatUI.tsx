import React, { useState } from 'react';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';
import "../StudentDashboard/chat.css"
import type { ChatMessage } from './ChatBoard';
export type ChatUIProps = {
  account: Account;
  messages: ChatMessage[];
  sendingMessage: (msg: string) => void;
  expand:boolean
};

  
export default function ChatUI({ account, messages, sendingMessage,expand}: ChatUIProps) {
  const [newmessage, setnewmessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const showbutton = newmessage.trim().length > 0;
  const ui=localStorage.getItem("ui");

  const onEmojiClick = (emojiData: EmojiClickData) => {
    setnewmessage(prev => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };


  return (
    <div className={`mainchatarea dashed-container ${expand==true?"expand":""}`}>
      <div className='--dark-theme' id="chat">
        <div className="chat__conversation-board">
  


{messages?.map((message) => (
            <div key={message.chatMessageId} className={`chat__conversation-board__message-container ${message.userId ===ui  ? 'reversed' : ''}`}>
              <div className="chat__conversation-board__message__person">
                <div className="chat__conversation-board__message__person__avatar">
                    {message.account?(
 <img 
 src={`data:image/jpeg;base64,${message.account}`} 
 alt="Profile" 
/>
                    ):(
                        <span className="avatar2">
                        
                            <span className="whitetext fullwidth blackcolor " style={{display:'flex',justifyContent:'center',alignItems:'center'}}> {message.user?.firstName.charAt(0)}
                           
                            </span>
                      </span>       
                    )}
                 
                </div>
                <span className="chat__conversation-board__message__person__nickname smallfont">
                  {message.user?.firstName+" "+message.user?.lastName}
                </span>
              </div>
              
              <div className={`chat__conversation-board__message__context ${message.userId ===ui ? 'purple' : ''}`}>
                <span className='message-date graytext smallfont'>{message.createdAt}</span>
                <div className="chat__conversation-board__message__bubble">
                  <span>{message.content}</span>
                </div>
              </div>
              
              <div className="chat__conversation-board__message__options">
                <button className="btn-icon chat__conversation-board__message__option-button option-item emoji-button">
                  <svg className="feather feather-smile sc-dnqmqq jxshSx" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" y1="9" x2="9.01" y2="9"></line>
                    <line x1="15" y1="9" x2="15.01" y2="9"></line>
                  </svg>
                </button>
                
                <button className="btn-icon chat__conversation-board__message__option-button option-item more-button">
                  <svg className="feather feather-more-horizontal sc-dnqmqq jxshSx" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="1"></circle>
                    <circle cx="19" cy="12" r="1"></circle>
                    <circle cx="5" cy="12" r="1"></circle>
                  </svg>
                </button>
              </div>
            </div>
          ))}

        </div>

        <div className="chat__conversation-panel">
          <div className="chat__conversation-panel__container">
            <button
              className="chat__conversation-panel__button panel-item btn-icon emoji-button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              {/* Emoji icon SVG or emoji symbol */}
              😀
            </button>

            {showEmojiPicker && <EmojiPicker onEmojiClick={onEmojiClick} />}

            <input
              className="chat__conversation-panel__input panel-item"
              placeholder="Type a message..."
              onChange={(e) => setnewmessage(e.target.value)}
              value={newmessage}
            />

            <button
              className="chat__conversation-panel__button panel-item btn-icon send-message-button"
              style={{ opacity: showbutton ? 1 : 0.1, pointerEvents: showbutton ? 'auto' : 'none' }}
              onClick={() => {
                sendingMessage(newmessage);
                setnewmessage('');
              }}
            >
              {/* Send Icon SVG or Unicode character */}
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
