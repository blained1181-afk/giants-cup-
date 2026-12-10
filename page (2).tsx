import type { Metadata } from "next";
import Carousel from "@/components/Carousel";
import { COTTAGES, rand } from "@/data/cottages";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Five private cottages and cabins at Giants Cup Wilderness Reserve: Duckbay, Otter Cove, Lakeside, Hillside and Bamboo, with rates from 1 December 2026.",
};

export default function AccommodationPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Cottages and cabins</h1>
          <p>
            Five private places to stay on the reserve, from pine-glade cottages by the water to hillside cabins with
            wood-fired hot tubs. Each one is serviced daily, and none is ever far from the lake.
          </p>
          <nav className="jump" aria-label="Jump to a cottage">
            {COTTAGES.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.name}
              </a>
            ))}
          </nav>

          <div className="ratebox" id="rates">
            <table>
              <caption>Rate per unit per night, {SITE.ratePeriod}</caption>
              <thead>
                <tr>
                  <th scope="col">Unit</th>
                  <th scope="col">Sleeps</th>
                  <th scope="col">Per night</th>
                </tr>
              </thead>
              <tbody>
                {COTTAGES.map((c) => (
                  <tr key={c.id}>
                    <th scope="row">
                      <a href={`#${c.id}`}>{c.name}</a>
                    </th>
                    <td>{c.sleeps}</td>
                    <td>{rand(c.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="container">
        {COTTAGES.map((c, i) => (
          <article key={c.id} id={c.id} className={`cottage${i % 2 ? " flip" : ""}`} aria-labelledby={`${c.id}-title`}>
            <div className="cottage-grid">
              <div className="cottage-media">
                <Carousel slides={c.slides} label={`Photos of ${c.name}`} priority={i === 0} />
              </div>
              <div>
                <div className="cottage-title">
                  <h2 id={`${c.id}-title`}>{c.name}</h2>
                  <p className="cottage-price" style={{ margin: 0 }}>
                    {rand(c.price)} <small>per night, {c.sleeps} people</small>
                  </p>
                </div>
                <p className="cottage-lede">{c.lede}</p>
                {c.body.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
                <dl className="facts">
                  {c.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="access">{SITE.accessNote}</p>
                <div className="btn-row">
                  <a className="btn btn-primary" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                    Book {c.name}
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="section included" aria-labelledby="included-title">
        <div className="container">
          <h2 id="included-title">At every cottage and cabin</h2>
          <ul>
            <li>All linen, crockery and cutlery provided</li>
            <li>Serviced daily</li>
            <li>Patio and braai (gas braai at the cabins)</li>
            <li>Fully appointed kitchen</li>
            <li>Rates are per unit, per night</li>
          </ul>
        </div>
      </section>
    </>
  );
}
