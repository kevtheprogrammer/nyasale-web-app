import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Focus Areas| Nyasale",
  description: "Nyasale Minerals Association",
  
};

export default function Home() {
  return (
     <>
      <section className="pagehead">
        <div className="wrap split">
          <div>
            <h1>Focus areas</h1>
            <p>
              The people, systems and partnerships needed for a more organised
              mining sector.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span
            ><img decoding="async"
              src="/images/h4.jpg"
              alt="Two women engineers in hard hats and reflective vests"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Our areas of work</h2>
          <div className="grid">
            <article>
              <h3>Cooperative development</h3>
              <p>
                Organising cooperatives, strengthening membership and
                encouraging collaboration.
              </p>
            </article>
            <article>
              <h3>Mining safety</h3>
              <p>Protective equipment, training and safe working procedures.</p>
            </article>
            <article>
              <h3>Production monitoring</h3>
              <p>
                Consistent records, performance review and periodic reporting.
              </p>
            </article>
            <article>
              <h3>Licensing and compliance support</h3>
              <p>
                Guidance for cooperatives working towards the licences and
                approvals issued by government authorities.
              </p>
            </article>
            <article>
              <h3>Environmental responsibility</h3>
              <p>Care for land and water, orderly sites and rehabilitation.</p>
            </article>
            <article>
              <h3>Processing and value addition</h3>
              <p>
                Encouraging efficient, responsible gold processing and sales
                through authorised channels.
              </p>
            </article>
            <article>
              <h3>Technology and digital transformation</h3>
              <p>
                Geological assessment, modern equipment and digital record
                keeping.
              </p>
            </article>
            <article>
              <h3>Partnerships and community development</h3>
              <p>
                Working with partners so that mining benefits households and
                communities.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>From ore to value</h2>
            <p>
              Better processing and reliable records help cooperatives keep more
              value locally, working with authorised buyers and processors.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span
            ><img decoding="async"
              src="/images/openpit.jpeg"
              alt="A woman engineer in a yellow hard hat and reflective vest"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Safety in every shift</h2>
          <div className="grid">
            <article>
              <h3>Before work</h3>
              <p>Briefing, equipment check and hazard review.</p>
            </article>
            <article>
              <h3>During work</h3>
              <p>Protective equipment, supervision and the right to stop.</p>
            </article>
            <article>
              <h3>After work</h3>
              <p>Report incidents and near misses, and record lessons.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Is your cooperative ready?</h2>
          <div id="check">
            <label className="tick"
              ><input type="checkbox" /> Our cooperative is registered</label
            ><label className="tick"
              ><input type="checkbox" /> We have elected leaders and written
              rules</label
            ><label className="tick"
              ><input type="checkbox" /> We keep a member register</label
            ><label className="tick"
              ><input type="checkbox" /> We hold, or have applied for, the
              required mining licence</label
            ><label className="tick"
              ><input type="checkbox" /> Our workers have protective
              equipment</label
            ><label className="tick"
              ><input type="checkbox" /> We record our production</label
            ><progress max="6" value="0"></progress>
            <p id="score" role="status">0 of 6 in place</p>
          </div>
          <p className="note">
            A self-check for discussion only. It is not an approval, a licence
            or a membership decision.
          </p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Skills and safety</h2>
          <div className="gallery arches">
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/gold.jpeg"
                alt="Two workers in helmets and vests reviewing plans"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/f1.jpeg"
                alt="Three women in protective gear smiling and holding tools"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/escavetor.jpeg"
                alt="Two women engineers in hard hats and reflective vests"
                loading="lazy"
              />
            </figure>
          </div>
          <p className="small">
            Illustrative stock photography, not Association members or sites.
          </p>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Common questions</h2>
          <details>
            <summary>Does Nyasale inspect mines?</summary>
            <p>
              Statutory inspection is the role of government. The Association
              encourages good practice.
            </p>
          </details>
          <details>
            <summary>How is production monitored?</summary>
            <p>
              The intention is for cooperatives to keep consistent records that
              feed into periodic reports.
            </p>
          </details>
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <h2>Build a responsible mining future with us.</h2>
          <p>
            We welcome conversations with cooperatives, investors, equipment
            suppliers, processors and development partners.
          </p>
          {/* <a className="btn" href="contact.html">Partner with us</a> */}
        </div>
      </section>
    </>
  )
}

