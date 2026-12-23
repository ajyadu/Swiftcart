import React, { createContext,useContext, useState, useEffect } from "react";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);


  const register =(name,email,password) => {

    const users= JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const existingUser= users.find((u) => u.email === email);

    if(existingUser){
        return{success:false, message:"User already exists!"}
    }

    const newUser= {name,email,password};

    users.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(users));

    return{success:true, message:"User registered successfully!"}

  };
    

  const login = (email, password) => {
    const users=JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const existingUser= users.find((u) => u.email === email && u.password === password);

      if(existingUser){
        
        const loggedInUser= {name:existingUser.name, email:existingUser.email};

        localStorage.setItem("user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);

        return{success:true, message:"Login successful!"}
      }

      return{success:false, message:"Invalid email or password!"}
  
    };

    const logout = () => {
      localStorage.removeItem("user");
      setUser(null);
    };

    return(
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
