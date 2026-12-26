import Icon from "./Icon";
import { services, trustPoints } from "../data/site";

export function TrustStrip() {
  return (
    <div className="trust">
      <div className="container trust__inner">
        <span className="trust__label">We build for</span>
        <div className="trust__items">
          {trustPoints.map((point) => (
            <span className="trust__item" key={point}>
              <Icon name="check" size={18} />
              {point}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container services__layout">
        <div className="section-head services__intro">
          <span className="eyebrow">What we do</span>
          <h2>Engineering services, end to end</h2>
          <p>
            From a first prototype for a founder to the platform a national operation depends
            on — we take the work from idea to production, and we stay for what comes after.
          </p>
        </div>

        <div className="services__list">
          {services.map((service) => (
            <article className="service" key={service.title}>
              <div className="service__icon">
                <Icon name={service.icon} size={26} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p className="service__tags">{service.tags.join("  ·  ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
