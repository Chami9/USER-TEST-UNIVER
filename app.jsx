import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './components/Login'
import Registro from './components/Registro'
import Perfil from './pages/Perfil'
import MeusCadastros from './pages/MeusCadastros'
import CadastroPessoas from './pages/CadastroPessoas' 

function App() {
  const { usuario } = useAuth()

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={usuario ? <Navigate to="/perfil" /> : <Login />} 
          />
          <Route 
            path="/registro" 
            element={usuario ? <Navigate to="/perfil" /> : <Registro />} 
          />

          {/* Rotas protegidas */}
          <Route 
            path="/perfil" 
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/meus-cadastros" 
            element={
              <ProtectedRoute>
                <MeusCadastros />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/cadastrar" 
            element={
              <ProtectedRoute>
                <CadastroPessoas />
              </ProtectedRoute>
            } 
          />

          {/* Rota fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App