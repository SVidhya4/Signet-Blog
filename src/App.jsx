import { useState, useEffect } from 'react'
import './App.css'
import Layout from './layout/Layout'
import { useDispatch } from 'react-redux'
import { login, logout } from './features/auth/authSlice'
import {authService} from './appwrite/auth'
import { useSelector } from 'react-redux'

function App() {

  const [loading, setLoading] = useState(false)
  const theme = useSelector((state) => state.themeMode.mode)
  const dispatch = useDispatch()

  useEffect(() => {
    const root = window.document.documentElement
 
    root.classList.remove("light", "dark")
 
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"
      root.classList.add(systemTheme)
      localStorage.setItem("theme", "system")
      return
    }
 
    root.classList.add(theme)
    localStorage.setItem("theme", theme)
  }, [theme])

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
