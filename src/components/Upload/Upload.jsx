import styles from './styles.module.css';
import { useState } from 'react';
import axios from 'axios';
import Nav from '../Nav/Nav';

import jwt_decode from 'jwt-decode';
import { Navigate } from 'react-router-dom';

import { useNavigate } from 'react-router-dom';



function Upload() {
    const [postImg, setPostImg] = useState({ myFile : ""});
    const navigate = useNavigate();

    const createPost = async (newImage, accessibility, description) => {
      try {
        const url = 'http://localhost:8080/api/uploadPost';
        const token = localStorage.getItem('token');
        const decodedToken = jwt_decode(token);
        const creatorId = decodedToken._id;
        await axios.post(url, {
          myFile: newImage.myFile,
          creator: creatorId,
          accessibility: accessibility,
          description: description
        });
      } catch (error) {
        console.log(error)
      }
    }
    
    const handleSubmit = async (e) => {
      e.preventDefault();
      const accessibility = e.target.accessibility.value;
      const description = e.target.description.value;
      try {
        await createPost(postImg, accessibility, description);
        console.log('uploaded');
        navigate('/')
      } catch (error) {
        console.log(error);
      }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        const base64 = await convertToBase64(file);
        setPostImg({...postImg, myFile: base64})
    }

  return (
    <>
    <Nav/>
    <div className={styles.upload_container}>
        <form onSubmit={handleSubmit}>
            
            <label htmlFor="file-upload">
                <div className={styles.uploadImg}>
                  <p className={styles.uploadText}>Select image </p>
                </div>
            </label>

            <input 
                type="file"
                label="Image"
                name='myFile'
                id='file-upload'
                accept='.png, .jpg, .jpeg'
                onChange={(e) => handleFileUpload(e)}
            />

            <textarea 
              type="text" 
              className={styles.upload_description}
              name="description" 
              id=""
            />

            <div className={styles.accessibility_container} >
              <select name="accessibility" className={styles.upload_accessibility}>
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
              <button type="submit" className={styles.upload_submit} >Upload</button>
            </div>


        </form>
    </div>
    </>
  );
}

export default Upload;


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



/*
            <div className={styles.selectFile_container}>
                <input type="file" className={styles.uploadImg} />
            </div>

            <div className={styles.description_container} >
                <textarea type="text" name="" id=""className={styles.upload_description} placeholder="Enter your description..."/>
            </div>

            <div className={styles.accessibility_container} >
                <select name="accessibility" className={styles.upload_accessibility}>
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                </select>
                <button type="submit" className={styles.upload_submit} >Upload</button>
            </div>
*/