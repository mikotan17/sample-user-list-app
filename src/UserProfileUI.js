const UserProfileUI = ({user}) => {
    return (
        <div>
            <h2>User Profile for: {user[0]?.name}</h2>
             {user[0] ? (
                <ul>
                Username: {user[0].username}<br />
                Email: {user[0].email}<br />
                Address: {user[0].address.street}
                    &nbsp;{user[0].address.suite}
                    &nbsp;{user[0].address.city}
                    &nbsp;{user[0].address.zipcode}<br />
                Geo: {user[0].address.geo.lat}&nbsp;, {user[0].address.geo.lng}<br />
                Phone: {user[0].phone}<br />
                Website: {user[0].website}<br />
                Company: {user[0].company.name}<br />
                {user[0].company.catchPhrase}<br />
                {user[0].company.bs}
                </ul>
            ) : (
                <p>Loading user data...</p>
            )}
        </div>
    )
}

export default UserProfileUI;