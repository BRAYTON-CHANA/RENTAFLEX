'use client';

import React from 'react';
import { useNotification } from '../../hooks/notifications/useNotification';

const TestEmailSender = () => {
  const { sendEmail, loading, result } = useNotification();

  const handleSendEmail = () => {
    sendEmail({
      to: 'braytonleonardo12@gmail.com',
      subject: 'Test Email',
      message: 'This is a test message from the application.',
    });
  };

  return (
    <div className="p-4 border rounded-md shadow-sm bg-white">
      <h3 className="text-lg font-semibold text-black mb-2">Send a Test Email</h3>
      <p className="text-sm text-gray-600 mb-4">
        Click the button to send a test email to a predefined address using a backend API route.
      </p>
      <button
        onClick={handleSendEmail}
        disabled={loading}
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400"
      >
        {loading ? 'Sending...' : 'Send Test Email'}
      </button>
      {result && <p className="mt-4 text-sm text-black p-2 bg-gray-100 rounded">{result}</p>}
    </div>
  );
};

export default TestEmailSender;
