import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

const check=false 

// let not1=50
// let not2=20

  return (
    //1.Konu
    // <div style={{backgroundColor:'red'}}>
    //   {a * b}
    // </div>
<div>
  {check ? <h1>Başarılı</h1> : <h4>Başarısız</h4>
  }
</div>

  )
}

export default App
