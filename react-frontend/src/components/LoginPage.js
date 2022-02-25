import React from 'react';
import '../styles/LoginPage.css';

export default function LoginPage() {
    return (
        <div class="main-content">
            <form class="login-form">
                <h1>Login</h1>
                <p>Enter your information</p>
                <label for="username">Username</label>
                <input type="text" />
                <label for="password">Password</label>
                <input type="password" />
                <input class="button" type="submit" value="Submit" />
            </form>
        </div>
    )
}
