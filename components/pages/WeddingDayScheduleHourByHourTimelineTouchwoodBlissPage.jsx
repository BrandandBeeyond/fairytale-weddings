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
import "@/components/blog/blog-runsheet.css";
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

const SLUG = "wedding-day-schedule-hour-by-hour-timeline-touchwood-bliss";
const TITLE = "Wedding Day Schedule: Hour-by-Hour Timeline at a Destination Wedding";
const DESC =
  "A sample hour-by-hour wedding day schedule for a destination wedding near Mumbai, from morning prep to the reception, planned at Touchwood Bliss.";

const FAQS = [
  {
    q: "Is this schedule fixed?",
    a: "No. It is a sample. Your muhurat and family traditions decide the real timings, and the Touchwood Bliss team can help you plan around them.",
  },
  {
    q: "How long should the pheras and rituals take?",
    a: "It depends on your pandit and traditions. Ask your pandit for the duration and add a little buffer.",
  },
  {
    q: "When should the couple portraits happen?",
    a: "Many couples do a short session before the muhurat or between functions, when the light is soft.",
  },
  {
    q: "Can the reception be on the same day?",
    a: "Yes, many families plan the reception the same evening. Leave a rest gap so everyone can freshen up.",
  },
  {
    q: "Where will guests rest between functions?",
    a: "The resort has rooms and suites on site, so guests can rest and return when the next function starts.",
  },
  {
    q: "Is the food pure vegetarian?",
    a: "Yes. The resort kitchen is pure vegetarian, and Jain menus can be planned for specific functions.",
  },
  {
    q: "How do I share the schedule with guests?",
    a: "Send a clear one-page schedule on WhatsApp before travel, with timings and dress ideas.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function WeddingDayScheduleHourByHourTimelineTouchwoodBlissPage() {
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
              image="/assets/img/gallery/wedding/wedding10.webp"
              datePublished="2026-12-31T12:00:00+05:30"
              keywords={["wedding day schedule", "wedding day timeline", "destination wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/wedding/wedding10.webp"
              alt="A couple sharing a moment in a petal shower under a floral mandap"
              kicker="The big day"
              title="Wedding Day Schedule: Hour-by-Hour Timeline at a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "5 min read", "31 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 7, label: "Moments in a sample wedding day" },
                { value: 1, label: "Resort for every function" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  A calm wedding day follows the muhurat: easy morning, time to get ready, the ceremony, a rest
                  gap, a short portrait session and an evening celebration. At Touchwood Bliss in Igatpuri, every
                  function and the rooms are in one place, so moving between them is simple.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The best wedding days feel unhurried. That comes from a simple schedule that everyone knows.
                </p>
                <p>
                  Here is a sample <strong>wedding day schedule</strong> for a destination wedding near Mumbai.
                  Your muhurat and traditions will set the real clock.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Sample run sheet" title="One wedding day, hour by hour" />
              <div className="tbw-run">
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">7:00 AM<small>Morning</small></div>
                  <div className="tbw-run-card"><h3>Wake-up and breakfast</h3><p>Families have a relaxed breakfast while the bride and groom begin getting ready.</p><em>Tip: keep the bride's meal light and early</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">9:00 AM<small>Late morning</small></div>
                  <div className="tbw-run-card"><h3>Getting ready and details</h3><p>Makeup, outfits and jewellery. The photographer captures details and quiet moments.</p><em>Tip: keep the emergency kit close</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">11:00 AM<small>Before muhurat</small></div>
                  <div className="tbw-run-card"><h3>Baraat welcome and milni</h3><p>The groom's side arrives with music, and the families greet each other.</p><em>Tip: brief the DJ and dhol on timings</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">12:00 PM<small>Muhurat</small></div>
                  <div className="tbw-run-card"><h3>Varmala and pheras</h3><p>The main ceremony under the mandap, with the pandit leading the rituals.</p><em>Tip: ask your pandit for the exact timings</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">2:00 PM<small>Afternoon</small></div>
                  <div className="tbw-run-card"><h3>Lunch and rest</h3><p>A pure vegetarian lunch, followed by rest in rooms for everyone.</p><em>Tip: plan Jain options in advance</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">5:00 PM<small>Golden hour</small></div>
                  <div className="tbw-run-card"><h3>Couple portraits</h3><p>A short session in soft light around the lawns and hills.</p><em>Tip: 30 to 45 minutes is enough</em></div>
                </div>
                <div className="tbw-run-row tbw-reveal">
                  <div className="tbw-run-time">7:30 PM<small>Evening</small></div>
                  <div className="tbw-run-card"><h3>Reception and dinner</h3><p>Entry, stage photos, dinner and a dance floor under the lights.</p><em>Tip: keep speeches short</em></div>
                </div>
              </div>
              <p className="tbw-run-note">This is a sample only. Confirm exact timings with your pandit and family.</p>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Want a schedule made for your muhurat?</h3>
                    <p>Share your date and function list and we will help plan the day.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning our wedding day schedule and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Plan my schedule on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat9.webp"
              alt="A couple celebrating under a floral mandap with colour smoke"
              eyebrow="The muhurat"
              title="Build the day around the muhurat"
              caption="The big moment"
              flip
            >
              <p>
                Start with the muhurat and work backwards: how long to get ready, when the baraat should arrive and
                when guests should be seated. Add a small buffer for each step.
              </p>
              <p>
                <strong>Tip:</strong> share one printed schedule with the planning team, pandit and photographer.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it work" title="Scheduling: do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Add a buffer after every big function.",
                    "Plan a rest gap before the evening.",
                    "Name one person to keep time.",
                    "Brief the DJ, pandit and photographer.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Back-to-back functions with no break.",
                    "Late lunch for elders and kids.",
                    "Long portrait sessions in harsh sun.",
                    "Changing timings without telling guests.",
                  ],
                }}
              />
            </section>

            <Split
              image="/assets/img/gallery/reception/rec9.webp"
              alt="A couple raising hands under lotus pillars with a petal shower at night"
              eyebrow="Evening"
              title="End the day with a bang"
              caption="Reception night"
            >
              <p>
                After a full day, the evening should feel light. Keep dinner on time, speeches short and let the
                dance floor take over.
              </p>
              <p>
                <strong>Tip:</strong> plan one special moment, like a petal shower, for the couple's entry.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Days at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/wedding/wedding11.webp", alt: "A couple on a flower rangoli aisle with family" },
                  { src: "/assets/img/gallery/barat_swagat/baarat8.webp", alt: "A bride in a red lehenga walking towards the groom" },
                  { src: "/assets/img/gallery/reception/rec10.webp", alt: "A couple under a pastel floral mandap with mountain views" },
                  { src: "/assets/img/gallery/barat_swagat/baarat7.webp", alt: "A couple in festive outfits with the hills behind" },
                  { src: "/assets/img/gallery/sangeet/sangeet6.webp", alt: "A couple posing by the pool" },
                  { src: "/assets/img/gallery/reception/rec9.webp", alt: "A couple under lotus pillars at night" },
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
                <span className="tbw-eyebrow">Plan your day</span>
                <h2 className="tbw-h2">Plan your wedding day at Touchwood Bliss</h2>
                <p>
                  Share your date, muhurat and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning our wedding day schedule and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Wedding day schedule: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="A calm wedding day starts with a clear plan."
                text="Share your date with the Touchwood Bliss team and start planning today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/wedding-entry-ideas-bride-groom-entry-touchwood-bliss", title: "Bride and groom entry ideas", image: "/assets/img/gallery/wedding/wedding2.webp" },
                  { href: "/haldi-ceremony-ideas-destination-wedding-touchwood-bliss", title: "Haldi ceremony ideas", image: "/assets/img/gallery/haldi/haldi7.webp" },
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
