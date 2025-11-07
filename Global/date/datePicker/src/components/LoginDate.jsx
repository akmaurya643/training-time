
'use client';
import React, { useEffect, useState } from 'react';
import Pickdate from './pickdate';

function LoginDate() {
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://randomuser.me/api/')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        const userData = data.results[0];
        setUser(userData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className='w-full h-screen flex justify-center items-center bg-black/40'>
      <div className="w-[20rem] text-center h-[400px] bg-amber-100 rounded-2xl flex flex-col justify-center items-center">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
          className='w-[120px] h-[120px] rounded-full'
        />
        <h2 className='text-2xl font-extrabold py-2'>
          {user.name.title} {user.name.first} {user.name.last}
        </h2>
        <p className='text-1xl text-black'>
          Email: <span className="text-gray-600">{user.email}</span>
        </p>
        <p className='text-1xl text-black'>Phone: {user.phone}</p>
        <p className='text-1xl text-black'>
          Location: {user.location.city}, {user.location.state}
        </p>

        
        <Pickdate dob={user.dob.date} />
      </div>
    </div>
  );
}

export default LoginDate;
