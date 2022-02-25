import React from 'react';
import '../styles/HomePage.css';

export default function HomePage() {
    return (
        <div class="home-page">
            <h1>Welcome, Person!</h1>
            <a class="button" href="">Add Community Members</a>
            <a class="button" href="">Help Community Members</a>
            <a class="button" href="/add-needs">Community Members Only</a>
            <a class="button" href="">Map of Resources</a>
        </div>
    )
}
