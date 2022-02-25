import React from 'react';
import '../styles/MembersInNeedPage.css';

export default function MembersInNeedPage() {
    return (
        <div class="main-content">
        <h1>Members in need of assistance:</h1>
        <div class="needs_met_unmet">
            <p class="met">Needs Already Met</p>
            <p class="unmet">Unmet Need</p> 
    
            </div>
            <a href="/needs"><div>
                <h3>Joe</h3>
                <p>this is the 4 needs</p>
            </div></a>
        </div>
    )
}