
import {
  Boxes,
  Leaf,
  Factory,
  Gem,
} from "lucide-react";

import "./Product.css";

const products = [
  {
    id: 1,
    name: "Steam Coal",
    image: "/images/Product1.png",
    icon: Boxes,
    description:
      "Industrial-grade coal for process steam and heating applications.",
    specification: "Coal grade on request",
  },
  {
    id: 2,
    name: "Biomass Briquettes",
    image: "/images/Product2.png",
    icon: Leaf,
    description:
      "Compressed biomass fuel, an alternative fuel for industrial boilers.",
    specification: "Agro-waste based",
  },
  {
    id: 3,
    name: "Coal Ash",
    image: "/images/Product3.png",
    icon: Factory,
    description:
      "Coal by-product supplied in bulk for industrial applications.",
    specification: "Bulk supply",
  },
  {
    id: 4,
    name: "Other Coal Grades",
    image: "/images/Product1.png",
    icon: Gem,
    description:
      "Additional coal varieties available based on customer requirements.",
    specification: "On request",
  },
];

function Product() {
  return (
    <section className="products" id="products">
      <div className="products-container">

        <div className="products-heading">
          <div className="section-label">
            <span>OUR PRODUCTS</span>
          </div>

          <h2>Coal Grades We Supply</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="product-info">
                  <div className="product-title">
                    <div className="product-icon">
                      <Icon size={23} strokeWidth={2} />
                    </div>

                    <h3>{product.name}</h3>
                  </div>

                  <p>{product.description}</p>

                  <span className="product-specification">
                    {product.specification}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Product;
