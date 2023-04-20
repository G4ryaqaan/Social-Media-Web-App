import styles from './styles.module.css';
import Nav from '../Nav/Nav';

import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import jwt_decode from 'jwt-decode';
import axios from "axios";


function Search() { 
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const decodedToken = jwt_decode(token);
    const userID = decodedToken._id;

    const [isFollowing, setIsFollowing] = useState(false);
    const handleFollow = async (FollowingID) => {
        try {
          const url = 'http://localhost:8080/api/follow';
          await axios.post(url, {
            followerID: userID,
            followingID: FollowingID
          });
          setIsFollowing(true);
          navigate('/')
        } catch (error) {
          console.log(error)
        }
      }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const FollowingID = e.target.followingID.value;
        try {
          await handleFollow(FollowingID);
          console.log('uploaded');
        } catch (error) {
          console.log(error);
        }
      };

    //Posts
    const [postImg, setpostImg] = useState({ i: [] });
    useEffect(() => { 
      axios.get('http://localhost:8080/api/uploadPost/b') 
        .then(response => {
          setpostImg(response.data);
        })
        .catch(error => {
          console.error(error);
        });
    }, [postImg]);

    //Displaying more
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
            <div className={styles.search_container}>
                <div className={styles.searchInput_container}>
                    <input
                        className={styles.searchInput}
                        placeholder="Search..."
                        onChange={(e) => setQuery(e.target.value.toLowerCase())}
                    />
                </div>

                {query && userData.users.slice(0, displayCount).filter(result => result._id !== userID).map((result, index) => {
                  let urlss = ''

                  if(userData.users){
                    urlss = decodeBase64(index);
                  }

                  return(
                    <a href={'user/?uid='+result._id} key={index}>
                        <div className={styles.searchProfile_container}>
                            <div className={styles.searchProfile}>
                                <div className={styles.searchProfileIMG}>
                                {userData.users && <img className={styles.home_profileImg} src={urlss}/>}
                                </div>

                                <div className={styles.searchProfileData}>
                                    <strong className={styles.name}>{result.firstname} {result.lastname}</strong>
                                    <p>{result.email}</p>
                                </div>

                                <div className={styles.searchProfileFollow}>
                                    <form onSubmit={handleSubmit}>
                                        <button value={result._id} name="followingID" onClick={handleFollow} disabled={isFollowing}>
                                            {isFollowing ? 'Following' : 'Follow'}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {displayCount < userData.users.length && (
                                <div className={styles.searchProfile_more}>
                                    <button onClick={handleShowMore}>Show More</button>
                                </div>
                            )}
                        </div>
                    </a>
                )})}


                <div className={styles.searchPost_container}>
                    {!query && postImg.i.map((post, index) => {
                        if (!post.myFile) return null; 

                        const decodedImageString = atob(post.myFile.split(',')[1]);
                        const buffer = new ArrayBuffer(decodedImageString.length);
                        const view = new Uint8Array(buffer);
                        for (let i = 0; i < decodedImageString.length; i++) {
                        view[i] = decodedImageString.charCodeAt(i);
                        }
                        const blob = new Blob([view], { type: 'image/png' });
                        const imageUrl = URL.createObjectURL(blob);

                        return (
                             <img className={`${styles.searchPost} ${
                                index % 2 === 0 ? styles.float_left : styles.float_right}`}
                                key={index} src={imageUrl} alt="post image" />
                        );
                    })}
                </div>
            </div>
        </>
    );
}



export default Search;