import styles from './styles.module.css';
import Navbar from '../nav/navbar';
import { useEffect, useState } from 'react';
import axios from 'axios';

import { Link, useNavigate } from 'react-router-dom';

function Staff() {
  const [usersData, setUsersData] = useState({ users: [] });
  useEffect(() => { 
    axios.get('http://localhost:8080/api/user') 
      .then(response => {
        setUsersData(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, [usersData]);

  const [postData, setPostData] = useState({ i: [] });
  useEffect(() => { 
    axios.get('http://localhost:8080/api/uploadPost/b') 
      .then(response => {
        setPostData(response.data);
        //console.log(response.data)
      })
      .catch(error => {
        console.error(error);
      });
  }, [postData]);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentPageRows = postData.i.slice(startIndex, endIndex);

  function handlePageChange(newPage) {
    setCurrentPage(newPage);
  }

  const navigate = useNavigate();

  function handleCreateUser(){
    navigate('/staff/create/user')
  }


  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [ImgDencoded, setImgDencoded] = useState(null);

  function handleButtonClick(post) {
    setIsModalVisible(true);
    setSelectedPost(post)

    const decodedImageString = atob(postData.i[post]['myFile'].split(',')[1]);
    const buffer = new ArrayBuffer(decodedImageString.length);
    const view = new Uint8Array(buffer);
    for (let i = 0; i < decodedImageString.length; i++) {
      view[i] = decodedImageString.charCodeAt(i);
    }
    const blob = new Blob([view], { type: 'image/png' });
    const imageUrl = URL.createObjectURL(blob);
    setImgDencoded(imageUrl)

    console.log() 
  }

  function handleCloseButtonClick() {
    setIsModalVisible(false);
  }


  const handleDelete = async (e) => {
      e.preventDefault();

      if (window.confirm("Are you sure you want to delete?")) {

      try {
          const url = `http://localhost:8080/api/user/${usersData.users[selectedPost]['_id']}`;
          await axios.delete(url);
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
  }


const handleApprove = async (e) => {
  e.preventDefault();
  try {
    const url = `http://localhost:8080/api/uploadPost/${postData.i[selectedPost]['_id']}/approve`;
    const response = await axios.put(url);

    console.log(response.data.message);
  } catch (error) {
    console.error(error.message);
  }
};

const falsePostData = postData.i.filter(post => post.verified === false);


  const [verifiedPosts, setVerifiedPosts] = useState([]);
  const [unverifiedPosts, setUnverifiedPosts] = useState([]);

  useEffect(() => {
    const verified = postData.i.filter(post => post.verified);
    const unverified = postData.i.filter(post => !post.verified);
    setVerifiedPosts(verified);
    setUnverifiedPosts(unverified);
  }, [postData]);

  console.log(unverifiedPosts)


  return (
    <>
         <Navbar />

      {!isModalVisible && 
          <>
            <div className={styles.container}>
              <div className={styles.IndexHeader}>
                <h1>Posts Approval View</h1>

                <div className={styles.IndexHeader_Btns}>
                  <button className={styles.createPDF}>Create PDF</button>
                </div>
              </div>

              <table className={styles.staffTable}>
                <thead className={styles.TableHead}>
                  <tr>
                    <th className={styles.TableCol1}>Creator</th>
                    <th className={styles.TableCol2}>Description</th>
                    <th className={styles.TableCol3}>Date</th>
                    <th className={styles.TableCol5}>more</th>
                  </tr>
                </thead>

                {verifiedPosts.map((post, index) => {
                  const specifiedDate = new Date(post.dateCreated);
                  const currentDate = new Date();
                  const timeDiff = Math.floor((currentDate.getTime() - specifiedDate.getTime())/1000);

                  let creatorUsername = 'dsd';
                  for (let i = 0; i < usersData.users.length; i++) { //userData.users.length
                    if (usersData.users[i]['_id'] === post['creator']) {
                        creatorUsername = usersData.users[i].firstname;
                      break;
                    }
                  }
                  


                  return (
                    <tbody>
                      <td className={styles.TableCol1}> {creatorUsername} </td>
                      <td className={styles.TableCol2}>{post['description']}</td>
                      <td className={styles.TableCol3}>
                        {timeDiff < 60 && `${timeDiff}s ago`}
                        {timeDiff >= 60 && timeDiff < 3600 && `${Math.floor(timeDiff / 60)}m ago`}
                        {timeDiff >= 3600 && timeDiff < 86400 && `${Math.floor(timeDiff / 3600)}h ago`}
                        {timeDiff >= 86400 && `${Math.floor(timeDiff / 86400)}d ago`}
                      </td>
                      <td className={styles.TableCol5}>
                        <a href="#">
                          <div className={styles.tableMore} onClick={() => handleButtonClick(index)}>...</div>
                        </a>{' '}
                      </td>
                    </tbody>
                  );
                })}
              </table>

              <div className={styles.pagination}>
                <button 
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={styles.skipLeft}
                >
                  <div className={styles.flipL}>v</div>
                </button>

                {Array.from({ length: Math.ceil(postData.i.length / rowsPerPage) }).map(
                  (_, index) => {
                    const pageNumber = index + 1;

                    return (
                      <button
                        key={pageNumber}
                        className={pageNumber === currentPage ? styles.activePagination : styles.paginationNumber}
                        onClick={() => handlePageChange(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  }
                )}
          
                <button
                  disabled={currentPage === Math.ceil(postData.i.length / rowsPerPage)}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  <div className={styles.flipR}>v</div>
                </button>
              </div>
            </div>
          </>
        }


      {isModalVisible &&
        <div className={styles.showMore_Container}>
          <div className={styles.showMore_Modal}>
            <div className={styles.showMore_Header}>
              <h2> Posts </h2>
              <button onClick={handleCloseButtonClick}>Close</button>
            </div>

            <div className={styles.showMore_Header}>
              <img className={styles.post_img} src={ImgDencoded} alt="post image" />
            </div>

            <div className={styles.TableCol2}>sdsd {selectedPost && postData.i[selectedPost]['description']}</div>

          


            <div className={styles.showMore_btns}>
              <button onClick={handleDelete}>Delete</button>
              <button onClick={handleApprove}>Approve</button>
            </div>

          </div>
        </div>
      }
    </>
)}


export default Staff;    