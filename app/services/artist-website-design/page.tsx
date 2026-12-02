import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import novaValeWebsite from "../../../public/images/showcase/nova-vale-artist-website.webp";
import { commercialServices } from "../../commercial-service-page";
import { Arrow, InternalPage } from "../../internal-page";
import { JsonLd } from "../../json-ld";
import { pageMetadata, serviceJsonLd } from "../../seo";

const data = commercialServices.artistWebsiteDesign;
const artistOsHref = "https://artistos.co.uk/";
const novaValeHref = "https://artistos.co.uk/world/nova-vale";

export const metadata: Metadata = pageMetadata({ title: data.seoTitle, description: data.description, path: data.path });

const benefits = [
  ["Identity", "Create a world that feels like you.", "Your music, artwork, personality and creative journey come together in an individually designed website that reflects who you are as an artist."],
  ["Music", "Give your music room to breathe.", "Take listeners beyond a streaming link. Explore the stories behind your releases, introduce the people who helped create them and bring your catalogue to life."],
  ["Live", "Take your music from the screen to the stage.", "Introduce your performances, share upcoming shows and give fans a clear journey towards experiencing your music live."],
  ["Connection", "Bring your fans closer.", "Create opportunities for people to follow your journey, become part of your community and develop a deeper connection with your music."],
  ["Opportunity", "Open more doors.", "Give promoters, journalists, agents, managers and potential collaborators a compelling way to discover your work and explore professional opportunities."],
  ["Career", "Connect your website with your career.", "With Artist OS behind your website, your supported content, audience relationships and career activities become part of a more connected way of working."],
] as const;

const directions = [
  ["Raw & expressive", "Alternative, rock and independent music."],
  ["Personal & intimate", "Singer-songwriters, folk and acoustic music."],
  ["Bold & experimental", "Electronic and contemporary music."],
  ["Timeless & refined", "Jazz, classical and established artists."],
] as const;

const worlds = [
  ["artist-world-music", "Music", "Every release has a story.", "Discover albums, singles, artwork, tracks, credits and the creative world behind the music."],
  ["artist-world-live", "Live", "Experience the music live.", "Explore upcoming performances, tour information and authorised ticketing destinations."],
  ["artist-world-journey", "Journey", "The story behind the music.", "Explore creative influences, milestones, collaborations and the people who shape the artist's journey."],
  ["artist-world-journal", "Journal", "Stories from the journey.", "Read personal reflections, announcements, news and behind-the-scenes stories."],
  ["artist-world-media", "Media", "See the music differently.", "Discover approved films, music videos, live performances and photography."],
  ["artist-world-press", "Press", "Discover the artist professionally.", "Explore approved biographies, professional materials and relevant industry enquiries."],
  ["artist-world-fan-club", "Fan Club", "Be part of something more.", "Explore supported fan membership, exclusive content and community experiences."],
  ["artist-world-shop", "Shop", "Take a piece of the music with you.", "Explore eligible merchandise, physical releases, special offers and artist products."],
] as const;

const artistOs = [
  ["Your identity", "Manage approved content, music and digital presence."],
  ["Your audience", "Develop fan relationships, communities and experiences."],
  ["Your promotion", "Prepare campaigns and professional presentations."],
  ["Your business", "Manage live opportunities and commercial activities."],
  ["Your career", "Bring priorities, people and opportunities together."],
  ["Your intelligence", "Understand available evidence and make informed decisions."],
] as const;

const process = [
  ["Discover", "Understand your music, identity, audience and ambitions."],
  ["Create", "Develop your individual artistic and visual direction."],
  ["Build", "Design and develop your bespoke website."],
  ["Connect", "Configure the relevant Artist OS capabilities."],
  ["Launch", "Review, approve and launch your digital experience."],
  ["Grow", "Explore ongoing creative, marketing and career support."],
] as const;

