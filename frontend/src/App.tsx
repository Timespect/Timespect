import { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ConfirmEmail from './pages/ConfirmEmail';
import Home from './pages/Home'
import Customize from './pages/Customize'
import Loading from './pages/Loading'
import { DEFAULT_CUSTOMIZATION, type CustomizationOptions } from './types/customization'

function AppRoutes() {
  const navigate = useNavigate()
  const [files, setFiles] = useState<File[]>([])
  const [options, setOptions] = useState<CustomizationOptions>(DEFAULT_CUSTOMIZATION)

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/confirm" element={<ConfirmEmail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home initialFiles={files} onContinue={(nextFiles) => { setFiles(nextFiles); navigate('/home/customize') }} />} />
      <Route path="/home/customize" element={<Customize files={files} options={options} onOptionsChange={setOptions} onBack={() => navigate('/home')} />} />
      {/* Этого роута (/loading) не должно быть, его надо убрать,
          но только после реализации реального процессинга на бэке */}
      <Route path="/loading" element={<Loading />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
