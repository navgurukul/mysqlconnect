import React, { useState } from 'react';
import './App.css';

// API URL configuration - uses environment variable or defaults to proxy
const API_URL = process.env.REACT_APP_API_URL || '';

function App() {
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [dbInfo, setDbInfo] = useState(null);
  const [tables, setTables] = useState(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/test-connection`);
      const data = await response.json();
      setConnectionStatus(data);
    } catch (error) {
      setConnectionStatus({
        success: false,
        message: 'Failed to connect to server',
        error: error.message
      });
    }
    setLoading(false);
  };

  const fetchDatabaseInfo = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/database-info`);
      const data = await response.json();
      setDbInfo(data);
    } catch (error) {
      setDbInfo({
        success: false,
        message: 'Failed to fetch database info',
        error: error.message
      });
    }
    setLoading(false);
  };

  const fetchTables = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/tables`);
      const data = await response.json();
      setTables(data);
    } catch (error) {
      setTables({
        success: false,
        message: 'Failed to fetch tables',
        error: error.message
      });
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>MySQL Connection Test</h1>
        <p className="subtitle">Test your MySQL database connection</p>
        
        <div className="button-group">
          <button 
            onClick={testConnection} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Testing...' : 'Test Connection'}
          </button>
          
          <button 
            onClick={fetchDatabaseInfo} 
            disabled={loading}
            className="btn btn-secondary"
          >
            {loading ? 'Loading...' : 'Get Database Info'}
          </button>
          
          <button 
            onClick={fetchTables} 
            disabled={loading}
            className="btn btn-secondary"
          >
            {loading ? 'Loading...' : 'List Tables'}
          </button>
        </div>

        {connectionStatus && (
          <div className={`result-box ${connectionStatus.success ? 'success' : 'error'}`}>
            <h3>{connectionStatus.success ? '✓ Success!' : '✗ Error'}</h3>
            <p>{connectionStatus.message}</p>
            {connectionStatus.result && (
              <pre>{JSON.stringify(connectionStatus.result, null, 2)}</pre>
            )}
            {connectionStatus.error && (
              <p className="error-message">Error: {connectionStatus.error}</p>
            )}
          </div>
        )}

        {dbInfo && (
          <div className={`result-box ${dbInfo.success ? 'success' : 'error'}`}>
            <h3>Database Information</h3>
            {dbInfo.success ? (
              <div className="info-grid">
                <div className="info-item">
                  <strong>Database:</strong> {dbInfo.data.database_name}
                </div>
                <div className="info-item">
                  <strong>Version:</strong> {dbInfo.data.version}
                </div>
              </div>
            ) : (
              <p className="error-message">{dbInfo.message}</p>
            )}
          </div>
        )}

        {tables && (
          <div className={`result-box ${tables.success ? 'success' : 'error'}`}>
            <h3>Tables</h3>
            {tables.success ? (
              <div>
                {tables.tables.length > 0 ? (
                  <ul className="tables-list">
                    {tables.tables.map((table, index) => (
                      <li key={index}>{Object.values(table)[0]}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No tables found in the database.</p>
                )}
              </div>
            ) : (
              <p className="error-message">{tables.message}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
