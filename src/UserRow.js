import './UserCard.css';

function UserRow({ user }) {
    return (
        <tr>
            <td>{user.name}</td>
            <td>{user.username}</td>
            <td class="column-width">
                <a 
                href={`/profile?userId=${user.id}`} 
                target='_blank' 
                rel="noopener noreferrer" 
                >
                View
                </a>
            </td>
        </tr>
    );
}

export default UserRow;