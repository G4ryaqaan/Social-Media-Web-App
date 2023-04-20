import styles from './styles.module.css';
import Nav from '../Nav/Nav';
import { useState, useRef, useEffect } from 'react';

import axios from 'axios';
import jwt_decode from 'jwt-decode';

function Message() {
  const [showMessage, setShowMessage] = useState(false);
  const [aaa, setAaa] = useState('');

  function handleMessageBoxClick(senderId, userId, recipientId) {
    setShowMessage(true);
    const valueToSet = senderId === userId ? recipientId : senderId;
    setAaa(valueToSet);
    console.log(aaa)
  }
  
  function handleMessageBox(recipientId) {
    setShowMessage(true);
    setAaa(recipientId);
    console.log(aaa)
  }

  function handleMessageBoxClose(){
    setShowMessage(false);
  }

  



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
const unique = new Set(allConvos.map((message) => [message.sender, message.recipient].sort().join()));
const uniquePairs = new Set(messages && messages.map((message) => [message.sender, message.recipient].sort().join()));
const conversations = Array.from(uniquePairs).map((pair) => {
  const [sender, recipient] = pair.split(',');
  return [sender, recipient, messages && messages.filter((message) => message.sender === sender && message.recipient === recipient) || [],];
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
      console.log('messaged '+recipientId+'0');
    } catch (error) {
      console.log(error);
    }
  };


  const [displayCount, setDisplayCount] = useState(3);
  const handleShowMore = () => {
      setDisplayCount(displayCount + 5);
  };

  const [query, setQuery] = useState("");
  const [userData, setUserData] = useState({ users: [] });
  useEffect(() => {
      const fetchData = async () => {
        const res = await axios.get('http://localhost:8080/api/user/se?q='+query) 
        setUserData(res.data);
      };
      if (query.length === 0 || query.length > 2) fetchData();
    }, [query]);

  const [indexOfUser, setIndexOfUser] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  useEffect(() => {
    for(let i = 0; i < userData.users.length; i++){
      if(userData.users[i]['_id'] === userId){
        setIndexOfUser(i)
        break
      }
    }

    if (indexOfUser && userData.users) {
      const decodedImageString = atob(userData.users[indexOfUser]['profilePic'].split(',')[1]);
      const buffer = new ArrayBuffer(decodedImageString.length);
      const view = new Uint8Array(buffer);
      for (let i = 0; i < decodedImageString.length; i++) {
        view[i] = decodedImageString.charCodeAt(i);
      }
      const blob = new Blob([view], { type: 'image/png' }); 
      const imageUrl = URL.createObjectURL(blob);
      setImageUrl(imageUrl);
    }
  },[userData])

  

  function decodeBase64(index){
    const decodedImageString = atob(userData.users[index]['profilePic'].split(',')[1]);
    const buffer = new ArrayBuffer(decodedImageString.length);
    const view = new Uint8Array(buffer);
    for (let i = 0; i < decodedImageString.length; i++) {
      view[i] = decodedImageString.charCodeAt(i);
    }
    const blob = new Blob([view], { type: 'image/png' }); 
    const imageUrl = URL.createObjectURL(blob);
  
    return imageUrl;
  }

  return (
    <>
    { (!showMessage || window.innerWidth > 768) && <Nav/> 
    }
    <div className={styles.container}>
        <div className={styles.messageProfile_container}>
          <div className={styles.userCredentials}>
            <small> Online </small>
            <div className={styles.status}></div>
            <div className={styles.messageProfile}><img className={styles.post_img} src={imageUrl}/></div>
          </div>
        </div>

        <div className={styles.searchInput_container}>
            <input
                className={styles.searchInput}
                placeholder="Search..."
                onChange={(e) => setQuery(e.target.value.toLowerCase())}
            />
        </div>

        {query && userData.users.slice(0, displayCount).map((result, index) => {
          //const [senderId, recipientId] = result.split(',');

          if(result._id !== userId){
          return(
              <div onClick={() => handleMessageBox(result._id)}>
                  <div className={styles.searchProfile_container}>
                      <div className={styles.searchProfile}>
                          <div className={styles.searchProfileIMG}></div>

                          <div className={styles.searchProfileData}>
                              <strong className={styles.name}>{result.firstname} {result.lastname}</strong>
                              <p>{result.email}</p>
                          </div>

                          <div className={styles.newChat}> 
                              +
                          </div>
                      </div>
                  </div>
              </div>
        )}})}
        

        {!query && Array.from(unique).map((user, index) => {
          const [senderId, recipientId] = user.split(',');
          const sender = userData.users.find((user) => user._id === senderId);
          const recipient = userData.users.find((user) => user._id === recipientId);
          const senderFirstname = sender ? sender.firstname : '';
          const senderLastname = sender ? sender.lastname : '';
          
          let urlss = ''
          if(indexOfUser && userData.users){
             urlss = decodeBase64(index);
          }

          return (
            <div className={styles.message_container} onClick={() => handleMessageBoxClick(senderId, userId, recipientId)}>
              <div className={styles.message}>
                <div className={styles.recieverProfile}>{indexOfUser && userData.users && <img className={styles.post_img} src={urlss}/>}</div>

                <div className={styles.recieverData}>
                  <strong className={styles.name}>
                    {senderFirstname === userId ? recipient.firstname : (sender ? sender.firstname : '')} {senderLastname === userId ? recipient.lastname : (sender ? sender.lastname : '')}
                   
                  </strong>
                  <p>Message</p>
                </div>

                <div className={styles.message_Timestamp}>
                  
                </div>
              </div>
            </div>
          )
        })}



    </div>
    
    {showMessage && 
    <div className={styles.messageInput_fluid_container}>
      
      {(!showMessage || window.innerWidth < 768) && 
        <div className={styles.messageInput_close}>
            <button onClick={handleMessageBoxClose}>V</button>
        </div>
      }

      <div className={styles.messageInput_container} ref={messageContainerRef} style={{ scrollBehavior: 'smooth' }}>
      
        {messages !== null && messages.map((message, index) => {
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

    {(!showMessage && window.innerWidth > 768) && 
      <div className={styles.messageInput_fluid_container}>
        <div className={styles.noMessageFound}>
          <div className={styles.noMessageFoundIcon}>
              <svg className={styles.navLink} width="75" height="75" viewBox="0 0 25 26" fill="none">
                  <path d="M19.3321 23.9871C18.9713 23.9871 18.6105 23.894 18.2846 23.6961L13.6175 20.926C13.1287 20.9144 12.6399 20.8796 12.1744 20.8098C11.8601 20.7632 11.5924 20.5536 11.4761 20.251C11.3597 19.9484 11.4179 19.6225 11.6274 19.3781C12.3955 18.4819 12.7912 17.4112 12.7912 16.2706C12.7912 13.4541 10.3122 11.1613 7.26288 11.1613C6.1223 11.1613 5.02826 11.4756 4.10881 12.0809C3.85277 12.2438 3.53853 12.2671 3.2592 12.139C2.99151 12.011 2.79367 11.7549 2.75875 11.4523C2.72384 11.1264 2.70056 10.8006 2.70056 10.4631C2.70056 4.69032 7.70514 0 13.8503 0C19.9955 0 25.0001 4.69032 25.0001 10.4631C25.0001 13.6288 23.5336 16.5383 20.9498 18.5285L21.3455 21.6943C21.4387 22.4857 21.0895 23.2306 20.4261 23.6612C20.1002 23.8707 19.7162 23.9871 19.3321 23.9871ZM13.8387 19.1686C14.0016 19.157 14.1646 19.2036 14.3042 19.2968L19.1808 22.1948C19.3088 22.2762 19.4135 22.2413 19.4834 22.1948C19.5416 22.1598 19.6347 22.0667 19.6114 21.9038L19.1575 18.2259C19.1226 17.9 19.2622 17.5859 19.5183 17.3997C21.8926 15.7354 23.2543 13.198 23.2543 10.4397C23.2543 5.63303 19.0411 1.72248 13.8503 1.72248C8.85736 1.72248 4.76057 5.35376 4.45797 9.91607C5.33086 9.57855 6.2736 9.39231 7.25124 9.39231C11.2666 9.39231 14.5254 12.4648 14.5254 16.2473C14.537 17.2715 14.2926 18.2608 13.8387 19.1686Z" fill="#292D32"/>
                  <path d="M3.864 25.0116C3.5614 25.0116 3.27043 24.9301 3.00275 24.7555C2.47901 24.418 2.1997 23.8361 2.26953 23.2192L2.50229 21.4269C0.931084 20.1466 0 18.2496 0 16.2594C0 13.9898 1.18714 11.8716 3.17734 10.603C4.37611 9.82325 5.796 9.4043 7.2741 9.4043C11.2894 9.4043 14.5482 12.4768 14.5482 16.2594C14.5482 17.7956 13.9896 19.3087 12.9654 20.5074C11.6502 22.1019 9.68328 23.033 7.51851 23.1028L4.6787 24.7904C4.42265 24.9417 4.14333 25.0116 3.864 25.0116ZM7.26246 11.15C6.12188 11.15 5.02784 11.4643 4.1084 12.0695C2.61866 13.0238 1.73414 14.5834 1.73414 16.2594C1.73414 17.8771 2.52558 19.3552 3.9222 20.3096C4.18989 20.4958 4.32954 20.81 4.29463 21.1359L4.03858 23.1261L6.82019 21.4734C6.95986 21.392 7.11116 21.3454 7.26246 21.3454C8.97333 21.3454 10.5911 20.6122 11.6153 19.3669C12.3835 18.459 12.7908 17.3883 12.7908 16.2477C12.7908 13.4428 10.3118 11.15 7.26246 11.15Z" fill="#292D32"/>
              </svg>
          </div>
          <div className={styles.noMessageFoundText}>
            Start Messaging!
          </div>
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