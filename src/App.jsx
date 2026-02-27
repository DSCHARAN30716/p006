import React from 'react';
import './App.css';

const App = () => {
  return (
    <div className='app'>
      <div className='login-container'>
        <h2>Sign in with email</h2>
        <div className='input-group'>
          <img className='left-icon' src='email-icon.svg' alt='email' />
          <input type='text' placeholder='Enter your email' />
        </div>
        <div className='input-group'>
          <img className='left-icon' src='lock-icon.svg' alt='password' />
          <input type='password' placeholder='Enter your password' />
          <img className='right-icon' src='eye-icon.svg' alt='show password' />
        </div>
        <div>Forgot <label>Password</label>?</div>
        <button>Get Started</button>
      </div>
    </div>
  );
}

export default App;