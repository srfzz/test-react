
import { APP_NAME } from '@/shared/config/app'
import '@/app/styles/index.css'
import { NavLink, Outlet } from 'react-router'


const AppLayout = () => {
  return (
    <div className='app-shell'>
        <header className='app-header'>
            <strong>{APP_NAME}</strong>
            <nav className='app-nav'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/tasks'>tasks</NavLink>
            </nav>
        </header>
        <main className='app-main'>
            <Outlet />
        </main>
    </div>
  )
}

export default AppLayout