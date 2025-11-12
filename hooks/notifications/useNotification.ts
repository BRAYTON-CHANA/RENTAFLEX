'use client';

import { useState } from 'react';

interface SendEmailParams {
  to: string;
  subject: string;
  message: string;
}

export const useNotification = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const sendEmail = async ({ to, subject, message }: SendEmailParams) => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/notifications/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ to, subject, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send email');
      }

      setResult('Test email sent successfully!');
    } catch (error: any) {
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return { sendEmail, loading, result };
};