export default function ArtistWebsiteDesignPage() {
  return (
    <InternalPage
      className="artist-website-page"
      eyebrow={data.eyebrow}
      title={<>Your music. Your story. Your world.</>}
      intro={data.intro}
      heroMeta={<p>Individually designed. Professionally built. Powered by Artist OS.</p>}
      heroCta={{ label: data.heroCta, href: "/start-a-project" }}
      breadcrumbs={data.breadcrumbs}
      closing={
        <section className="inner-cta">
          <p className="eyebrow">Your music. Your identity. Your future.</p>
          <h2>Let&apos;s create a world that belongs to you.</h2>
          <p>Tell us about your music, your creative vision and where you want your career to go.</p>
          <Link className="button button-dark" href="/start-a-project">Let&apos;s create your world. <Arrow /></Link>
        </section>
      }
    >
      <JsonLd data={serviceJsonLd({ name: data.name, description: data.description, path: data.path })} />

      <section className="inner-split commercial-intro">
        <div>
          <p className="eyebrow pink">No templates</p>
          <h2>No templates. No limits to your creative identity.</h2>
        </div>
        <div className="body-copy">
          <p>Your career doesn&apos;t fit a template. Neither should your website.</p>
          <p>We design and build your website for you, creating an experience around your music, your identity and the people you want to reach.</p>
          <p><strong>Who it is for:</strong><br />{data.serves}</p>
        </div>
      </section>

      <section className="artist-website-benefits" aria-label="Six benefits">
        <p className="eyebrow pink">Six benefits</p>
        <div className="feature-grid">
          {benefits.map(([name, line, copy], index) => (
            <article key={name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{line}</p>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-split" id="creative-direction">
        <div>
          <p className="eyebrow pink">Creative breadth</p>
          <h2>Your website. Your creative direction.</h2>
        </div>
        <div className="body-copy">
          <p>These are examples of creative possibilities, not templates offered for selection.</p>
          <p>We develop each artist&apos;s website individually, around their own approved identity, artwork, content and ambitions.</p>
        </div>
      </section>
      <div className="feature-grid four-up">
        {directions.map(([name, copy]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>

      <section className="inner-split" id="artist-world">
        <div>
          <p className="eyebrow pink">Interactive website experience</p>
          <h2>Build your artist world.</h2>
        </div>
        <div className="body-copy">
          <p>Choose a page to see what it can hold. These are illustrations of what a website can include, not templates.</p>
          <div className="artist-website-world" id="artist-world-selector">
            <div className="artist-website-world-tabs" role="radiogroup" aria-label="Illustrative artist website pages">
              {worlds.map(([id, label], index) => (
                <span key={id}>
                  <input type="radio" name="artist-website-world" id={id} defaultChecked={index === 0} />
                  <label htmlFor={id}>{label}</label>
                </span>
              ))}
            </div>
            {worlds.map(([id, label, line, copy]) => (
              <article className={`artist-website-world-panel panel-${id}`} key={id}>
                <h3>{label}</h3>
                <p>{line}</p>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p>What appears on a finished website is approved artist content. A capability that is not part of that website is left out.</p>
        </div>
      </section>

      <section className="inner-split" id="artist-os">
        <div>
          <p className="eyebrow pink">Powered by Artist OS</p>
          <h2>Beautifully designed on the outside. Meaningfully connected on the inside.</h2>
        </div>
        <div className="body-copy">
          <p>Your website is the world your audience sees. Artist OS is the private operating environment that supports the work behind it.</p>
          <p>Capabilities can be selected around each artist&apos;s requirements.</p>
          <a className="text-link" href={artistOsHref}>Discover Artist OS <Arrow /></a>
        </div>
      </section>
      <div className="feature-grid">
        {artistOs.map(([name, copy], index) => (
          <article key={name}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>

      <section className="inner-split" id="process">
        <div>
          <p className="eyebrow pink">Process</p>
          <h2>We build the destination. You build your career.</h2>
        </div>
        <div className="body-copy">
          <ol className="artist-website-steps">
            {process.map(([name, copy], index) => (
              <li key={name}><span>{String(index + 1).padStart(2, "0")}</span><strong>{name}</strong> {copy}</li>
            ))}
          </ol>
          <p>No requirement to design pages or code.</p>
        </div>
      </section>

      <section className="inner-split" id="showcase">
        <div>
          <p className="eyebrow pink">Showcase</p>
          <h2>Individually designed artist experiences</h2>
        </div>
        <div className="body-copy">
          <figure className="service-showcase">
            <a href={novaValeHref} aria-label="Explore the Nova Vale artist website">
              <Image src={novaValeWebsite} alt="The Nova Vale artist website home page" sizes="(max-width: 980px) 92vw, 52vw" placeholder="blur" />
            </a>
            <figcaption>Nova Vale is a fictional demonstration artist. Its website is a working Artist OS website.</figcaption>
          </figure>
          <h3>Nova Vale</h3>
          <p>An artist website designed around the music, the creative journey and the individual behind it.</p>
          <a className="text-link" href={novaValeHref}>Explore the artist experience <Arrow /></a>
        </div>
      </section>

      <section className="inner-split commercial-secondary">
        <div>
          <p className="eyebrow pink">Connected thinking</p>
          <h2>{data.secondaryTitle}</h2>
        </div>
        <div className="body-copy">
          {data.secondaryCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <aside className="commercial-assurance">
        <p className="eyebrow">Campaign principle</p>
        <h2>{data.assuranceTitle}</h2>
        <p>{data.assuranceCopy}</p>
      </aside>

      <nav className="related-links" aria-label={`Related to ${data.name}`}>
        <h2>Keep building the campaign.</h2>
        {data.related.map(([label, href]) => <Link href={href} key={href}>{label} <Arrow /></Link>)}
      </nav>
      <Link className="back-link" href="/services">← Back to all services</Link>
    </InternalPage>
  );
}
