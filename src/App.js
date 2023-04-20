import { Route, Routes, Navigate} from 'react-router-dom';
import {useEffect, useState } from 'react';
import jwt_decode from 'jwt-decode';
import axios from 'axios';

import Main from './components/Main';
import Signup from './components/Signup';
import Login from './components/Login';

import Profile from './components/Profile/Profile';
import Home from './components/Home/Home';
import Upload from './components/Upload/Upload';
import Message from './components/Message/Message';
import Search from './components/Search/Search';
import Update from './components/Update/Update'


import StaffIndex from './Staff/Index'
import StaffLogin from './Staff/Login'
import StaffSignup from './Staff/signup'
import StaffUserUpdate from './Staff/signup'
import StaffUserPosts from './Staff/posts/Posts'


import Nav from './components/Nav/Nav'
import Follow from './components/follow/Follow';

function App() {
  let user = ' ';
  let staff = ' ';

  const token = localStorage.getItem('token');
  let userID = ' ';

  if(token != null){
  const decodedToken = jwt_decode(token);
  userID = decodedToken._id;
  }

  const [usersData, setUsersData] = useState({ users: [] });
  useEffect(() => { 
    axios.get('http://localhost:8080/api/user') 
      .then(response => {
        setUsersData(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, [usersData]);

  for (let i = 0; i < usersData.users.length; i++) { //userData.users.length
    if (usersData.users[i]['_id'] === userID) {
      user = userID
      staff = ''
      break
    }
    else{
      staff = userID
      user = ''
    }
  }

  //console.log(staff)

  return (
    <Routes>

      {user && <Route path='/' exact element={<Home/>} />}
      {user && <Route path='/profile' exact element={<Profile/>} />}
      {user && <Route path='/upload' exact element={<Upload/>} />}
      {user && <Route path='/message' exact element={<Message/>} />}
      {user && <Route path='/search' exact element={<Search/>} />}
      {user && <Route path='/update' exact element={<Update/>} />}


      {user && <Route path='/follow' exact element={<Follow/>} />}

      <Route path='/signup' exact element={<Signup/>} />
      <Route path='/login' exact element={<Login/>} />
      <Route path='/update' exact element={<Update/>} />
      <Route path='/' exact element={<Navigate replace to="/login"/>}/>



      <Route path='/staff/login' exact element={<StaffLogin/>} />
      <Route path='/staff' exact element={<Navigate replace to="/staff/login"/>}/>
      {staff && <Route path='/staff' exact element={<StaffIndex/>} />}
      {staff && <Route path='/staff/create/user' exact element={<StaffSignup/>} />}
      {staff && <Route path='/staff/update/user' exact element={<StaffUserUpdate/>} />}
      {staff && <Route path='/staff/posts' exact element={<StaffUserPosts/>} />}


      <Route path='/staff/a' exact element={<StaffSignup/>} /> 
    </Routes>
  );
}

export default App;
