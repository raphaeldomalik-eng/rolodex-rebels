import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import novaRey from "../../../public/images/showcase/nova-rey-live-show.webp";
import { Arrow, InternalPage } from "../../internal-page";
import { JsonLd } from "../../json-ld";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "../../seo";

const path = "/services/live-show-websites";
const title = "Live Show & Concert Website Design | Rolodex Rebels";
const description = "Create immersive websites for concerts, tours and live shows. Connect music, artists, discovery, ticketing and promotional campaigns with Rolodex Rebels.";
const novaHref = "https://egslive.com/example/nova-rey/";

export const metadata: Metadata = pageMetadata({ title, description, path, noIndex: true });

const benefits = [
  ["The experience", "Give your campaign somewhere to go.", "An immersive digital home for your show, designed around the artist, the music and the experience."],
  ["Discovery", "Get in front of the right audiences.", "Bring discovery, music marketing, PR and promotional opportunities together around your campaign."],
  ["Conversion", "Turn attention into action.", "Connect the excitement created by your campaign with a compelling experience that encourages fans to explore and book."],
  ["Intelligence", "Know what your campaign is achieving.", "Understand the response to your promotional activity and use those insights to make better decisions."],
] as const;

const discoveryRoutes = [
  ["Artist discovery", "Discover the headline artist and their music"],
  ["Live music searches", "Find a show through genre, location or occasion"],
  ["Supporting artists", "Follow an artist into the wider line-up"],
  ["Venue promotion", "Discover the show through the venue's campaign"],
] as const;

const channels = [
  ["channel-artist", "Artist", "Discover the music. Experience it live.", "Artist announcement → Artist profile → Show experience."],
  ["channel-venue", "Venue", "An extraordinary night of live music.", "Venue promotion → Venue and show information → Ticket options."],
  ["channel-social", "Social", "Your next favourite live experience.", "Creative content → Show website → Explore the line-up."],
  ["channel-flyers", "Flyers", "From the streets to the stage.", "Flyer or poster → QR destination → Show information."],
] as const;

const bookingSteps = [
  ["Discover", "Find the show through music, search or a campaign."],
  ["Explore", "Listen to the artist and discover the line-up."],
  ["Decide", "Review the venue, date and event information."],
  ["Book", "Continue to the authorised ticketing provider."],
] as const;

const visitStats = [
  ["Website visits", "4,860"],
  ["Ticket handoffs", "784"],
  ["Matched bookings", "216"],
] as const;

const sourceStats = [
  ["Artist promotion", "1,820"],
  ["Social campaigns", "1,460"],
  ["Organic discovery", "980"],
  ["Venue & partners", "600"],
] as const;

const connected = [
  ["Music PR", "Introduce the artist and show to relevant media and audiences.", "/services/music-pr"],
  ["Get Seen", "Search, social and supported digital promotion.", "/services/get-seen"],
  ["Build Your Audience", "Create opportunities for ongoing fan relationships.", "/services/build-your-audience"],
  ["Sell The Show", "Ticket campaigns from announcement to final push.", "/services/sell-the-show"],
  ["Grassroots", "Flyer distribution, posters and local promotion.", "/services/grassroots"],
  ["Digital & Creative", "Show websites, artist websites and creative content.", "/services/digital-creative"],
  ["Event & Festival Websites", "Ongoing websites for festivals, venues and event series: programme, visitor information and tickets.", "/services/event-festival-websites"],
] as const;

const questions = [
  { question: "Do I need to change my ticketing provider?", answer: "No. Your show website can connect visitors with your existing authorised ticketing destination. Additional reporting connections depend on supported provider capabilities." },
  { question: "Can I use this for a tour or festival?", answer: "We can discuss a digital experience built around a single show, a tour or a wider festival programme, depending on the scope and available information." },
  { question: "Can you manage the promotion as well as the website?", answer: "Yes. Rolodex Rebels offers music marketing, PR, digital and grassroots promotional services. We agree the right combination around your campaign." },
  { question: "Can I use my own artwork and branding?", answer: "Absolutely. The experience is designed around the approved artist, show and campaign identity." },
  { question: "Can I see which campaigns sell tickets?", answer: "We can assess available campaign response and ticketing evidence. Confirmed ticket attribution depends on supported provider connections." },
  { question: "Will my show appear in Google and AI search?", answer: "We establish technical and content foundations to support discovery. Specific placements and AI citations cannot be guaranteed." },
  { question: "How much does a live show website cost?", answer: "We agree the creative requirements, show information, supported functionality and promotional services before providing a proposal." },
] as const;

