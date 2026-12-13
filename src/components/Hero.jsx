import Icon from "./Icon";
import { heroStats } from "../data/site";

export default function Hero() {
  // The background is a decorative SVG applied in styles.css (.hero), so the
  // copy below carries the whole message in real, readable text.
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero__content">
          <span className="eyebrow eyebrow--light">Software engineering · Cameroon</span>
          <h1>
            We build the software that runs <em>African businesses</em>.
          </h1>
          <p className="hero__lead">
            Mbolo Technologies SARL designs, builds and maintains software for individuals,
            small and medium businesses, and large organisations across Cameroon and the
            wider continent — and runs its own products in the Cameroonian market.
          </p>

          <div className="hero__actions">
            <a className="btn btn--accent" href="#contact">
              Start a project
              <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--ghost-light" href="#products">
              See Mbolo Eats
            </a>
          </div>

          <div className="hero__stats">
            {heroStats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
