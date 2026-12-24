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

const SLUG = "pre-wedding-photoshoot-locations-igatpuri-touchwood-bliss";
const TITLE = "Pre-Wedding Photoshoot Locations Near Mumbai: 6 Picture-Perfect Spots at Touchwood Bliss";
const DESC =
  "Six scenic spots for a pre-wedding photoshoot at Touchwood Bliss, Igatpuri, with the best time for each, a shot list and tips for stunning couple photos.";

const FAQS = [
  {
    q: "Can we do a pre-wedding photoshoot at Touchwood Bliss?",
    a: "Couples celebrating their wedding at Touchwood Bliss can discuss photoshoot timings and spots with the team. Share your dates and ideas through WhatsApp or the contact page.",
  },
  {
    q: "What is the best time for a pre-wedding shoot in Igatpuri?",
    a: "Early morning and golden hour give the softest light. After dark, the fairy-lit lawns are lovely for a romantic set.",
  },
  {
    q: "Which season is best for a photoshoot near Mumbai?",
    a: "The monsoon makes the hills green and misty, while the cooler months from December to February give clear skies and comfortable days. Each season has a different look.",
  },
  {
    q: "Can we bring our own photographer?",
    a: "Please check with the team about photographer arrangements for your dates and plan.",
  },
  {
    q: "Are there indoor options if it rains?",
    a: "The resort has banquet and covered spaces. Share your dates and the team can suggest a plan for your shoot.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
  {
    q: "Can all wedding functions happen at the same resort?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms for guests.",
  },
  {
    q: "How do I plan a shoot and a wedding together?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp. The team will get back to you with options.",
  },
];

export default function PreWeddingPhotoshootLocationsIgatpuriTouchwoodBlissPage() {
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
              image="/assets/img/blogs/bridal-villa-3.jpg"
              datePublished="2026-12-24T13:00:00+05:30"
              keywords={["pre wedding photoshoot near Mumbai", "pre wedding shoot Igatpuri", "couple photoshoot locations", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/blogs/bridal-villa-3.jpg"
              alt="A couple smiling in front of a round sunflower and marigold arch at Touchwood Bliss"
              kicker="Frames to remember"
              title="Pre-Wedding Photoshoot Locations Near Mumbai: Six Picture-Perfect Spots"
              meta={["Touchwood Bliss Weddings", "5 min read", "24 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 6, label: "Scenic spots for your shoot" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Touchwood Bliss in Igatpuri has flower arches, a villa and pool path, poolside stages, hill
                  sunsets and fairy-lit lawns, all in one place. The best light is early morning and golden
                  hour, with the lit lawns working well after dark.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Your pre-wedding photos will sit on your wall for years. A good location makes every frame easier.
                </p>
                <p>
                  Here are six spots at Touchwood Bliss, about 120 km from Mumbai, with the best time to shoot each
                  one, a shot list and a few simple tips.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="The spots" title="Six places, six moods" />
              <div className="tbw-wrap">
                <div className="tbw-spots">
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/blogs/bridal-villa-3.jpg" alt="A couple smiling in front of a round sunflower and marigold arch" loading="lazy" />
                    <span className="tbw-spot-num">1</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Day</span>
                      <h3>Flower arches</h3>
                      <p>Sunflowers, marigolds and bright blooms make a joyful, colourful backdrop for candid couple shots.</p>
                    </div>
                  </div>
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/banners/nehavilla.jpg" alt="A bride in a lehenga standing on the path in front of a villa with a pool" loading="lazy" />
                    <span className="tbw-spot-num">2</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Day</span>
                      <h3>The villa and pool path</h3>
                      <p>Clean architecture, a curved path and soft light suit elegant, editorial portraits.</p>
                    </div>
                  </div>
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/banners/vowbanner.jpg" alt="A couple sharing a kiss at sunset with hills and the sky behind" loading="lazy" />
                    <span className="tbw-spot-num">3</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Golden hour</span>
                      <h3>Sunset in the hills</h3>
                      <p>The Igatpuri hills at golden hour give warm light and a dreamy skyline.</p>
                    </div>
                  </div>
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/blogs/bridal-villa-2.jpg" alt="A yellow floral stage beside the pool with hills behind" loading="lazy" />
                    <span className="tbw-spot-num">4</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Morning</span>
                      <h3>Poolside stage</h3>
                      <p>A floral stage with water and fields behind is perfect for a playful, bright shoot.</p>
                    </div>
                  </div>
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/tentlawn.jpg" alt="A fairy-lit lawn with rows of white chairs and a glowing stage at night" loading="lazy" />
                    <span className="tbw-spot-num">5</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Night</span>
                      <h3>Fairy-lit lawns</h3>
                      <p>Strings of lights over the lawn create a romantic, cinematic mood after dark.</p>
                    </div>
                  </div>
                  <div className="tbw-spot tbw-reveal">
                    <img src="/assets/img/blogs/guest-stay-1.jpg" alt="A lawn at dusk with lights, seating and mountains behind" loading="lazy" />
                    <span className="tbw-spot-num">6</span>
                    <div className="tbw-spot-body">
                      <span className="tbw-spot-time">Dusk</span>
                      <h3>The lawn at dusk</h3>
                      <p>Soft evening light, lanterns and mountain views work well for wide, scenic frames.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Plan the day" title="A sample shoot-day flow" />
              <div className="tbw-wrap">
                <div className="tbw-rail tbw-reveal">
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Morning</div>
                    <h3>Fresh light</h3>
                    <ul>
                      <li>Poolside and flower arches while the light is soft and the grounds are quiet.</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Midday</div>
                    <h3>Break and refresh</h3>
                    <ul>
                      <li>Rest, snacks and outfit changes. Avoid harsh light for portraits.</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Late afternoon</div>
                    <h3>Villa and lawns</h3>
                    <ul>
                      <li>Soft, warm light for relaxed walking and candid shots.</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Golden hour</div>
                    <h3>Hill sunsets</h3>
                    <ul>
                      <li>The most flattering light of the day. Keep your best outfit for this.</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">After dark</div>
                    <h3>Fairy lights</h3>
                    <ul>
                      <li>Lit lawns and walkways for a romantic final set.</li>
                    </ul>
                  </div>
                </div>
                <p className="tbw-rail-hint">Swipe to see the full day</p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Want to shoot here?</h3>
                    <p>Share your dates and ideas and ask the team about shoot timings and spots.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we would like to plan a pre-wedding photoshoot and our wedding at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Ask on WhatsApp</a>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Your shot list" title="Eight shots to tick off" />
              <div className="tbw-wrap">
                <div className="tbw-check">
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A close-up laughing together</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A walking shot holding hands</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A forehead touch at golden hour</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>Twirling in your wedding outfit</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A silhouette with the hills behind</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A candid with family and friends</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A detail shot of rings and mehendi</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>A night portrait under the lights</span></label>
                </div>
                <p className="tbw-check-note">Screenshot this list and share it with your photographer.</p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Pro tips" title="Do and avoid" />
              <div className="tbw-wrap">
                <div className="tbw-dd">
                  <div className="tbw-do tbw-reveal">
                    <h3>Do this</h3>
                    <ul>
                    <li>Plan outfits and colours that stand out from the greenery</li>
                    <li>Aim for morning and golden hour light</li>
                    <li>Carry comfortable footwear for the grounds</li>
                    <li>Share your shoot ideas with the team in advance</li>
                    <li>Keep water, snacks and a touch-up kit handy</li>
                    </ul>
                  </div>
                  <div className="tbw-dont tbw-reveal">
                    <h3>Avoid this</h3>
                    <ul>
                    <li>Plan every shot for harsh midday sun</li>
                    <li>Rush all the looks into one hour</li>
                    <li>Forget to check the weather and season</li>
                    <li>Overpack props that slow the shoot</li>
                    <li>Leave permissions and timings for the last day</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Moments" title="From real celebrations" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/wedding/wedding9.webp", alt: "A couple on a sofa in front of a green and lilac floral arch" },
                  { src: "/assets/img/gallery/sangeet/sangeet5.webp", alt: "A couple making an entry with sparklers and smoke" },
                  { src: "/assets/img/gallery/haldi/haldi10.webp", alt: "A yellow and white floral entrance with a marigold path" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "A couple entering a lit lawn with fireworks" },
                  { src: "/assets/img/gallery/haldi/haldi6.webp", alt: "A yellow drape swing with hills behind" },
                  { src: "/assets/img/gallery/sangeet/sangeet4.webp", alt: "A couple on a sofa under fairy lights" },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Follow along" title="More frames on our channels" />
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
                <span className="tbw-eyebrow">Plan yours</span>
                <h2 className="tbw-h2">Let us plan your shoot and your wedding</h2>
                <p>
                  Share your dates and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we would like to plan a pre-wedding photoshoot and our wedding at Touchwood Bliss. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Browse the <a href="/gallery">photo gallery</a> for more inspiration.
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
              <SectionTitle eyebrow="Good to know" title="Pre-wedding shoots: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Beautiful backdrops are waiting."
                text="Share your dates with the Touchwood Bliss team and start planning your shoot and wedding."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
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
