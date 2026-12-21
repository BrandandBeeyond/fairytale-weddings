import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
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

const SLUG = "things-to-do-near-igatpuri-wedding-guests-touchwood-bliss";
const TITLE = "Things to Do Near Igatpuri: A Guest Guide for Your Wedding Weekend";
const DESC =
  "Nearby places, treks and temples near Igatpuri, plus a sample weekend plan to keep your wedding guests happy at Touchwood Bliss resort near Mumbai.";

const FAQS = [
  {
    q: "What are the best things to do near Touchwood Bliss in Igatpuri?",
    a: "Popular choices include Bhatsa River Valley and Camel Valley, the Tringalwadi Fort trek, Vihigaon Waterfall in the rains, Kalsubai Peak for trekkers and Trimbakeshwar Temple for a spiritual visit.",
  },
  {
    q: "How far is Igatpuri from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly two and a half to three hours by road.",
  },
  {
    q: "Is Igatpuri good for a wedding weekend?",
    a: "Yes. The cool hills, open lawns and nearby nature spots make it easy to build a relaxed weekend around the wedding functions.",
  },
  {
    q: "Which season is best to visit Igatpuri?",
    a: "The monsoon turns the hills and waterfalls green, while the cooler months from December to February are comfortable for outdoor wedding functions and sightseeing.",
  },
  {
    q: "Can wedding guests stay at the resort?",
    a: "Yes. Touchwood Bliss has rooms and suites on site, so guests can stay close to the celebrations.",
  },
  {
    q: "Are the nearby treks safe for all guests?",
    a: "Some treks are steep and weather-dependent. Check conditions, go with a local guide and ask the resort team for advice before heading out.",
  },
  {
    q: "Can the resort help plan guest activities?",
    a: "Share your guest list and dates with the team, and they can guide you on timings and options that fit the wedding schedule.",
  },
  {
    q: "How do I plan a wedding at Touchwood Bliss?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp, and the team will get back to you.",
  },
];

