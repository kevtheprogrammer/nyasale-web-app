import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Vision| Nyasale",
  description: "Nyasale Minerals Association",
  
};

export default function Home() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap split">
          <div>
            <h1>Our vision, 2026–2030</h1>
            <p>
              A major artisanal and small-scale gold production centre built on
              licensed cooperatives, modern equipment, geological technology and
              efficient processing.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="/images/vision.jpeg"
              alt="A large community gathering in an African village"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Strategic priorities</h2>
          <div className="grid">
            <article>
              <h3>Cooperative development</h3>
              <p>A strong, well-governed cooperative network.</p>
            </article>
            <article>
              <h3>Organised production</h3>
              <p>Increase output through coordination and better capability.</p>
            </article>
            <article>
              <h3>Responsible mining</h3>
              <p>
                Protect land and water and trade through authorised channels.
              </p>
            </article>
            <article>
              <h3>Safety and compliance</h3>
              <p>Training, protective equipment and required approvals.</p>
            </article>
            <article>
              <h3>Community development</h3>
              <p>Livelihoods and local opportunity.</p>
            </article>
            <article>
              <h3>Strategic partnerships</h3>
              <p>Investment, expertise, equipment and processing.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <h2>Strategic targets</h2>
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
      <section className="tint">
        <div className="wrap">
          <h2>Proposed roadmap</h2>
          <ol className="steps">
            <li>
              <h3>2026: Foundations</h3>
              <p>
                Register member cooperatives, agree governance rules and assess
                training needs.
              </p>
            </li>
            <li>
              <h3>2027: Compliance and capability</h3>
              <p>
                Support licence applications, run safety training and start
                consistent production records.
              </p>
            </li>
            <li>
              <h3>2028: Processing and technology</h3>
              <p>
                Pursue partners for geological assessment, equipment and
                processing.
              </p>
            </li>
            <li>
              <h3>2029: Expansion</h3>
              <p>Extend proven practices to more cooperatives.</p>
            </li>
            <li>
              <h3>2030: Review</h3>
              <p>Measure results against targets and set the next strategy.</p>
            </li>
          </ol>
          <p className="note">
            Draft phasing for the Association to confirm. These are intentions,
            not achievements.
          </p>
        </div>
      </section>
      <section className="">
        <div className="wrap split">
          <div>
            <h2>What success would look like</h2>
            <ul>
              <li>Cooperatives that are licensed and well governed</li>
              <li>Workers who are trained and protected</li>
              <li>
                Production that is recorded and sold through authorised channels
              </li>
              <li>Sites that are orderly and land that is cared for</li>
              <li>Communities that see real benefit</li>
            </ul>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="/images/production.jpeg"
              alt="Two workers in helmets and vests reviewing plans"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <div className="photoband">
        <figure className="ph bg">
          <span aria-hidden="true">Photo unavailable</span>
          <img
            decoding="async"
            src="/images/h0.jpg"
            alt="A large community gathering in an African village"
            loading="lazy"
          />
        </figure>
      </div>
      <section className="quote">
        <div className="wrap">
          <h2>A message from our leaders</h2>
          <blockquote>
            <p>
              Space reserved for an approved statement from His Royal Highness
              Chief Sandwe or the relevant Permanent Secretary.
            </p>
            <footer>
              Name, title and date to be added once written approval is received
            </footer>
          </blockquote>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>What the targets depend on</h2>
          <div className="grid">
            <article>
              <h3>Geology</h3>
              <p>Confirmed gold resources.</p>
            </article>
            <article>
              <h3>Licensing</h3>
              <p>Approvals for every operation.</p>
            </article>
            <article>
              <h3>Investment</h3>
              <p>Funding for equipment and processing.</p>
            </article>
            <article>
              <h3>People</h3>
              <p>Skills, management and safety culture.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <h2>Build a responsible mining future with us.</h2>
          <p>
            We welcome conversations with cooperatives, investors, equipment
            suppliers, processors and development partners.
          </p>
          {/* <a className="btn" href="contact.html">
            Partner with us
          </a> */}
        </div>
      </section>
    </>
  );
}
