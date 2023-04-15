import styles from './styles.module.css';
import Nav from '../Nav/Nav';
import { useState, useRef, useEffect } from 'react';

function Message() {
  const [showMessage, setShowMessage] = useState(true);

  function handleMessageBoxClick() {
    setShowMessage(true);
  }

  return (
    <>
    <Nav/>
    <div className={styles.container}>
        <div className={styles.messageProfile_container}>
          <small> Online </small>
          <div className={styles.status}></div>
          <div className={styles.messageProfile}></div>
        </div>

        <div className={styles.message_container} onClick={handleMessageBoxClick}>
          <div className={styles.message}>
            <div className={styles.recieverProfile}></div>

            <div className={styles.recieverData}>
                <strong className={styles.name}>Eddie Murphy</strong>
                <p>Don Du Donn</p>
            </div>

            <div className={styles.message_Timestamp}>
                {/*timeDiff < 60 && `${timeDiff}s ago`*/}
                2hrs ago
            </div>

          </div>
        </div>

    </div>
    {showMessage && MessageInput()}
    </>
  );
}

function MessageInput() {
  //const [i, setI] = useState([0,1,0,1,0,0,1,4,3,4,2,4,2,5,3,5,2,5,2,5,2,4,2,5,3,4]);
  const [i, setI] = useState([0,1,0,1,0,0,1]);
  const messageContainerRef = useRef(null);

  useEffect(() => {
    messageContainerRef.current.scrollTo({
      bottom: messageContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [i]);

  return (
    <div className={styles.messageInput_fluid_container}>
      <div className={styles.messageInput_container} ref={messageContainerRef} style={{ scrollBehavior: 'smooth' }}>
        
        {i.map((i, index) => {
          if (index % 2 == 1) {
            return (
              <div className={styles.messageReciever}>
                <div className={styles.messageRecieverProfile}></div>
                <div className={styles.messageRecieverData}>
                  15 years you know damnnnnn 15 years you know damnnnnn
                </div>
              </div>
            )
          } else {
            return (
              <div className={styles.messageSender}>
                <div className={styles.messageSenderData}>
                  15 years you know damnnnnn 15 years you know damnnnnn
                </div>
              </div>
            )
          }
        })}
        
        <div className={styles.messageInput}>
          <form action="">
            <input 
              type="text"
              name=''
              className=''
            />
            <button type=''>V</button>
          </form>
        </div>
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