export default function ThingsToDoNearIgatpuriWeddingGuestsTouchwoodBlissPage() {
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
              image="/assets/img/weddings/summerwedding.jpg"
              datePublished="2026-12-21T11:00:00+05:30"
              keywords={["things to do in Igatpuri", "places to visit near Igatpuri", "weekend getaway near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/weddings/summerwedding.jpg"
              alt="A couple celebrating with flower petals on a poolside stage at Touchwood Bliss, Igatpuri"
              kicker="Guest guide"
              title="Things to Do Near Igatpuri: A Guest Guide for Your Wedding Weekend"
              meta={["Touchwood Bliss Weddings", "6 min read", "21 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 6, label: "Nearby places guests love" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 3, suffix: " days", label: "A relaxed wedding weekend plan" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Near Touchwood Bliss in Igatpuri, guests can visit Camel Valley and Bhatsa River Valley,
                  trek to Tringalwadi Fort or Kalsubai Peak, see Vihigaon Waterfall in the monsoon and visit
                  Trimbakeshwar Temple. Most are a short drive from Igatpuri, so they fit easily around the
                  wedding functions.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A destination wedding is not only about the ceremony. Guests travel a long way, and the best
                  weddings give them something to enjoy before, between and after the functions.
                </p>
                <p>
                  Touchwood Bliss sits in the hills of Igatpuri, about 120 km from Mumbai, with lawns, a poolside
                  area and rooms and suites on site. Beyond the gates there is plenty to see. Here is a guide to
                  the best <strong>things to do near Igatpuri</strong> for your wedding guests.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Nearby" title="Six places worth a visit" />
              <div className="tbw-wrap">
                <div className="tbw-bento">
                <div className="tbw-tile tbw-reveal">
                  <div className="tbw-km">Close<small>by</small></div>
                  <span className="tbw-tag">Nature</span>
                  <h3>Camel Valley & Bhatsa River Valley</h3>
                  <p>Just before Igatpuri on the way from Mumbai, at the end of Thal Ghat. Rocky river formations and green views, lovely at sunrise. Plan around three to four hours.</p>
                </div>
                <div className="tbw-tile tbw-reveal">
                  <div className="tbw-km">10<small>km</small></div>
                  <span className="tbw-tag">Trek</span>
                  <h3>Tringalwadi Fort</h3>
                  <p>A hill fort at about 3000 ft with views of the Western Ghats. A short, popular trek for active guests.</p>
                </div>
                <div className="tbw-tile tbw-reveal">
                  <div className="tbw-km">13<small>km</small></div>
                  <span className="tbw-tag">Monsoon</span>
                  <h3>Vihigaon (Ashoka) Waterfall</h3>
                  <p>A seasonal waterfall in the forest, best in and just after the rains.</p>
                </div>
                <div className="tbw-tile tbw-reveal">
                  <div className="tbw-km">32<small>km</small></div>
                  <span className="tbw-tag">Trek</span>
                  <h3>Kalsubai Peak</h3>
                  <p>The highest peak in Maharashtra, for early risers and trekking fans.</p>
                </div>
                <div className="tbw-tile tbw-reveal">
                  <div className="tbw-km">55<small>km</small></div>
                  <span className="tbw-tag">Spiritual</span>
                  <h3>Trimbakeshwar Temple</h3>
                  <p>One of the twelve Jyotirlingas of Lord Shiva, popular with family elders. About 55 to 60 km away.</p>
                </div>
                </div>
                <p className="tbw-reveal" style={{ textAlign: "center", marginTop: 22, fontSize: 14.5, color: "#6d6474" }}>
                  Distances are approximate and measured from Igatpuri town. Check timings and road conditions
                  before you go.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/ourwork/work5.jpg"
              alt="A sunflower and marigold stage beside the pool with hills behind"
              eyebrow="Stay close"
              title="Not every guest wants to leave the resort"
              caption="Pool, lawns and hills"
            >
              <p>
                Many guests are happiest simply relaxing. The poolside, the open lawns and the hill views are
                a day out in themselves, and rooms on site mean no one has to rush back and forth.
              </p>
              <p>
                <strong>Tip:</strong> leave a free hour between functions so guests can rest, swim or walk
                around the grounds.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="For every guest" title="What suits whom?" />
              <div className="tbw-wrap">
                <div className="tbw-tabs tbw-reveal">
                  <input type="radio" name="gt" id="gt1" defaultChecked />
                  <input type="radio" name="gt" id="gt2" />
                  <input type="radio" name="gt" id="gt3" />
                  <input type="radio" name="gt" id="gt4" />
                  <div className="tbw-tabbar">
                    <label htmlFor="gt1">Elders and family</label>
                    <label htmlFor="gt2">Young crowd</label>
                    <label htmlFor="gt3">Kids</label>
                    <label htmlFor="gt4">Couple and photographers</label>
                  </div>
                  <div className="tbw-panels">
                    <div className="tbw-panel tbw-p1">
                      <h3>Slow, scenic and spiritual</h3>
                      <ul>
                      <li>A morning visit to Trimbakeshwar Temple</li>
                      <li>A gentle walk around the lawns in the cool evening</li>
                      <li>A comfortable lounge and chai near the function area</li>
                      </ul>
                    </div>
                    <div className="tbw-panel tbw-p2">
                      <h3>A little adventure before the party</h3>
                      <ul>
                      <li>Sunrise at Camel Valley and Bhatsa River Valley</li>
                      <li>The Tringalwadi Fort trek in the cooler hours</li>
                      <li>Kalsubai Peak for experienced trekkers, with a local guide</li>
                      </ul>
                    </div>
                    <div className="tbw-panel tbw-p3">
                      <h3>Easy and fun</h3>
                      <ul>
                      <li>Time by the pool and games on the lawn</li>
                      <li>A picnic stop at Vihigaon Waterfall in the season, with adults close by</li>
                      <li>Early dinners and an early night before the big day</li>
                      </ul>
                    </div>
                    <div className="tbw-panel tbw-p4">
                      <h3>Golden hours and quiet corners</h3>
                      <ul>
                      <li>Sunrise and sunset portraits on the resort lawns</li>
                      <li>A short drive to Bhatsa River Valley for dramatic backdrops</li>
                      <li>Plan photo time with the team around the function schedule</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Sample plan" title="A relaxed wedding weekend for guests" />
              <div className="tbw-wrap">
                <div className="tbw-days">
                  <div className="tbw-day tbw-reveal">
                    <header>Day one: Arrive</header>
                    <div>
                      <p><b>Afternoon</b>Guests reach the resort, check in and settle into their rooms.</p>
                      <p><b>Evening</b>A welcome drink on the lawn and an early dinner.</p>
                    </div>
                  </div>
                  <div className="tbw-day tbw-reveal">
                    <header>Day two: Celebrate</header>
                    <div>
                      <p><b>Morning</b>An optional sunrise at Camel Valley or a lazy poolside breakfast.</p>
                      <p><b>Afternoon</b>Rest, then the main functions begin.</p>
                      <p><b>Night</b>Dinner, music and dancing under the lights.</p>
                    </div>
                  </div>
                  <div className="tbw-day tbw-reveal">
                    <header>Day three: Unwind</header>
                    <div>
                      <p><b>Morning</b>A relaxed brunch and goodbyes.</p>
                      <p><b>Before leaving</b>Trimbakeshwar darshan or a stop at Bhatsa River Valley on the way back.</p>
                    </div>
                  </div>
                </div>
                <div className="tbw-safe tbw-reveal">
                  <strong>Please note:</strong> this is a sample plan to give you ideas. Treks and waterfalls
                  depend on weather and season, so check conditions and go with a local guide when needed.
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Season" title="When should your guests visit?" />
              <div className="tbw-wrap">
                <div className="tbw-chips">
                  <div className="tbw-chip tbw-reveal"><b>Monsoon</b>Green hills and waterfalls at their best. Plan a covered backup for functions.</div>
                  <div className="tbw-chip tbw-reveal"><b>December to February</b>Cool, clear days that suit outdoor weddings and sightseeing.</div>
                  <div className="tbw-chip tbw-reveal"><b>Summer</b>Warm days, so plan outings early and keep functions for the evening.</div>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Weddings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/weddings/weddingbanner.webp", alt: "A floral mandap on a lawn with a long aisle and hills behind" },
                  { src: "/assets/img/banners/our_magic.jpg", alt: "A white floral mandap with hanging greenery on the lawn" },
                  { src: "/assets/img/weddings/classical.jpg", alt: "A night wedding mandap with petals in the air" },
                  { src: "/assets/img/ourwork/work2.jpg", alt: "A couple under a pink mandap with coloured smoke" },
                  { src: "/assets/img/weddings/mahawedding.jpg", alt: "A groom performing the havan during a Maharashtrian wedding" },
                  { src: "/assets/img/poolsidelawn.jpg", alt: "A poolside stage with white chairs" },
                ]}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan guest stay</span>
                <h2 className="tbw-h2">Plan a weekend your guests will remember</h2>
                <p>
                  Share your dates and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to know about guest stay and activities around Igatpuri. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> for more.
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
              <SectionTitle eyebrow="Good to know" title="Visiting Igatpuri: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Give your guests more than a wedding"
                text="Plan the celebration and the weekend together with the Touchwood Bliss team."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/best-time-for-destination-wedding-near-mumbai-igatpuri", title: "Best time for a destination wedding near Mumbai", image: "/assets/img/weddings/winterwedding.jpg" },
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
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
