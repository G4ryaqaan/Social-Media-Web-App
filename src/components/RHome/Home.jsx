import styles from './styles.module.css';
import Nav from '../Nav/Nav';

function Home() {

  return (
    <>
    <Nav/>

    <div className={styles.home_container}>
        <div className={styles.home_header}>
            <h2>KaijoCo.</h2>
            <div className={styles.home_notifications}></div>
        </div>

        <a href='#' className={styles.home_createPost}>
            <div className={styles.home_uploadSVG}></div>
            <p className={styles.home_makePost}>Make a new post</p>
        </a>

        <div className={styles.home_post_container}>
            <div className={styles.home_post_profile}>
                <div className={styles.home_profileImg}></div>
                <div className={styles.home_post_creator}>
                    <h3>Jessica Lane</h3>
                    <p>@Jessica343</p>
                </div>
                <div className={styles.home_post_Timestamp}>12d ago</div>
            </div>

            <div className={styles.profile_posts}>
                <div className={styles.post_img}></div>
                <p className={styles.post_text}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eos aliquam fugiat, nostrum error voluptate?</p>
                <div className={styles.post_data}>
                    <div className={styles.post_likes}>
                        <div className={styles.heart}></div>
                        <p> 321 </p>
                    </div>
                    <div className={styles.post_more}></div>
                </div>
            </div>

            <div className={styles.profile_posts}>
                <div className={styles.post_img}></div>
                <p className={styles.post_text}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eos aliquam fugiat, nostrum error voluptate?</p>
                <div className={styles.post_data}>
                    <div className={styles.post_likes}>
                        <div className={styles.heart}></div>
                        <p> 321 </p>
                    </div>
                    <div className={styles.post_more}></div>
                </div>
            </div>

        </div>
    </div>
    </>
  );
}

export default Home;