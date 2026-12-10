import Link from "next/link";
import Carousel from "@/components/Carousel";
import InstagramFeed from "@/components/InstagramFeed";
import { WhatsAppIcon } from "@/components/Icons";
import { SITE } from "@/data/site";
import { hatchery, heroImage, homeAngling, homeHiking, homeStay, homeWorkshops } from "@/data/images";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-top">
            <div>
              <p className="kicker">WORLD HERITAGE SITE • SOUTHERN DRAKENSBERG • UNDERBERG • SOUTH AFRICA</p>
              <h1>Discover Your Wilderness. Connect with Nature.</h1>
            </div>
            <div className="hero-copy">
              <p>
                At Giants Cup, we believe in the thrill of the great outdoors, whether it&rsquo;s casting a line in
                pristine waters, hiking through breathtaking landscapes, or simply immersing yourself in the serene
                beauty of the natural world. Our passion for outdoor adventure runs deep, and we&rsquo;re here to help
                you experience it all.
              </p>
              <p>
                From fly fishing in crystal-clear rivers to exploring hidden trails, Giants Cup is your gateway to
                nature&rsquo;s wonders. Embrace the adventure, make memories, and connect with the wild.
              </p>
              <div className="btn-row">
                <a className="btn btn-primary" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                  Book a night
                </a>
                <Link className="btn btn-quiet" href="/accommodation">
                  See where to stay
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="container hero-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage.src} alt={heroImage.alt} width={heroImage.w} height={heroImage.h} fetchPriority="high" />
        </div>
      </section>

      <section className="section" aria-label="What to do at Giants Cup">
        <div className="container">
          {/* Stay */}
          <div className="feature" id="stay">
            <div className="feature-media">
              <Carousel slides={homeStay} label="Cottages and cabins at Giants Cup" />
            </div>
            <div className="feature-text">
              <h2>Cottages and cabins by the lake</h2>
              <p className="lede">
                Five private places to stay, from pine-glade cottages at the water&rsquo;s edge to hillside cabins with
                their own wood-fired hot tubs.
              </p>
              <p>
                Every unit is serviced daily and comes with all linen, crockery and cutlery. Rates start at R2&nbsp;500
                per unit per night.
              </p>
              <div className="btn-row">
                <Link className="btn btn-primary" href="/accommodation">
                  See the accommodation
                </Link>
                <a className="btn btn-quiet" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                  Book a night
                </a>
              </div>
            </div>
          </div>

          {/* Angling */}
          <div className="feature flip" id="angling">
            <div className="feature-media">
              <Carousel slides={homeAngling} label="Fly fishing at Giants Cup" />
            </div>
            <div className="feature-text">
              <h2>Angling</h2>
              <p className="lede">
                Fly angling on still water beneath the mountains, strictly in accordance with the fishery regulations
                in force from time to time.
              </p>
              <dl className="pricelist">
                <div>
                  <dt>Day rod ticket (incl. VAT)</dt>
                  <dd>R230</dd>
                </div>
                <div>
                  <dt>Day boat hire, full day (incl. VAT)</dt>
                  <dd>R180</dd>
                </div>
                <div>
                  <dt>Day boat hire, half day</dt>
                  <dd>R90</dd>
                </div>
                <div>
                  <dt>Day boat hire, short session</dt>
                  <dd>R50</dd>
                </div>
              </dl>
              <p className="feature-note">
                Please pre-book your rod ticket. No more than six anglers are permitted on the water at any time. Rods
                and boats are charged as booked.
              </p>
              <div className="btn-row">
                <a className="btn btn-quiet" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Book a rod on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Hiking */}
          <div className="feature" id="hiking">
            <div className="feature-media">
              <Carousel slides={homeHiking} label="Hiking at Giants Cup" />
            </div>
            <div className="feature-text">
              <h2>Hiking</h2>
              <p className="lede">
                Step out of your cottage and into the Southern Drakensberg, alongside the uKhahlamba Drakensberg World
                Heritage Site.
              </p>
              <p>
                Open valleys, quiet ridgelines and the Goschen Trail are all on the doorstep. Take the whole day or a
                slow morning, and be back for the hot tub.
              </p>
              <dl className="pricelist">
                <div>
                  <dt>KZN Wildlife hiking permit, per person per day</dt>
                  <dd>R80</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Workshops */}
          <div className="feature flip" id="workshops">
            <div className="feature-media">
              <Carousel slides={homeWorkshops} label="Landscapes for the photographic workshops" />
            </div>
            <div className="feature-text">
              <h2>Photographic workshops</h2>
              <p className="lede">
                Spend three hours with a camera in the changing light of the Berg: still lakes, mountain skies and
                golden hour on the water.
              </p>
              <dl className="pricelist">
                <div>
                  <dt>3 hours, per person</dt>
                  <dd>R1&nbsp;000</dd>
                </div>
              </dl>
              <p className="feature-note">Pre-booking is essential, and workshops are subject to availability.</p>
              <div className="btn-row">
                <a className="btn btn-quiet" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Book a workshop on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="hatchery-title">
        <div className="container teaser">
          <div className="teaser-text">
            <h2 id="hatchery-title">Wild-spawn trout, raised on the farm</h2>
            <p>
              Our hatchery breeds live angling trout from the wild fish of the Umzimkulwana river, and supplies more
              than 90% of the live fish for angling in its area of operation. A little of what it grows reaches the
              table too.
            </p>
            <Link className="btn btn-quiet" href="/trout-hatchery">
              About the hatchery
            </Link>
          </div>
          <div className="teaser-photos">
            {hatchery.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <InstagramFeed />

      <section className="section book-strip" aria-labelledby="book-title">
        <div className="container">
          <div>
            <h2 id="book-title">Stay a night, or a few</h2>
            <p>Book direct on NightsBridge, or message us on WhatsApp and we&rsquo;ll help you choose.</p>
          </div>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <a className="btn btn-primary" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
            <a className="btn btn-quiet" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
