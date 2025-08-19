import React, { useState, useContext } from 'react';
import apiClient from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const ShareModal = ({ file, onClose }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { authToken } = useContext(AuthContext);

  const handleShare = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await apiClient.post(
        `/files/${file._id}/share-with`,
        { email },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      setMessage(response.data.msg);
      setEmail(''); // Clear input on success
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Failed to share file.');
    }
  };

  // Basic styling for the modal
  const modalStyle = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0, 0, 0, 0.7)', display: 'flex',
    alignItems: 'center', justifyContent: 'center'
  };
  const contentStyle = {
    background: '#242424', padding: '2rem', borderRadius: '8px',
    border: '1px solid #444'
  };

  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
        <h3>Share "{file.originalName}"</h3>
        <form onSubmit={handleShare}>
          <input
            type="email"
            placeholder="Enter user's email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Share</button>
        </form>
        {message && <p>{message}</p>}
        <button onClick={onClose} style={{ marginTop: '1rem' }}>Close</button>
      </div>
    </div>
  );
};

export default ShareModal;