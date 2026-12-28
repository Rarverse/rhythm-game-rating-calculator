import {getPageList} from "../components/pagename.ts"

export default function Home() {
    const pageList: Record<string, string>[] = getPageList();

    return (
        <section className="page">
            <div className="page_intro">
                <h1>Home</h1>

                <p className="secondary">Calculate the rating you get for a track in your favorite rhythm game.</p>
            </div>

            <div style={{height: "48px"}} />

            <div className="compact_card_container">
                {
                    pageList.map((page) => (
                        <a className="compact_card" href={page.pageUrl}>
                            <p className="compact_card_title">{page.pageName}</p>

                            <p className="secondary">{page.description}</p>
                        </a>
                    ))
                }
            </div>
        </section>
    )
}