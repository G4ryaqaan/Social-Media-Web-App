import styles from './styles.module.css';
import Nav from '../Nav/Nav';


function Message() {

  return (
    <>
    <Nav/>
    <div className={styles.message_container}>
        <div className={styles}></div>
    </div>
    </>
  );
}

export default Message;