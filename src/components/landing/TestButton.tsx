import React from 'react';
import { motion } from 'framer-motion';

interface TestButtonProps {
  onTest?: () => void;
}

export const TestButton: React.FC<TestButtonProps> = ({ onTest }) => {
  const handleTest = () => {
    console.log('Test button clicked!');
    if (onTest) {
      onTest();
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleTest}
      className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50"
    >
      Test Button
    </motion.button>
  );
};
