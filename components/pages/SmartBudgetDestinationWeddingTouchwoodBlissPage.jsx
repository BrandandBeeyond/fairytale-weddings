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

const SLUG = "smart-budget-destination-wedding-near-mumbai-touchwood-bliss";
const TITLE = "12 Smart Ways to Plan a Destination Wedding Near Mumbai on a Budget";
const DESC =
  "Plan a destination wedding near Mumbai without overspending. 12 practical budget tips, a planning timeline and a quote guide from Touchwood Bliss.";

const FAQS = [
  {
    q: "How can I plan a destination wedding near Mumbai on a budget?",
    a: "Fix your total budget first, choose a venue where all functions can happen in one place, let the natural setting do much of the décor, and invest in one or two focal points. Ask for an itemised quote so you can compare venues clearly.",
  },
  {
    q: "Is a destination wedding more expensive than a city wedding?",
    a: "It depends on your guest list, dates and choices. A resort that hosts every function, offers rooms and handles catering in-house can make planning simpler and reduce separate costs for transport and multiple venues.",
  },
  {
    q: "Can I host all my functions at Touchwood Bliss?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms and suites for guests.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly two and a half to three hours by road.",
  },
  {
    q: "Do you offer pure veg and Jain menus?",
    a: "Yes. The kitchen is pure vegetarian, and Jain menus can be planned function by function.",
  },
  {
    q: "How do I get a quote for my wedding?",
    a: "Share your preferred dates, guest count and functions through the contact page or WhatsApp. The team will get back to you with options for your plan.",
  },
  {
    q: "When should I book for upcoming weddings?",
    a: "The earlier the better, especially if you have a particular weekend in mind. Contact the team as soon as you shortlist your dates.",
  },
  {
    q: "Can I visit the venue first?",
    a: "Yes. Message the team on WhatsApp or use the contact page to arrange a visit.",
  },
];

