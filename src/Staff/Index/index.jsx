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

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentPageRows = usersData.users.slice(startIndex, endIndex);

  function handlePageChange(newPage) {
    setCurrentPage(newPage);
  }

  const navigate = useNavigate();

  function handleCreateUser(){
    navigate('/staff/create/user')
  }


  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  function handleButtonClick(user) {
    setIsModalVisible(true);
    setSelectedUser(user)
  }

  function handleCloseButtonClick() {
    setIsModalVisible(false);
  }


  const handleDelete = async (e) => {
      e.preventDefault();

      if (window.confirm("Are you sure you want to delete?")) {

      try {
          const url = `http://localhost:8080/api/user/${usersData.users[selectedUser]['_id']}`;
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

  function handleUpdate(){
    window.location.replace('/staff/update/user')
  }

  return (
    <>
         <Navbar />

      {!isModalVisible && 
          <>
            <div className={styles.container}>
              <div className={styles.IndexHeader}>
                <h1>Users View</h1>

                <div className={styles.IndexHeader_Btns}>
                  <button className={styles.createPDF}>Create PDF</button>

                  <button className={styles.createUser} onClick={handleCreateUser}>Create User</button>
                </div>
              </div>

              <table className={styles.staffTable}>
                <thead className={styles.TableHead}>
                  <tr>
                    <th className={styles.TableCol1}>Username</th>
                    <th className={styles.TableCol2}>Fullname</th>
                    <th className={styles.TableCol3}>DOB</th>
                    <th className={styles.TableCol4}>Email</th>
                    <th className={styles.TableCol5}>more</th>
                  </tr>
                </thead>

                {currentPageRows.map((user, index) => {
                  return (
                    <tbody>
                      <td className={styles.TableCol1}>{}Jholl65</td>
                      <td className={styles.TableCol2}>{usersData.users[index]['firstname']} {usersData.users[index]['lastname']}</td>
                      <td className={styles.TableCol3}>23/12/2002</td>
                      <td className={styles.TableCol4}>{usersData.users[index]['email']} </td>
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

                {Array.from({ length: Math.ceil(usersData.users.length / rowsPerPage) }).map(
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
                  disabled={currentPage === Math.ceil(usersData.users.length / rowsPerPage)}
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
              <h2> User </h2>
              <button onClick={handleCloseButtonClick}>Close</button>
            </div>

            <div className={styles.showMore_Header}>
              <div className={styles.showMore_Profile}></div>
            </div>



            <table>
              <tbody>
                <tr>
                  <td className={styles.showMore_type}>Username:</td>
                  <td>{selectedUser !== null && usersData.users[selectedUser]['firstname']} </td>
                </tr>
                <tr>
                  <td className={styles.showMore_type}>Firstname:</td>
                  <td>
                    {selectedUser !== null && usersData.users[selectedUser]['firstname']} {selectedUser !== null && usersData.users[selectedUser]['lastname']}
                  </td>
                </tr>
                <tr>
                  <td>DOB:</td>
                  <td>23/12/2002</td>
                </tr>
                <tr>
                  <td>Email:</td>
                  <td>{selectedUser !== null && usersData.users[selectedUser]['email']} </td>
                </tr>
                <tr>
                  <td>Bio:</td>
                  <td>{selectedUser !== null && usersData.users[selectedUser]['bio']}bknjbjhbhjsb hksb hjsdb </td>
                </tr>
              </tbody>
            </table>


            <div className={styles.showMore_btns}>
              <button onClick={handleDelete}>Delete</button>
              <button onClick={handleUpdate}>Update</button>
            </div>

          </div>
        </div>
      }
    </>
)}


export default Staff;    