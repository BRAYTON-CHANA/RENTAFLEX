'use client'

import { useState } from 'react'

export default function TestDbConnection() {
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const handleClick = async () => {
    try {
      const response = await fetch('/api/test-db')
      const data = await response.json()
      setMessage(data.message + (data.time ? ` Server time: ${data.time}` : ''))
      setIsSuccess(response.ok)
    } catch (error) {
      console.error('Fetch error:', error)
      setMessage('Failed to connect to the API.')
      setIsSuccess(false)
    }
  }

  return (
    <div style={{ textAlign: 'center', margin: '2rem 0', padding: '2rem', border: '1px solid #444', borderRadius: '8px' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Test Database Connection</h2>
      <button 
        onClick={handleClick} 
        style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          color: 'white',
          backgroundColor: '#334155',
          border: '1px solid #64748b',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          transition: 'background-color 0.2s'
        }}>
        Test Connection
      </button>
      {message && (
        <p style={{
          marginTop: '1.5rem',
          fontSize: '1.1rem',
          color: isSuccess ? '#22c55e' : '#ef4444',
          fontWeight: 'bold'
        }}>
          {message}
        </p>
      )}
    </div>
  )
}
