import styles from './styles.module.css';
import Nav from '../Nav/Nav';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jwt_decode from 'jwt-decode';

function Home() {  
    const [data, setData] = useState({ i: [] });
    const [userData, setUserData] = useState({});    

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
  
  
    //console.log(data.i[0].creator) // userData: 6412f4b60dcf749ceace1d7a
    //console.log(userData.users[2]._id) // userData: 6412f4b60dcf749ceace1d7a
  
    return (
    <>
    <Nav/>
      <div className={styles.home_container}>
        <div className={styles.home_header}>
          <h2>KaijoCo.</h2>
          <div className={styles.home_notifications}></div>
        </div>
  
        <a href='/upload' className={styles.home_createPost}>
          <div className={styles.home_uploadSVG}></div>
          <p className={styles.home_makePost}>Make a new post</p>
        </a>
  
        {data.i && data.i.map(post => {
          if (!post.myFile) return null; // added conditional statement
  
          const decodedImageString = atob(post.myFile.split(',')[1]);
          const buffer = new ArrayBuffer(decodedImageString.length);
          const view = new Uint8Array(buffer);
          for (let i = 0; i < decodedImageString.length; i++) {
            view[i] = decodedImageString.charCodeAt(i);
          }
          const blob = new Blob([view], { type: 'image/png' });
          const imageUrl = URL.createObjectURL(blob);

          const specifiedDate = new Date(post.dateCreated);
          const currentDate = new Date();
          const timeDiff = Math.floor((currentDate.getTime() - specifiedDate.getTime())/1000);


          let creatorFirstName = '';
          let creatorLastName = '';
          let creatorUsername = '';

          for (let i = 0; i < userData.users.length; i++) { //userData.users.length
            if (userData.users[i]._id === post.creator) {
              creatorFirstName = userData.users[i].firstname;
              creatorLastName = userData.users[i].lastname;
              creatorUsername = userData.users[i].email; ////
              //console.log(creatorFirstName)
              break;
            }
          }
  
          return (
            <div key={post._id} className={styles.home_post_container}>
              <div className={styles.home_post_profile}>
                <div className={styles.home_profileImg}></div>

                {//

                }
   
                <div className={styles.home_post_creator}>
                  <h3>{creatorFirstName} {creatorLastName}</h3>
                  <p>{creatorUsername}</p>
                </div>


                <div className={styles.home_post_Timestamp}>
                    {timeDiff < 60 && `${timeDiff}s ago`}
                    {timeDiff >= 60 && timeDiff < 3600 && `${Math.floor(timeDiff / 60)}m ago`}
                    {timeDiff >= 3600 && timeDiff < 86400 && `${Math.floor(timeDiff / 3600)}h ago`}
                    {timeDiff >= 86400 && `${Math.floor(timeDiff / 86400)}d ago`}
                  </div>
                </div>
  
              <div className={styles.profile_posts}>
                <img className={styles.post_img} src={imageUrl} alt="post image" />
                <p className={styles.post_text}>{post.description}</p>
                <div className={styles.post_data}>
                  <div className={styles.post_likes}>
                    <div className={styles.heart}></div>
                    <p>321</p>
                  </div>
                  <div className={styles.post_more}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </>
    );
  }
  
  export default Home;  




  /*
      /*

      useEffect(() => {
      axios.get('http://localhost:8080/api/uploadPost/b')
        .then(response => {
          setData(response.data);
          const fetchUserData = async () => {
            try {
              for (const post of response.data.i) {
                const userDataResponse = await axios.get(`http://localhost:8080/api/user/`);
                setUserData(userDataResponse.data);
              }
            } catch (error) {
              console.error(error);
            }
          };
          fetchUserData();
        })
        .catch(error => {
          console.error(error);
        });
    }, []);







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
      if (data.i.length > 0) { 
        const creators = [...new Set(data.i.map(post => post.creator))];

        axios.get('http://localhost:8080/api/user/'+creators)
          .then(response => {
            setUserData(response.data);
          })
          .catch(error => {
            console.error(error);
          });    
      }
    }, [userData]);

    useEffect(() => { 
      if (data.i.length > 0) { 
        const creators = [...new Set(data.i.map(post => post.creator))];
  
        axios.get('http://localhost:8080/api/user/'+creators) 
          .then(response => {
            setUserData(response.data);
          })
          .catch(error => {
            console.error(error);   
          });
      }
    }, [userData]);
  
    useEffect(() => {
        if (data.i.length > 0) {
          const creators = [...new Set(data.i.map(post => post.creator))];
  
          axios.get('http://localhost:8080/api/user/'+creators)
            .then(response => {
              setUserData(response.data);
            })
            .catch(error => { 
              console.error(error);
            });
        }
    }, [data]); */