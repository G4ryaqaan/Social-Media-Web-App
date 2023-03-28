import { Route, Routes, Navigate} from 'react-router-dom';
import Main from './components/Main';
import Signup from './components/Signup';
import Login from './components/Login';
import Update from './components/Update'
import Nav from './components/Nav/Nav'


function App() {
  const user = localStorage.getItem('token');

  return (
    <Routes>
      {user && <Route path='/' exact element={<Main/>} />}
      <Route path='/nav' exact element={<Nav/>} />
      <Route path='/signup' exact element={<Signup/>} />
      <Route path='/login' exact element={<Login/>} />
      <Route path='/update' exact element={<Update/>} />
      <Route path='/' exact element={<Navigate replace to="/login"/>}/>
    </Routes>
  );
}

export default App;
