import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
import "@/components/blog/blog-rush.css";
import "@/components/blog/blog-watch.css";
import "@/components/blog/blog-trip.css";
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

const SLUG = "classic-vs-crafted-vs-heart-crafted-weddings-touchwood-bliss";
const TITLE = "Classic, Crafted or Heart Crafted? Choose Your Wedding Style at Touchwood Bliss";
const DESC =
  "Not sure which wedding style suits you? Compare Classic, Crafted and Heart Crafted weddings at Touchwood Bliss, Igatpuri, function by function.";

const FAQS = [
  {
    q: "What is the difference between Classic, Crafted and Heart Crafted weddings?",
    a: "Classic focuses on tradition and rituals, Crafted is a personal, tailored style built around your story, and Heart Crafted is an emotion-led style with pastel charm and soulful details. All three are hosted at Touchwood Bliss in Igatpuri.",
  },
  {
    q: "Which wedding style should I choose?",
    a: "Choose Classic if tradition and family rituals matter most, Crafted if you want something personal and custom, and Heart Crafted if you want a soft, emotional and elegant look. The team can help you decide.",
  },
  {
    q: "Can I mix styles across functions?",
    a: "Many couples like different moods for different functions. Share your ideas with the team and they will guide you on what works together.",
  },
  {
    q: "Can all functions be hosted at one resort?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms for guests.",
  },
  {
    q: "Do you offer pure veg and Jain menus?",
    a: "Yes. Touchwood Bliss is a pure vegetarian resort, and Jain menus can be planned function by function.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
  {
    q: "How do I get details of each style?",
    a: "Contact the team through WhatsApp or the contact page, share your dates and ideas, and they will explain what each style offers for your plan.",
  },
  {
    q: "Can I visit before choosing?",
    a: "Yes. Arrange a visit through WhatsApp or the contact page to see the venues and discuss your style in person.",
  },
];

export default function ClassicCraftedHeartCraftedWeddingsTouchwoodBlissPage() {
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
              image="/assets/img/crafted/reception_pinjara2.jpeg"
              datePublished="2026-12-24T12:00:00+05:30"
              keywords={["Classic wedding Igatpuri", "Crafted wedding", "Heart Crafted wedding", "Touchwood Bliss wedding packages"]}
            />

            <Hero
              image="/assets/img/crafted/reception_pinjara2.jpeg"
              alt="A gold dome stage with a flower aisle on the lawn at night at Touchwood Bliss, Igatpuri"
              kicker="Find your wedding style"
              title="Classic, Crafted or Heart Crafted? Choose Your Wedding Style"
              meta={["Touchwood Bliss Weddings", "5 min read", "24 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 3, label: "Wedding styles to choose from" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Touchwood Bliss offers three wedding styles. Classic is for couples who love tradition and family
                  rituals. Crafted is a personal style built around your story. Heart Crafted is a soulful,
                  pastel and elegant style where every detail is meant to mean something.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Every couple pictures a different wedding. Some dream of mantras and marigolds, some of a day
                  designed around their own story, and some of soft light and quiet elegance.
                </p>
                <p>
                  At Touchwood Bliss in Igatpuri, near Mumbai, weddings come in three styles. Here is how they
                  differ and how to pick the one that feels like you.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Three styles" title="Meet the three styles" />
              <div className="tbw-wrap">
                <div className="tbw-trip">
                  <div className="tbw-pkg tbw-reveal">
                    <div className="tbw-pkg-img">
                      <img src="/assets/img/weddings/classical.jpg" alt="A floral wedding aisle on the lawn with a mandap and hills behind" loading="lazy" />
                      <span className="tbw-pkg-badge">Classic</span>
                    </div>
                    <div className="tbw-pkg-body">
                      <h3>Classic weddings</h3>
                      <p className="tbw-tagline">Honouring age-old traditions, wrapped in gentle personal touches.</p>
                      <p>Tradition comes first: the sacred sound of mantras, floral fragrance, folded-hand welcomes and traditional music. Simple, soulful and familiar.</p>
                      <ul>
                        <li>Family-first, ritual-led</li>
                        <li>Warm, traditional welcome</li>
                        <li>Simplicity that shines</li>
                      </ul>
                      <a className="tbw-pkg-link" href="/classicweddings">See Classic weddings</a>
                    </div>
                  </div>
                  <div className="tbw-pkg tbw-reveal">
                    <div className="tbw-pkg-img">
                      <img src="/assets/img/weddings/crafted.jpg" alt="A purple and floral mandap on a lawn with hills behind" loading="lazy" />
                      <span className="tbw-pkg-badge">Crafted</span>
                    </div>
                    <div className="tbw-pkg-body">
                      <h3>Crafted weddings</h3>
                      <p className="tbw-tagline">Your story, your style, crafted with care.</p>
                      <p>Personal and tailored: a custom aisle with your favourite flowers, vows at golden hour, rituals designed around your love story. No templates, no formulas.</p>
                      <ul>
                        <li>Custom, story-led</li>
                        <li>Details chosen by you</li>
                        <li>Golden hour moments</li>
                      </ul>
                      <a className="tbw-pkg-link" href="/craftedweddings">See Crafted weddings</a>
                    </div>
                  </div>
                  <div className="tbw-pkg tbw-reveal">
                    <div className="tbw-pkg-img">
                      <img src="/assets/img/heartcrafted/heart_haldi2.jpeg" alt="A pastel flower-lined white aisle with soft pink seating" loading="lazy" />
                      <span className="tbw-pkg-badge">Heart Crafted</span>
                    </div>
                    <div className="tbw-pkg-body">
                      <h3>Heart Crafted weddings</h3>
                      <p className="tbw-tagline">Made with emotion. Designed with soul.</p>
                      <p>Every drape, every light and every petal is placed to mean something. Quiet elegance, pastel charm, photo booth corners and soulful details.</p>
                      <ul>
                        <li>Emotion-led, soulful</li>
                        <li>Pastel and floral charm</li>
                        <li>Quiet elegance</li>
                      </ul>
                      <a className="tbw-pkg-link" href="/heartcraftedweddings">See Heart Crafted weddings</a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Side by side" title="How each style treats every function" />
              <Compare
                head={["Function", "Classic", "Crafted", "Heart Crafted"]}
                rows={[
                  ["Welcome", "Folded hands, welcome drinks and traditional music.", "Warmth, music and refreshing drinks, welcomed like family.", "Soulful music, fragrant flowers and warm smiles."],
                  ["Haldi", "Vibrant, playful and just like home.", "Messy, emotional and full of joy.", "Sunlit corners, earthy tones and blooming marigolds."],
                  ["Sangeet", "Lights, dhols and a stage for family bonds.", "A night where your story is told through rhythm.", "Shimmering stages and fairy-lit lawns."],
                  ["Entry", "A walk to the mandap with music and cheer.", "A royal procession or a soft, soulful walk.", "Dreamy landscapes and meaningful accents."],
                  ["Reception", "Families blend under fairy lights.", "A peaceful, heartfelt evening of blessings.", "Soft lights, delicate blooms and serene elegance."],
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Still deciding?</h3>
                    <p>Tell the team about your family and your dream day and they will suggest a style.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am trying to choose between the Classic, Crafted and Heart Crafted wedding styles at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Talk to the team</a>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="How we work" title="From first chat to your big day" />
              <div className="tbw-wrap">
                <div className="tbw-stpr">
                <div className="tbw-stp tbw-reveal" data-n="1">
                  <h3>We listen</h3>
                  <p>Your style starts with your story, your family and what matters to you.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="2">
                  <h3>We suggest</h3>
                  <p>The team shares ideas and a style that fits your dates and guest count.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="3">
                  <h3>We craft</h3>
                  <p>Décor, music and details come together function by function.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="4">
                  <h3>You celebrate</h3>
                  <p>With one team and one resort, you enjoy every moment.</p>
                </div>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Styles in real life" />
              <Marquee
                images={[
                  { src: "/assets/img/classic/grand-entry1.jpeg", alt: "A couple making a grand entry with sparklers at night" },
                  { src: "/assets/img/crafted/crafted_sangeet3.jpeg", alt: "A couple seated in front of a floral round arch at a sangeet" },
                  { src: "/assets/img/classic/haldi_madap.jpeg", alt: "An aerial view of a yellow haldi mandap on the resort grounds" },
                  { src: "/assets/img/crafted/ladkiwale.jpeg", alt: "A welcome sign held by the resort team at the entrance" },
                  { src: "/assets/img/heartcrafted/heart_swagat_2.jpeg", alt: "A floral and drape arch on a garden path" },
                  { src: "/assets/img/gallery/wedding/wedding7.webp", alt: "A newly married couple celebrating under a purple canopy" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Follow along" title="See each style on our channels" />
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
                <h2 className="tbw-h2">Tell us which style feels like you</h2>
                <p>
                  Share your dates, guest count and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am trying to choose between the Classic, Crafted and Heart Crafted wedding styles at Touchwood Bliss. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Browse the <a href="/gallery">photo gallery</a> for more.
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
              <SectionTitle eyebrow="Good to know" title="Wedding styles: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Found your style? Let us bring it to life."
                text="Share your dates with the Touchwood Bliss team and start planning the wedding you have imagined."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/smart-budget-destination-wedding-near-mumbai-touchwood-bliss", title: "Plan a destination wedding on a budget", image: "/assets/img/about_banner.jpeg" },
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
