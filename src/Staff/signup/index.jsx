import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './styles.module.css';

const Signup = () => {
    const [data, setData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        password: '',/////////////////////
    })

    const [error, setError] = useState('')
    const navigate = useNavigate();

    const handleChange = ({currentTarget: input}) => {
        setData({...data, [input.name]: input.value})
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url= 'http://localhost:8080/api/user';          /////////////////////////// PUT INSIDE ENV
            const {data: res} = await axios.post(url,data);
            navigate('/staff')
            console.log(res.message);
        } catch (error) {
            if(error.response && 
                error.response.status >= 400 &&
                error.response.status <= 500){
                    setError(error.response.data.message)
                }
        }
    }

    return (
        <div className={styles.signup_container}>
            <div className={styles.signup_form_container}>
                
                <div className={styles.right}>
                    <form className={styles.form_container} onSubmit={handleSubmit}>
                        <h1> Create User Form </h1>
                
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

                        <button type='submit' className={styles.green_btn}>
                            Create User
                        </button>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default Signup;


/**
 * 
 *              
                        <input
                            type = 'date'
                            placeholder = 'DOB'
                            name = 'dob'
                            onChange={handleChange}
                            value = {data.dob}
                            required
                            className={styles.input}
                            />
                        
                        <input
                            type = 'text'
                            placeholder = 'Username'
                            name = 'username'
                            onChange={handleChange}
                            value = {data.username}
                            required
                            className={styles.input}
                            />
 */