import "./Layout.css"
// import type {ReactNode} from "react";
import {NavLink, Outlet, useLocation} from "react-router-dom"
import MenuOutlined from "@mui/icons-material/MenuOutlined"
import {getPageName} from "./pagename.ts";

function Layout() {
    const pageLocation: string = useLocation().pathname;
    const pageName: string = getPageName(pageLocation);

    return (
        <div className="layout">
            <header className="site_header">
                <MenuOutlined className="site_header_menu_icon"/>
                <span className="site_header_page_name" key={pageName}>{pageName}</span>
            </header>

            <main className="site_main">
                <Outlet />
            </main>

            <footer className="site_footer">
                <a href="https://github.com/RichardFu715/rhythm-game-rating-calculator" target="_blank" className="site_footer_link">GitHub</a>
                <NavLink to="/about" className="site_footer_link">About</NavLink>
            </footer>
        </div>
    )
}

export default Layout;