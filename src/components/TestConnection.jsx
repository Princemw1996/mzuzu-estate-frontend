import React, { useEffect } from 'react';
import API from '../services/api';

const TestConnection = () => {
  useEffect(() => {
    testAPI();
  }, []);

  const testAPI = async () => {
    try {
      console.log('Testing API connection...');
      
      // Test 1: Check if baseURL is correct
      console.log('Base URL:', process.env.REACT_APP_API_URL || 'http://localhost:5000/api');
      
      // Test 2: Try a simple GET request
      const response = await API.get('/properties');
      console.log('API test successful:', response.length, 'properties found');
      
    } catch (error) {
      console.error('API test failed:', error);
    }
  };

  return null; // This component doesn't render anything
};

export default TestConnection;