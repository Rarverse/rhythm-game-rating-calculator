import {NavLink} from "react-router-dom"
import vodyanitsaUgh from "../assets/images/vodyanitsa-ugh.webp"

export default function NotFound () {
    return (
        <section className="page">
            <div className="page_intro">
                <h1>Page Not Found</h1>

                <img src={vodyanitsaUgh} alt="Page not found" width="170" height="170"/>

                <div style={{height: "16px"}} />

                <p>The page you are looking for does not exist.</p>

                <div style={{height: "48px"}} />

                <NavLink to="/" className="primary_button_link">Back To Home</NavLink>
            </div>
        </section>
    )
}