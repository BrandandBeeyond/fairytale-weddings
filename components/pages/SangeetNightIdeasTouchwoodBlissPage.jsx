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

const SLUG = "sangeet-night-ideas-destination-wedding-touchwood-bliss";
const TITLE = "14 Sangeet Night Ideas for a Destination Wedding at Touchwood Bliss";
const DESC =
  "14 sangeet night ideas: stage themes, dance floors, cold fireworks, mocktail bars and planning tips, at Touchwood Bliss resort in Igatpuri near Mumbai.";

const FAQS = [
  {
    q: "What are the best sangeet night ideas for a destination wedding?",
    a: "Popular ideas include a themed stage with lights and flowers, a large open dance floor, a chandelier or fairy-light canopy, cold fireworks for the couple's entry, a mocktail bar and a lounge corner for elders. An outdoor lawn with mountain views makes all of these look even better.",
  },
  {
    q: "How long should a sangeet last?",
    a: "Most sangeets run for three to four hours, with a mix of performances, couple moments, dinner and open dancing. Keep performances short and mix up the styles so energy stays high.",
  },
  {
    q: "DJ or live band for the sangeet?",
    a: "Both work. A DJ is great for open dancing, and a live band adds energy for specific moments. Many couples use a band for the first part of the night and a DJ for the dance floor.",
  },
  {
    q: "Can we hold the sangeet outdoors?",
    a: "Yes. Touchwood Bliss has open lawns, a poolside area and banquet spaces, so you can plan an outdoor sangeet with mountain views, with a covered backup for the monsoon or an unexpected shower.",
  },
  {
    q: "Is it possible to host haldi, mehendi, sangeet and the wedding at one place?",
    a: "Yes. All four functions can be hosted at Touchwood Bliss, with in-house catering, rooms and suites for guests and themed décor for each function.",
  },
  {
    q: "What food should we serve at a sangeet?",
    a: "Crisp starters, live counters, mocktails and a few dessert corners work well. Touchwood Bliss has a pure veg kitchen with Jain options on request, so the whole family can eat together.",
  },
  {
    q: "How do we keep elders comfortable at a late-night sangeet?",
    a: "Set up a lounge area with comfortable seating near the stage, offer warm drinks and snacks, and keep the opening performances earlier in the evening. Rooms on site let elders rest when they wish.",
  },
  {
    q: "How do I plan a sangeet at Touchwood Bliss?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp. The team will guide you on the stage, lighting, sound and flow for the night.",
  },
];

