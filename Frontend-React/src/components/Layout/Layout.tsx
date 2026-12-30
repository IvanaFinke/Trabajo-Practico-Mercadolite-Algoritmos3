import { Outlet } from 'react-router-dom'
import Sidebar from '~/components/Sidebar/Sidebar'
import { Toast } from '~/components/Toast/Toast'
import { useToast } from '~/utils/useToast'

export const Layout = () => {
  const { toast } = useToast()

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-content">
        <Outlet />
      </main>
      <div className="toast-container">
        <Toast toast={toast} />
      </div>
    </div>
  )
}