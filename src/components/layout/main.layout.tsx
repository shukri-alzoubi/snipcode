import { useState } from "react";
import Sidebar from "./sidebar.layout";
import Navbar from "./navbar.layout";
import { Outlet } from "react-router-dom";


function MainLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    function toggleSidebar() {
        setSidebarOpen(prev => !prev)
    }

    function closeSidebar() {
        setSidebarOpen(false)
    }

    return (<div className="main-layout">

        <Sidebar
            isOpen={sidebarOpen}
            onBackdropClick={closeSidebar}/>

        <div className="layout-content">
            <Navbar onToggleSidebar={toggleSidebar} />

            <main className="layout-page">
                <Outlet />
            </main>
        </div>

    </div>);
}

export default MainLayout;