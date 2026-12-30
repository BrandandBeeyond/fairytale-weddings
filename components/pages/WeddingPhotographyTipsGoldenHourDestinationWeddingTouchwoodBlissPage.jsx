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
import "@/components/blog/blog-lens.css";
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

const SLUG = "wedding-photography-tips-golden-hour-destination-wedding-touchwood-bliss";
const TITLE = "Wedding Photography Tips: Best Light and Shots at a Destination Wedding";
const DESC =
  "Wedding photography tips for a destination wedding near Mumbai: morning, golden hour and night light, must-have shots and timings at Touchwood Bliss.";

const FAQS = [
  {
    q: "What is the best time of day for wedding photos?",
    a: "Early morning and the hour before sunset give soft, warm light. Plan couple portraits and family photos in these slots where possible.",
  },
  {
    q: "Can we plan portraits around the resort?",
    a: "Yes. Lawns, poolside areas and garden spots are available, and you can plan a short portrait session between functions.",
  },
  {
    q: "How do I plan photos for an evening function?",
    a: "Ask your photographer to test the lighting before the event and share the stage, entry and dance floor timings.",
  },
  {
    q: "Should we make a shot list?",
    a: "Yes. A short list of family groups and key moments helps the photographer cover everything without long waits.",
  },
  {
    q: "How long should a couple portrait session be?",
    a: "Around 30 to 45 minutes is usually enough if the locations are planned and nearby.",
  },
  {
    q: "Can I bring my own photographer?",
    a: "Share your photographer's details with the Touchwood Bliss team early so access, timings and setups can be planned together.",
  },
  {
    q: "What if it rains on the wedding day?",
    a: "Plan a covered back-up for portraits and keep spare time in the schedule. Igatpuri weather can change quickly.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function WeddingPhotographyTipsGoldenHourDestinationWeddingTouchwoodBlissPage() {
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
              image="/assets/img/gallery/barat_swagat/baarat8.webp"
              datePublished="2026-12-30T13:00:00+05:30"
              keywords={["wedding photography tips", "golden hour wedding photos", "destination wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/barat_swagat/baarat8.webp"
              alt="A bride in a red lehenga walking towards the groom in warm light"
              kicker="Light and lens"
              title="Wedding Photography Tips: Best Light and Shots at a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "6 min read", "30 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, label: "Kinds of light in a wedding day" },
                { value: 9, label: "Must-have shots to plan" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Plan portraits for early morning and the hour before sunset, keep rituals under covered
                  mandaps in strong daylight, and give the photographer a short shot list. At Touchwood Bliss
                  in Igatpuri, lawns, poolside spots and hill views give you plenty of backdrops in one place.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Wedding photos last longer than the flowers. A little planning around light and timing makes a
                  big difference.
                </p>
                <p>
                  Here are practical <strong>wedding photography tips</strong> for a destination wedding near
                  Mumbai.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Know the light" title="Four kinds of light in one wedding day" />
              <div className="tbw-light">
                <div className="tbw-lt tbw-reveal">
                  <img src="/assets/img/gallery/sangeet/sangeet6.webp" alt="A couple posing by the pool in soft morning light with hills behind" loading="lazy" />
                  <div className="tbw-lt-body"><b>Early</b><h3>Soft morning</h3><p>Gentle, even light. Best for relaxed couple portraits and getting-ready details.</p></div>
                </div>
                <div className="tbw-lt tbw-reveal">
                  <img src="/assets/img/gallery/wedding/wedding11.webp" alt="A couple walking down a flower aisle under a white canopy in bright daylight" loading="lazy" />
                  <div className="tbw-lt-body"><b>Daytime</b><h3>Bright midday</h3><p>Strong light. Use covered mandaps and canopies for rituals and family groups.</p></div>
                </div>
                <div className="tbw-lt tbw-reveal">
                  <img src="/assets/img/gallery/barat_swagat/baarat7.webp" alt="A couple standing with the Igatpuri hills behind in warm light" loading="lazy" />
                  <div className="tbw-lt-body"><b>Golden</b><h3>Golden hour</h3><p>The hour before sunset. Warm, glowing light for the best portraits of the day.</p></div>
                </div>
                <div className="tbw-lt tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec9.webp" alt="A couple under lotus pillars with a petal shower at night" loading="lazy" />
                  <div className="tbw-lt-body"><b>Night</b><h3>Lights and petals</h3><p>Stage lights, fairy lights and a petal shower make dramatic night photos.</p></div>
                </div>
              </div>
              <div className="tbw-sunbar" />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Shot list" title="Nine shots to plan" />
              <div className="tbw-shots">
                <div className="tbw-shot tbw-reveal"><h4>Mandap wide shot</h4><p>The full decor with the couple and the hills.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Rings and details</h4><p>Close-ups of rings, mehendi and jewellery.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Family groups</h4><p>Each side of the family, planned in a list.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Varmala moment</h4><p>The garland exchange, with guests around.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Entry shot</h4><p>The bride or couple entry with music and lights.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Petal shower</h4><p>A moment of petals or colour smoke at the right time.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Candid laughter</h4><p>Friends and cousins enjoying the function.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Couple portraits</h4><p>A short session in the best light.</p></div>
                <div className="tbw-shot tbw-reveal"><h4>Night stage</h4><p>The reception stage with lights and the dance floor.</p></div>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Planning your photo timings?</h3>
                    <p>Share your date and function list and we will help plan the schedule.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a wedding and want to know about photo locations and timings at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Plan my timings on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/wedding/wedding10.webp"
              alt="A couple sharing a moment in a petal shower under a floral mandap"
              eyebrow="Moments"
              title="Plan the big moments with your photographer"
              caption="A petal shower"
              flip
            >
              <p>
                Tell your photographer when the varmala, the petal shower and the entry will happen. A one-minute
                chat on timings saves many missed shots.
              </p>
              <p>
                <strong>Tip:</strong> keep a family member as a helper to call out the groups.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it work" title="Photo planning: do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Visit the spots with your photographer.",
                    "Share a short list of family groups.",
                    "Keep portraits for soft light.",
                    "Allow a back-up slot for rain.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Portraits in harsh midday sun.",
                    "Very long group photo sessions.",
                    "Changing the schedule without telling the photographer.",
                    "Packing the day with no gaps.",
                  ],
                }}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Frames from Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/reception/rec10.webp", alt: "A couple under a pastel floral mandap with mountain views" },
                  { src: "/assets/img/gallery/barat_swagat/baarat9.webp", alt: "A couple celebrating under a floral mandap with colour smoke" },
                  { src: "/assets/img/gallery/wedding/wedding11.webp", alt: "A couple on a flower rangoli aisle with family" },
                  { src: "/assets/img/gallery/barat_swagat/baarat8.webp", alt: "A bride in a red lehenga walking towards the groom" },
                  { src: "/assets/img/gallery/wedding/wedding10.webp", alt: "A couple in a petal shower" },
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
                <span className="tbw-eyebrow">Plan your wedding</span>
                <h2 className="tbw-h2">Capture your day at Touchwood Bliss</h2>
                <p>
                  Share your date, guest count and photo ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning a wedding and want to know about photo locations and timings at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Wedding photography: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Plan a wedding that looks as good as it feels."
                text="Share your date with the Touchwood Bliss team and start planning today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/pre-wedding-photoshoot-locations-igatpuri-touchwood-bliss", title: "Pre-wedding shoot locations", image: "/assets/img/gallery/wedding/wedding9.webp" },
                  { href: "/watch-real-weddings-at-touchwood-bliss-igatpuri-video-photos", title: "Watch real weddings", image: "/assets/img/gallery/reception/rec6.webp" },
                  { href: "/wedding-entry-ideas-bride-groom-entry-touchwood-bliss", title: "Bride and groom entry ideas", image: "/assets/img/gallery/wedding/wedding2.webp" },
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
