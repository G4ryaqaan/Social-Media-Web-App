import styles from './styles.module.css';
import Nav from '../Nav/Nav';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jwt_decode from 'jwt-decode';

function Follow() {
    const token = localStorage.getItem('token');
    const decodedToken = jwt_decode(token);
    const userID = decodedToken._id;

    const [isFollowing, setIsFollowing] = useState(false);
    
    const handleFollow = async () => {
        try {
        const url = 'http://localhost:8080/api/follow';
        await axios.post(url, {
            followerID: userID,
            followingID: '643186aca83c79a382f59ff7'
          });
        setIsFollowing(true);
        } catch (err) {
        console.error(err.response.data);
        }
    };

    return(
        <button onClick={handleFollow} disabled={isFollowing}>
            {isFollowing ? 'Following' : 'Follow'}
        </button>
    )
}

export default Follow;