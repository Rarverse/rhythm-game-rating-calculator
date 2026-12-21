import "./Layout.css"
// import type {ReactNode} from "react";
import {Outlet} from "react-router-dom"
import MenuOutlined from "@mui/icons-material/MenuOutlined"

function Layout({pageTitle}) {

    return (
        <div className="layout">
            <header className="site_header">
                <MenuOutlined />
                <span className="site_header_page_name">{pageTitle}</span>
            </header>

            <main className="site_main">
                <Outlet />
            </main>

            <footer className="site_footer">
                <a href="https://github.com">GitHub</a>
            </footer>
        </div>
    )
}

export default Layout;