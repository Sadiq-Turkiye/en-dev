import Icon from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { TARGET_ASSETS } from "../data/site.js";

// "What we develop" section: the four industrial asset types. Used on Home and About Us.
export default function AssetTypes({ number, id, className = "page-section" }) {
  return (
    <section className={className} aria-labelledby={id}>
      <div className="container reveal">
        <SectionHeading number={number} eyebrow="What we develop" id={id} title="Four types of industrial assets" />
        <ul className="asset-grid stagger">
          {TARGET_ASSETS.map((a, i) => (
            <li key={a.tag} className="asset-card" style={{ "--i": i }}>
              <span className="asset-tag" aria-hidden="true"><Icon name={a.icon} /></span>
              <Icon name={a.icon} className="asset-watermark" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              {a.chips.length > 0 && <ul className="chips">{a.chips.map((c) => <li key={c}>{c}</li>)}</ul>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
