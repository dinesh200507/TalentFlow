import React from 'react';
import { Outlet } from 'react-router-dom';
import { CustomCursor } from '../ui/CustomCursor';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Outlet />
    </div>
  );
};




