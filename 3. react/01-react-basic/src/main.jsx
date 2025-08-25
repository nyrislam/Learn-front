import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Counter from './components/Сounter.jsx'
import ClassCounter from './components/ClassCounter.jsx'
import Header from './components/Header.jsx'
import '/src/styles/App.css';
import News from './components/News.jsx'
import { newsPost } from './newsPost.js'
import { Button } from './components/UI/Button/Button.jsx'
import CreateNews from './components/CreatNew.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Header/>
    <div className="App">
    <div className='Btn'>
      <Button>News</Button>
      <Button>Create news</Button>
      <Button>nophing</Button>
    </div>
    <h2>📰 Pizza News Daily — 13 ноября 1986</h2>
    <CreateNews/>
    </div>
  </StrictMode>,
)
