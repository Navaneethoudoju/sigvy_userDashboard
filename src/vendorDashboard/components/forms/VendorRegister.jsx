import React from 'react'
import { useState } from 'react'
import API_PATH from '../../helpers/ApiPath.js'


const VendorRegister = (props) => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  setError('')

  try {
    const response = await fetch(`${API_PATH}vendor/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    })

    const data = await response.json()

    if (response.ok) {
      alert('Registration successful')
      setUsername('')
      setEmail('')
      setPassword('')
      props.showLoginHandler()
    } else {
      setError(data.message)
    }

  } catch (err) {
    setError("Network error")
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="registerSection">
        <form className='authForm' onSubmit={handleSubmit}>
            <h2>Vendor Registration</h2>
            <label>Username</label>
            <input type="text" value={username} name="username" placeholder='Enter your username' onChange={(e) => setUsername(e.target.value)} />
            <label>Email</label>
            <input type="email" value={email} name="email" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} />
            <label>Password</label>
            <input type="password" value={password} name="password" placeholder='Enter your password' onChange={(e) => setPassword(e.target.value)} />
            <button type='submit'>Register</button>
        </form>
    </div>
  )
}

export default VendorRegister
