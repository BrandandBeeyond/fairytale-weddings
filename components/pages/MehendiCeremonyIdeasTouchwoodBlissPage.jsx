import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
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

const SLUG = "mehendi-ceremony-ideas-destination-wedding-touchwood-bliss";
const TITLE = "12 Mehendi Ceremony Ideas for a Destination Wedding at Touchwood Bliss";
const DESC =
  "12 mehendi ceremony ideas: lounge corners, colour themes, props, favours and a sample schedule for a destination wedding at Touchwood Bliss, Igatpuri.";

const FAQS = [
  {
    q: "What are the best mehendi ceremony ideas for a destination wedding?",
    a: "Popular ideas include a lounge corner with bright cushions, colour-themed outfits, live mehendi artists, folk music, snack counters, playful photo props and an open lawn or poolside setting.",
  },
  {
    q: "Can the mehendi be held at Touchwood Bliss?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with themed décor for each function.",
  },
  {
    q: "How long should a mehendi ceremony last?",
    a: "Most mehendi events run three to four hours, giving the artists time to work while guests enjoy music, food and photos.",
  },
  {
    q: "Day or evening mehendi?",
    a: "A daytime mehendi in soft light is great for photos and a relaxed mood. An evening mehendi with fairy lights suits a livelier party. Many couples choose the late afternoon.",
  },
  {
    q: "Can we plan a covered backup for the mehendi?",
    a: "Yes. The resort has open lawns, a poolside area and banquet spaces, so a covered plan can be arranged. Share your dates with the team to plan it.",
  },
  {
    q: "Is food available at the mehendi function?",
    a: "Yes. Touchwood Bliss has in-house catering with a pure vegetarian kitchen, and Jain options can be planned on request.",
  },
  {
    q: "Are the idea photos from Touchwood Bliss weddings?",
    a: "Some images in this guide are inspiration photos. Final setups depend on your date, guest count and the team's plan, so discuss your ideas with them.",
  },
  {
    q: "How do I plan a mehendi at Touchwood Bliss?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp. The team will guide you on the setup and flow.",
  },
];

