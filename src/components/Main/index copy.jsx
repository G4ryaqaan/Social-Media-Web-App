import Nav from '../Nav/Nav';
import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import Axios from "axios";

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import styles from './styles.module.css';

const Main = () => {
    const [users, setUsers] = useState(['']);

    useEffect(() => {
    Axios.get('http://localhost:8080/api/user/getAll')
        .then(response => setUsers(response.data))
        .catch(error => console.log(error));
    }, []);

    return (
    <div>
        <Nav/>
        
        <button>Create User</button>

        <table className={styles.table}>
            <thead>
                <tr>
                    <th>UserID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Update</th>
                    <th>Delete</th>
                    <th>More</th>
                </tr>
            </thead>

                <tbody>
                {users.map(user => (
                    <tr key={user._id}>
                    <td> {user._id} </td>
                    <td> {user.firstname} {user.lastname} </td>
                    <td> {user.email} </td>
                    <td> <a>update</a> </td>
                    <td> <a>delete</a> </td>
                    <td> <a>...</a> </td>
                    </tr>
                ))}
                </tbody>
        </table>
        
    </div>
    );
}

export default Main;


/**
 * 
 *             {users.map(user => (
            <div key={user._id}>
                <tbody>
                    <tr>
                    <td> {user._id} </td>
                    <td> {user.firstname} {user.lastname} </td>
                    <td> {user.email} </td>
                    <td> {user.password} </td>
                    </tr>
                </tbody>
            </div>
            ))}
            
 *     <div className={styles.main_container}>
        <Container>
            <Row>
                <Col>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Country</th>
                        </tr>
                    </thead>

                    {users.map(user => (
                    <div key={user._id}>
                        <tbody>
                            <tr>
                            <td> {user._id} </td>
                            <td> {user.firstname} {user.lastname} </td>
                            <td> {user.email} </td>
                            <td> {user.password} </td>
                            </tr>
                        </tbody>
                    </div>
                    ))}
                </table>
                </Col>
            </Row>
        </Container>        
    </div>
 */