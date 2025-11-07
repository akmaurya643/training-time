import React from 'react'
import { useState } from 'react'

import './Register.css'
const Register = () => {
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
    
      
    //   useEffect(() => {
    //     // console.log("Login data changed:", loginData);
    //   }, [loginData]);
    
     
      const handleSubmit = (e) => {
        e.preventDefault(); 
        console.log("Submitting Register data:", loginData);
       
      };
    return (
        <div className='registerContainer'>
            <h2 className='registrTitle'>Register Page</h2>
            <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum rerum cumque itaque dolorum harum corrupti? Modi consequatur deleniti voluptatibus consectetur.</p>

            <form action="" className='resgisterForm' onSubmit={handleSubmit}>

                <div className="inputGroup">
                    <label htmlFor="username">Username</label>
                    <br />
                    <input className='registerInput' type="text" id='username' name='username' required onChange={handleInputChange}/>
                </div>

                <div className="inputGroup">
                    <label htmlFor="email">Email</label>
                    <br />
                    <input className='registerInput' type="email" id='email' name='email' required onChange={handleInputChange}/>
                </div>

                <div className="inputGroup">
                    <label htmlFor="password">Password</label>
                    <br />
                    <input className='registerInput' type="password" id='password' name='password' required onChange={handleInputChange}/>
                </div>

                <button type="submit" className='registerButton '>Register</button>
            </form>
        </div>
    )
}

export default Register