export default function MehendiCeremonyIdeasTouchwoodBlissPage() {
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
              image="/assets/img/farmside.jpg"
              datePublished="2026-12-18T11:45:00+05:30"
              keywords={["mehendi ceremony ideas", "mehendi decoration ideas", "destination wedding mehendi", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/farmside.jpg"
              alt="An evening lawn with seating, fairy lights and hills behind at Touchwood Bliss, Igatpuri"
              kicker="Colour, music, mehendi"
              title="12 Mehendi Ceremony Ideas for a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "6 min read", "18 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 12, label: "Mehendi ideas in this guide" },
                { value: 3, suffix: " to 4 hrs", label: "A typical mehendi function" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The mehendi is the calm, colourful afternoon before the big days begin. It is when the bride
                  relaxes, the girls sing and everyone settles into the wedding mood.
                </p>
                <p>
                  <strong>In short:</strong> a good mehendi needs comfortable seating, good music, light snacks
                  and a few photo corners. Here are twelve <strong>mehendi ceremony ideas</strong> for a
                  destination wedding at Touchwood Bliss, from a pastel lounge to playful props.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/heartcrafted/mehndi1.png"
              alt="A pastel pink display wall with shelves and a yellow sofa in a garden"
              eyebrow="Idea one"
              title="A pastel lounge corner"
              caption="Soft pinks and yellows"
            >
              <p>
                A garden lounge with a pastel backdrop, a cosy sofa and fresh flowers gives the bride and her friends a calm place to sit while the artists work.
              </p>
              <p>
                <strong>Best for:</strong> relaxed afternoons and photo-friendly corners.
              </p>
            </Split>

            <Split
              image="/assets/img/heartcrafted/mehndi2.png"
              alt="A pink velvet sofa in front of a colourful jaali screen with flowers and palm leaves"
              eyebrow="Idea two"
              title="A colourful jaali and a pink sofa"
              caption="Bold, festive colour"
              flip
            >
              <p>
                Bright jaali screens, a velvet sofa and lots of blooms bring a festive Rajasthani feel to the mehendi.
              </p>
              <p>
                <strong>Best for:</strong> couples who love colour and a lively mood.
              </p>
            </Split>

            <Split
              image="/assets/img/heartcrafted/mehndi3.jpeg"
              alt="A green garden lounge with sofas, a table and palm-leaf backdrop"
              eyebrow="Idea three"
              title="A green garden lounge"
              caption="Calm and leafy"
            >
              <p>
                Soft green seating under a light canopy with palms and plants suits a quiet, elegant mehendi that feels close to nature.
              </p>
              <p>
                <strong>Best for:</strong> small, intimate gatherings.
              </p>
            </Split>

            <Split
              image="/assets/img/heartcrafted/photo_shoot3.jpeg"
              alt="A yellow scooter with colourful jaali screens and flowers set up as a photo prop"
              eyebrow="Idea four"
              title="Playful props for photos"
              caption="A little fun for the camera"
              flip
            >
              <p>
                A vintage scooter, colourful screens and flowers make a fun photo spot that cousins and friends will queue for.
              </p>
              <p>
                <strong>Best for:</strong> a young, playful crowd.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/ladkiwale2.jpeg"
              alt="A plate of pink mehendi cone favours held by a guest"
              eyebrow="Idea five"
              title="Mehendi cone favours for guests"
              caption="A small, thoughtful touch"
            >
              <p>
                Hand out mehendi cones or small favour plates as guests arrive. It is a simple way to start the celebration.
              </p>
              <p>
                <strong>Best for:</strong> every guest, with no big setup needed.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="More ideas" title="Seven more ideas to discuss" />
              <Cards
                items={[
                  { title: "6. Live mehendi artists", text: "Several artists at once keep the queue short, so everyone gets a design." },
                  { title: "7. Folk music and dhol", text: "A soft live set or dhol-led music keeps the mood happy." },
                  { title: "8. A bride's lounge", text: "A comfortable seat with cushions and snacks nearby while the design dries." },
                  { title: "9. Chaat and chai counters", text: "Light snacks and warm drinks suit an afternoon function." },
                  { title: "10. Colour-coded outfits", text: "Ask guests to wear greens and yellows for bright, matching photos." },
                  { title: "11. A dance break", text: "Short performances by family make the mehendi a joyful event." },
                  { title: "12. A poolside or lawn setting", text: "Open air and mountain views make any mehendi look special." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> the photos for ideas 1 to 4 are inspiration, shared to help you
                  picture the look. Your setup will depend on your date, guest count and the team's plan.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Colourful celebrations at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/haldi/haldi6.webp", alt: "A yellow drape swing with marigold garlands and hills behind" },
                  { src: "/assets/img/gallery/haldi/haldi7.webp", alt: "A haldi welcome board among sunflowers and plants" },
                  { src: "/assets/img/gallery/haldi/haldibride.webp", alt: "A bride in a haldi ceremony outfit" },
                  { src: "/assets/img/crafted/crafted_entry2.jpeg", alt: "A couple making a fun entry on a bike" },
                  { src: "/assets/img/gallery/haldi/haldi1.webp", alt: "A groom in yellow surrounded by marigold flowers" },
                  { src: "/assets/img/heartcrafted/heart_haldi3.jpeg", alt: "A colourful flower aisle with white chairs" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Choose the mood" title="Day mehendi or evening mehendi?" />
              <Compare
                head={["Option", "Best for", "Keep in mind"]}
                rows={[
                  ["Late afternoon", "Soft light and relaxed photos.", "Plan shade and cold drinks."],
                  ["Evening", "Fairy lights and a livelier mood.", "Plan lighting and a warm lounge."],
                  ["All-day lounge", "Large families who come and go.", "Plan food stations through the day."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Run of show" title="A sample mehendi afternoon" />
              <Timeline
                items={[
                  { time: "Arrival", title: "Welcome drinks and favours", text: "Guests arrive, pick up cones or favours and settle into the lounge." },
                  { time: "First hour", title: "Artists begin", text: "The bride and close family sit with the mehendi artists while music plays." },
                  { time: "Middle", title: "Snacks, songs and games", text: "Chaat counters, folk songs and short family performances." },
                  { time: "Golden hour", title: "Photos with the bride", text: "Use the lounge and props for relaxed, colourful photos." },
                  { time: "Close", title: "Dinner or a break", text: "Guests relax, rest in their rooms or move to the next function." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Lively party or quiet afternoon?" />
              <Duo
                left={{
                  title: "Go lively if…",
                  points: [
                    "You have a big, energetic guest list",
                    "You love music, dhol and dancing",
                    "You want bright props and photo corners",
                  ],
                }}
                right={{
                  title: "Go quiet if…",
                  points: [
                    "You prefer an intimate afternoon",
                    "You love soft colours and a leafy lounge",
                    "You want time to chat and relax",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan your mehendi</span>
                <h2 className="tbw-h2">Tell us your mehendi vision</h2>
                <p>
                  Send your dates and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to discuss mehendi ceremony ideas and setups. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> for more inspiration.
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
              <SectionTitle eyebrow="Good to know" title="Mehendi ceremony ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready for a mehendi your guests will love?"
                text="Share your dates and ideas with the Touchwood Bliss team and plan every function in one beautiful place."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/haldi-ceremony-ideas-destination-wedding-touchwood-bliss", title: "Haldi ceremony ideas for a destination wedding", image: "/assets/img/gallery/haldi/haldi10.webp" },
                  { href: "/sangeet-night-ideas-destination-wedding-touchwood-bliss", title: "14 sangeet night ideas", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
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
