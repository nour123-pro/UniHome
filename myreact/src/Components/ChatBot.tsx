import React from "react";
import Chatbot from "react-chatbotify";

const flow = {
  start: {
    message: "Who are you?",
    path: "end",
  },
  end: {
    message: (params: { userInput: unknown }) => `Hi ${params.userInput}!`,
    chatDisabled: true,
  },
};

const styles = {
  backgroundColor: "#f0f0f0",
  fontFamily: "var(--font1)",
  headerBgColor: "#4a90e2",
  botMessageColor: "#e1e1e1",
  userMessageColor: "#4a90e2",
  chatInputBgColor: "pink",
  chatInputTextColor: "#000",
  sendButtonColor: "#4a90e2",
};

const MyChatbot = () => {
  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <Chatbot flow={flow} styles={styles} />
    </div>
  );
};

export default MyChatbot;
