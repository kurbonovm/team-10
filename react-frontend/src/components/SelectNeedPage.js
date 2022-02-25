import React from 'react';
import '../styles/SelectNeedPage.css';

export default function SelectNeedPage() {
    return (
        <div class="container">
            <h1>Select Need you would like to meet for PERSON</h1>
            {/* TODO: This should be populated with only unmet needs */}
            <a href="">Food</a>
            <a href="">Shelter</a>
            <a href="">Medical</a>
            <a href="">Clothes</a>
        </div>
    )
}
