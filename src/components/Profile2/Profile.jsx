import styles from './styles.module.css';
import Nav from '../Nav/Nav';


function Profile() {
    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.replace('/login');
    }

    //<button className={styles.white_btn} onClick={handleLogout}>Loug out </button>   

    const handleDropdown = () => {
        const dropdown = document.querySelector('#dropdown');
        dropdown.classList.toggle(styles.show);
      };

  return (
    <>
    <Nav/>
    <div className={styles.profile_container}>
        <div className={styles.banner}>
            <div className={styles.banner_info} onClick={handleDropdown}>
            <div>...</div>
            <div id="dropdown" className={styles.dropdown}>
              <div>Update</div>
              <a onClick={handleLogout}>Logout</a>
              <div>Delete</div>
            </div>
          </div>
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
    </>
  );
}

export default Profile;