export default function SmartBudgetDestinationWeddingTouchwoodBlissPage() {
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
              image="/assets/img/about_banner.jpeg"
              datePublished="2026-12-18T11:30:00+05:30"
              keywords={["destination wedding on a budget", "wedding budget near Mumbai", "budget wedding resort Igatpuri", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/about_banner.jpeg"
              alt="The Touchwood Bliss pool and a colourful mandap canopy with hills behind in Igatpuri"
              kicker="Smart wedding planning"
              title="12 Smart Ways to Plan a Destination Wedding Near Mumbai on a Budget"
              meta={["Touchwood Bliss Weddings", "7 min read", "18 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 12, label: "Practical budget tips" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A dream wedding does not have to mean a stretched budget. The couples who enjoy their big day
                  most are often the ones who planned smartly from the start.
                </p>
                <p>
                  <strong>In short:</strong> fix a total budget, pick a venue where everything happens in one
                  place, and spend on a few things that guests will really notice. Here are twelve ways to plan a{" "}
                  <strong>destination wedding near Mumbai on a budget</strong>, with ideas you can use at
                  Touchwood Bliss.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/classic/haldi_madap.jpeg"
              alt="An aerial view of a yellow haldi mandap on the resort grounds with fields and hills around"
              eyebrow="Tip one"
              title="Host every function at one resort"
              caption="The resort from above"
            >
              <p>
                Moving guests between venues adds transport, timing and stress. When haldi, mehendi, sangeet and the wedding all happen at Touchwood Bliss, guests stay and celebrate in one place.
              </p>
              <p>
                <strong>Smart move:</strong> ask the venue which functions can share one setup and one guest schedule.
              </p>
            </Split>

            <Split
              image="/assets/img/blog1.jpg"
              alt="A red and white mandap beside the pool with hills in the background"
              eyebrow="Tip two"
              title="Let the setting do the decorating"
              caption="The pool, hills and sky"
              flip
            >
              <p>
                A venue with mountains, lawns and a pool already looks beautiful. You can keep the décor simple and let the surroundings do much of the work.
              </p>
              <p>
                <strong>Smart move:</strong> choose a venue with a natural backdrop and spend on one or two focal points.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted_decor.jpg"
              alt="A pink and gold floral mandap on a white platform with green fields behind"
              eyebrow="Tip three"
              title="Invest in one statement mandap"
              caption="One focal point, done well"
            >
              <p>
                Guests and cameras focus on the mandap and the stage. A single well-designed centrepiece usually has more impact than spreading the budget thinly across every corner.
              </p>
              <p>
                <strong>Smart move:</strong> decide your main focal points for each function first, then plan the rest around them.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/entry2.jpeg"
              alt="Family and friends walking together under a decorated canopy at the resort"
              eyebrow="Tip four"
              title="Keep the guest list smart, function by function"
              caption="Everyone together"
              flip
            >
              <p>
                Not every guest needs to attend every function. Plan a core group for haldi and mehendi, and a bigger circle for the wedding and reception.
              </p>
              <p>
                <strong>Smart move:</strong> share the full schedule with the venue so catering and seating match each function.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/divtya_budhlya.jpeg"
              alt="Colourful marigold flowers beside traditional wooden figures at a wedding"
              eyebrow="Tip five"
              title="Use seasonal flowers and marigold"
              caption="Bright, warm and festive"
            >
              <p>
                Seasonal flowers and marigold look bright and cost less than imported blooms. They suit haldi, mehendi and even mandap décor.
              </p>
              <p>
                <strong>Smart move:</strong> ask the décor team which flowers are in season for your wedding month.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="More tips" title="Tips six to twelve" />
              <Cards
                items={[
                  { title: "6. Be flexible with dates", text: "Weekdays and off-peak dates are often easier to plan. Ask the team about options." },
                  { title: "7. Book early", text: "An early booking gives you more choice of dates and more time to plan calmly." },
                  { title: "8. Plan menus with the in-house team", text: "A pure veg, in-house kitchen can plan menus function by function, including Jain options." },
                  { title: "9. Reuse décor ideas across functions", text: "Ask whether setups, lights and floral pieces can be reused or adapted for other functions." },
                  { title: "10. Fix a total budget first", text: "Decide the total, then split it across venue, food, décor and guests before you book." },
                  { title: "11. Ask for a detailed quote", text: "A clear, itemised quote helps you compare venues fairly and avoid surprises." },
                  { title: "12. Visit before you pay", text: "A site visit helps you judge what the venue already offers, so you spend only on what you need." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> costs depend on your dates, guest count, functions and décor.
                  Contact the team for a quote that fits your plan.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/barat_swagat/baarat5.webp", alt: "A groom in a decorated quad bike arriving amid coloured smoke and family" },
                  { src: "/assets/img/gallery/barat_swagat/baarat6.webp", alt: "A baraat with a band, a groom on a horse and guests in colourful outfits" },
                  { src: "/assets/img/slider4.jpeg", alt: "A proposal on a yellow flower stage beside the pool" },
                  { src: "/assets/img/gallery/wedding/wedding1.webp", alt: "A couple under a pink mandap with coloured powder in the air" },
                  { src: "/assets/img/haldi_decor.jpeg", alt: "A yellow haldi stage beside the pool with a marigold backdrop" },
                  { src: "/assets/img/heartcrafted/heart_sangeet3.jpeg", alt: "A glowing heart-shaped stage at night" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Avoid the traps" title="Where budgets slip, and a smarter move" />
              <Compare
                head={["Area", "Common trap", "Smarter move"]}
                rows={[
                  ["Venue", "Booking separate places for each function.", "Choose one resort that hosts all functions."],
                  ["Décor", "Decorating every corner equally.", "Pick a few focal points and let the setting shine."],
                  ["Food", "Ordering menus without a function plan.", "Plan menus function by function with the in-house team."],
                  ["Guests", "Inviting everyone to every function.", "Plan a core group and a wider circle."],
                  ["Dates", "Fixing one date too late.", "Shortlist dates early and stay flexible."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Your plan" title="A simple budget plan in five steps" />
              <Timeline
                items={[
                  { time: "Step one", title: "Set your total budget", text: "Agree a number with your family before you visit venues." },
                  { time: "Step two", title: "List your must-haves", text: "Rooms, food, décor and the functions that matter most." },
                  { time: "Step three", title: "Request quotes", text: "Share dates and guest count and ask for a clear, itemised plan." },
                  { time: "Step four", title: "Visit and compare", text: "See what each venue already offers so you do not pay for extras." },
                  { time: "Step five", title: "Book and plan calmly", text: "Lock your dates early and finalise the details step by step." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Where to spend, where to save" />
              <Duo
                left={{
                  title: "Spend on…",
                  points: [
                    "A mandap and stage that guests remember",
                    "Good food and a smooth guest experience",
                    "Photography moments that matter to you",
                  ],
                }}
                right={{
                  title: "Save on…",
                  points: [
                    "Extra décor in corners few guests see",
                    "Transport between separate venues",
                    "Last-minute changes and rush orders",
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
                <span className="tbw-eyebrow">Get a quote</span>
                <h2 className="tbw-h2">Tell us your dates, get a plan that fits</h2>
                <p>
                  Share your preferred dates, guest count and functions through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like a quote for my dates and guest count. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> for ideas.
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
              <SectionTitle eyebrow="Good to know" title="Budget wedding planning: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Planning an upcoming wedding? Let us build your plan."
                text="Share your dates and guest count with the Touchwood Bliss team and get a plan that fits your wedding and your budget."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/questions-to-ask-before-booking-wedding-resort-igatpuri-touchwood-bliss", title: "10 questions to ask before booking a wedding resort", image: "/assets/img/gallery_banner.jpeg" },
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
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
