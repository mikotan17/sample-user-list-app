import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import UserProfileUI from './UserProfileUI';

function UserProfile() {
    const [users, setUsers] = useState([]);
    const [searchParams] = useSearchParams();
    const encodedUserId = searchParams.get('userId');
    const API_URL = 'https://jsonplaceholder.typicode.com/users';

    useEffect(() => {
        const fetchUsers = async () => {
            try {
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            
            const data = await response.json();
            setUsers(data);
            } catch (e) {
            console.error('Error: ', e);
            }
        };

        fetchUsers();
    }, []);

    const filteredUser = users.filter(user => 
        user.id == encodedUserId
    );

    return (
        <div className="UserProfile">
            <header className="UserProfile-header">
                <UserProfileUI user={filteredUser} />
            </header>
        </div>
    );
}

export default UserProfile;