export default function SangeetNightIdeasTouchwoodBlissPage() {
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
              image="/assets/img/gallery/sangeet/sangeet3.webp"
              datePublished="2026-12-16T13:45:00+05:30"
              keywords={["sangeet night ideas", "sangeet decoration ideas", "outdoor sangeet", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/sangeet/sangeet3.webp"
              alt="A couple dancing under chandeliers and fairy lights at a sangeet at Touchwood Bliss, Igatpuri"
              kicker="Music, lights, family"
              title="14 Sangeet Night Ideas for a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "7 min read", "16 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 14, label: "Sangeet ideas in this guide" },
                { value: 5, label: "Seen at Touchwood Bliss sangeets" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  If the wedding is the ceremony, the sangeet is the party. It is the night when both families
                  dance, the cousins finally perform and the aunties are suddenly on stage.
                </p>
                <p>
                  <strong>In short:</strong> a great sangeet has a beautiful stage, a big dance floor and a
                  flow that never lets the energy drop. Here are fourteen{" "}
                  <strong>sangeet night ideas</strong> for a destination wedding, with five that have been part
                  of sangeets at Touchwood Bliss and nine more to discuss with the team.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/sangeet/sangeet2.webp"
              alt="A big sangeet dance floor under palm-leaf décor and blue lights"
              eyebrow="Idea one"
              title="A giant dance floor under palm leaves"
              caption="Space for everyone to dance"
            >
              <p>
                A wide dance floor with a canopy of green leaves and blue stage lights makes the whole lawn
                feel like a festival. There is room for choreographed acts and for everyone to join in later.
              </p>
              <p>
                <strong>Best for:</strong> large guest lists and family performances.
              </p>
            </Split>

            <Split
              image="/assets/img/gallery/sangeet/sangeet4.webp"
              alt="A couple seated on a sofa under a pampas-grass arch at a sangeet"
              eyebrow="Idea two"
              title="A pampas-grass arch and a cosy sofa"
              caption="A soft, boho corner"
              flip
            >
              <p>
                A soft arch of pampas grass, warm fairy lights and a plush sofa create a calm spot for the
                couple to sit, watch the performances and take photos between acts.
              </p>
              <p>
                <strong>Best for:</strong> a modern, relaxed sangeet with a boho feel.
              </p>
            </Split>

            <Split
              image="/assets/img/gallery/sangeet/sangeet5.webp"
              alt="A couple making an entrance through cold fireworks and mist at a sangeet"
              eyebrow="Idea three"
              title="Cold fireworks for the couple's entry"
              caption="Sparks and mist"
            >
              <p>
                Open the night with fountains of sparks and soft mist, and the sangeet starts with a cheer.
                It is one of the most photographed moments of the evening.
              </p>
              <p>
                <strong>Best for:</strong> the couple's grand entry. Plan it with the venue team for safe
                distances and timing.
              </p>
            </Split>

            <Split
              image="/assets/img/heartcrafted/heart_sangeet3.jpeg"
              alt="A couple on a glowing heart-shaped stage at a sangeet"
              eyebrow="Idea four"
              title="A glowing heart-shaped stage"
              caption="A stage full of light"
              flip
            >
              <p>
                An LED heart backdrop with sparkling lights is romantic, bold and perfect for the couple's
                dance. It photographs beautifully at night and suits modern, high-energy sangeets.
              </p>
              <p>
                <strong>Best for:</strong> the couple's performance and the main stage moment.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/crafted_sangeet3.jpeg"
              alt="A couple seated on a green sofa under a lit floral arch at a sangeet"
              eyebrow="Idea five"
              title="A lit floral arch with a colour wash"
              caption="Colour, lights and flowers"
            >
              <p>
                A floral arch washed in coloured light turns a simple seating area into a showpiece. Change
                the colour through the night to match the mood of each act.
              </p>
              <p>
                <strong>Best for:</strong> couples who love bold colours and a theatrical look.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="More ideas" title="Nine more ideas to discuss" />
              <Cards
                items={[
                  { title: "6. Chandelier canopy", text: "A ceiling of chandeliers and fairy lights gives the lawn a ballroom glow." },
                  { title: "7. Mocktail bar", text: "A colourful mocktail bar keeps everyone refreshed and the party fun." },
                  { title: "8. Live band set", text: "A short live set mid-evening adds energy before the DJ takes over." },
                  { title: "9. Surprise performance", text: "A flash mob from friends or cousins is always a crowd favourite." },
                  { title: "10. Couple's story video", text: "A short video of the couple's journey on a big screen sets a warm tone." },
                  { title: "11. Photo corner", text: "A flower wall or neon frame for guests to take quick photos." },
                  { title: "12. Elders' lounge", text: "Comfortable seating near the stage for grandparents and relatives." },
                  { title: "13. Live food counters", text: "Fresh counters keep guests moving between dancing and eating." },
                  { title: "14. A late-night chai or coffee stall", text: "A warm drink stall near the end gives the night a cosy finish." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> ideas 1 to 5 have been part of sangeet celebrations at the
                  resort. Ideas 6 to 14 are suggestions to discuss with the team, who will tell you what can
                  be arranged for your date and guest count.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Sangeet nights at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/sangeet/sangeet1.webp", alt: "A bright dance floor with a canopy of leaves and a performer" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "A couple walking down a lit aisle under fairy lights" },
                  { src: "/assets/img/gallery/reception/rec6.webp", alt: "A heart-shaped floral installation lit at night" },
                  { src: "/assets/img/gallery/reception/rec8.webp", alt: "Couple on a swan-themed sofa under a floral arch" },
                  { src: "/assets/img/gallery/reception/rec2.webp", alt: "Family watching the couple on a chandelier-lit stage" },
                  { src: "/assets/img/crafted/reception_pinjara.jpeg", alt: "A fairy-lit lawn with a dome stage at night" },
                  { src: "/assets/img/gallery/reception/rec4.webp", alt: "A fairy-lit lawn with a long aisle and tables" },
                  { src: "/assets/img/classic/sangeet2.jpeg", alt: "A fairy-lit sangeet lawn at dusk with mountains behind" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Pick your sound" title="DJ, live band or both?" />
              <Compare
                head={["Option", "Best for", "Keep in mind"]}
                rows={[
                  ["DJ", "Open dance floor and mixed playlists.", "Share your song list and no-play list in advance."],
                  ["Live band", "Special moments and a concert feel.", "Plan breaks so the music never stops."],
                  ["Band plus DJ", "The best of both through the night.", "Agree the handover time and the sound check."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Run of show" title="A sample sangeet night" />
              <Timeline
                items={[
                  { time: "Early evening", title: "Arrival and mocktails", text: "Guests arrive, settle in and enjoy drinks and starters." },
                  { time: "Opening", title: "The couple's entry", text: "A grand entry with lights and music starts the night." },
                  { time: "Performances", title: "Family and friends on stage", text: "Short acts from both families, mixed with fun moments." },
                  { time: "Dinner", title: "A break for the feast", text: "Guests eat while light music plays." },
                  { time: "Late night", title: "Open dance floor", text: "The DJ takes over, everyone dances and the party peaks." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Big party or cosy lounge sangeet?" />
              <Duo
                left={{
                  title: "Go big if…",
                  points: [
                    "Your guest list is large and lively",
                    "You love performances and a big dance floor",
                    "You want fireworks and a grand entry",
                  ],
                }}
                right={{
                  title: "Go cosy if…",
                  points: [
                    "You prefer a relaxed, intimate evening",
                    "You like lounge seating and live music",
                    "You want time to chat with guests",
                    "You love soft lighting and a boho look",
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
                <span className="tbw-eyebrow">Plan your sangeet</span>
                <h2 className="tbw-h2">Tell us your sangeet vision</h2>
                <p>
                  Send your dates and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to discuss sangeet night ideas and stage options. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See more in the <a href="/gallery">photo gallery</a>.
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
              <SectionTitle eyebrow="Good to know" title="Sangeet night ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready for the best night of the wedding?"
                text="Share your dates and ideas with the Touchwood Bliss team and plan a sangeet your guests will talk about for years."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/winter-wedding-decor-ideas-for-a-magical-celebration", title: "Winter wedding décor ideas for a magical celebration", image: "/assets/img/weddings/winterwedding.jpg" },
                  { href: "/best-mountain-wedding-resort-near-mumbai", title: "Best mountain wedding resort near Mumbai", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/igatpuri-vs-goa-destination-wedding-near-mumbai", title: "Igatpuri vs Goa for a destination wedding", image: "/assets/img/slider4.jpeg" },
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
