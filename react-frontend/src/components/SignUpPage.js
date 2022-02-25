import React from 'react';
import '../styles/SignUpPage.css';

export default function SignUpPage() {
    return (
        <div class="main-content">
		<form class="register-form" action="/signup-profile">
            <div class="title-logo">
                <h1>Title</h1>
            </div>
			<label for="username"
				>Username
				<input type="text" id="username" name="username" />
			</label>
			<label for="password"
				>Password
				<input type="password" id="password" name="password" />
			</label>
			<label for="email"
				>Email
				<input type="email" id="email" name="email" />
			</label>
			<input class="button" type="submit" value="Sign up" />
		</form>
        </div>
    )
}
