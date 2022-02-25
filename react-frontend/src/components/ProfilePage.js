import React from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/ProfilePage.css';

export default function ProfilePage() {
	const location = useLocation();
	const {userName, email} = location.state;

    return (
        <div class="main-content">
			<form class="register-form" action="/signup-profile">
				<div class="title-logo">
					<h1 class="button">Profile Setting</h1>
				</div>
				<label for="username">First name</label>
				<input class="form-input" type="text" id="firstname" name="firstname" />
				<label for="lastname">Last name</label>
				<input class="form-input" type="text" id="lastname" name="lastname" />
				<label for="location">Location</label>
				<input class="form-input" type="text" id="location" name="location" />
				<div class="radio-buttons">
					<h3 class="button">Community</h3>
					<label for="advocate">Advocate</label>
					<input
						type="radio"
						value="Community Advocate"
						name="member"
					/>
					<label for="member">Label</label>
					<input
						type="radio"
						value="Community Member"
						name="member"
					/>
				</div>
				<label for="username">Username</label>
				<input class="form-input" type="text" id="username" name="username" value={userName}/>
				<label for="email">Email</label>
				<input class="form-input" type="email" id="email" name="email" value={email}/>
				<input class="button" type="submit" value="Save and Continue" />
			</form>
        </div>
    )
}
