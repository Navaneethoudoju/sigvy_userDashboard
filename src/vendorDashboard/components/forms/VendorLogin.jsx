import React from 'react'
import { useState } from 'react'
import API_PATH from '../../helpers/ApiPath.js'

const VendorLogin = (props) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const handleSubmit = async(e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try{
      const response = await fetch(`${API_PATH}vendor/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      

      if (response.ok){
        alert('Login successful')
        localStorage.setItem('loginToken', data.token)
        setEmail('')
        setPassword('')
        props.showWelcomeHandler()
        console.log("reloading")
       
        
      }

      const vendorId = data.vendorId
      const vendorResponse = await fetch(`${API_PATH}vendor/singlevendor/${vendorId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })
      const vendorData = await vendorResponse.json()
      if (vendorResponse.ok) {
        const firmId = vendorData.firmId
        const firmName = vendorData.firmName
        localStorage.setItem('firmId', firmId) 
        localStorage.setItem('firmName', firmName)
          window.location.reload() ;
        
      }
    }catch(error){
      setError("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="loginSection">
        <form className='authForm' onSubmit={handleSubmit}>
            <h2>Vendor Login</h2>
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name='email' placeholder='Enter your email' />
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} name='password' placeholder='Enter your password' />
            <button type='submit' > Login
            </button>
        </form>
    </div>
  )
}

export default VendorLogin

