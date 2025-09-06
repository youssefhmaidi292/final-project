import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/User.css'

function User() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get('http://localhost:5000/api/user/profile', {
          headers: {
            Authorization: token
          }
        });
        setUser(res.data);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    }

    fetchUser();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
   <div className='prof'>
  <h2>User Profile</h2>
  {Object.entries(user)
    .filter(([key]) =>
      ['name', 'email', 'createdAt'].includes(key)
    )
    .map(([key, value]) => {
      if (key === 'createdAt' || key === 'updatedAt') {
        value = new Date(value).toLocaleDateString();
      }
      if (Array.isArray(value)) {
        value = value.length > 0 ? value.join(", ") : "None";
      }

      return (
        <p key={key}>
          <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value.toString()}
        </p>
      );
    })}
</div>

  );
}

export default User;
