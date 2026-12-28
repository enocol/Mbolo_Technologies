import Icon from "./Icon";
import PhoneMockup from "./PhoneMockup";
import { heroStats } from "../data/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <span className="eyebrow">Software engineering · Cameroon</span>
            <h1>
              We build the software that runs <em>African businesses</em>.
            </h1>
            <p className="hero__lead">
              Mbolo Technologies SARL designs, builds and maintains software for individuals,
              small and medium businesses, and large organisations across Cameroon and the
              wider continent — and runs its own products in the Cameroonian market.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#contact">
                Start a project
                <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn--ghost" href="#products">
                See Mbolo Eats
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <PhoneMockup />
          </div>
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
    </section>
  );
}
