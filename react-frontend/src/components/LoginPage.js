import React, { useState } from "react";
import { useHistory } from 'react-router-dom';
import "../styles/LoginPage.css";

export default function LoginPage() {
  const history = useHistory();
	const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  
  const handleLogin = async (e) => {
    e.preventDefault();
    const login = await fetch("http://localhost:9000/user/login", {
			method: "POST",
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
        username,
        password
			})
    });
    const userLogged = await login.json()
    if(userLogged)
      history.push("/home")
    else 
      history.push('/')
    
  }

	return (
		<div class="main-content">
			<form class="login-form" action="/home" onSubmit={handleLogin}>
				<h1>Login</h1>
				<p>Enter your information</p>
				<label for="username">Username</label>
				<input
					type="text"
					id="username"
					name="username"
					value={username}
					onChange={(e) => setUsername(e.target.value)}
				/>
				<label for="password">Password</label>
				<input
					type="password"
					id="password"
					name="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				<input class="button" type="submit" value="Login" />
			</form>
		</div>
	);
}
