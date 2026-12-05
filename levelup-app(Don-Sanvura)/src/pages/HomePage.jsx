import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. */
function HomePage() {
  return (
    <main className="home-page">
      <div className="home-halftone" aria-hidden="true" />
      <img
        className="home-softserve"
        src="/assets/logos/softserve-logo.webp"
        alt="SoftServe"
      />

      <div className="home-copy">
        <p className="home-eyebrow">The graduate experience</p>
        <img
          className="home-title"
          src="/assets/logos/time-to-level-up.webp"
          alt="Time to Level Up!"
        />
        <p className="home-subtitle">The Graduate Experience</p>
        <Link to={paths.graduates} className="action-button action-red home-button">
          <span>View graduates</span>
          <img src="/assets/icons/rocket_white.webp" alt="" />
        </Link>
      </div>

      <div className="home-art" aria-hidden="true">
        <div className="home-stripes" />
        <div className="comic-burst burst-one"><span>New</span></div>
        <div className="comic-burst burst-two"><span>Level</span></div>
        <div className="comic-speech speech-one">Meet the<br />graduates</div>
        <div className="comic-speech speech-two">Next<br />mission</div>
        <div className="comic-frame">
          <img src="/assets/illustrations/cover.webp" alt="" />
        </div>
      </div>
    </main>
  );
}

export default HomePage;
