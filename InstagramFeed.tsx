import { INSTAGRAM_POSTS, SITE } from "@/data/site";
import { InstagramIcon } from "./Icons";

export default function InstagramFeed() {
  return (
    <section className="section instagram" aria-labelledby="ig-title">
      <div className="container">
        <div className="section-head">
          <h2 id="ig-title">Recent from the reserve</h2>
          <a className="btn btn-quiet" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={18} /> @giantscupwilderness
          </a>
        </div>
        <ul className="ig-row">
          {INSTAGRAM_POSTS.map((id) => (
            <li key={id}>
              <iframe
                src={`https://www.instagram.com/p/${id}/embed/`}
                title={`Instagram post ${id} from Giants Cup Wilderness Reserve`}
                loading="lazy"
                allowTransparency
                scrolling="no"
              />
              <a href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener noreferrer">
                Open on Instagram
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
