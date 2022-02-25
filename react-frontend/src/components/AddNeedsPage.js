import React from 'react';
import '../styles/AddNeedsPage.css';

export default function AddNeedsPage() {
    return (
        <form class="container" action="/update-needs">
            <h1>Where can we help?</h1>
            <label for="food">Food</label>
            <input type="text" /> 
            <label for="shelter">Shelter</label>
            <input type="text" /> 
            <label for="medical">Medical</label>
            <input type="text" /> 
            <label for="bed">Bed</label>
            <input type="text" /> 
            <input class="button" type="submit" value="Save and Continue" /> 
        </form>
    )
}
