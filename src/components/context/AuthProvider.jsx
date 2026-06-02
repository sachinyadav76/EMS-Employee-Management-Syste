import { createContext, useEffect, useState } from "react";
import { employees } from "../../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => {
    const data = localStorage.getItem("employees");
    return data ? JSON.parse(data) : employees;
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(userData));
  }, [userData]);

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;