import styles from './styles.module.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function App() {

  return (
    <div className={styles.profile_container}>
        <div className={styles.banner}>
            <div className={styles.banner_info}></div>
        </div>

        <div className={styles.profile_details}>
            <div className={styles.profile}></div>
            <h2> Algo-Prodigy </h2>
            <p>@HandleName</p>
            <p>If ones loyalty wavers in time of tormoil then they were never loyal to begin with.</p>
        </div>

        <div className={styles.profile_stats}>
            <div className={styles.stat}>
                <h3> 4 </h3>
                <p> Uploads </p>
            </div>

            <div className={styles.stat}>
                <h3> 17 </h3>
                <p> Followers </p>
            </div>

            <div className={styles.stat}>
                <h3> 264 </h3>
                <p> Following </p>
            </div>
        </div>

        <div className={styles.profile_posts}>
            <div className={styles.post_img}></div>
            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eos aliquam fugiat, nostrum error voluptate?</p>
            <div className={styles.post_data}>
                <div className={styles.post_likes}>
                    <div className={styles.heart}></div>
                    <p> 321 </p>
                </div>
                <div className={styles.post_more}></div>
            </div>
        </div>

    </div>
  );
}

export default App;