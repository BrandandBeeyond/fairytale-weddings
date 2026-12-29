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
import "@/components/blog/blog-night.css";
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

const SLUG = "wedding-reception-ideas-destination-wedding-near-mumbai-touchwood-bliss";
const TITLE = "Wedding Reception Ideas: A Grand Night at a Destination Wedding Near Mumbai";
const DESC =
  "Reception night ideas for a destination wedding near Mumbai: stage, lighting, entry, dinner and dance floor, planned at Touchwood Bliss, Igatpuri.";

const FAQS = [
  {
    q: "What is the best time to start a wedding reception?",
    a: "Most receptions begin at dusk, so the stage lights, fairy lights and photos look their best. Share your timings with the team so dinner and entertainment are planned around them.",
  },
  {
    q: "Can the reception be held outdoors at Touchwood Bliss?",
    a: "Yes. The resort has lawns, poolside areas and covered spaces, so a reception can be planned outdoors with a covered back-up option.",
  },
  {
    q: "Can the reception be on the same night as the wedding?",
    a: "Many couples host the reception the same evening or the day after. The team can help plan a schedule that suits your muhurat and guests.",
  },
  {
    q: "Is the reception menu pure vegetarian?",
    a: "Yes. The resort kitchen is pure vegetarian, and Jain menus can be planned for specific functions.",
  },
  {
    q: "Can we have a stage, dance floor and DJ?",
    a: "Yes. Stage design, dance floor and music can be planned with the team as part of your reception.",
  },
  {
    q: "Where will outstation guests stay?",
    a: "The resort has rooms and suites on site, so guests can enjoy the reception and walk back to their rooms.",
  },
  {
    q: "How do I plan a reception that is not a copy of every other one?",
    a: "Pick one theme or colour story, add one surprise such as a special entry or live performance, and keep the schedule relaxed. The team can share ideas.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function WeddingReceptionIdeasDestinationWeddingNearMumbaiTouchwoodBlissPage() {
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
              image="/assets/img/gallery/reception/rec1.webp"
              datePublished="2026-12-29T12:30:00+05:30"
              keywords={["wedding reception ideas", "reception decor ideas", "destination wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/reception/rec1.webp"
              alt="A couple seated on a heart-shaped stage under fairy lights"
              kicker="Reception night"
              title="Wedding Reception Ideas for a Grand Night Near Mumbai"
              meta={["Touchwood Bliss Weddings", "6 min read", "29 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 5, label: "Moments in a reception evening" },
                { value: 1, label: "Resort for every function" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  A great reception has one clear theme, warm lighting, comfortable seating, a good dinner and a
                  dance floor that stays full. At Touchwood Bliss in Igatpuri, the reception can be planned with
                  the same team as your other functions, with rooms for guests on site.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The reception is the night everyone dresses up for. Families relax, friends dance and the couple
                  finally gets to enjoy the party.
                </p>
                <p>
                  Here are practical <strong>wedding reception ideas</strong> for a destination wedding near Mumbai,
                  from the stage and lighting to dinner and the dance floor.
                </p>
              </div>
            </section>

            <section className="tbw-night">
              <SectionTitle eyebrow="The evening" title="How a reception night flows" />
              <div className="tbw-flow tbw-reveal">
                  <div className="tbw-flow-step"><b>Dusk</b><h3>Welcome</h3><p>Guests arrive to music, welcome drinks and a photo corner.</p></div>
                  <div className="tbw-flow-step"><b>Evening</b><h3>Couple entry</h3><p>A special entry with lights, music or a surprise.</p></div>
                  <div className="tbw-flow-step"><b>Stage</b><h3>Photos</h3><p>Family and friends meet the couple on stage.</p></div>
                  <div className="tbw-flow-step"><b>Dinner</b><h3>Pure veg feast</h3><p>A pure vegetarian menu, with Jain options planned if needed.</p></div>
                  <div className="tbw-flow-step"><b>Late night</b><h3>Dance floor</h3><p>DJ, music and a dance floor till the night winds down.</p></div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Ideas" title="Five reception ideas worth borrowing" />
              <div className="tbw-wrap">
                <div className="tbw-idea tbw-reveal">
                  <img src="/assets/img/classic/reception1.jpeg" alt="A lantern-lit lawn with rows of pink chairs facing a lit stage" loading="lazy" />
                  <div className="tbw-idea-body">
                    <span className="tbw-idea-tag">Stage</span>
                    <h3>A stage that feels like a set</h3>
                    <p>Think of the stage as the backdrop of every family photo. Pick one colour story, add layered drapes, florals and warm lights, and keep the centre clear for the couple.</p>
                  </div>
                </div>
                <div className="tbw-idea tbw-reveal">
                  <img src="/assets/img/crafted/reception_pinjara.jpeg" alt="A golden dome-shaped stage with flowers and fairy lights at night" loading="lazy" />
                  <div className="tbw-idea-body">
                    <span className="tbw-idea-tag">Theme</span>
                    <h3>One bold theme, done well</h3>
                    <p>A cage-style frame, a floral wall or a geometric arch can set the mood. One strong theme looks better in photos than many small ideas.</p>
                  </div>
                </div>
                <div className="tbw-idea tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec4.webp" alt="A lawn with hanging lanterns and fairy lights over a chequered aisle" loading="lazy" />
                  <div className="tbw-idea-body">
                    <span className="tbw-idea-tag">Lighting</span>
                    <h3>Let the lights do the talking</h3>
                    <p>Fairy lights, lanterns and soft spotlights turn a lawn into a glowing evening venue. Ask for a lighting walk-through before the night.</p>
                  </div>
                </div>
                <div className="tbw-idea tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec2.webp" alt="A couple on a stage sofa with family watching beside them" loading="lazy" />
                  <div className="tbw-idea-body">
                    <span className="tbw-idea-tag">Guests</span>
                    <h3>Seating that lets people mingle</h3>
                    <p>Mix lounge seating, high tables and a few round tables. Guests can move, meet relatives and still see the stage.</p>
                  </div>
                </div>
                <div className="tbw-idea tbw-reveal">
                  <img src="/assets/img/gallery/reception/rec6.webp" alt="A heart-shaped floral photo arch with hanging lights" loading="lazy" />
                  <div className="tbw-idea-body">
                    <span className="tbw-idea-tag">Details</span>
                    <h3>Small details guests remember</h3>
                    <p>Welcome boards, a flower-lined walkway, a photo corner and a dessert counter. These small touches make people stop, smile and share photos.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Want a reception like this?</h3>
                    <p>Share your date and guest count and we will help plan your night.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060422&text=Hi, we are planning a wedding reception and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Plan my reception on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/classic/reception2.jpeg"
              alt="A draped night venue with fairy lights, lanterns and a red carpet at Touchwood Bliss"
              eyebrow="After sunset"
              title="Plan for the evening chill"
              caption="Evenings at the resort"
            >
              <p>
                Igatpuri evenings can turn cool, especially in winter and the monsoon. Covered seating, soft
                heaters or shawls for guests keep everyone comfortable while the party goes on.
              </p>
              <p>
                <strong>Tip:</strong> ask for a covered back-up plan for the stage and dinner.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Make it work" title="Do and avoid on reception night" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Fix one theme and colour story early.",
                    "Keep the stage clear and the lighting warm.",
                    "Plan dinner timing around the entry and photos.",
                    "Keep a playlist ready for all age groups.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Too many surprises in one evening.",
                    "A very late dinner for elders and kids.",
                    "Speeches that run long on stage.",
                    "Skipping a covered back-up plan.",
                  ],
                }}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Reception evenings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/reception/rec1.webp", alt: "A reception evening with lights and decor" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "A couple making a dancing entry down a chequered aisle with sparklers" },
                  { src: "/assets/img/gallery/reception/rec8.webp", alt: "A couple seated on a golden wing-shaped stage" },
                  { src: "/assets/img/crafted/reception_pinjara2.jpeg", alt: "A dome stage with a flower-lined glass aisle" },
                  { src: "/assets/img/heartcrafted/heart_reception.jpeg", alt: "A night stage with geometric hanging lights and a floral aisle" },
                  { src: "/assets/img/gallery/reception/rec2.webp", alt: "A couple on stage with family watching" },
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
                <span className="tbw-eyebrow">Plan your night</span>
                <h2 className="tbw-h2">Book your reception at Touchwood Bliss</h2>
                <p>
                  Share your date, guest count and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060422&text=Hi, we are planning a wedding reception and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Reception ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Your reception night deserves a stage like this."
                text="Share your date with the Touchwood Bliss team and start planning today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/sangeet-night-ideas-destination-wedding-touchwood-bliss", title: "Sangeet night ideas", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
                  { href: "/wedding-entry-ideas-bride-groom-entry-touchwood-bliss", title: "Bride and groom entry ideas", image: "/assets/img/gallery/wedding/wedding2.webp" },
                  { href: "/pure-veg-wedding-menu-ideas-destination-wedding-touchwood-bliss", title: "Pure veg wedding menu ideas", image: "/assets/img/gallery/wedding/wedding9.webp" },
                ]}
              />
            </section>
          </div>

          <div className="whatsapp">
            <a
              href="https://api.whatsapp.com/send?phone=917030060422&text=Hi, I would like to discuss further on the services offered by your Resort. Kindly Connect - Thanks"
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
