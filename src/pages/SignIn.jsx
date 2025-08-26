import React, { useState } from 'react';
import './SignIn.css'; 
import SignUp from './SignUp';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    console.log('Signed in with:', { email, password });
    setError('');
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h2>Sign In to StreamSphere</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="signin-btn">Sign In</button>
        </form>
        <h6>Don't have any account?</h6><a href='./SignUp' className='signup'>SignUp</a>
      </div>
    </div>
  );
};

export default SignIn;
