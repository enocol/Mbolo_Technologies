import Icon from "./Icon";
import { product } from "../data/site";

export default function Products() {
  return (
    <section className="section section--dark" id="products">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow eyebrow--light">Our products</span>
          <h2>We don&apos;t only build software — we run it</h2>
          <p>
            Alongside client work, Mbolo Technologies develops and operates its own
            proprietary platforms in the Cameroonian market.
          </p>
        </div>

        <div className="product">
          <div className="product__intro">
            <span className="product__badge">
              <i aria-hidden="true">ME</i>
              {product.kicker}
            </span>
            <h3 className="product__name">{product.name}</h3>
            <p className="product__lead">{product.description}</p>

            <div className="product__actions">
              <a className="btn btn--primary" href="#contact">
                Partner with Mbolo Eats
                <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn--ghost-light" href="#contact">
                Build a product like this
              </a>
            </div>

            <p className="product__note">{product.note}</p>
          </div>

          <ol className="product__points">
            {product.points.map((point, index) => (
              <li className="product__point" key={point}>
                <span className="product__num">{String(index + 1).padStart(2, "0")}</span>
                <span className="product__text">{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
