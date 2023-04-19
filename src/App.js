import { Route, Routes, Navigate} from 'react-router-dom';

import Main from './components/Main';
import Signup from './components/Signup2';
import Login from './components/Login';

import Profile from './components/Profile/Profile';
import Home from './components/Home/Home';
import Upload from './components/Upload/Upload';
import Message from './components/Message/Message';
import Search from './components/Search/Search';
import Update from './components/Update/Update'


import StaffIndex from './Staff/Index'
import StaffSignup from './Staff/signup'


import Nav from './components/Nav/Nav'
import Follow from './components/follow/Follow';

function App() {
  const user = localStorage.getItem('token');
  const Staff = localStorage.getItem('StaffToken');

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


      <Route path='/staff' exact element={<StaffIndex/>} />
      <Route path='/staff/create/user' exact element={<StaffSignup/>} />

    </Routes>
  );
}

export default App;
