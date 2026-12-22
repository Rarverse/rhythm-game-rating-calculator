import "./Layout.css"
// import type {ReactNode} from "react";
import {Outlet, useLocation} from "react-router-dom"
import MenuOutlined from "@mui/icons-material/MenuOutlined"
import getPageName from "./pagename.ts";

function Layout() {
    const pageLocation: string = useLocation().pathname;
    const pageName: string = getPageName(pageLocation);

    return (
        <div className="layout">
            <header className="site_header">
                <MenuOutlined />
                <span className="site_header_page_name" key={pageName}>{pageName}</span>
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