import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './styles.module.css';

const Signup = () => {
    const [data, setData] = useState({
        firstname: '',
        lastname: '',
        userId: '',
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
            const url= 'http://localhost:8080/api/staff';          /////////////////////////// PUT INSIDE ENV email
            const {data: res} = await axios.post(url,data);
            console.log(res.message);
            navigate('/staff/login')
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
                            type = 'text'
                            placeholder = 'userId'
                            name = 'userId'
                            onChange={handleChange}
                            value = {data.userId}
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