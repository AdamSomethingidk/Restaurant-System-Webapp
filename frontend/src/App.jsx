import { useState } from 'react'
import { Menu, ChefHat } from 'lucide-react'

import Sidebar from './components/Sidebar'
import MenuPage from './pages/MenuPage'
import TablePage from './pages/TablePage'
import GroupNames from './pages/GroupNames'

function App() {
  const [currentPage, setCurrentPage] = useState('menu')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">

      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-4 md:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 text-secondary hover:bg-gray-100"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2">
          <ChefHat className="text-primary" size={22} />
          <span className="font-heading font-bold text-secondary">
            Restaurant System
          </span>
        </div>
      </header>

      <main className="min-h-screen pt-16 md:ml-64 md:pt-0">
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'tables' && <TablePage />}
        {currentPage === 'group' && <GroupNames />}
      </main>

    </div>
  )
}

export default App