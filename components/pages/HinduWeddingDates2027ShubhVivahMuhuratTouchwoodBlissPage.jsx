import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
import "@/components/blog/blog-rush.css";
import "@/components/blog/blog-watch.css";
import "@/components/blog/blog-trip.css";
import "@/components/blog/blog-spots.css";
import "@/components/blog/blog-dates.css";
import {
  Hero,
  Stats,
  Split,
  SectionTitle,
  Cards,
  Marquee,
  Timeline,
  Compare,
  Duo,
  Quote,
  Faq,
  FaqSchema,
  CtaBand,
  Related,
} from "@/components/blog/BlogParts";

const SLUG = "hindu-wedding-dates-2027-shubh-vivah-muhurat-touchwood-bliss";
const TITLE = "Hindu Wedding Dates 2027: Shubh Vivah Muhurat and Best Dates at Touchwood Bliss";
const DESC =
  "Month-wise Hindu wedding dates and shubh vivah muhurat for 2027, with weekend dates, Kharmas notes and how to book a destination wedding near Mumbai.";

const FAQS = [
  {
    q: "What are the Hindu wedding dates in 2027?",
    a: "Most 2027 calendars list the first shubh vivah muhurat on 15 January, with dates in every month from January to June, and May and June having the most. Exact dates can vary by panchang and region, so please confirm with your pandit.",
  },
  {
    q: "Which month has the most wedding dates in 2027?",
    a: "May 2027 has the most vivah muhurat dates, around 18 on most calendars, followed by June and February.",
  },
  {
    q: "What is Kharmas and why are there no dates in it?",
    a: "Kharmas is a period considered inauspicious for weddings. In 2027 it ends on 14 or 15 January, and a second Kharmas runs from about 15 March to mid-April, so most calendars show no wedding dates in that window.",
  },
  {
    q: "Are the dates the same for Maharashtra?",
    a: "Calendars can differ slightly by city, panchang and pandit. Always confirm your final muhurat with your family pandit before booking.",
  },
  {
    q: "When should I book a venue for a 2027 muhurat date?",
    a: "As early as possible, especially for weekend dates in February, May and June. Contact the team as soon as your date is shortlisted.",
  },
  {
    q: "Can I check availability at Touchwood Bliss for a specific muhurat?",
    a: "Yes. Send your date, guest count and functions through WhatsApp or the contact page, and the team will tell you what is available.",
  },
  {
    q: "Can all functions be hosted at one resort?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms for guests.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function HinduWeddingDates2027ShubhVivahMuhuratTouchwoodBlissPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />
            <BlogSeo
              slug={SLUG}
              headline={TITLE}
              description={DESC}
              image="/assets/img/banners/anjsudmusic.webp"
              datePublished="2026-12-29T11:30:00+05:30"
              keywords={["Hindu wedding dates 2027", "shubh vivah muhurat 2027", "wedding muhurat 2027 Maharashtra", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/banners/anjsudmusic.webp"
              alt="A couple dancing on a chequered aisle as guests hold sparklers at Touchwood Bliss"
              kicker="Auspicious dates"
              title="Hindu Wedding Dates 2027: Shubh Vivah Muhurat and Best Dates"
              meta={["Touchwood Bliss Weddings", "6 min read", "29 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 72, label: "Muhurat dates from January to June" },
                { value: 18, label: "Dates in May, the busiest month" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Most calendars list the first shubh vivah muhurat of 2027 on 15 January, after Kharmas ends.
                  There are dates in every month from January to June, with May and June having the most. Weekend
                  dates go first, so shortlist your date and enquire early.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A wedding date is chosen with the stars, the family and the pandit. Once it is fixed, the next
                  big decision is the venue, and the best ones fill up around the most popular dates.
                </p>
                <p>
                  Here is a month-wise list of <strong>Hindu wedding dates in 2027</strong>, with weekend dates
                  highlighted, plus tips for a destination wedding near Mumbai at Touchwood Bliss.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Have a 2027 date in mind?</h3>
                    <p>Share it with the team and check availability at Touchwood Bliss.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we have a 2027 muhurat date in mind and would like to check availability at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Check my date on WhatsApp</a>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Month by month" title="Shubh vivah muhurat 2027" />
              <div className="tbw-wrap">
                <div className="tbw-legend tbw-reveal">
                  <span><i className="we"></i>Weekend date</span>
                  <span><i></i>Weekday date</span>
                </div>
                <div className="tbw-months">
                <div className="tbw-month tbw-reveal">
                  <header><h3>January 2027</h3><span className="tbw-count">9 dates</span></header>
                  <p className="tbw-note">Dates resume on 15 January, the day Kharmas ends after Makar Sankranti.</p>
                  <div className="tbw-pills"><span className="">15</span><span className="">18</span><span className="">19</span><span className="">20</span><span className="we">24</span><span className="">26</span><span className="">27</span><span className="we">30</span><span className="we">31</span></div>
                </div>
                <div className="tbw-month tbw-reveal">
                  <header><h3>February 2027</h3><span className="tbw-count">13 dates</span></header>
                  <p className="tbw-note">A clear month and the peak of the winter wedding season.</p>
                  <div className="tbw-pills"><span className="">2</span><span className="">3</span><span className="">9</span><span className="">10</span><span className="">11</span><span className="we">14</span><span className="">15</span><span className="we">21</span><span className="">22</span><span className="">25</span><span className="">26</span><span className="we">27</span><span className="we">28</span></div>
                </div>
                <div className="tbw-month tbw-reveal">
                  <header><h3>March 2027</h3><span className="tbw-count">7 dates</span></header>
                  <p className="tbw-note">A short month. Kharmas begins around 15 March, so dates stop mid-month.</p>
                  <div className="tbw-pills"><span className="">1</span><span className="">2</span><span className="">3</span><span className="">4</span><span className="">9</span><span className="">10</span><span className="we">14</span></div>
                </div>
                <div className="tbw-month tbw-reveal">
                  <header><h3>April 2027</h3><span className="tbw-count">9 dates</span></header>
                  <p className="tbw-note">Kharmas ends in mid-April, and dates restart from 18 April.</p>
                  <div className="tbw-pills"><span className="we">18</span><span className="">19</span><span className="">21</span><span className="">23</span><span className="we">24</span><span className="we">25</span><span className="">26</span><span className="">27</span><span className="">28</span></div>
                </div>
                <div className="tbw-month tbw-reveal">
                  <header><h3>May 2027 <em className="tbw-busy">Busiest</em></h3><span className="tbw-count">18 dates</span></header>
                  <p className="tbw-note">The busiest month of the year, with most dates between 13 and 25 May.</p>
                  <div className="tbw-pills"><span className="">4</span><span className="">7</span><span className="we">9</span><span className="">13</span><span className="">14</span><span className="we">15</span><span className="we">16</span><span className="">17</span><span className="">18</span><span className="">19</span><span className="">20</span><span className="">21</span><span className="we">22</span><span className="we">23</span><span className="">24</span><span className="">25</span><span className="we">30</span><span className="">31</span></div>
                </div>
                <div className="tbw-month tbw-reveal">
                  <header><h3>June 2027 <em className="tbw-busy">Busiest</em></h3><span className="tbw-count">16 dates</span></header>
                  <p className="tbw-note">Many weekend dates, so popular dates may book early.</p>
                  <div className="tbw-pills"><span className="">1</span><span className="we">5</span><span className="">9</span><span className="">10</span><span className="">11</span><span className="we">12</span><span className="we">13</span><span className="">15</span><span className="">16</span><span className="">17</span><span className="we">19</span><span className="we">20</span><span className="">21</span><span className="we">26</span><span className="we">27</span><span className="">28</span></div>
                </div>
                </div>
                <p className="tbw-reveal" style={{ textAlign: "center", marginTop: 22, fontSize: 14.5, color: "#6d6474", maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
                  Dates are compiled from popular panchang calendars and can differ slightly by region and
                  pandit. Please confirm your final muhurat with your family pandit. July to December have far
                  fewer dates.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/classic/reception2.jpeg"
              alt="A draped night venue with fairy lights, lanterns and a red carpet at Touchwood Bliss"
              eyebrow="Plan early"
              title="Popular dates go first"
              caption="Evenings at the resort"
            >
              <p>
                February, May and June have the most muhurat dates, and weekends are always in demand. If your
                date falls on a Saturday or Sunday, speak to the venue as early as you can.
              </p>
              <p>
                <strong>Tip:</strong> keep a backup muhurat date ready in the same month.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Know the terms" title="Kharmas and the date gaps" />
              <div className="tbw-narrow tbw-reveal">
                <p>
                  Kharmas is a period many families avoid for weddings. In 2027, the first Kharmas ends around 14
                  to 15 January. A second one begins around 15 March and ends in mid-April, which is why most
                  calendars show no dates between mid-March and 18 April.
                </p>
                <p>
                  <strong>Please note:</strong> these dates change by panchang and region. Always confirm with
                  your pandit.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Pick wisely" title="Weekend or weekday muhurat?" />
              <Compare
                head={["Option", "Good for", "Keep in mind"]}
                rows={[
                  ["Weekend date", "Guests travelling from other cities.", "Books early, so enquire first."],
                  ["Weekday date", "A calmer schedule and easier planning.", "Check guest travel and leave."],
                  ["Late-evening muhurat", "Fairy lights and a grand evening ceremony.", "Plan covered seating and warm layers."],
                  ["Morning muhurat", "Soft light and a relaxed pace.", "Plan an early start with the pandit."],
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Found your muhurat?</h3>
                    <p>Tell us your date, guest count and ideas and plan your wedding with one team.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we have a 2027 muhurat date in mind and would like to check availability at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Check my date on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/classic/haldi-2.jpeg"
              alt="A bride and groom in yellow standing in a marigold swing with giant glasses frame"
              eyebrow="One resort"
              title="Haldi to wedding, all in one place"
              caption="A playful haldi photo spot"
              flip
            >
              <p>
                On a muhurat weekend, you will have family arriving early. Hosting haldi, mehendi, sangeet and
                the wedding at one resort keeps everyone together and the schedule easy.
              </p>
              <p>
                <strong>Tip:</strong> share your function dates, not just the wedding day, when you enquire.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Moments" title="Muhurat weddings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/crafted/crafted_entry1.jpeg", alt: "A groom's family arriving in a decorated white vintage car" },
                  { src: "/assets/img/crafted/crafted_sangeet1.jpeg", alt: "A fairy-lit geometric arch over a lawn aisle at night" },
                  { src: "/assets/img/heartcrafted/heart_reception.jpeg", alt: "A night stage with geometric hanging lights and a floral aisle" },
                  { src: "/assets/img/vows/wedd_essentials.webp", alt: "A pink lotus-shaped mandap with petals and coloured smoke" },
                  { src: "/assets/img/gallery/haldi/haldi7.webp", alt: "A haldi welcome board among sunflowers and plants" },
                  { src: "/assets/img/gallery/sangeet/sangeet5.webp", alt: "A couple making an entry with sparklers and smoke" },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Follow along" title="See real celebrations" />
              <div className="tbw-wrap">
                <div className="tbw-follow">
                  <a className="tbw-ig tbw-reveal" href="https://www.instagram.com/touchwoodbliss/" target="_blank" rel="noopener noreferrer">
                    <b>Instagram</b>
                    <h3>@touchwoodbliss</h3>
                    <p>Recent weddings, reels and life at the resort.</p>
                    <span>Follow on Instagram</span>
                  </a>
                  <a className="tbw-yt tbw-reveal" href="https://www.youtube.com/channel/UCU69Q-oQ5uptU63bUdoxFcw" target="_blank" rel="noopener noreferrer">
                    <b>YouTube</b>
                    <h3>Touchwood Bliss</h3>
                    <p>Videos of the resort, the venues and celebrations.</p>
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Book your date</span>
                <h2 className="tbw-h2">Secure your 2027 muhurat</h2>
                <p>
                  Share your date, guest count and functions through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we have a 2027 muhurat date in mind and would like to check availability at Touchwood Bliss. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Browse the <a href="/gallery">photo gallery</a> for ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">
                    Get directions
                  </a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="2027 wedding dates: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Your muhurat deserves the perfect venue."
                text="Share your 2027 date with the Touchwood Bliss team and check availability today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss", title: "Plan a destination wedding in 90 days", image: "/assets/img/gallery/reception/rec4.webp" },
                  { href: "/best-time-for-destination-wedding-near-mumbai-igatpuri", title: "Best time for a destination wedding near Mumbai", image: "/assets/img/weddings/winterwedding.jpg" },
                ]}
              />
            </section>
          </div>

          <div className="whatsapp">
            <a
              href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I would like to discuss further on the services offered by your Resort. Kindly Connect - Thanks"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/assets/img/whatsapp.png" loading="lazy" width={60} height={60} alt="whatsapp icon" className="img-fluid" />
            </a>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}
