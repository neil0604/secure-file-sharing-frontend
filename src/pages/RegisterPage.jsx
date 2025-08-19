import React, { useState } from 'react';
import apiClient from '../api/axiosConfig'; // Import our configured axios
import { useNavigate } from 'react-router-dom'; // To redirect after registration

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    try {
      // Send a POST request to the backend's register endpoint
      const response = await apiClient.post('/auth/register', {
        username,
        email,
        password,
      });

      // Handle success
      console.log('Registration successful:', response.data);
      // You could automatically log the user in here or redirect to login
      navigate('/login');

    } catch (err) {
      // Handle error
      console.error('Registration failed:', err);
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      {/* Display an error message if one exists */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default RegisterPage;