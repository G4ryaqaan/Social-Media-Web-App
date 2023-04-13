import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [data, setData] = useState({ i: [] });

  useEffect(() => {
    axios.get('http://localhost:8080/api/uploadPost/b')
      .then(response => {
        setData(response.data);
        console.log(response.data)
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      {data.i.map(post => {
        // decode base64 image string
        const decodedImageString = atob(post.myFile.split(',')[1]);
        // create an array buffer from decoded image string
        const buffer = new ArrayBuffer(decodedImageString.length);
        const view = new Uint8Array(buffer);
        for (let i = 0; i < decodedImageString.length; i++) {
          view[i] = decodedImageString.charCodeAt(i);
        }
        // create blob from array buffer and set as image source
        const blob = new Blob([view], { type: 'image/png' });
        const imageUrl = URL.createObjectURL(blob);
        return <img key={post._id} src={imageUrl} alt="post image" />;
      })}
    </div>
  );
}

export default Home;





//    <Nav/>

// http://localhost:8080/api/uploadPost