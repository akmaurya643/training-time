import React from 'react'
import { useState } from 'react'

import './Register.css'
const Register = () => {
      const [loginData, setLoginData] = useState({
        username: "",
        password: "",
        email: "",
        ConfirmPassword: "" 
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
        if (loginData.ConfirmPassword && loginData.email && loginData.username && loginData.password) {
          
          if (loginData.password === loginData.ConfirmPassword) {
             alert("Registration successful");
            
            
          }else {
            alert("Passwords do not match");
          }
         
        } else {
          alert("Please fill in all fields");

        }
       
      };
    return (
        <div className='registerContainer'>
            <h2 className='registrTitle'>Register Page</h2>
            <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum rerum cumque itaque dolorum harum corrupti? Modi consequatur deleniti voluptatibus consectetur.</p>

            <form action="" className='resgisterForm' onSubmit={handleSubmit}>

                <div className="inputGroup">
                    <label htmlFor="username">Username</label>
                    <br />
                    <input className='registerInput' type="text" id='username' name='username'  onChange={handleInputChange}/>
                    <p className={(loginData.username.length) === 3 ?"show":"error" }>
                      {(loginData.username.length) === 3 ? "Email to differentiate between" : "It is necessary to write the name"}
                      </p>
                </div>

                <div className="inputGroup">
                    <label htmlFor="email">Email</label>
                    <br />
                    <input className='registerInput' type="email" id='email' name='email'  onChange={handleInputChange}/>
                    <p className={(loginData.email.length + 1) === 4 ? "show": "error"}>
                      {(loginData.email.length + 1) === 4 ? "Email to differentiate between": "It is necessary to write the Email"}
                      </p>
                </div>

                <div className="inputGroup">
                    <label htmlFor="password">Password</label>
                    <br />
                    <input className='registerInput' type="password" id='password' name='password'  onChange={handleInputChange}/>
                    <p className={(loginData.password.length +1) === 6 ? "show": "error"}>
                      {(loginData.password.length + 1) === 6 ? "Techniques to differentiate passwords": 'It is necessary to write the Password'}
                      </p>
                </div>
                 <div className="inputGroup">
                    <label htmlFor="ConfirmPassword">Password</label>
                    <br />
                    <input className='registerInput' type="password" id='password' name='ConfirmPassword'  onChange={handleInputChange}/>
                    <p className={(loginData.password.length + 1) === 6 ?"show":"error"}>{(loginData.password.length + 1) === 6 ?"Confirm Password to differentiate":'It is necessary to write the Confirm Password'}</p>
                </div>

                <button type="submit" className='registerButton '>Register</button>
            </form>
        </div>
    )
}

export default Register
