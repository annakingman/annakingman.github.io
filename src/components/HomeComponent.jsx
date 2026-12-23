/* Imports home component of website */
import React from 'react';
import { useNavigate } from 'react-router-dom';

/* Component of home page for website */
const HomeComponent = () => {
    const navigate = useNavigate();


    return (
        <div style={{ width: '100%', margin: 0, padding: 0}}>
            <h1 className="verdana-light"
                style = {{
                    fontSize: '24px',
                    maxWidth: '500px',
                    marginBottom: '20px',
                    textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7)',
                }}>
                    Welcome to my website!!
            </h1>

            <p 
                style={{
                    fontSize: '20px',
                    maxWidth: '400px',
                    marginBottom: '20px',
                    textShadow: '1px 1px 6px rgba(0, 0, 0, 0.6)',
                }}>
                    My Name is Anna Kingman. 
                    Explore my site and learn more about me.
            </p>
        </div>
    )
}

export default HomeComponent;