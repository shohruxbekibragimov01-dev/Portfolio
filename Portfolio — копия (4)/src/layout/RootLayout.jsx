import React from 'react'
import Header from '../component/Hedaer'
import { Outlet } from 'react-router-dom'

function RootLayout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>


        </>
    )
}

export default RootLayout
