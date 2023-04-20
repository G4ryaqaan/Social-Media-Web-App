import Nav from '../nav/navbar';
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import Axios from "axios";
import jwt_decode from 'jwt-decode'

import styles from './styles.module.css';

const Update = () => {

    const [data, setData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',
    })

    const token = localStorage.getItem('token');
    const decodedToken = jwt_decode(token);
    const userId = decodedToken._id;

    const [error, setError] = useState('')
    const navigate = useNavigate();

    const handleChange = ({currentTarget: input}) => {
        setData({...data, [input.name]: input.value})
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        try {
            const url = `http://localhost:8080/api/user/${userId}`; // replace userId with the ID of the user you want to update
            const { data: res } = await Axios.put(url, data);
            navigate('/profile');
            console.log(res.message);
        } catch (error) {
            if (
                error.response &&
                error.response.status >= 400 &&
                error.response.status <= 500
            ) {
                setError(error.response.data.message);
            }
        }
    };


    function handleCancel(){
        window.location.replace('/profile')
    }

    return (
    <div className={styles.update_container}>
            <div className={styles.update_form_container}>
                <div className={styles.right}>
                    <form className={styles.form_container} onSubmit={handleSubmit}>
                        <h1> Update Account </h1>
                
                        <input
                            type = 'text'
                            placeholder = 'First Name'
                            name = 'firstname'
                            onChange={handleChange}
                            value = {data.firstname}
                            required
                            className={styles.input}
                            />
                        
                        <input
                            type = 'text'
                            placeholder = 'Last Name'
                            name = 'lastname'
                            onChange={handleChange}
                            value = {data.lastname}
                            required
                            className={styles.input}
                            />

                        <input
                            type = 'email'
                            placeholder = 'Email'
                            name = 'email'
                            onChange={handleChange}
                            value = {data.email}
                            required
                            className={styles.input}
                            />

                        <input
                            type = 'password'
                            placeholder = 'Password'
                            name = 'password'
                            onChange={handleChange}
                            value = {data.password}
                            required
                            className={styles.input}
                            />
                            
                        {error && <div className={styles.error_msg}>{error}</div>}

                        <div className={styles.update_btns}>
                            <button type='button' className={styles.cancel_btn} onClick={handleCancel}>
                                Cancel
                            </button>

                            <button type='submit' className={styles.update_btn}>
                                Update
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Update;