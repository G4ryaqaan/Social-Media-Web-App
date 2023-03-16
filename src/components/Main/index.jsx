import Nav from '../Nav/Nav';
import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import Axios from "axios";

const Main = () => {

    const [users, setUsers] = useState(['']);

    useEffect(() => {
    Axios.get('http://localhost:8080/api/user/getAll')
        .then(response => setUsers(response.data))
        .catch(error => console.log(error));
    }, []);

    return (
    <div>
        {users.map(user => (
        <div key={user._id}>
            <p>Full Name: {user.firstname} {user.lastname}</p>
            <p>Email: {user.email}</p>
        </div>
        ))}
        
    </div>
    );

    /*
    const [data, setData] = useState('nothing');

    const getData = async () => {
        const response = await Axios.get('http://localhost:8080/api/user/getAll')
        setData(response.data)
    }

    useEffect(() => {
        getData()
    }, [])

    
    return (
        <div className=''>
            <Nav />

            <div>
                <div>{data}</div>
            </div>
        </div>
    )
    */
}

export default Main;