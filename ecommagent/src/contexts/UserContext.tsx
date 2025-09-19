import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserInfo } from '../types';

interface UserContextType {
  userInfo: UserInfo | null;
  setUserInfo: (userInfo: UserInfo | null) => void;
  isReturningUser: boolean;
  clearUserInfo: () => void;
  updateUserInfo: (updates: Partial<UserInfo>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isReturningUser, setIsReturningUser] = useState<boolean>(false);

  // Load user info from localStorage on component mount
  useEffect(() => {
    const savedUserInfo = localStorage.getItem('userInfo');
    if (savedUserInfo) {
      try {
        const parsedUserInfo = JSON.parse(savedUserInfo);
        setUserInfo(parsedUserInfo);
        setIsReturningUser(true);
      } catch (error) {
        console.error('Failed to parse user info from localStorage:', error);
      }
    }
  }, []);

  // Save user info to localStorage whenever it changes
  useEffect(() => {
    if (userInfo) {
      localStorage.setItem('userInfo', JSON.stringify(userInfo));
    } else {
      localStorage.removeItem('userInfo');
    }
  }, [userInfo]);

  // Update user info
  const updateUserInfo = (updates: Partial<UserInfo>) => {
    setUserInfo(prevInfo => {
      if (!prevInfo) return updates as UserInfo;
      return { ...prevInfo, ...updates };
    });
  };

  // Clear user info
  const clearUserInfo = () => {
    setUserInfo(null);
    setIsReturningUser(false);
  };

  return (
    <UserContext.Provider 
      value={{ 
        userInfo, 
        setUserInfo,
        isReturningUser,
        clearUserInfo,
        updateUserInfo
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
