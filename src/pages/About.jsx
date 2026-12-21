import { useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import PageHero from "../components/PageHero.jsx";
import BlueprintDiagram from "../components/BlueprintDiagram.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import AssetTypes from "../components/AssetTypes.jsx";
import { DEFINITION, PILLARS } from "../data/site.js";
import { OFFICES } from "../data/contact.js";

export default function About() {
  useEffect(() => { document.title = "EN-DEV"; }, []);
  return (
    <div className="themed-page about-page">
      <PageHero
        title={<>Different expertise<br /><span className="accent">One shared ambition</span></>}
        description="EN-DEV brings specialist companies together in one development and investment platform. We combine technical, measurement and engineering capabilities to unlock the potential of industrial energy transition."
        actions={<><Link to="/contact?as=partner#enquiry" className="btn btn-primary btn-lg">Work with us <Icon name="arrow" /></Link><Link to="/services" className="btn btn-ghost btn-lg">Explore our services</Link></>}
      ><BlueprintDiagram variant="about" /></PageHero>

      <section className="page-section page-section-white" aria-labelledby="about-platform">
        <div className="container value-grid reveal">
          <div><SectionHeading number="01" eyebrow="Who we are" id="about-platform" title="Specialist expertise, working as one" /><p className="section-copy">{DEFINITION}</p></div>
          <div className="platform-roles">
            {[
              { icon: "compass", title: "Developer", text: "We identify the opportunity and develop the project." },
              { icon: "layers", title: "Integrator", text: "We connect industrial, energy and technical capabilities." },
              { icon: "investor", title: "Investment platform", text: "We prepare projects for capital and selectively co-invest." },
            ].map((role) => <div className="platform-role" key={role.title}><div className="aud-icon"><Icon name={role.icon} /></div><div><h3>{role.title}</h3><p>{role.text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-disciplines">
        <div className="container reveal">
          <SectionHeading number="02" eyebrow="Value through integration" id="about-disciplines" title="Five disciplines, one project team" />
          <ul className="pillar-grid stagger">{PILLARS.map((pillar, i) => <li className="pillar" key={pillar.title} style={{ "--i": i }}><div className="aud-icon"><Icon name={pillar.icon} /></div><h3>{pillar.title}</h3><ul>{pillar.items.map((item) => <li key={item}>{item}</li>)}</ul></li>)}</ul>
          <div className="discipline-footer"><Link to="/services#development" className="loc-link">See how we work <Icon name="arrow" /></Link></div>
        </div>
      </section>

      <AssetTypes number="03" id="about-assets" className="page-section page-section-white" />

      <section className="page-section" aria-labelledby="about-offices">
        <div className="container reveal">
          <SectionHeading number="04" eyebrow="Where to find us" id="about-offices" title="Our offices" />
          <ul className="office-grid">
            {OFFICES.map((office) => (
              <li className={`office-card${office.soon ? " is-soon" : ""}`} key={office.lines.join()}>
                <div className="aud-icon"><Icon name="pin" /></div>
                {office.label && <span className="office-label">{office.label}</span>}
                {office.title && <h3>{office.title}</h3>}
                <address>{office.lines.map((line) => <span key={line}>{line}</span>)}</address>
                {office.mapLink && <a className="loc-link" href={office.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="external" /></a>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
