import { useState } from 'react'
import Home from './components/Home.jsx'
import Curriculum from './components/Curriculum.jsx'
import Safety from './components/Safety.jsx'
import Terms from './components/Terms.jsx'
import Quiz from './components/Quiz.jsx'
import MathGuide from './components/MathGuide.jsx'
import Checklist from './components/Checklist.jsx'
import AIBuddy from './components/AIBuddy.jsx'
import './styles.css'

const NAV = [
  { id: 'home',       icon: '⚡', label: 'Home' },
  { id: 'curriculum', icon: '📋', label: 'Class' },
  { id: 'safety',     icon: '🛡️', label: 'Safety' },
  { id: 'ai',         icon: '🤖', label: 'AI' },
  { id: 'quiz',       icon: '✅', label: 'Quiz' },
]

const SCREENS = {
  home: Home,
  curriculum: Curriculum,
  safety: Safety,
  terms: Terms,
  quiz: Quiz,
  math: MathGuide,
  checklist: Checklist,
  ai: AIBuddy,
}

export default function App() {
  const [tab, setTab] = useState('home')
  const Screen = SCREENS[tab] || Home

  return (
    <div className="app">
      <div className="header">
        <div className="header-inner">
          <div>
            <h1 className="header-title">⚡ WeldPro</h1>
            <p className="header-sub">TCAT Union County · Welding Tech · May 4th</p>
          </div>
          <span className="badge">🔥 Beginner Mode</span>
        </div>
      </div>

      <div className="screen">
        <Screen navigate={setTab} />
      </div>

      <div className="bottom-nav">
        {NAV.map(item => (
          <button
            key={item.id}
            className={`nav-item${tab === item.id ? ' active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
