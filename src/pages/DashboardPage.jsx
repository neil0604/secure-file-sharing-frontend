import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../api/axiosConfig';
import UploadForm from '../components/UploadForm';
import ShareModal from '../components/ShareModal';

const DashboardPage = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { authToken } = useContext(AuthContext);
  const [shareModalFile, setShareModalFile] = useState(null);
  const [sharingFile, setSharingFile] = useState(null);

  // ✅ The fetchFiles function is now defined at the top level of the component
  const fetchFiles = async () => {
    if (!authToken) {
      setError('You must be logged in to view files.');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const response = await apiClient.get('/files', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setFiles(response.data);
    } catch (err) {
      setError('Failed to fetch files. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // The useEffect hook now simply calls the function
    fetchFiles();
  }, [authToken]);

   // ✅ NEW: Handle file download
const handleDownload = async (fileId) => {
    try {
      const response = await apiClient.get(`/files/${fileId}`, {
        headers: { Authorization: `Bearer ${authToken}` },
        responseType: 'blob', // This tells axios to expect file data
      });

      // Find the original filename from our state
      const file = files.find(f => f._id === fileId);
      const originalName = file ? file.originalName : 'downloaded-file';

      // Create a temporary URL from the received file data
      const url = window.URL.createObjectURL(new Blob([response.data]));
      
      // Create a temporary link element to trigger the download
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', originalName); // Set the filename
      
      // Append to the page, click it, and then remove it
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);

    } catch (err) {
      console.error('Download failed:', err);
      setError('Failed to download file.');
    }
  };

  // ✅ NEW: Handle file deletion
  const handleDelete = async (fileId) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      try {
        await apiClient.delete(`/files/${fileId}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        // Refresh the file list after deletion
        fetchFiles();
      } catch (err) {
        console.error('Delete failed:', err);
        setError('Failed to delete file.');
      }
    }
  };
  // Conditional rendering based on the state
  if (loading) {
    return <div>Loading your files...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

 return (
    <div>

      {sharingFile && <ShareModal file={sharingFile} onClose={() => setSharingFile(null)} />}
      
      <h1>Your Dashboard</h1>
       {/* ✅ Add the UploadForm component */}
      <UploadForm onUploadSuccess={fetchFiles} />

      <hr style={{ border: '1px solid #333', margin: '2rem 0' }} />
      {files.length === 0 ? (
        <p>You have not uploaded any files yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {files.map((file) => (
            <li key={file._id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#1a1a1a',
              padding: '1rem',
              marginBottom: '0.5rem',
              borderRadius: '8px'
            }}>
              <span>{file.originalName}</span>
              {/* ✅ ADD BUTTONS */}
              <div>
                <button onClick={() => setSharingFile(file)} style={{ marginRight: '0.5rem' }}>Share</button>
                <button onClick={() => handleDownload(file._id)} style={{ marginRight: '0.5rem' }}>Download</button>
                <button onClick={() => handleDelete(file._id)} style={{ background: '#552222' }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DashboardPage;