
import React, { useRef, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [page, setPage] = useState('signup')
  const [loading, setLoading] = useState(false)

  // Signup References
  const name = useRef(null)
  const email = useRef(null)
  const password = useRef(null)

  // Login References
  const loginEmail = useRef(null)
  const loginPassword = useRef(null)

  // SIGNUP FUNCTION
  const handleSignup = async (event) => {
    event.preventDefault()

    const userData = {
      userName: name.current.value,
      userEmail: email.current.value,
      userPassword: password.current.value
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/auth/signup',
        userData
      )

      console.log(response.data)

      alert('Signup Successfully!')

      event.target.reset()
      setPage('login')

    } catch (error) {
      console.log(error)

      alert(
        error.response?.data?.message ||
        'Signup Failed! Please check your server.'
      )

    } finally {
      setLoading(false)
    }
  }

  // LOGIN FUNCTION
  const handleLogin = async (event) => {
    event.preventDefault()

    const userData = {
      userEmail: loginEmail.current.value,
      userPassword: loginPassword.current.value
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/auth/login',
        userData
      )

      console.log(response.data)

      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }

      alert('Login Successfully!')

      event.target.reset()

    } catch (error) {
      console.log(error)

      alert(
        error.response?.data?.message ||
        'Login Failed! Please check your details.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-icon">
          ✦
        </div>

        {page === 'signup' ? (

          /* SIGNUP FORM */

          <>

            <h1>Signup</h1>

            <p className="auth-subtitle">
              Welcome! Please signup to continue.
            </p>

            <form onSubmit={handleSignup}>

              <div className="auth-field">

                <label>User Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  ref={name}
                  required
                />

              </div>

              <div className="auth-field">

                <label>User Email</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  ref={email}
                  required
                />

              </div>

              <div className="auth-field">

                <label>User Password</label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  ref={password}
                  required
                />

              </div>

              <button
                type="submit"
                className="auth-btn"
                disabled={loading}
              >
                {loading ? 'Please Wait...' : 'Signup'}
              </button>

            </form>

            <p className="auth-footer">

              Already have an account?

              <button
                type="button"
                className="switch-btn"
                onClick={() => setPage('login')}
              >
                Login
              </button>

            </p>

          </>

        ) : (

          /* LOGIN FORM */

          <>

            <h1>Login</h1>

            <p className="auth-subtitle">
              Welcome back! Please login.
            </p>

            <form onSubmit={handleLogin}>

              <div className="auth-field">

                <label>User Email</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  ref={loginEmail}
                  required
                />

              </div>

              <div className="auth-field">

                <label>User Password</label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  ref={loginPassword}
                  required
                />

              </div>

              <button
                type="submit"
                className="auth-btn"
                disabled={loading}
              >
                {loading ? 'Please Wait...' : 'Login'}
              </button>

            </form>

            <p className="auth-footer">

              Don't have an account?

              <button
                type="button"
                className="switch-btn"
                onClick={() => setPage('signup')}
              >
                Signup
              </button>

            </p>

          </>

        )}

      </div>

    </div>

  )
}

export default App
