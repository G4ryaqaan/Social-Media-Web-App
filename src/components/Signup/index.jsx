import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './styles.module.css';

import jwt_decode from 'jwt-decode';
import { Navigate } from 'react-router-dom';

const Signup = () => {    
    const [postImg, setPostImg] = useState({ myFile : ""});
    const [error, setError] = useState('')
    const navigate = useNavigate();
    const [data, setData] = useState({
        firstname: '',
        lastname: '',
        username: '',
        telphone: '',
        email: '',
        bio: '',
        password: '',
    })

    const handleChange = ({currentTarget: input}) => {
        setData({...data, [input.name]: input.value})
    };

    const createPost = async () => {
        try {
          const url = 'http://localhost:8080/api/user';
          await axios.post(url, {
            firstname: data['firstname'],
            lastname: data['lastname'],
            username: data['username'],
            telphone: data['telphone'],
            email: data['email'],
            bio: data['bio'],
            password: data['password'],
            profilePic: postImg.myFile,

          });
        } catch (error) {
          console.log(error)
        }
      }

      const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createPost();
            console.log('uploaded');
            navigate('/login')
          } catch (error) {
            if(error.response && 
                error.response.status >= 400 &&
                error.response.status <= 500){
                    setError(error.response.data.message)
                }
          }
      };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        const base64 = await convertToBase64(file);
        console.log(base64)
        setPostImg({ myFile: base64 });
    }

      
    

    return (
        <div className={styles.signup_container}>
            <div className={styles.signup_form_container}>
                
                <div className={styles.right}>
                    <form className={styles.form_container} onSubmit={handleSubmit}>
                    <input type="file" name="" id="" />
                        <h1> Create Account </h1>
                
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
                            placeholder = 'Username'
                            name = 'username'
                            onChange={handleChange}
                            value = {data.username}
                            required
                            className={styles.input}
                            />
                        
                        <input
                            type = 'text'
                            placeholder = 'Telphone'
                            name = 'telphone'
                            onChange={handleChange}
                            value = {data.telphone}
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
                            type = 'text'
                            placeholder = 'Bio'
                            name = 'bio'
                            onChange={handleChange}
                            value = {data.bio}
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

                        <label className={styles.input} htmlFor="file-upload">
                            <div className={styles.uploadImg}>
                            <p className={styles.uploadText}>Select image </p>
                            </div>
                        </label>
                            
                        <input
                            type='file'
                            name='profilePic'
                            placeholder='Profile Pic'
                            required
                            className={styles.input}
                            label='Image'
                            id='file-upload'
                            accept='.png, .jpg, .jpeg'
                            onChange={(e) => handleFileUpload(e)}
                        />


                        {error && <div className={styles.error_msg}>{error}</div>}

                        <button type='submit' className={styles.green_btn}>
                            Sign Up
                        </button>

                        <small className={styles.login}> Already have an account? 
                            <Link to='/login'>
                                <a type='button' className={styles.login_a}>
                                Sign in
                                </a>
                            </Link>
                        </small>
                    </form>
                </div>
            </div>
        </div>
    );
};

function convertToBase64(file){
    return new Promise((res, rej) => {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = () => {
            res(fileReader.result)
        };
        fileReader.onerror = (error) => {
            rej(error)
        }
    })
}
    

export default Signup;