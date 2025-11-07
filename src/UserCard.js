import './UserCard.css';
import UserRow from './UserRow';

function UserCard({user}) {
    return (
        <table>
            <tr>
                <th>Name</th>
                <th>Username</th>
                <th></th>
            </tr>
            {user.map((user) => (
                <UserRow key={user.id} user={user} />
            ))}
        </table>
    )
}

export default UserCard;