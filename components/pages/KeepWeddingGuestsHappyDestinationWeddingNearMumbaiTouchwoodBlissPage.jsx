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
import "@/components/blog/blog-guests.css";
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

const SLUG = "keep-wedding-guests-happy-destination-wedding-near-mumbai-touchwood-bliss";
const TITLE = "How to Keep Wedding Guests Happy at a Destination Wedding";
const DESC =
  "Guest hospitality ideas for a destination wedding near Mumbai: elders, kids, outstation friends, welcome kits and rooms, planned at Touchwood Bliss.";

const FAQS = [
  {
    q: "How early should guests be told the wedding dates?",
    a: "As early as possible. Share the dates, the location and the stay plan a few months ahead so families can book travel and leave.",
  },
  {
    q: "Where will outstation guests stay at Touchwood Bliss?",
    a: "The resort has rooms and suites on site, so guests can stay close to all the functions.",
  },
  {
    q: "How can I look after elders at a destination wedding?",
    a: "Plan comfortable seating, covered areas, a clear function schedule and rooms close to the venues. Share these needs with the team in advance.",
  },
  {
    q: "Is the food pure vegetarian?",
    a: "Yes. The resort kitchen is pure vegetarian, and Jain menus can be planned for specific functions.",
  },
  {
    q: "What should a guest welcome kit include?",
    a: "A short schedule, the resort map, a few snacks or water, contact numbers and a small note from the couple.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
  {
    q: "Can I plan activities for kids?",
    a: "Share your guest list with children and the team can help you plan simple, safe activities around the functions.",
  },
  {
    q: "How do I share the schedule with guests?",
    a: "Send a clear one-page schedule on WhatsApp before travel, with timings, dress ideas and contact numbers.",
  },
];

export default function KeepWeddingGuestsHappyDestinationWeddingNearMumbaiTouchwoodBlissPage() {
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
              image="/assets/img/gallery/wedding/wedding11.webp"
              datePublished="2026-12-30T12:00:00+05:30"
              keywords={["destination wedding guests", "wedding guest hospitality", "destination wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/wedding/wedding11.webp"
              alt="A couple walking down a flower rangoli aisle with family on both sides"
              kicker="Guest care"
              title="How to Keep Wedding Guests Happy at a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "6 min read", "30 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, label: "Guest groups to plan for" },
                { value: 1, label: "Resort with rooms on site" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Happy guests need three things: a comfortable room, clear information and good food. At
                  Touchwood Bliss in Igatpuri, guests can stay on site, enjoy a pure vegetarian menu and move
                  between functions without long travel.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A destination wedding is remembered for how it feels to the guests. When the elders are
                  comfortable and the friends are relaxed, the whole celebration feels warmer.
                </p>
                <p>
                  Here is a simple <strong>guest hospitality plan</strong> for a destination wedding near Mumbai.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Know your guests" title="Plan for four kinds of guests" />
              <div className="tbw-persona">
                <div className="tbw-pc tbw-reveal">
                  <div className="tbw-pc-top"><span>Family</span><h3>Elders</h3></div>
                  <ul>
                    <li>Rooms close to the main venues.</li>
                    <li>Comfortable seating and covered areas.</li>
                    <li>A simple schedule they can follow.</li>
                    <li>Food planned around their needs, including Jain options.</li>
                  </ul>
                </div>
                <div className="tbw-pc tbw-reveal">
                  <div className="tbw-pc-top"><span>Little ones</span><h3>Kids</h3></div>
                  <ul>
                    <li>A calm corner to rest between functions.</li>
                    <li>Early dinner slots.</li>
                    <li>Simple activities planned with the team.</li>
                    <li>Parents know the plan for each day.</li>
                  </ul>
                </div>
                <div className="tbw-pc tbw-reveal">
                  <div className="tbw-pc-top"><span>Friends</span><h3>Outstation friends</h3></div>
                  <ul>
                    <li>Directions and travel tips sent early.</li>
                    <li>Clear check-in and check-out timings.</li>
                    <li>A welcome kit at the room.</li>
                    <li>Free time to explore Igatpuri.</li>
                  </ul>
                </div>
                <div className="tbw-pc tbw-reveal">
                  <div className="tbw-pc-top"><span>Everyone</span><h3>Your close family</h3></div>
                  <ul>
                    <li>One person to contact for questions.</li>
                    <li>Dress ideas for each function.</li>
                    <li>Time to relax before the big day.</li>
                    <li>A moment with the couple.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Welcome kit" title="What to put in a guest welcome kit" />
              <div className="tbw-kit tbw-reveal"><div>Schedule<small>One page, all functions</small></div><div>Map<small>Resort and venues</small></div><div>Contacts<small>Who to call</small></div><div>Snacks<small>Small bites and water</small></div><div>Note<small>A line from the couple</small></div></div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Planning for many guests?</h3>
                    <p>Share your guest count and dates and we will help plan the stay.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a destination wedding and want to know about guest stay and hospitality at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Ask about guest stay on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat9.webp"
              alt="A couple celebrating under a floral mandap with colour smoke"
              eyebrow="Together"
              title="Let guests be part of the moments"
              caption="A celebration everyone shares"
              flip
            >
              <p>
                Guests remember the moments they are part of: a petal shower, a flower aisle or a family photo on
                the stage. Plan a few of these so no one feels like a spectator.
              </p>
              <p>
                <strong>Tip:</strong> ask the photographer to take one group photo of each family.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it smooth" title="Guest hospitality: do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Share the schedule before travel.",
                    "Keep rooms close to the main venues.",
                    "Plan meals on time for elders and kids.",
                    "Name one point of contact for guests.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Last-minute changes to timings.",
                    "Long gaps with nothing planned.",
                    "Late dinners on the travel day.",
                    "Leaving guests to find directions alone.",
                  ],
                }}
              />
            </section>

            <Split
              image="/assets/img/gallery/sangeet/sangeet6.webp"
              alt="A couple posing by the pool with the hills behind"
              eyebrow="Free time"
              title="Leave room to relax"
              caption="Pool and hills"
            >
              <p>
                Not every hour needs a function. A free afternoon by the pool, a walk in the gardens or a quiet
                cup of tea gives guests time to rest and meet each other.
              </p>
              <p>
                <strong>Tip:</strong> keep one slot free between the haldi and the evening functions.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/wedding/wedding11.webp", alt: "A couple walking down a flower rangoli aisle with family" },
                  { src: "/assets/img/gallery/reception/rec9.webp", alt: "A couple under lotus pillars with a petal shower at night" },
                  { src: "/assets/img/gallery/wedding/wedding10.webp", alt: "A couple in a petal shower under a floral mandap" },
                  { src: "/assets/img/gallery/reception/rec10.webp", alt: "A couple under a pastel floral mandap with mountain views" },
                  { src: "/assets/img/gallery/barat_swagat/baarat8.webp", alt: "A bride in a red lehenga walking towards the groom" },
                  { src: "/assets/img/gallery/barat_swagat/baarat7.webp", alt: "A couple in festive outfits with the hills behind" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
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
                <span className="tbw-eyebrow">Plan the stay</span>
                <h2 className="tbw-h2">Host your guests at Touchwood Bliss</h2>
                <p>
                  Share your date, guest count and needs through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a destination wedding and want to know about guest stay and hospitality at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Guest hospitality: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Happy guests make a happier wedding."
                text="Share your date with the Touchwood Bliss team and plan a stay your family will enjoy."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/pure-veg-wedding-menu-ideas-destination-wedding-touchwood-bliss", title: "Pure veg wedding menu ideas", image: "/assets/img/gallery/wedding/wedding9.webp" },
                  { href: "/things-to-do-near-igatpuri-wedding-guests-touchwood-bliss", title: "Things to do near Igatpuri", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
                  { href: "/plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss", title: "Plan a wedding in 90 days", image: "/assets/img/gallery/reception/rec6.webp" },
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
