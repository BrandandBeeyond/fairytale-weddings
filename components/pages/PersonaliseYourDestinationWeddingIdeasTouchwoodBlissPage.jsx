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
import "@/components/blog/blog-polaroid.css";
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

const SLUG = "personalise-your-destination-wedding-ideas-touchwood-bliss";
const TITLE = "Personalise Your Destination Wedding: Ideas That Feel Like You";
const DESC =
  "Personalised destination wedding ideas near Mumbai: your story, vows, playlist, notes and small details that make the day yours, at Touchwood Bliss.";

const FAQS = [
  {
    q: "What does a personalised wedding mean?",
    a: "It means adding details that tell your story, like your own vows, favourite songs, notes to guests and family photos, instead of copying a standard setup.",
  },
  {
    q: "Will personalisation make the wedding expensive?",
    a: "Not always. Many ideas, like handwritten notes, a playlist or a photo wall, are simple and low-cost.",
  },
  {
    q: "How early should I plan personal details?",
    a: "A few months before the wedding, so printing, notes and music can be prepared without a rush.",
  },
  {
    q: "Can I plan these with the Touchwood Bliss team?",
    a: "Yes. Share your ideas with the team in advance and they can help plan where and when to add them.",
  },
  {
    q: "Can elders be part of the personal touches?",
    a: "Yes. A blessing moment, a family song or a photo from the past can include everyone.",
  },
  {
    q: "Where can I put a photo wall?",
    a: "A welcome area, a passage or near the reception stage works. Share the idea and the team can suggest a spot.",
  },
  {
    q: "Is the food pure vegetarian?",
    a: "Yes. The resort kitchen is pure vegetarian, and Jain menus can be planned for specific functions.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function PersonaliseYourDestinationWeddingIdeasTouchwoodBlissPage() {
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
              image="/assets/img/gallery/barat_swagat/baarat7.webp"
              datePublished="2027-01-01T17:30:00+05:30"
              keywords={["personalised wedding ideas", "unique wedding ideas", "destination wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/barat_swagat/baarat7.webp"
              alt="A couple in festive outfits with the Igatpuri hills behind"
              kicker="Make it yours"
              title="Personalise Your Destination Wedding: Ideas That Feel Like You"
              meta={["Touchwood Bliss Weddings", "5 min read", "1 Jan 2027"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 6, label: "Big ideas to make it personal" },
                { value: 4, label: "Small notes guests remember" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Pick two or three personal touches instead of many: your story, your vows, your music or a family
                  photo wall. At Touchwood Bliss in Igatpuri, the team can help you plan where and when to add them
                  across your functions.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The weddings people remember are the ones that feel like the couple. Small personal details do
                  more than expensive decor.
                </p>
                <p>
                  Here are simple ideas to <strong>personalise your destination wedding</strong> near Mumbai.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Big ideas" title="Six ways to make it yours" />
              <div className="tbw-pol">
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/barat_swagat/baarat7.webp" alt="A couple in festive outfits with the Igatpuri hills behind" loading="lazy" />
                  <span>Welcome</span>
                  <h3>Tell your story</h3>
                  <p>A welcome board with how you met, and a few photos of you two over the years.</p>
                </div>
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/wedding/wedding11.webp" alt="A couple on a flower rangoli aisle with family" loading="lazy" />
                  <span>Ceremony</span>
                  <h3>Say your own vows</h3>
                  <p>Add a few lines in your own words after the rituals, for the family to hear.</p>
                </div>
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/sangeet/sangeet6.webp" alt="A couple posing by the pool with hills behind" loading="lazy" />
                  <span>Photos</span>
                  <h3>A family photo wall</h3>
                  <p>Old family photos and your own, framed in one corner of the venue.</p>
                </div>
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec9.webp" alt="A couple under lotus pillars with a petal shower at night" loading="lazy" />
                  <span>Music</span>
                  <h3>Your own playlist</h3>
                  <p>Songs that mean something to you and your families, mixed with the dance hits.</p>
                </div>
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/wedding/wedding10.webp" alt="A couple in a petal shower under a floral mandap" loading="lazy" />
                  <span>Moments</span>
                  <h3>A special entry</h3>
                  <p>Pick a song, a petal shower or a family walk-in that feels like you.</p>
                </div>
                <div className="tbw-po tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec10.webp" alt="A couple under a pastel floral mandap with mountain views" loading="lazy" />
                  <span>Colours</span>
                  <h3>Your colour story</h3>
                  <p>Choose two or three colours that you love and repeat them across functions.</p>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Little touches" title="Four notes guests will remember" />
              <div className="tbw-notes tbw-reveal"><div className="tbw-note"><b>Room notes</b>A handwritten note from the couple in every guest room.</div><div className="tbw-note"><b>Signature mocktail</b>A favourite drink with a fun name for the evening.</div><div className="tbw-note"><b>Memory corner</b>A small table for loved ones who could not come.</div><div className="tbw-note"><b>Thank-you cards</b>A short message at each dinner table.</div></div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Have a personal idea in mind?</h3>
                    <p>Share it with us and we will help plan where it fits.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we want to personalise our wedding and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Share my idea on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat9.webp"
              alt="A couple celebrating under a floral mandap with colour smoke"
              eyebrow="Choose less"
              title="Two or three touches are enough"
              caption="Keep it simple"
              flip
            >
              <p>
                A wedding packed with ideas can feel busy. Choose two or three that matter most and do them
                well. Guests will remember those.
              </p>
              <p>
                <strong>Tip:</strong> ask a close friend to help carry out the small details on the day.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it work" title="Personalising: do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Start with what you both love.",
                    "Include elders in one moment.",
                    "Plan printing and notes early.",
                    "Share ideas with the venue team.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Adding too many ideas at once.",
                    "Copying something that is not you.",
                    "Leaving details for the last week.",
                    "Long speeches that slow the evening.",
                  ],
                }}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Weddings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/wedding/wedding11.webp", alt: "A couple on a flower rangoli aisle with family" },
                  { src: "/assets/img/gallery/barat_swagat/baarat8.webp", alt: "A bride in a red lehenga walking towards the groom" },
                  { src: "/assets/img/gallery/reception/rec10.webp", alt: "A couple under a pastel floral mandap" },
                  { src: "/assets/img/gallery/barat_swagat/baarat9.webp", alt: "A couple under a floral mandap with colour smoke" },
                  { src: "/assets/img/gallery/reception/rec9.webp", alt: "A couple under lotus pillars at night" },
                  { src: "/assets/img/gallery/sangeet/sangeet6.webp", alt: "A couple posing by the pool" },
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
                <h2 className="tbw-h2">Make your wedding yours at Touchwood Bliss</h2>
                <p>
                  Share your date, ideas and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we want to personalise our wedding and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Personalised weddings: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Your story deserves a wedding that feels like you."
                text="Share your date with the Touchwood Bliss team and start planning today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/wedding-reception-ideas-destination-wedding-near-mumbai-touchwood-bliss", title: "Wedding reception ideas", image: "/assets/img/gallery/reception/rec4.webp" },
                  { href: "/wedding-entry-ideas-bride-groom-entry-touchwood-bliss", title: "Bride and groom entry ideas", image: "/assets/img/gallery/wedding/wedding2.webp" },
                  { href: "/intimate-destination-wedding-near-mumbai-touchwood-bliss", title: "Intimate destination weddings", image: "/assets/img/gallery/wedding/wedding7.webp" },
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
