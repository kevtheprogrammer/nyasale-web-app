import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approach| Nyasale",
  description: "Nyasale Minerals Association",
  
};

export default function Approach() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap split">
          <div>
            <h1>Our approach</h1>
            <p>A coordinated model with a shared direction.</p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="/images/ap.jpg"
              alt="Two workers in helmets and vests reviewing plans"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>How we intend to work</h2>
          <ol className="steps">
            <li>
              <h3>Engage cooperatives</h3>
              <p>
                Listen to members, understand their needs and register
                participation.
              </p>
            </li>
            <li>
              <h3>Coordinate activities</h3>
              <p>
                Use a decentralised cooperative model with central coordination
                and shared plans.
              </p>
            </li>
            <li>
              <h3>Strengthen governance</h3>
              <p>
                Encourage clear leadership, records, accountability and fair
                member participation.
              </p>
            </li>
            <li>
              <h3>Promote responsible practice</h3>
              <p>
                Set expectations for safety, environmental care and lawful
                operation, and monitor progress.
              </p>
            </li>
            <li>
              <h3>Train and build capacity</h3>
              <p>
                Support training in safety, technical skills and cooperative
                management.
              </p>
            </li>
            <li>
              <h3>Build relationships</h3>
              <p>
                Engage government bodies, traditional leadership, investors,
                suppliers, processors and communities.
              </p>
            </li>
          </ol>
          <p className="note">
            Membership of the Association does not grant a mining licence or any
            regulatory approval. Only the responsible government authorities can
            issue these, and every operator must hold them before mining.
          </p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Communities at the centre</h2>
            <p>
              Responsible mining should strengthen families and neighbours. We
              encourage community participation and mutual support.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="https://images.pexels.com/photos/33749805/pexels-photo-33749805.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Local people sitting together in an African village"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>What members can expect, and what we ask</h2>
          <div className="grid">
            <article>
              <h3>We aim to offer</h3>
              <p>
                Coordination, guidance, training opportunities and introductions
                to partners.
              </p>
            </article>
            <article>
              <h3>We ask members to</h3>
              <p>
                Operate lawfully, protect workers, keep honest records and
                respect communities.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Is your cooperative ready?</h2>
          <div id="check">
            <label className="tick">
              <input type="checkbox" /> Our cooperative is registered
            </label>
            <label className="tick">
              <input type="checkbox" /> We have elected leaders and written
              rules
            </label>
            <label className="tick">
              <input type="checkbox" /> We keep a member register
            </label>
            <label className="tick">
              <input type="checkbox" /> We hold, or have applied for, the
              required mining licence
            </label>
            <label className="tick">
              <input type="checkbox" /> Our workers have protective equipment
            </label>
            <label className="tick">
              <input type="checkbox" /> We record our production
            </label>
            <progress max="6" value="0"></progress>
            <p id="score" role="status">
              0 of 6 in place
            </p>
          </div>
          <p className="note">
            A self-check for discussion only. It is not an approval, a licence
            or a membership decision.
          </p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Engagement in practice</h2>
          <div className="gallery tilted">
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span>
              <img
                decoding="async"
                src="/images/h0.jpg"
                alt="Community members meeting under a tree"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span>
              <img
                decoding="async"
                src="/images/h.jpg"
                alt="People seated at a village community meeting"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span>
              <img
                decoding="async"
                src="/images/ap.jpg"
                alt="Two workers in helmets and vests reviewing plans"
                loading="lazy"
              />
            </figure>
          </div>
          <p className="small">
             Association members or sites.
          </p>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Common questions</h2>
          <details>
            <summary>How do we join?</summary>
            <p>
              Send an enquiry. Membership requirements will be confirmed by the
              Association.
            </p>
          </details>
          <details>
            <summary>What training is planned?</summary>
            <p>
              Safety, technical skills, record keeping and cooperative
              management.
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
          {/* <a className="btn" href="contact.html">
            Partner with us
          </a> */}
        </div>
      </section>
    </>
  );
}
