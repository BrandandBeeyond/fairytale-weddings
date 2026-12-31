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
import "@/components/blog/blog-invite.css";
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

const SLUG = "destination-wedding-invitation-save-the-date-guide-touchwood-bliss";
const TITLE = "Destination Wedding Invitations: Save the Date Guide and What to Include";
const DESC =
  "What to put in a destination wedding invitation and save the date near Mumbai: stay, travel, dress code and when to send, with tips from Touchwood Bliss.";

const FAQS = [
  {
    q: "When should I send a save the date?",
    a: "For a destination wedding, send it four to five months ahead so guests can plan travel and leave.",
  },
  {
    q: "When should the main invitation go out?",
    a: "Around six to eight weeks before the wedding, with the full schedule and stay details.",
  },
  {
    q: "What should a destination wedding invitation include?",
    a: "Names, dates, venue and address, function schedule, dress ideas, stay and travel details, and a contact person.",
  },
  {
    q: "Should I add a map or location link?",
    a: "Yes. A Google Maps link and short travel note from Mumbai help guests a lot.",
  },
  {
    q: "Can I send digital invitations?",
    a: "Yes. A clear digital invite on WhatsApp works well, along with printed cards for elders if you like.",
  },
  {
    q: "How do I tell guests about the weather?",
    a: "Add a short line about cool evenings so guests pack shawls or jackets.",
  },
  {
    q: "Where will guests stay?",
    a: "The resort has rooms and suites on site. Share the stay plan and check-in details with guests early.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function DestinationWeddingInvitationSaveTheDateGuideTouchwoodBlissPage() {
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
              image="/assets/img/gallery/reception/rec10.webp"
              datePublished="2026-12-31T13:00:00+05:30"
              keywords={["destination wedding invitation", "save the date wedding", "wedding invitation details", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/reception/rec10.webp"
              alt="A couple under a pastel floral mandap with mountain views at Touchwood Bliss"
              kicker="Invite your guests"
              title="Destination Wedding Invitations: Save the Date Guide and What to Include"
              meta={["Touchwood Bliss Weddings", "5 min read", "31 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 6, label: "Things every invitation needs" },
                { value: 4, label: "Messages to send guests" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Send a save the date four to five months ahead and the full invitation six to eight weeks
                  before. Include the venue, schedule, dress ideas, stay and travel details and one contact
                  person. For Touchwood Bliss, add a map link and a note that Igatpuri is about three hours from
                  Mumbai.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A destination wedding invitation does more than announce the date. It helps guests plan their
                  travel, stay and outfits.
                </p>
                <p>
                  Here is a simple guide to <strong>destination wedding invitations</strong> and what to include.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Anatomy" title="What goes into the invitation" />
              <div className="tbw-inv-grid">
                <div className="tbw-inv tbw-reveal">
                  <span className="tbw-inv-tag">Sample</span>
                  <div className="tbw-inv-in">
                    <small>Save the date</small>
                    <h3>Aarav &amp; Meera</h3>
                    <p>are getting married</p>
                    <hr />
                    <p>Wedding celebrations</p>
                    <p>at Touchwood Bliss, Igatpuri</p>
                    <b>Stay with us</b>
                    <p>Rooms on site for all guests</p>
                    <b>Formal invite to follow</b>
                  </div>
                </div>
                <ul className="tbw-inv-list tbw-reveal">
                  <li><i>1</i><div><h4>Names and dates</h4><p>Couple names, date and the days of each function.</p></div></li>
                  <li><i>2</i><div><h4>Venue and address</h4><p>Resort name, full address and a map link.</p></div></li>
                  <li><i>3</i><div><h4>Schedule</h4><p>A short list of functions with timings.</p></div></li>
                  <li><i>4</i><div><h4>Dress ideas</h4><p>One line per function, like pastel for haldi.</p></div></li>
                  <li><i>5</i><div><h4>Stay and travel</h4><p>Where guests stay and how to reach from Mumbai.</p></div></li>
                  <li><i>6</i><div><h4>Contact person</h4><p>One name and number for questions.</p></div></li>
                </ul>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Timing" title="When to send what" />
              <div className="tbw-send tbw-reveal">
                <div><em>4-5 mo</em><h4>Save the date</h4><p>A simple card with dates and place so guests can block leave.</p></div>
                <div><em>6-8 wk</em><h4>Invitation</h4><p>The full invite with schedule, stay and travel details.</p></div>
                <div><em>2 wk</em><h4>Reminder</h4><p>A friendly message with the map link and weather note.</p></div>
                <div><em>1 day</em><h4>Day-before note</h4><p>Check-in details and the first function timing.</p></div>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Need venue details for your invite?</h3>
                    <p>Share your date and we will help with address, stay and travel details.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a destination wedding and want to share venue details with guests. Kindly connect - Thanks" target="_blank" rel="noreferrer">Ask on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/wedding/wedding11.webp"
              alt="A couple walking down a flower rangoli aisle with family"
              eyebrow="Family first"
              title="Call elders, message everyone else"
              caption="Families together"
              flip
            >
              <p>
                A personal call to elders makes them feel valued. After that, a clear WhatsApp invite with the
                schedule and map link works well for friends and relatives.
              </p>
              <p>
                <strong>Tip:</strong> keep the file small so it opens quickly on any phone.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it work" title="Invitations: do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Send a save the date early.",
                    "Add a map link and travel note.",
                    "Share dress ideas for each function.",
                    "Name one contact person.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Sending all details at the last minute.",
                    "Leaving out stay information.",
                    "Very long messages with no schedule.",
                    "Forgetting the weather note.",
                  ],
                }}
              />
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat7.webp"
              alt="A couple in festive outfits with the Igatpuri hills behind"
              eyebrow="The venue"
              title="Add a line about the setting"
              caption="Hills of Igatpuri"
            >
              <p>
                Guests are excited by the place. One line about the hills, the lawns and the stay on site makes
                them want to come.
              </p>
              <p>
                <strong>Tip:</strong> add one photo of the venue to the digital invite.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/reception/rec9.webp", alt: "A couple under lotus pillars with a petal shower at night" },
                  { src: "/assets/img/gallery/barat_swagat/baarat9.webp", alt: "A couple celebrating under a floral mandap with colour smoke" },
                  { src: "/assets/img/gallery/wedding/wedding10.webp", alt: "A couple in a petal shower under a floral mandap" },
                  { src: "/assets/img/gallery/barat_swagat/baarat8.webp", alt: "A bride in a red lehenga walking towards the groom" },
                  { src: "/assets/img/gallery/sangeet/sangeet6.webp", alt: "A couple posing by the pool" },
                  { src: "/assets/img/gallery/wedding/wedding11.webp", alt: "A couple on a flower rangoli aisle" },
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
                <span className="tbw-eyebrow">Plan your wedding</span>
                <h2 className="tbw-h2">Plan your wedding at Touchwood Bliss</h2>
                <p>
                  Share your date, guest count and questions through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a destination wedding and want to share venue details with guests. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Wedding invitations: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Your guests are waiting for the date."
                text="Share your date with the Touchwood Bliss team and start planning today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss", title: "Plan a wedding in 90 days", image: "/assets/img/gallery/reception/rec6.webp" },
                  { href: "/things-to-do-near-igatpuri-wedding-guests-touchwood-bliss", title: "Things to do near Igatpuri", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding9.webp" },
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
