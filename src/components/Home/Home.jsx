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
    <Nav/>
      <div className={styles.home_container}>
        <div className={styles.home_header}>
          <h2>KaijoCo.</h2>
          <div className={styles.home_notifications}>
          <a href='/message'>
            <svg className={styles.navLink} width="50" height="50" viewBox="0 0 25 26" fill="none">
                <path d="M19.3321 23.9871C18.9713 23.9871 18.6105 23.894 18.2846 23.6961L13.6175 20.926C13.1287 20.9144 12.6399 20.8796 12.1744 20.8098C11.8601 20.7632 11.5924 20.5536 11.4761 20.251C11.3597 19.9484 11.4179 19.6225 11.6274 19.3781C12.3955 18.4819 12.7912 17.4112 12.7912 16.2706C12.7912 13.4541 10.3122 11.1613 7.26288 11.1613C6.1223 11.1613 5.02826 11.4756 4.10881 12.0809C3.85277 12.2438 3.53853 12.2671 3.2592 12.139C2.99151 12.011 2.79367 11.7549 2.75875 11.4523C2.72384 11.1264 2.70056 10.8006 2.70056 10.4631C2.70056 4.69032 7.70514 0 13.8503 0C19.9955 0 25.0001 4.69032 25.0001 10.4631C25.0001 13.6288 23.5336 16.5383 20.9498 18.5285L21.3455 21.6943C21.4387 22.4857 21.0895 23.2306 20.4261 23.6612C20.1002 23.8707 19.7162 23.9871 19.3321 23.9871ZM13.8387 19.1686C14.0016 19.157 14.1646 19.2036 14.3042 19.2968L19.1808 22.1948C19.3088 22.2762 19.4135 22.2413 19.4834 22.1948C19.5416 22.1598 19.6347 22.0667 19.6114 21.9038L19.1575 18.2259C19.1226 17.9 19.2622 17.5859 19.5183 17.3997C21.8926 15.7354 23.2543 13.198 23.2543 10.4397C23.2543 5.63303 19.0411 1.72248 13.8503 1.72248C8.85736 1.72248 4.76057 5.35376 4.45797 9.91607C5.33086 9.57855 6.2736 9.39231 7.25124 9.39231C11.2666 9.39231 14.5254 12.4648 14.5254 16.2473C14.537 17.2715 14.2926 18.2608 13.8387 19.1686Z" fill="#292D32"/>
                <path d="M3.864 25.0116C3.5614 25.0116 3.27043 24.9301 3.00275 24.7555C2.47901 24.418 2.1997 23.8361 2.26953 23.2192L2.50229 21.4269C0.931084 20.1466 0 18.2496 0 16.2594C0 13.9898 1.18714 11.8716 3.17734 10.603C4.37611 9.82325 5.796 9.4043 7.2741 9.4043C11.2894 9.4043 14.5482 12.4768 14.5482 16.2594C14.5482 17.7956 13.9896 19.3087 12.9654 20.5074C11.6502 22.1019 9.68328 23.033 7.51851 23.1028L4.6787 24.7904C4.42265 24.9417 4.14333 25.0116 3.864 25.0116ZM7.26246 11.15C6.12188 11.15 5.02784 11.4643 4.1084 12.0695C2.61866 13.0238 1.73414 14.5834 1.73414 16.2594C1.73414 17.8771 2.52558 19.3552 3.9222 20.3096C4.18989 20.4958 4.32954 20.81 4.29463 21.1359L4.03858 23.1261L6.82019 21.4734C6.95986 21.392 7.11116 21.3454 7.26246 21.3454C8.97333 21.3454 10.5911 20.6122 11.6153 19.3669C12.3835 18.459 12.7908 17.3883 12.7908 16.2477C12.7908 13.4428 10.3118 11.15 7.26246 11.15Z" fill="#292D32"/>
            </svg>
          </a>
          </div>
        </div>
  
        <a href='/upload' className={styles.home_createPost}>
          <div className={styles.home_uploadSVG}>
            <a href="/upload">
                <svg className={styles.navLink} width="40" height="40" viewBox="0 0 27 27" fill="none"> 
                    <path d="M13.5 18.5V8.5" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M17.2377 13.5H18.5002" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.5 13.5H13.2625" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M13.5 18.5V8.5" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3.5 6C1.9375 8.0875 1 10.6875 1 13.5C1 20.4 6.6 26 13.5 26C20.4 26 26 20.4 26 13.5C26 6.6 20.4 1 13.5 1C11.7125 1 10 1.375 8.4625 2.0625" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </a>
          </div>
          <p className={styles.home_makePost}>Make a new post</p>
        </a>
  
        {userData && data.i && data.i.map(post => {
          if(post.verified == true){
          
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

          let urlss = ''

          for (let i = 0; userData.users && i < userData.users.length; i++) { //userData.users.length
            if (userData.users[i]['_id'] === post.creator) {
              creatorFirstName = userData.users[i]['firstname'];
              creatorLastName = userData.users[i]['lastname'];
              creatorUsername = userData.users[i]['email']; ////
              //console.log(creatorFirstName)

              if(userData.users){
                urlss = decodeBase64(i);
              }

              break;
            }
          }
  
          return (
            <div key={post._id} className={styles.home_post_container}>
              <div className={styles.home_post_profile}>
                {userData.users && <img className={styles.home_profileImg} src={urlss}/>}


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
              </div>
            </div>
          );
          }})}
      </div>
      </>
    );
  }
  
  export default Home;  


