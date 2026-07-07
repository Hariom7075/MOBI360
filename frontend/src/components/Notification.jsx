import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function Notification({ message, type, onClose }) {
  if (!message) return null;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} />;
      case 'error':
        return <AlertCircle size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  return (
    <div className={`notification ${type || 'info'}`}>
      {getIcon()}
      <span>{message}</span>
    </div>
  );
}
