import React from "react";

const Main = () => {
    return (
        <main>
            <img alt="restaurant" src="/photos/restaurant.jpg" width="100%" style={{ filter: 'brightness(30%)' }}></img>
            <div className="text-overlay">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
            </div>
        </main>
    );
};

export default Main;