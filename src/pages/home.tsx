import {getPageList} from "../components/pagename.ts"
import {NavLink} from "react-router-dom"

export default function Home() {
    const pageList: Record<string, string>[] = getPageList();

    return (
        <section className="page">
            <div className="page_intro">
                <h1>Rhythm Game Rating Calculator</h1>

                <p className="secondary">Calculate the rating you get for a track in your favorite rhythm game.</p>
            </div>

            <div style={{height: "48px"}} />

            <div className="compact_card_container">
                {
                    pageList.map((page) => (
                        <NavLink className="compact_card" to={page.pageUrl}>
                            <p className="compact_card_title">{page.pageName}</p>

                            <p className="secondary">{page.description}</p>
                        </NavLink>
                    ))
                }
            </div>
        </section>
    )
}