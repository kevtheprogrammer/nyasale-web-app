import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="container ">
          <div className="hero-inner">
            <div className="eyebrow">
              A shared vision for responsible mining
            </div>
            <h1>
              Building a stronger
              <br />
              mining future for
              <br />
              <span
              // style="color: var(--gold2)"
              >
                Chief Sandwe.
              </span>
            </h1>
            <p>
              Bringing cooperatives together, supporting responsible mining
              practices and advancing a coordinated, technology-driven gold
              mining industry in Chief Sandwe Chiefdom, Zambia.
            </p>
            <div className="hero-actions">
              <a className="btn gold" href="#vision">
                Discover our vision <span>→</span>
              </a>
              <a className="btn outline" href="#contact">
                Explore partnerships
              </a>
            </div>
            <div className="hero-note">
              <span>
                <i></i> Cooperative-led development
              </span>
              <span>
                <i></i> Responsible mining
              </span>
              <span>
                <i></i> Long-term regional growth
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="trust">
        <div className="container">
          <div className="trustitem">
            <b>One coordinated association</b>
            <small>Connecting member cooperatives and stakeholders</small>
          </div>
          <div className="trustitem">
            <b>Responsible development</b>
            <small>Promoting safety, compliance and environmental care</small>
          </div>
          <div className="trustitem">
            <b>Modern mining ambition</b>
            <small>Encouraging technology, exploration and investment</small>
          </div>
        </div>
      </div>
      <section id="about">
        <div className="container aboutgrid">
          <div className="aboutvisual">
            <div className="visualcaption">
              <b>Training in Chipata</b>
              <small>
                Our stake holders completing training in chipata with the help
                from the ministry of mines.
              </small>
            </div>
          </div>
          <div className="aboutcopy">
            <div className="kicker">Who we are</div>
            <h2>Unity is the foundation of lasting progress.</h2>
            <p>
              Nyasale Minerals and Mining Association Ltd is an umbrella
              organisation focused on coordinating and supporting artisanal and
              small-scale mining cooperatives in Chief Sandwe Chiefdom.
            </p>
            <p>
              We aim to help build an organised mining network through
              cooperative coordination, support for formalisation and licensing,
              responsible operations, modern technology and constructive
              engagement with relevant stakeholders.
            </p>
            <ul className="checklist">
              <li>
                <i>✦</i> Coordinating and supporting member cooperatives
              </li>
              <li>
                <i>✦</i> Encouraging lawful, responsible mining operations
              </li>
              <li>
                <i>✦</i> Promoting investment, equipment and processing capacity
              </li>
              <li>
                <i>✦</i> Supporting transparent production records and reporting
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="vision" id="vision">
        <div className="container">
          <div className="sectionhead">
            <div
              className="kicker"
              // style="color: var(--gold2)"
            >
              Our vision 2026–2030
            </div>
            <h2>
              Transforming Chief Sandwe into a major small-scale and artisanal
              gold production centre.
            </h2>
            <p>
              Our strategic vision is built on a strong network of licensed
              cooperatives, modern mining equipment, geological technology and
              efficient gold processing facilities.
            </p>
          </div>
          <div className="visiongrid">
            <article className="visioncard">
              <div className="num">01 / ORGANISE</div>
              <h3>A strong cooperative network</h3>
              <p>
                Coordinate member cooperatives, support formalisation and
                encourage orderly mining activities across mineralised
                locations.
              </p>
            </article>
            <article className="visioncard">
              <div className="num">02 / MODERNISE</div>
              <h3>Technology and capability</h3>
              <p>
                Promote geological exploration, modern equipment, improved
                processing capacity and skills development.
              </p>
            </article>
            <article className="visioncard">
              <div className="num">03 / GROW RESPONSIBLY</div>
              <h3>Sustainable development</h3>
              <p>
                Advance responsible mining, safety, environmental protection and
                transparent gold trading through authorised channels.
              </p>
            </article>
          </div>
        </div>
      </section>
      {/* chief */}
      <section id="about">
        <div className="container aboutgrid">
          <div className="aboutcopy">
            <div className="kicker">Rooted in </div>
            <h2>Chief Sandwe Chiefdom.</h2>
            <blockquote className="text-xl font-medium leading-relaxed tracking-wide md:text-3xl">
              With profound respect and sincere gratitude, we extend our
              heartfelt appreciation to His Royal Highness Chief Sandwe for his
              leadership, guidance, encouragement and support towards the
              development of responsible artisanal and small-scale mining in
              Chief Sandwe Chiefdom.
            </blockquote>
            <p className="mt-6 text-lg font-semibold tracking-wide text-[#d4af37]">
              — President Charles Banda
            </p>
          </div>
          <div className="aboutvisual1">
            <div className="visualcaption">
              <b>Chief Sandwe</b>
              <small>His Royal highness Chief Sandwe and his wife.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="pillars" id="pillars">
        <div className="container">
          <div className="sectionhead">
            <div className="kicker">Our focus areas</div>
            <h2>Creating the conditions for responsible growth.</h2>
            <p>
              Nyasale's role is to coordinate, facilitate and support the
              people, systems and partnerships needed for a more organised
              mining sector.
            </p>
          </div>
          <div className="pillargrid">
            <article className="pillar">
              <div className="picon">♧</div>
              <h3>Cooperative coordination</h3>
              <p>
                Support cooperative organisation, formalisation, membership
                coordination and stronger collaboration.
              </p>
            </article>
            <article className="pillar">
              <div className="picon">▤</div>
              <h3>Licensing & compliance support</h3>
              <p>
                Support cooperatives as they work towards the appropriate mining
                licences and regulatory approvals.
              </p>
            </article>
            <article className="pillar">
              <div className="picon">⌖</div>
              <h3>Geological exploration</h3>
              <p>
                Encourage geological assessment and the use of appropriate
                technology to understand mineralised areas.
              </p>
            </article>
            <article className="pillar">
              <div className="picon">⚒</div>
              <h3>Equipment & processing</h3>
              <p>
                Facilitate access to modern mining equipment and encourage
                efficient gold processing capacity.
              </p>
            </article>
            <article className="pillar">
              <div className="picon">◈</div>
              <h3>Production monitoring</h3>
              <p>
                Maintain production records, monitor cooperative performance and
                prepare periodic reports.
              </p>
            </article>
            <article className="pillar">
              <div className="picon">♧</div>
              <h3>Safety & environment</h3>
              <p>
                Promote safe working practices, environmental protection and
                orderly mining activities.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="approach">
        <div className="container roadmap">
          <div>
            <div className="kicker">Our approach</div>
            <h2
            // style="
            //   font-size: clamp(31px, 4vw, 44px);
            //   line-height: 1.12;
            //   letter-spacing: -0.045em;
            //   color: var(--deep);
            //   margin: 13px 0;
            // "
            >
              A coordinated model. A shared direction.
            </h2>
            <p className="font-size: 13px; color: var(--muted); line-height: 1.85">
              We believe a decentralised cooperative-based model, supported by
              central coordination, can help bring structure and shared purpose
              to mining activities across Chief Sandwe Chiefdom.
            </p>
            <div className="roadsteps">
              <div className="roadstep">
                <div className="circle">01</div>
                <div>
                  <b>Organise and formalise</b>
                  <p>
                    Coordinate cooperatives and support progress towards
                    required training, licences and approvals.
                  </p>
                </div>
              </div>
              <div className="roadstep">
                <div className="circle">02</div>
                <div>
                  <b>Build operational capability</b>
                  <p>
                    Encourage modern equipment, geological exploration, skilled
                    personnel and improved processing.
                  </p>
                </div>
              </div>
              <div className="roadstep">
                <div className="circle">03</div>
                <div>
                  <b>Monitor and improve</b>
                  <p>
                    Support production monitoring, periodic reporting, safety
                    and responsible practices.
                  </p>
                </div>
              </div>
              <div className="roadstep">
                <div className="circle">04</div>
                <div>
                  <b>Mobilise strategic partnerships</b>
                  <p>
                    Engage investors, suppliers, processors and relevant public
                    and private stakeholders.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="roadmapimg"
            aria-label="Mining and industrial development photograph"
          ></div>
        </div>
      </section>
      {/* <!-- add it here  --> */}
      <section className="dark">
        <div className="wrap">
          <h2>Our ambition for 2030</h2>
          <div className="targets">
            <div>
              <strong>20 kg/day</strong>Initial production target
            </div>
            <div>
              <strong>500 kg/day</strong>Long-term target by 2030
            </div>
            <div>
              <strong>2,500</strong>Cooperatives in the 2030 production model
            </div>
          </div>
          <p className="note">
            These are planned targets, not current production or membership.
            They depend on licensing, geological confirmation, investment,
            equipment, processing capacity and effective implementation.
          </p>
        </div>
      </section>
      <div className="photoband">
        <figure className="ph bg">
          <span aria-hidden="true">Photo unavailable</span>
          <img
            decoding="async"
            src="/images/h4.jpg"
            alt="A large community gathering in an African village"
            loading="lazy"
          />
        </figure>
      </div>
      {/* <!-- end add  --> */}
      <section className="ambition">
        <div className="container ambitiongrid">
          <div>
            <div className="kicker">Our 2030 ambition</div>
            <h2>
              Turning a shared ambition into a coordinated development
              programme.
            </h2>
            <p>
              The Association's Strategic Vision and Gold Production Development
              Plan 2026–2030 sets out an initial production target of 20
              kilograms per day, with a long-term ambition of 500 kilograms per
              day by 2030. These are strategic targets that depend on licensing,
              geological confirmation, investment, equipment, processing
              capacity and effective implementation.
            </p>
            <a className="btn" href="#contact">
              Discuss the strategic plan →
            </a>
          </div>
          <div className="metricbox">
            <div className="metric">
              <strong>20 kg/day</strong>
              <small>
                Initial production target stated in the 2026–2030 strategic plan
              </small>
            </div>
            <div className="metric">
              <strong>500 kg/day</strong>
              <small>
                Long-term ambition by 2030, subject to enabling conditions
              </small>
            </div>
            <div className="metric">
              <strong>2,500</strong>
              <small>
                Cooperatives referenced in the plan's 2030 production model
              </small>
            </div>
            <div className="metric">
              <strong>2026–2030</strong>
              <small>Strategic development horizon</small>
            </div>
          </div>
        </div>
      </section>
      <section className="cta" id="contact">
        <div className="container ctainner">
          <div>
            <div className="eyebrow">Work with Nyasale</div>
            <h2>Let's build a responsible mining future together.</h2>
            <p>
              We welcome conversations with cooperatives, investors, equipment
              suppliers,
              <br />
              processing partners and other stakeholders.
            </p>
          </div>
          <a
            className="btn gold"
            href="mailto:nyamasaleminerals@gmail.com?subject=Partnership%20enquiry"
          >
            Start a conversation ↗
          </a>
        </div>
      </section>
    </>
  );
}
