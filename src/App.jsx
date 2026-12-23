import { useState } from 'react'
import Header from './component/header'
import Home from './component/pages/home'
import './App.css';

import {AuthProvider} from './component/context/authcontext'


function App() {
  

  return (
   
    <AuthProvider>
      <Header />
    </AuthProvider>
    )
}

export default App
