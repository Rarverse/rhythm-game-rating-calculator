import "./Layout.css"
// import type {ReactNode} from "react";
import {NavLink, Outlet, useLocation} from "react-router-dom"
import {getPageName, getPageList} from "./pagename.ts";
import {useEffect, useState} from "react";

import MenuOutlined from "@mui/icons-material/MenuOutlined"
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import PhoneAndroidOutlined from '@mui/icons-material/PhoneAndroidOutlined';
import CodeOutlined from '@mui/icons-material/CodeOutlined';

function Layout() {
    const pathName: string = useLocation().pathname;
    const pageName: string = getPageName(pathName);
    const pageList = getPageList();

    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [samePage, setSamePage] = useState<boolean>(false);
    const closeMenu = () => {setMenuOpen(false);}

    const checkSamePage = (destPathName: string) => {
        setSamePage(destPathName === pathName)
    }

    useEffect(() => {
        if (!menuOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            e.key === "Escape" && closeMenu();
        }
        document.addEventListener("keydown", onKeyDown);

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = prevOverflow;
        }
    }, [menuOpen]);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathName]);

    useEffect(() => {
        if (!menuOpen) return;
        setMenuOpen(false);
        setSamePage(false);
    }, [samePage]);

    return (
        <div className="layout">
            <header className="site_header">
                <button
                    type="button"
                    className="site_header_menu_icon"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-controls="site_side_menu"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    <MenuOutlined />
                </button>
                <span className="site_header_page_name" key={pageName}>{pageName}</span>
            </header>

            <div
                className={`site_side_menu_bg${menuOpen ? " site_side_menu_bg_show" : ""}`}
                onClick={closeMenu}
                aria-hidden="true"
            >
            </div>

            <nav
                className={`site_side_menu${menuOpen ? " site_side_menu_show" : ""}`}
                id="site_side_menu"
                aria-label="Main menu"
            >
                <div className="site_side_menu_container">
                    <CloseOutlined onClick={closeMenu} className="site_header_menu_icon" />
                    <hr />
                    <NavLink
                        to="/"
                        className="site_side_menu_item"
                        onClick={() => {checkSamePage("/")}}
                    >
                        <HomeOutlined className="site_side_menu_item_icon" />
                        <text className="site_side_menu_item_text">Home</text>
                    </NavLink>
                    <NavLink
                        to="/about"
                        className="site_side_menu_item"
                        onClick={() => {checkSamePage("/about")}}
                    >
                        <InfoOutlined className="site_side_menu_item_icon" />
                        <text className="site_side_menu_item_text">About</text>
                    </NavLink>
                    <a
                        href="https://github.com/RichardFu715/rhythm-game-rating-calculator"
                        target="_blank"
                        className="site_side_menu_item"
                    >
                        <CodeOutlined className="site_side_menu_item_icon" />
                        <text className="site_side_menu_item_text">GitHub</text>
                    </a>
                    <hr />
                    {
                        pageList.map((page) => (
                            <NavLink
                                to={page.pageUrl}
                                className="site_side_menu_item"
                                onClick={() => {checkSamePage(page.pageUrl)}}
                            >
                                <PhoneAndroidOutlined className="site_side_menu_item_icon" />
                                <text className="site_side_menu_item_text">{page.pageName}</text>
                            </NavLink>
                        ))
                    }
                </div>
            </nav>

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