import React, { useState } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import '../styles/ProfilePage.css';

export default function ProfilePage() {
	const location = useLocation();
	const history = useHistory();
	const { userName, email, userId } = location.state;
	const [profUserName, setProfUserName] = useState(userName);
	const [profEmail, setProfEmail] = useState(email);
	const [FName, setFName] = useState();
	const [LName, setLName] = useState();
	const [userType, setUserType] = useState();
	const [Location, setLocation] = useState();

	const handleProfileSubmit = async (e) => {
		e.preventDefault();

		const user = await fetch(`http://localhost:9000/user/${userId}`, {
			method: "PUT",
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				Fname: FName,
				Lname: LName,
				location: Location,
				userType: userType,
				username: userName,
				email: email
			})
		});

		const response = await user.json()

		if (response) {
			console.log(response, "RESPONSE")
			history.push("/home");
		} else {
			setFName("Something went wrong")
			setLName("Please try again")
		}
	}

    return (
        <div class="main-content">
			<form class="register-form" action="/signup-profile" onSubmit={handleProfileSubmit}>
				<div class="title-logo">
					<h1 class="button">Profile Setting</h1>
				</div>
				<label for="username">First name</label>
				<input
					class="form-input"
					type="text"
					id="firstname"
					name="firstname"
					value={FName}
					onChange={(e) => setFName(e.target.value)}
				/>
				<label for="lastname">Last name</label>
				<input
					class="form-input"
					type="text"
					id="lastname"
					name="lastname"
					value={LName}
					onChange={(e) => setLName(e.target.value)}
				/>
				<label for="location">Location</label>
				<input
					class="form-input"
					type="text"
					id="location"
					name="location"
					value={Location}
					onChange={(e) => setLocation(e.target.value)}
				/>
				<div class="radio-buttons">
					<h3 class="button">Community</h3>
					<label for="advocate">Advocate</label>
					<input
						type="radio"
						value="A"
						name="member"
						onClick={(e) => setUserType(e.target.value)}
					/>
					<label for="member">Member</label>
					<input
						type="radio"
						value="M"
						name="member"
						onClick={(e) => setUserType(e.target.value)}
					/>
				</div>
				<label for="username">Username</label>
				<input
					class="form-input"
					type="text"
					id="username"
					name="username"
					value={profUserName}
					onChange={(e) => setProfUserName(e.target.value)}
				/>
				<label for="email">Email</label>
				<input
					class="form-input"
					type="email"
					id="email"
					name="email"
					value={profEmail}
					onChange={(e) => setProfEmail(e.target.value)}
				/>
				<input class="button" type="submit" value="Save and Continue" />
			</form>
        </div>
    )
}
