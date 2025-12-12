import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HelloWorld from './pages/HelloWorld'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<HelloWorld />} />
        <Route path="/" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  )
}

export default App
