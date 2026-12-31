import {getPageCount} from "../components/pagename.ts";
import vodyanitsaHeart from "../assets/images/vodyanitsa-heart.webp"

export default function About() {
    const totalGameCount = getPageCount();
    const mobileGameCount = getPageCount("mobile");
    const pcGameCount = getPageCount("pc");
    const arcadeGameCount = getPageCount("arcade");

    return (
        <section className="page article_page">
            <div className="page_intro">
                <h1>About This Site</h1>
            </div>

            <p>
                Rhythm Game Rating Calculator is a utility that helps finding out the ratings
                (or <i>ranking score</i>, <i>potential</i>, you name it) of the tracks in various rhythm games. Enter
                the required data, and the website will calculate the ratings for you, using the algorithms actually
                used by the games.
            </p>

            <p>
                The website is currently in early stage of development. I am working to expand the range of rhythm
                games involved.
            </p>

            <p style={{"marginBottom": "0"}}>
                Up till now, this website supports a total
                of <b> {totalGameCount} </b> rhythm {totalGameCount === 1 ? "game" : "games"}, including:
            </p>

            <ul>
                <li><b>{mobileGameCount}</b> mobile {mobileGameCount === 1 ? "game" : "games"},</li>
                <li><b>{pcGameCount}</b> PC {pcGameCount === 1 ? "game" : "games"}, and</li>
                <li><b>{arcadeGameCount}</b> arcade {arcadeGameCount === 1 ? "game": "games"}.</li>
            </ul>

            <p>
                If you like this website, please consider giving a star to my <a
                    href="https://github.com/RichardFu715/rhythm-game-rating-calculator" target="_blank"
                >GitHub repository</a>.
            </p>

            <img src={vodyanitsaHeart} alt="heart" width="170px" height="170px" />
        </section>
    )
}