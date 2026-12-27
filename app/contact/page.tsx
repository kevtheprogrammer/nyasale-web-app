export default function Contact() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap split">
          <div>
            <h1>Contact us</h1>
            <p>Talk to us about cooperative membership or partnership.</p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="/images/contact.jpeg"
              alt="Three women in protective gear smiling and holding tools"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section>
        <div className="wrap split top">
          <div>
            <h2>Association details</h2>
            <h3>Address (to be verified)</h3>
            <p>
              Minerals Trade Centre, Block 1, Mineral House, Lusangazi,
              Lusangazi District, Zambia
            </p>
            <h3>Email (to be verified)</h3>
            <p>
              <a href="mailto:nyamasaleminerals@gmail.com">
                nyamasaleminerals@gmail.com
              </a>
            </p>
            <h3>Telephone</h3>
            <p>To be confirmed</p>
          </div>
          <form id="enquiry">
            <h2>Send an enquiry</h2>
            <p className="note">
              Demonstration only: this form does not send or store anything.
            </p>
            <label>Full name</label>
            <input name="name" type="text" required />
            <label>Email</label>
            <input id="email" name="email" type="email" required />
            <label>Enquiry type</label>
            <select id="type">
              <option>Cooperative membership</option>
              <option>Partnership or investment</option>
              <option>Equipment or processing</option>
              <option>General</option>
            </select>
            <label>Message</label>
            <textarea id="msg"   required></textarea>
            <button className="btn">Check enquiry</button>
            <p id="status" role="status"></p>
          </form>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>How we can help</h2>
          <div className="grid">
            <article>
              <h3>Membership</h3>x``
              <p>Questions from mining cooperatives.</p>
            </article>
            <article>
              <h3>Partnership</h3>
              <p>Investment, equipment and processing.</p>
            </article>
            <article>
              <h3>Community</h3>
              <p>Concerns or ideas from residents.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="">
        <div className="wrap split">
          <div>
            <h2>Before you write</h2>
            <p>
              Tell us your name, organisation, location and what you need. For
              cooperatives, include your registration and licensing status.
            </p>
          </div>
          <figure className="ph">
            <span aria-hidden="true">Photo unavailable</span>
            <img
              decoding="async"
              src="/images/c3.jpeg"
              alt="Three women in protective gear smiling and holding tools"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section id="board" className="tint">
        <div className="wrap">
          <h2>Our board</h2>
          <p className="lead">
            The people who guide the Association on behalf of its member
            cooperatives.
          </p>
          <div className="team">
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Chairperson</p>
              <p>Chair of the Board</p>
            </article>
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Vice Chairperson</p>
              <p>Deputy Chair</p>
            </article>
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Secretary</p>
              <p>Board Secretary</p>
            </article>
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Treasurer</p>
              <p>Finance and accountability</p>
            </article>
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Board Member</p>
              <p>Cooperative representative</p>
            </article>
            <article className="member">
              <div className="avatar">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4.2" />
                  <path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" />
                </svg>
              </div>
              <h3>Name to be confirmed</h3>
              <p className="role">Board Member</p>
              <p>Community representative</p>
            </article>
          </div>
          <p className="note">
            Board names, photographs and roles will be added once the
            Association has confirmed and approved them.
          </p>
        </div>
      </section>
      <section className="">
        <div className="wrap">
          <h2>Common questions</h2>
          <details>
            <summary>Is the form live?</summary>
            <p>Not yet. Please use email.</p>
          </details>
          <details>
            <summary>Can I visit?</summary>
            <p>Please confirm the address and arrange a time by email first.</p>
          </details>
        </div>
      </section>
    </>
  );
}