export default function LiveShowWebsitesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Digital & Creative", path: "/services/digital-creative" },
    { name: "Live Show Websites", path },
  ];

  return (
    <InternalPage
      className="live-show-page"
      eyebrow="Live show websites / Music marketing"
      title={<>Make more noise. Reach more fans.</>}
      intro="Great music deserves to be heard. Great shows deserve to be seen. We bring creativity, promotion and digital intelligence together to help your next show reach the audience it deserves."
      heroMeta={
        <>
          <Link className="button button-pink" href="/start-a-project">Let&apos;s talk about your next show <Arrow /></Link>
          <Link className="text-link" href="#the-live-show-experience">Explore the experience. <Arrow /></Link>
        </>
      }
      breadcrumbs={breadcrumbs}
      closing={
        <section className="inner-cta">
          <p className="eyebrow">Powered by Event Growth Studio</p>
          <h2>Your show. Your audience. Let&apos;s make some noise.</h2>
          <p>Tell us about your next show. Together, we can create the experience and campaign it deserves.</p>
          <Link className="button button-dark" href="/start-a-project">Let&apos;s talk about your next show <Arrow /></Link>
        </section>
      }
    >
      <JsonLd data={serviceJsonLd({ name: "Live Show & Concert Website Design", description, path })} />
      <JsonLd data={faqJsonLd(questions)} />

      <section className="inner-split commercial-intro" id="the-live-show-experience">
        <div>
          <p className="eyebrow pink">The live show experience</p>
          <h2>Give your show its own world.</h2>
        </div>
        <div className="body-copy">
          <p>Discover what happens when the artist, the music, the venue and the campaign come together.</p>
          <a className="text-link" href={novaHref}>Explore NOVA. <Arrow /></a>
        </div>
      </section>

      <section className="live-show-benefits" aria-label="Four benefits">
        <p className="eyebrow pink">Four benefits</p>
        <div className="feature-grid four-up">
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

      <section className="inner-split" aria-labelledby="live-show-comparison">
        <div>
          <p className="eyebrow pink">Comparison</p>
          <h2 id="live-show-comparison">You&apos;re selling a night to remember. Not just a ticket.</h2>
        </div>
        <div className="body-copy">
          <p>Give fans something to get excited about. Introduce the artists, let them explore the music, discover the venue and imagine the experience before they decide to book.</p>
        </div>
      </section>
      <div className="event-outcomes" aria-label="Illustrative side-by-side">
        <article>
          <p className="eyebrow pink">The ticket listing</p>
          <h2>NOVA REY</h2>
          <ul className="live-show-routes">
            <li>Live in concert</li>
            <li>Date</li>
            <li>Venue</li>
            <li>Ticket options</li>
            <li>Book tickets</li>
          </ul>
        </article>
        <article>
          <p className="eyebrow pink">The show experience</p>
          <h2>NOVA REY</h2>
          <p>Artists · Music · Line-up · Venue · Tickets · Experience</p>
          <a className="text-link" href={novaHref}>Explore the show. <Arrow /></a>
        </article>
      </div>
      <p className="live-show-note">Both can send fans to the same authorised ticket provider. NOVA REY is a fictional example: no tickets are sold through it.</p>

      <section className="inner-split" id="identity">
        <div>
          <p className="eyebrow pink">01 Identity</p>
          <h2>Every show has its own energy. Capture it.</h2>
        </div>
        <div className="body-copy">
          <p>A concert, tour or festival is more than a date in someone&apos;s diary.</p>
          <p>Give your show a digital identity that reflects the artists, the music and the experience you want people to be part of.</p>
          <p>Bring the artwork, music, performances and everything fans need to know together in one compelling destination.</p>
          <a className="text-link" href={novaHref}>Explore a live show website. <Arrow /></a>
        </div>
      </section>

      <section className="inner-split" id="discovery">
        <div>
          <p className="eyebrow pink">02 Discovery</p>
          <h2>The audience is out there. Help them find you.</h2>
        </div>
        <div className="body-copy">
          <p>Not everyone who would love your show already follows the artist or knows your venue.</p>
          <p>People discover music through searches, recommendations, playlists, social content, venues and the artists they already listen to.</p>
          <p>Create more ways for the right audiences to discover your show, with a digital experience built around the music and the reasons people want to attend.</p>
          <a className="text-link" href="#discovery-routes">Explore the discovery journey. <Arrow /></a>
          <ul className="live-show-routes" id="discovery-routes">
            {discoveryRoutes.map(([name, copy]) => <li key={name}><strong>{name}</strong> — {copy}</li>)}
          </ul>
          <p>Every route leads to one connected show website. Search placement and traffic levels cannot be guaranteed.</p>
        </div>
      </section>

      <section className="inner-split" id="music">
        <div>
          <p className="eyebrow pink">03 Music</p>
          <h2>Give people a reason to fall in love with the show.</h2>
        </div>
        <div className="body-copy">
          <p>Let fans explore the headline artist, discover the supporting acts, listen to the music and experience the atmosphere of what&apos;s to come.</p>
          <p>Build excitement before they reach the ticket page.</p>
          <p>For someone discovering the artist for the first time, the music itself could be the reason they decide to come.</p>
          <a className="text-link" href={novaHref}>Discover the artists and music. <Arrow /></a>
        </div>
      </section>

      <section className="inner-split" id="promotion">
        <div>
          <p className="eyebrow pink">04 Promotion</p>
          <h2>Everyone promoting the show. One destination.</h2>
        </div>
        <div className="body-copy">
          <p>The artist, promoter, venue, supporting acts and promotional partners all have their own audiences.</p>
          <p>Give each of them something relevant to share and connect their promotional activities around the same show.</p>
          <p>From social campaigns and music PR to flyers, posters and local promotion, give every part of the campaign somewhere meaningful to send people.</p>
          <a className="text-link" href="#promotion-channels">Explore a connected promotional campaign. <Arrow /></a>
          <div className="live-show-channels" id="promotion-channels">
            <div className="live-show-channel-tabs" role="radiogroup" aria-label="Promotional channels">
              {channels.map(([id, label], index) => (
                <span key={id}>
                  <input type="radio" name="live-show-channel" id={id} defaultChecked={index === 0} />
                  <label htmlFor={id}>{label}</label>
                </span>
              ))}
            </div>
            {channels.map(([id, label, line, pathCopy]) => (
              <article className={`live-show-channel-panel panel-${id}`} key={id}>
                <h3>{label}</h3>
                <p>{line}</p>
                <p>{pathCopy}</p>
              </article>
            ))}
          </div>
          <p>Illustrative journeys. Campaign sources are measured only where the platform supports it and visitors have consented.</p>
        </div>
      </section>

      <section className="inner-split" id="ticketing">
        <div>
          <p className="eyebrow pink">05 Ticketing</p>
          <h2>Make it easy for fans to take the next step.</h2>
        </div>
        <div className="body-copy">
          <p>When someone has discovered the music, explored the artists and decided they want to be there, give them a clear journey towards buying a ticket.</p>
          <p>Bring the essential show information and booking options together without unnecessary distractions.</p>
          <p>Connect the experience with your existing ticketing provider or explore EventSuite Ticketing where appropriate.</p>
          <a className="text-link" href="#booking-journey">Follow the fan&apos;s journey to booking. <Arrow /></a>
          <ol className="live-show-steps" id="booking-journey">
            {bookingSteps.map(([name, copy], index) => (
              <li key={name}><span>{String(index + 1).padStart(2, "0")}</span><strong>{name}</strong> {copy}</li>
            ))}
          </ol>
          <p>Ticket price, availability and confirmation always come from the ticketing provider. The NOVA REY example is fictional and offers no real booking.</p>
        </div>
      </section>

      <section className="inner-split" id="intelligence">
        <div>
          <p className="eyebrow pink">06 Intelligence</p>
          <h2>Make your next campaign even stronger.</h2>
        </div>
        <div className="body-copy">
          <p>Every promotional campaign gives you an opportunity to learn.</p>
          <p>Understand which channels attract attention, what fans engage with and which activities encourage them to take the next step.</p>
          <p>Use available campaign and ticketing evidence to make better decisions about where to focus your next promotional effort.</p>
          <a className="text-link" href="#campaign-intelligence">Explore campaign intelligence. <Arrow /></a>
          <div id="campaign-intelligence">
            <dl className="live-show-stats">
              {visitStats.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
            <p>Visits by source</p>
            <dl className="live-show-stats source">
              {sourceStats.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
            <p>Fictional figures for illustration, not real campaign results. A ticket handoff is not a sale: bookings are matched only with supported evidence from the ticketing provider, and anything unmatched is reported as unattributed.</p>
          </div>
        </div>
      </section>

      <section className="inner-split" id="nova">
        <div>
          <p className="eyebrow pink">NOVA</p>
          <h2>The live show website experience</h2>
        </div>
        <div className="body-copy">
          <h3>NOVA REY</h3>
          <p>The show. The music. The experience.</p>
          <p>Discover how an immersive show website can bring an artist&apos;s identity, line-up, music, venue, promotion and ticketing together.</p>
          <figure className="service-showcase">
            <a href={novaHref} aria-label="Experience the NOVA REY show website">
              <Image src={novaRey} alt="NOVA REY performing on stage, artwork from the NOVA REY show website" sizes="(max-width: 980px) 92vw, 52vw" placeholder="blur" />
            </a>
            <figcaption>NOVA REY is a fictional Event Growth Studio artist and show. No real booking is offered.</figcaption>
          </figure>
          <a className="text-link" href={novaHref}>Experience NOVA. <Arrow /></a>
        </div>
      </section>

      <section className="inner-split" id="connected-services">
        <div>
          <p className="eyebrow pink">Connected services</p>
          <h2>More than a website. A connected campaign.</h2>
        </div>
        <div className="body-copy">
          <p>A great show website gives your promotional activity a destination. Rolodex Rebels helps you build the campaign around it.</p>
        </div>
      </section>
      <div className="feature-grid">
        {connected.map(([name, copy, href], index) => (
          <article key={name}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3><Link href={href}>{name}</Link></h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>

      <section className="service-questions" aria-labelledby="live-show-faq">
        <h2 id="live-show-faq">FAQ</h2>
        {questions.map((item) => (
          <article className="service-question" key={item.question}>
            <h3>{item.question}</h3>
            <div><p>{item.answer}</p></div>
          </article>
        ))}
      </section>

      <Link className="back-link" href="/services/digital-creative">← Back to Digital &amp; Creative</Link>
    </InternalPage>
  );
}
