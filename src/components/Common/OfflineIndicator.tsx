import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useNetwork } from '../../hooks/useNetwork';

export function OfflineIndicator() {
  const { isOnline } = useNetwork();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-white px-4 py-2 flex items-center justify-center"
        >
          <WifiOff className="w-4 h-4 mr-2" />
          <span>You are currently offline. Some features may be limited.</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}