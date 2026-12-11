import React from 'react'
import Sidenavbar from './Sidenavbar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className='w-full min-h-screen grid grid-cols-[240px_1fr]'>
        <Sidenavbar />
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default Layout
