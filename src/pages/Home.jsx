import React from 'react';
import '../component/HomePage.css'; 

const Home = () => {
  return (
    <div className="home-section">
      <div className="overlay-content">
        <h1>Welcome to StreamSphere</h1>
        <p>Explore Various movies and series from various platforms</p>
        <a href="/signup" className="btn" style={{backgroundColor:'#348cff',color:'white'}}>Sign Up</a>
      </div>
    </div>
  );
};

export default Home;
