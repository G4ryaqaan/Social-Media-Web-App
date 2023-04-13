import styles from './styles.module.css';
import Nav from '../Nav/Nav';


import { useEffect, useState } from "react";
import axios from "axios";


function Search() {
    const [query, setQuery] = useState("");
    const [userData, setUserData] = useState({ users: [] });

    useEffect(() => {
        const fetchData = async () => {
          const res = await axios.get('http://localhost:8080/api/user/se?q='+query) 
          setUserData(res.data);
        };
        if (query.length === 0 || query.length > 2) fetchData();
      }, [query]);
  
    return (
      <div className="app">
          <input
            className="search"
            placeholder="Search..."
            onChange={(e) => setQuery(e.target.value.toLowerCase())}
          />

        <table>
            <tbody>
                <tr>
                <th>Name</th>
                <th>Surname</th>
                <th>Email</th>
                </tr>
                {userData.users.map((item) => (
                <tr key={item.id}>
                    <td>{item.firstname}</td>
                    <td>{item.lastname}</td>
                    <td>{item.email}</td>
                </tr>
                ))}
            </tbody>
        </table>

      </div>
    );
}

export default Search;