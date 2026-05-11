


import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

export default function ProtuctRoute({ children }) {
  const { userToken, loading } = useContext(UserContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!userToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}