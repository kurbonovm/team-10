import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/SignUpPage.css';

export default function SignUpPage() {
	const history = useHistory();
	const [userName, setUserName] = useState();
	const [password, setPassword] = useState();
	const [email, setEmail] = useState();

	const updateUserName = (e) => setUserName(e.target.value);
	const updatePassword = (e) => setPassword(e.target.value);
	const updateEmail = (e) => setEmail(e.target.value);

	const handleSignUp = async (e) => {
		e.preventDefault();

		const user = await fetch("http://localhost:9000/user/signup", {
			method: "POST",
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				username: userName,
				password: password,
				email: email
			})
		});

		const response = await user.json()

		if (response) {
			history.push("/profile", {
				email: email,
				userName: userName,
				userId: response._id
			})

		} else {
			setUserName("Something went wrong");
			setPassword("Please try again");
		}
	}

    return (
        <div class="main-content">
			<form class="register-form" action="/profile" onSubmit={handleSignUp}>
				<div class="title-logo">
					<h1>Title</h1>
				</div>
				<label for="username"
					>Username
					<input
					 	type="text"
						id="username"
						name="username"
						value={userName}
						onChange={(e) => updateUserName(e)}
					/>
				</label>
				<label for="password"
					>Password
					<input
						type="password"
						id="password"
						name="password"
						value={password}
						onChange={(e) => updatePassword(e)}
					/>
				</label>
				<label for="email"
					>Email
					<input
						type="email"
						id="email"
						name="email"
						value={email}
						onChange={(e) => updateEmail(e)}
					/>
				</label>
				<input class="button" type="submit" value="Sign up" />
			</form>
        </div>
    )
}
