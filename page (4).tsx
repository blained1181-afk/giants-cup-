import type { Metadata } from "next";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Giants Cup Wilderness Reserve at Goschen Farm, Drakensberg Gardens Road, Underberg. Phone, WhatsApp, email and directions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Contact</h1>
          <p>For general enquiries and further information, please get in touch. WhatsApp is the quickest way to reach us.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <div>
            <address>
              <strong>Goschen Farm</strong>
              <br />
              Drakensberg Gardens Road
              <br />
              Underberg
              <br />
              Southern Drakensberg
            </address>

            <ul className="contact-list">
              <li className="contact-item">
                <span className="ico"><PhoneIcon /></span>
                <div>
                  <strong>Call</strong>
                  <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li className="contact-item">
                <span className="ico"><WhatsAppIcon /></span>
                <div>
                  <strong>WhatsApp (best)</strong>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li className="contact-item">
                <span className="ico"><MailIcon /></span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li className="contact-item">
                <span className="ico"><PhoneIcon /></span>
                <div>
                  <strong>Fish sales</strong>
                  <a href={`tel:${SITE.fishPhoneTel}`}>{SITE.fishPhoneDisplay}</a>
                </div>
              </li>
            </ul>

            <a className="btn btn-primary" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
          </div>

          <div>
            <iframe
              className="map-frame"
              src={SITE.mapsEmbed}
              title="Map showing Giants Cup Wilderness Reserve at Goschen Farm"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="map-link" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="getting-there">
        <div className="container">
          <h2 id="getting-there">Getting there</h2>
          <ol className="steps">
            <li>
              <span>
                Take the N3 Johannesburg/Durban. At Howick (Howick South), turn onto the R617 (local route 99) and
                follow it through Bulwer to Underberg.
              </span>
            </li>
            <li>
              <span>
                Go past the Underberg Hotel on your left. About 3 km out of town you will see a bridge over the
                Umzimkulu river.
              </span>
            </li>
            <li>
              <span>
                Before the bridge, turn right onto the Drakensberg Gardens Resorts road and follow it for exactly 11
                kilometres.
              </span>
            </li>
            <li>
              <span>
                At the 11 km mark you will see a small green sign reading GOSCHEN. Turn onto the Goschen servitude and
                follow the track to the gate in the electric fence.
              </span>
            </li>
            <li>
              <span>
                Pass through the gate, making sure it is closed behind you, and follow the track through the pines to
                the farmhouse.
              </span>
            </li>
          </ol>
          <p className="feature-note" style={{ marginTop: "2rem" }}>
            The R617 passes through tribal trust land and there is often livestock in the road, so please drive with
            care. The last half kilometre along the farm servitude is rough and not suitable for ultra-low sports
            vehicles.
          </p>

          <div className="notice">
            <h3>Booking safely</h3>
            <p>
              Giants Cup will never contact guests from unfamiliar email addresses or phone numbers. If anything about
              a message or payment request seems suspicious, please check with us directly on {SITE.phoneDisplay} or{" "}
              {SITE.email} before you pay.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
