import Nav from '../Nav/Nav';
import Profile from '../Profile/Profile';
import Home from '../Home/Home';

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
        <Home/>    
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