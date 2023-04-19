import styles from './styles.module.css';
import Nav from '../Nav/Nav';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jwt_decode from 'jwt-decode';

function Profile() {
    const [data, setData] = useState({ i: [] });
    const [userData, setUserData] = useState({});
    

    const token = localStorage.getItem('token');
    const decodedToken = jwt_decode(token);
    const userID = decodedToken._id;
    const followinID = '643186aca83c79a382f59ff7';

    const createPost = async () => {
      try {
        const url = 'http://localhost:8080/api/uploadPost';
        await axios.post(url, {
          followerID: userID,
          followingID: followinID,
        });
      } catch (error) {
        console.log(error)
      }
    }
    
    const handleSubmit = async (e) => {
      e.preventDefault();
      //const description = e.target.description.value;
      try {
        await createPost();
        console.log('yes')
      } catch (error) {
        console.log(error);
      }
    };

    useEffect(() => { 
      axios.get('http://localhost:8080/api/uploadPost/b') 
        .then(response => {
          setData(response.data);
          //console.log(response.data)
        })
        .catch(error => {
          console.error(error);
        });
    }, [data]);
  
    useEffect(() => { 
        axios.get('http://localhost:8080/api/user/') 
          .then(response => {
            setUserData(response.data);
            //console.log(response.data)
          })
          .catch(error => {
            console.error(error);
          });
    }, [data]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.replace('/login');
    }

    //<button className={styles.white_btn} onClick={handleLogout}>Loug out </button>   

    const handleDropdown = () => {
        const dropdown = document.querySelector('#dropdown');
        dropdown.classList.toggle(styles.show);
    };

    let userFirstName = '';
    let userLastName = '';
    let username = '';
    let userbio= '';
    
    for (let i = 0; userData.users && i < userData.users.length; i++) {
          if (userID === userData.users[i]._id) {
            userFirstName = userData.users[i].firstname;
            userLastName = userData.users[i].lastname;
            username = userData.users[i].email; ////
            userbio= 'jnckjbchbdscjhbsdhcjbsdjhcbsjcc';
            //console.log(creatorFirstName)
          break;
          }
    }

    const [three, setThree] = useState([]);
    const [uploadCount, setuploadCount] = useState([]);

    useEffect(() => {
      const matchingData = data.i.filter((item) => item.creator === userID);
      setThree(matchingData);
      setuploadCount(three.length)
    }, [data.i, userID]);

    //console.log(three)
    //console.log(data.i[0].creator)

    
//    <Nav/>

    function handleUpdate(){
      window.location.replace('/update')
    }

    const [showConfirm, setShowConfirm] = useState(false);
    const handleDelete = async (e) => {
      e.preventDefault();

      if (window.confirm("Are you sure you want to delete?")) {
  
      try {
          const url = `http://localhost:8080/api/user/${userID}`;
          await axios.delete(url);
          handleLogout();
      } catch (error) {
          if (
              error.response &&
              error.response.status >= 400 &&
              error.response.status <= 500
          ) {
              console.log(error.response.data.message);
          }
      }
    }
  };

    
  return (
    <>
    <Nav/>
    
    <div className={styles.profile_container}>
        <div className={styles.banner}>
            <div className={styles.banner_info} onClick={handleDropdown}>
            <div>...</div>
            <div id="dropdown" className={styles.dropdown}>
              <div onClick={handleUpdate}>Update</div>
              <a onClick={handleLogout}>Logout</a>
              <div onClick={handleDelete}>Delete</div>
            </div>
          </div>
        </div>

        <div className={styles.profile_details}>
            <div className={styles.profile}></div>
            <h2> {userFirstName} {userLastName}</h2>
            <p>@{username}</p>
            <p>{userbio}</p>
        </div>

        <div className={styles.profile_stats}>
            <div className={styles.stat}>
                <h3> {uploadCount} </h3>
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

        <div>
        {three.map((post, index) => {
          if (!post.myFile) return null; // added conditional statement

          const decodedImageString = atob(post.myFile.split(',')[1]);
          const buffer = new ArrayBuffer(decodedImageString.length);
          const view = new Uint8Array(buffer);
          for (let i = 0; i < decodedImageString.length; i++) {
            view[i] = decodedImageString.charCodeAt(i);
          }
          const blob = new Blob([view], { type: 'image/png' });
          const imageUrl = URL.createObjectURL(blob);
          
          return (
            <div className={styles.profile_posts} key={index}>
              <div className={styles.post_img}>
                <img className={styles.post_img} src={imageUrl} alt="post image" />
              </div>
              
              <p className={styles.post_text}>
                {post.description}
              </p>

              <div className={styles.post_data}>
                <div className={styles.post_likes}>
                  <div className={styles.heart}></div>
                  <p>321</p>
                </div>
                <div className={styles.post_more}></div>
              </div>
            </div>
          );
          })}
        </div>


    </div>
    </>
  );
}

export default Profile;