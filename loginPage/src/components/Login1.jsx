import React, { useEffect, useState } from 'react';
import './Login.css';

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });


  const handleInputChange = (e) => {
    setLoginData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  
  useEffect(() => {
    // console.log("Login data changed:", loginData);
  }, [loginData]);

 
  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log("Submitting login data:", loginData);
   
  };

  return (
    <div className="loginContainer">
      <h2 className="loginTitle">Login</h2>
      <p className="text">
        Lorem ipsum, dolor sit amet consectetur possimus, itaque ratione magni?
      </p>

      <form className="loginForm" onSubmit={handleSubmit}>
        <div className="inputGroup">
          <label htmlFor="username">Username</label><br />
          <input
            className="loginInput"
            type="text"
            id="username"
            name="username"
            required
            onChange={handleInputChange}
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="password">Password</label><br />
          <input
            className="loginInput"
            type="password"
            id="password"
            name="password"
            required
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" className="loginButton">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
