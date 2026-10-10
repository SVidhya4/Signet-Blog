import { useState, useEffect } from 'react'
import './App.css'
import Layout from './layout/Layout'
import { useDispatch } from 'react-redux'
import { login, logout } from './features/auth/authSlice'
import {authService} from './appwrite/auth'
import { useResolvedTheme } from './hooks/useResolvedTheme'

function App() {

  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const theme = useResolvedTheme();

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  useEffect(() => {
    authService.getCurrentUser()
    .then((userData) => {
      if (userData) {
        dispatch(login({userData}))
      } else {
        dispatch(logout())
      }
    })
    .finally(() => setLoading(false))
  }, [])


  return loading ? null : (
    <>
      <Layout />
    </>
  )
}

export default App
