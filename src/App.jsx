import { useState, useEffect } from 'react'
import './App.css'
import TitleBar from './components/TitleBar'
import MenuBar from './components/MenuBar'
import ActivityBar from './components/ActivityBar'
import SideBar from './components/SideBar'
import EditorArea from './components/EditorArea'
import Panel from './components/Panel'
import StatusBar from './components/StatusBar'
import CommandPalette from './components/CommandPalette'

function App() {
  const [activeView, setActiveView] = useState('ai-assistant')
  const [sideBarWidth, setSideBarWidth] = useState(300)
  const [panelHeight, setPanelHeight] = useState(200)
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [currentFile, setCurrentFile] = useState('App.tsx')

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Command Palette: Ctrl+Shift+P
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        e.preventDefault()
        setShowCommandPalette(true)
      }
      // Natural Language Programming: Ctrl+K
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault()
        // Focus on natural language input
        const nlInput = document.querySelector('[data-nl-input]')
        if (nlInput) nlInput.focus()
      }
      // Escape to close command palette
      if (e.key === 'Escape') {
        setShowCommandPalette(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleFileOpen = (fileName) => {
    setCurrentFile(fileName)
  }

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-[#cccccc] overflow-hidden">
      {/* Title Bar */}
      <TitleBar />
      
      {/* Menu Bar */}
      <MenuBar />
      
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Activity Bar */}
        <ActivityBar 
          activeView={activeView} 
          onViewChange={setActiveView} 
        />
        
        {/* Side Bar */}
        <SideBar 
          activeView={activeView}
          width={sideBarWidth}
          onFileOpen={handleFileOpen}
          onWidthChange={setSideBarWidth}
        />
        
        {/* Editor Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <EditorArea 
            currentFile={currentFile}
            onFileChange={setCurrentFile}
          />
          
          {/* Panel */}
          <Panel 
            height={panelHeight}
            onHeightChange={setPanelHeight}
          />
        </div>
      </div>
      
      {/* Status Bar */}
      <StatusBar currentFile={currentFile} />
      
      {/* Command Palette */}
      {showCommandPalette && (
        <CommandPalette onClose={() => setShowCommandPalette(false)} />
      )}
    </div>
  )
}

export default App
