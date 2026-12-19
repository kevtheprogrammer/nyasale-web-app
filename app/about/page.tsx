import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap split">
          <div>
            <h1>About Nyasale</h1>
            <p>
              An umbrella association for artisanal and small-scale mining
              cooperatives in Chief Sandwe Chiefdom.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span
            ><img decoding="async"
              src="/images/about.jpg"
              alt="Three women in protective gear smiling and holding tools"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap split">
          <div>
            <h2>Why we exist</h2>
            <p>
              Small cooperatives working alone can struggle to obtain training,
              equipment, approvals and fair access to partners. Nyasale exists
              to give them structure, a common voice and practical coordination.
            </p>
            <h3>Our role</h3>
            <ul>
              <li>Coordinate and support member cooperatives</li>
              <li>Help members work towards formalisation and licensing</li>
              <li>Encourage investment, equipment and processing capacity</li>
              <li>Support transparent production records and reporting</li>
            </ul>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span
            ><img decoding="async"
              src="/images/ab.jpg"
              alt="Community members meeting under a tree"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Our values</h2>
          <div className="grid">
            <article>
              <h3>Unity</h3>
              <p>We make progress by working together.</p>
            </article>
            <article>
              <h3>Responsibility</h3>
              <p>We promote lawful conduct, safety and environmental care.</p>
            </article>
            <article>
              <h3>Dignity</h3>
              <p>We put people and their wellbeing first.</p>
            </article>
            <article>
              <h3>Development</h3>
              <p>We aim for benefits that reach families and communities.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Explore our commitments</h2>
          <div className="tabs">
            <details name="c" open>
              <summary>To cooperatives</summary>
              <p>
                Practical coordination, a shared voice, and guidance on records,
                training and approvals.
              </p>
            </details>
            <details name="c">
              <summary>To workers</summary>
              <p>
                A culture where protective equipment, safety briefings and the
                right to stop unsafe work are normal.
              </p>
            </details>
            <details name="c">
              <summary>To communities</summary>
              <p>
                Open dialogue, respect for traditional leadership and attention
                to local benefit.
              </p>
            </details>
            <details name="c">
              <summary>To the environment</summary>
              <p>
                Care for water and land, orderly sites and planning for
                rehabilitation from the start.
              </p>
            </details>
            <details name="c">
              <summary>To partners</summary>
              <p>
                Honest information, clear records and a distinction between
                plans and results.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="">
        <div className="wrap split">
          <div>
            <h2>Rooted in Chief Sandwe</h2>
            <p>
              Our focus is Chief Sandwe Chiefdom. We want mining activity there
              to be organised and to respect local leadership, households and
              land.
            </p>
            <p>
              Working through cooperatives lets members share knowledge, plan
              together and speak to partners with one voice.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span
            ><img decoding="async"
              src="https://scontent.flun3-1.fna.fbcdn.net/v/t39.30808-6/802459125_1401902408795123_6334296903099294176_n.jpg?stp=dst-jpg_tt6&cstp=mx1927x1080&ctp=s1927x1080&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFsRq8WvTDRtwlD4tjQ44pCIfbJ_ndNzcoh9sn-d03NyruaG7MpPLeFcIuZq_fzVs3cq-HNbwZewKGeIlM39kJW&_nc_ohc=K7e0w691xD0Q7kNvwFdesZC&_nc_oc=AdpEshW_f804Qy5ZHRSAmuKjSULGyv7K79fTZhWGxgNvP4aRC53O9E_07D9IAmG8KXE&_nc_zt=23&_nc_ht=scontent.flun3-1.fna&_nc_gid=MTuBBqM2UTy66NTQMdk2jA&_nc_ss=7a3a8&oh=00_AQVXl4vIj6UVTsjOLOIiTtAlLhWXWQdKogKYoGx1APHLrQ&oe=6B26E326"
              alt="A large community gathering in an African village"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Who we work with</h2>
          <div className="grid">
            <article>
              <h3>Cooperatives</h3>
              <p>Our members and the centre of our work.</p>
            </article>
            <article>
              <h3>Government authorities</h3>
              <p>Responsible for licensing, inspection and regulation.</p>
            </article>
            <article>
              <h3>Traditional leadership and communities</h3>
              <p>Local knowledge, dialogue and consent.</p>
            </article>
            <article>
              <h3>Private partners</h3>
              <p>Investment, equipment, skills and markets.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Working together</h2>
          <div className="gallery mosaic">
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/ab3.jpg"
                alt="People seated at a village community meeting"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/ab4.jpeg"
                alt="Two workers in helmets and vests reviewing plans"
                loading="lazy"
              />
            </figure>
            <figure className="ph">
              <span aria-hidden="true">Photo unavailable</span
              ><img decoding="async"
                src="/images/mining.jpeg"
                alt="Two women engineers in hard hats and reflective vests"
                loading="lazy"
              />
            </figure>
          </div>
          <p className="small">
            Opening ceremony, with representatives from various stakeholder groups.
          </p>
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <h2>Build a responsible mining future with us.</h2>
          <p>
            We welcome conversations with cooperatives, investors, equipment
            suppliers, processors and development partners.
          </p>
          <a className="btn" href="contact.html">Partner with us</a>
        </div>
      </section>
    </>
    );
}
