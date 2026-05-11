
import React, { createContext, useEffect, useState } from 'react'


export const UserContext = createContext()





export default function UserContextProvider({ children }) {

  const [userToken, setUserToken] = useState(() => {
    return localStorage.getItem("userToken");
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <UserContext.Provider value={{ userToken, setUserToken, loading }}>
      {children}
    </UserContext.Provider>
  );
}