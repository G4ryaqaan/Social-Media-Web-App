import styles from './styles.module.css';
import Nav from '../Nav/Nav';
import { useState, useRef, useEffect } from 'react';

import axios from 'axios';
import jwt_decode from 'jwt-decode';

function Message() {
  const [showMessage, setShowMessage] = useState(false);
  const [aaa, setAaa] = useState('');

  function handleMessageBoxClick(senderId, userId, recipientId) {
    setShowMessage(!showMessage);
    const valueToSet = senderId === userId ? recipientId : senderId;
    setAaa(valueToSet);
    console.log(aaa)
  }

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768) {
        setShowMessage(true);
      } else {
        setShowMessage(false);
      }
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  const [messages, setMessages] = useState([]);
  const messageContainerRef = useRef(document.createElement('div'));


  const senderId = '6412f4b60dcf749ceace1d7a';//643186aca83c79a382f59ff7
  const recipientId = aaa; // 643b8dbea637eb0644275883
  const reciever = recipientId; // wh you upload for

  const token = localStorage.getItem('token');
  const decodedToken = jwt_decode(token);
  const userId = decodedToken._id;

  useEffect(() => {
    async function fetchMessages() {
        const url = `http://localhost:8080/api/message/${userId}/${recipientId}`;
      const response = await axios.get(url);
      setMessages(response.data);
    }

    fetchMessages();
  }, [messages]); // senderId, recipientId


  const [allConvos, setAllConvos] = useState([]);
  useEffect(() => {
    async function fetchMessages() {
        const url = `http://localhost:8080/api/message/${userId}`;
      const response = await axios.get(url);
      setAllConvos(response.data);
    }

    fetchMessages();
  }, [allConvos]); // senderId, recipientId

// Create a set of all unique sender-recipient pairs
const uniquePairs = new Set(messages.map((message) => [message.sender, message.recipient].sort().join()));
const unique = new Set(allConvos.map((message) => [message.sender, message.recipient].sort().join()));


// Create a 2D array of conversations, with each sub-array representing a conversation between two users
const conversations = Array.from(uniquePairs).map((pair) => {
  const [sender, recipient] = pair.split(',');
  return [sender, recipient, messages.filter((message) => message.sender === sender && message.recipient === recipient)];
});


  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTo({
        bottom: messageContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const createPost = async (sender, reciever, message) => {
    try {
      const url = 'http://localhost:8080/api/message';
      await axios.post(url, {
        sender: sender,
        recipient: reciever,
        message: message,
      });
    } catch (error) {
      console.log(error)
    }
  }
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const sender = userId
    const message = e.target.message.value;
    try {
      await createPost(sender, reciever, message);
      console.log('messaged');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
    { (!showMessage || window.innerWidth > 768) && <Nav/> 
    }
    <div className={styles.container}>
        <div className={styles.messageProfile_container}>
          <strong className={styles.g}> + </strong>
          <small> Online </small>
          <div className={styles.status}></div>
          <div className={styles.messageProfile}></div>
        </div>

        {Array.from(unique).map((user) => {
          const [senderId, recipientId] = user.split(',');
          return(
            <div className={styles.message_container} onClick={() => handleMessageBoxClick(senderId, userId, recipientId)}>
              <div className={styles.message}>
                <div className={styles.recieverProfile}></div>

                <div className={styles.recieverData}>
                    <strong className={styles.name}>{senderId === userId ? recipientId : senderId}</strong>
                    <p>Message</p>
                </div>

                <div className={styles.message_Timestamp}>
                    2hrs ago
                </div>

              </div>
            </div>
          )
        })}

    </div>
    {showMessage && 
    <div className={styles.messageInput_fluid_container}>
      
      { (!showMessage || window.innerWidth < 768) && 
        <div className={styles.messageInput_close}>
            <button onClick={handleMessageBoxClick}>V</button>
        </div>
      }

      <div className={styles.messageInput_container} ref={messageContainerRef} style={{ scrollBehavior: 'smooth' }}>
      

        {messages.map((message, index) => {
          if (message.sender == userId) {
            return (
              <div className={styles.messageSender}>
                <div className={styles.messageSenderData}>
                  {message.message}
                </div>
              </div>
            )
          } else {
            return (
              <div className={styles.messageReciever}>
                <div className={styles.messageRecieverProfile}></div>
                <div className={styles.messageRecieverData}>
                  {message.message}
                </div>
              </div>
            )
          }
        })}
        
        {
        <div className={styles.messageInput}>
          <form onSubmit={handleSubmit}>
            <textarea type="text" name="message" />
            <button type='submit'>V</button>
          </form>
      </div>}


      </div>
    </div>
    }
    </>
  );
}


export default Message;



/*
function MessageInput() {
  //const [i, setI] = useState([0,1,0,1,0,0,1,4,3,4,2,4,2,5,3,5,2,5,2,5,2,4,2,5,3,4]);
  const [messages, setMessages] = useState([]);
  const messageContainerRef = useRef(null);

  const senderId = '6412f4b60dcf749ceace1d7a';
  const recipientId = '643186aca83c79a382f59ff7';

  const token = localStorage.getItem('token');
  const decodedToken = jwt_decode(token);
  const userId = decodedToken._id;

  useEffect(() => {
    async function fetchMessages() {
        const url = `http://localhost:8080/api/message/${senderId}/${recipientId}`;
      const response = await axios.get(url);
      setMessages(response.data);
    }

    fetchMessages();
  }, [messages]); // senderId, recipientId




  useEffect(() => {
    messageContainerRef.current.scrollTo({
      bottom: messageContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages]);

  const createPost = async (sender, reciever, message) => {
    try {
      const url = 'http://localhost:8080/api/message';
      await axios.post(url, {
        sender: sender,
        recipient: reciever,
        message: message,
      });
    } catch (error) {
      console.log(error)
    }
  }
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const sender = userId
    const reciever = '6412f4b60dcf749ceace1d7a'
    const message = e.target.message.value;
    try {
      await createPost(sender, reciever, message);
      console.log('messaged');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.messageInput_fluid_container}>
      <div className={styles.messageInput_container} ref={messageContainerRef} style={{ scrollBehavior: 'smooth' }}>

        {messages.map((message, index) => {
          if (message.sender == userId) {
            return (
              <div className={styles.messageSender}>
                <div className={styles.messageSenderData}>
                  {message.message}
                </div>
              </div>
            )
          } else {
            return (
              <div className={styles.messageReciever}>
                <div className={styles.messageRecieverProfile}></div>
                <div className={styles.messageRecieverData}>
                  {message.message}
                </div>
              </div>
            )
          }
        })}
        
        {
        <div className={styles.messageInput}>
          <form onSubmit={handleSubmit}>
            <textarea 
              type="text" 
              name="message" 
              id=""
            />

            <button type='submit'>V</button>
          </form>
      </div>}


      </div>
    </div>
  )
}


export default Message;


            /*return(
        <div className={styles.messageReciever}>
          <div className={styles.messageRecieverProfile}></div>
          <div className={styles.messageRecieverData}>
              15 years you know damnnnnn 15 years you know damnnnnn
          </div>
        </div>
            )*/