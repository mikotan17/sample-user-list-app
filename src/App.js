import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import UserCard from './UserCard';
import UserProfile from './UserProfile';
import SearchBar from './SearchBar';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const App = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        const sortedData = [...data].sort((a, b) => {
          const nameA = a.name.toLowerCase();
          const nameB = b.name.toLowerCase();
          
          if (nameA < nameB) {
            return -1;
          }
          if (nameA > nameB) {
            return 1;
          }
          return 0;
        });
      
      setUsers(sortedData);
      } catch (e) {
        console.error('Error: ', e);
      }
    };

    fetchUsers();
  }, []);
  
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) || 
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <Routes>
          <Route path="/" element={
            <>
              <SearchBar onSearchChange={setSearch} />
              <UserCard user={filteredUsers} />
            </>
          } />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </header>
    </div>
  );
}

export default App;
