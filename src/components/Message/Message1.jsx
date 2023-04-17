import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MessageList() {
  const [messages, setMessages] = useState([]);

  const senderId = '6412f4b60dcf749ceace1d7a';
  const recipientId = '643186aca83c79a382f59ff7';

  useEffect(() => {
    async function fetchMessages() {
        const url = `http://localhost:8080/api/message/${senderId}/${recipientId}`;
      const response = await axios.get(url);
      setMessages(response.data);
    }

    fetchMessages();
  }, [senderId, recipientId]);

  console.log(messages)

  return (
    <div>
      {messages.map(message => (
        <div key={message._id}>
          <p>Sender: {message.sender}</p>
          <p>Recipient: {message.recipient}</p>
          <p>Message: {message.message}</p>
          <p>Created At: {message.createdAt}</p>
          <p> _ </p>
        </div>
      ))}
    </div>
  );
}

export default MessageList;