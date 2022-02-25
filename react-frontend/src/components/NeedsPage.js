import React from 'react';
import '../styles/NeedsPage.css';

export default function NeedsPage() {
    return (
        <div class="container">
            <h1>Meet Person</h1>
            <p>Description of person here</p>
            <p>Person's needs as of today</p>
            <div>
                <p class="met">Food</p>
                <p class="unmet">Shelter</p>
                <p class="met">Medical</p>
                <p class="unmet">Clothes</p>
            </div>
            <a class="button" href="/aoesnut">Help Person Now</a>
        </div>
    )
}
