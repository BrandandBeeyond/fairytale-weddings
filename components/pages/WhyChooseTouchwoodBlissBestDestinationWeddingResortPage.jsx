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
  Quote,
  Faq,
  FaqSchema,
  CtaBand,
  Related,
} from "@/components/blog/BlogParts";

const SLUG = "why-choose-touchwood-bliss-best-destination-wedding-resort";
const TITLE = "Why Choose Touchwood Bliss as Your Destination Wedding Resort Near Mumbai";
const DESC =
  "Pure veg kitchen, luxury stay, mountain views and every wedding function at one resort. 9 reasons couples choose Touchwood Bliss, Igatpuri, near Mumbai.";

const FAQS = [
  {
    q: "Why choose Touchwood Bliss for a destination wedding?",
    a: "Touchwood Bliss is a pure veg destination wedding resort in Igatpuri, a few hours from Mumbai. Haldi, mehendi, sangeet and the wedding ceremony can all be hosted at one place, with in-house catering, rooms and suites for guests, themed décor and a team that coordinates the whole event.",
  },
  {
    q: "Where is Touchwood Bliss and how far is it from Mumbai and Nashik?",
    a: "Touchwood Bliss is on Bhavali Dam Road, Pimpri Pada, Igatpuri, Maharashtra 422403. Igatpuri is around 120 km from Mumbai, roughly two and a half to three hours by road, and it is also on the Mumbai to Nashik rail route. Guests from Nashik can reach it by road. Check the travel time for your own guest list when you plan your dates.",
  },
  {
    q: "Is Touchwood Bliss a pure vegetarian wedding venue?",
    a: "Yes. The resort runs a pure veg kitchen with in-house catering, and Jain options can be arranged on request.",
  },
  {
    q: "Can we hold all our wedding functions at Touchwood Bliss?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding ceremony can all be hosted at the resort, so guests do not have to travel between venues.",
  },
  {
    q: "Do guests get rooms at the resort?",
    a: "Yes. The resort has luxury rooms and suites so family and guests can stay on site through the celebrations. Share your guest count with the team to plan the stay.",
  },
  {
    q: "What kind of wedding setups are possible at Touchwood Bliss?",
    a: "Couples can choose from open lawns, poolside setups and banquet spaces, with mountain views as the backdrop. The team designs themed décor in-house, and you can explore the Classic, Crafted and Heartcrafted wedding styles for ideas.",
  },
  {
    q: "What is the best time for a wedding at Touchwood Bliss?",
    a: "The hills are pleasant for much of the year. Monsoon brings green slopes and mist, winter evenings are cool and clear, and covered as well as open setups can be planned around the season. Share your dates and the team will suggest the best format.",
  },
  {
    q: "How do I book or plan a visit to Touchwood Bliss?",
    a: "Send an enquiry through the contact page or message the team on WhatsApp with your dates, guest count and the functions you want. The team will get back to you with options and next steps.",
  },
];

export default function WhyChooseTouchwoodBlissBestDestinationWeddingResortPage() {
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
              datePublished="2026-12-15T09:00:00+05:30"
              keywords={["Touchwood Bliss Weddings", "best destination wedding resort near Mumbai", "wedding resort in Igatpuri", "pure veg destination wedding resort"]}
            />

            <Hero
              image="/assets/img/blogs/bridal-villa-3.jpg"
              alt="A couple under a sunflower arch at Touchwood Bliss, a destination wedding resort in Igatpuri near Mumbai"
              kicker="The Touchwood Bliss difference"
              title="Why Choose Touchwood Bliss as Your Destination Wedding Resort Near Mumbai"
              meta={["Touchwood Bliss Weddings", "8 min read", "15 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 600, suffix: "+", label: "WedMeGood reviews" },
                { value: 300, suffix: "+", label: "WeddingWire reviews" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Every couple wants the same thing from a wedding venue: a beautiful setting, food the
                  family loves, and a day that runs smoothly. The hard part is finding one place that
                  delivers all three.
                </p>
                <p>
                  <strong>In short:</strong> Touchwood Bliss is a pure veg destination wedding resort in
                  Igatpuri, around 120 km from Mumbai. Haldi, mehendi, sangeet and the wedding can all happen
                  in one place, with in-house catering, luxury rooms and suites, themed décor and a team that
                  runs the details. Here are nine reasons couples call it the{" "}
                  <strong>best destination wedding resort near Mumbai</strong>.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/classic/reception2.jpeg"
              alt="A glowing draped wedding entrance at night at Touchwood Bliss, Igatpuri"
              eyebrow="Close to home"
              title="A real destination, still close to home"
              caption="A few hours from Mumbai"
            >
              <p>
                Touchwood Bliss sits in the green hills of Igatpuri, around two and a half to three hours
                from Mumbai by road, and on the Mumbai to Nashik rail route. It feels like a getaway, but
                grandparents, young cousins and busy relatives can reach it without a flight.
              </p>
              <p>
                That makes it a practical <strong>destination wedding venue near Mumbai</strong> and an
                easy <strong>wedding venue near Nashik</strong> too.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="The full picture" title="Nine reasons couples choose Touchwood Bliss" />
              <Cards
                items={[
                  { title: "1. Close to Mumbai and Nashik", text: "A scenic drive instead of a flight, so every generation can attend." },
                  { title: "2. Every function in one place", text: "Haldi, mehendi, sangeet and the wedding ceremony, all at the same resort." },
                  { title: "3. A pure veg kitchen", text: "In-house catering with pure vegetarian menus and Jain options on request." },
                  { title: "4. Rooms and suites on site", text: "Luxury stay for family and guests, so nobody commutes between functions." },
                  { title: "5. Lawns, pool and mountains", text: "Open lawns, poolside setups and banquet spaces with the hills as your backdrop." },
                  { title: "6. Themed décor, designed in-house", text: "Your story turned into mandaps, entrances and stages, from classic to contemporary." },
                  { title: "7. A team that coordinates it all", text: "One team to plan, set up and run the day so the family can enjoy it." },
                  { title: "8. Works across seasons", text: "Green monsoon hills, cool winter evenings and summer mornings, with covered and open options." },
                  { title: "9. Trusted by thousands of guests", text: "A 4.8/5 Google rating from 13,000+ reviews, plus hundreds more on WedMeGood and WeddingWire." },
                ]}
              />
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat5.webp"
              alt="A couple arriving in a flower-decorated vehicle with colour smoke at Touchwood Bliss"
              eyebrow="Under one roof"
              title="Four functions, one address"
              caption="Make an entrance"
              flip
            >
              <p>
                Most wedding weekends mean juggling halls, hotels and transport. At Touchwood Bliss the haldi
                lawn, the mehendi corner, the sangeet stage and the mandap are all on the same property.
              </p>
              <p>
                Guests walk to the next function instead of driving to it. Elders rest in their rooms between
                events, and the schedule stays on time.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="A resort made for celebration" />
              <Marquee
                images={[
                  { src: "/assets/img/classic/haldi-2.jpeg", alt: "Couple on a marigold swing at a haldi ceremony" },
                  { src: "/assets/img/crafted/crafted_sangeet2.jpeg", alt: "Couple on a decorated vehicle under a sunflower arch" },
                  { src: "/assets/img/heartcrafted/heart_sangeet3.jpeg", alt: "Sangeet stage with geometric lights and a lit staircase" },
                  { src: "/assets/img/weddings/crafted.jpg", alt: "Purple floral mandap on the lawn with hills behind" },
                  { src: "/assets/img/classic/sangeet3.jpeg", alt: "Fairy-lit sangeet lawn at dusk with mountains behind" },
                  { src: "/assets/img/classic/swgat-2.jpeg", alt: "Staff welcoming guests with letter boards" },
                  { src: "/assets/img/crafted/reception_pinjara.jpeg", alt: "Fairy-lit reception lawn with a dome stage" },
                  { src: "/assets/img/gallery/sangeet/sangeet3.webp", alt: "Couple under chandeliers at the sangeet" },
                ]}
              />
            </section>

            <Split
              image="/assets/img/crafted/crafted_haldi.jpeg"
              alt="A blue and white lounge setup beside the pool with mountains in the background"
              eyebrow="Food, stay and setting"
              title="Food, stay and setting, sorted"
              caption="Pool, lawns and hills"
            >
              <p>
                <strong>Food:</strong> the kitchen is pure vegetarian, which keeps menus and rituals simple
                for families who want it that way. Jain options can be arranged on request.
              </p>
              <p>
                <strong>Stay:</strong> luxury rooms and suites mean the whole family can wake up where the
                celebration happens.
              </p>
              <p>
                <strong>Setting:</strong> lawns, a poolside area and banquet spaces give you indoor and
                outdoor choices, always with mountain views.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Before you book" title="What to ask any wedding resort, and how we answer" />
              <Compare
                head={["Your question", "What to look for", "At Touchwood Bliss"]}
                rows={[
                  ["Can every function happen on site?", "Haldi, mehendi, sangeet and wedding at one property.", "Yes, all four can be hosted at the resort."],
                  ["Is the food right for my family?", "In-house catering and clear dietary options.", "A pure veg kitchen, with Jain options on request."],
                  ["Where will guests stay?", "Rooms on site, not a drive away.", "Luxury rooms and suites at the resort."],
                  ["Will the setting photograph well?", "Open lawns, water and scenery.", "Lawns, poolside setups and mountain views."],
                  ["Who runs the day?", "A coordinated team, not a list of vendors.", "An in-house team handles planning, décor and execution."],
                  ["Is it easy to reach?", "Reasonable travel time for elders.", "Around 2.5 to 3 hours from Mumbai; Nashik is also nearby."],
                ]}
              />
            </section>

            <Split
              image="/assets/img/gallery/reception/rec2.webp"
              alt="A couple on a chandelier-lit stage with family watching at a reception"
              eyebrow="Décor and team"
              title="Décor with a story, and a team that delivers"
              caption="Your family, centre stage"
              flip
            >
              <p>
                From a bright marigold haldi to a glowing night reception, the décor is designed in-house
                around your story. Explore the{" "}
                <a href="/classicweddings">Classic</a>, <a href="/craftedweddings">Crafted</a> and{" "}
                <a href="/heartcraftedweddings">Heartcrafted</a> wedding styles for ideas, or browse the{" "}
                <a href="/gallery">photo gallery</a>.
              </p>
              <p>
                A dedicated team coordinates the schedule, setup and guest flow, so your parents can enjoy
                the wedding instead of managing it.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="How it works" title="Your wedding journey with Touchwood Bliss" />
              <Timeline
                items={[
                  { time: "Step 1", title: "Enquire", text: "Send your dates, guest count and the functions you want through the contact page or WhatsApp." },
                  { time: "Step 2", title: "Share your vision", text: "Tell the team about your themes, rituals and family needs." },
                  { time: "Step 3", title: "See the options", text: "Explore the lawns, poolside areas, rooms and décor styles that suit your plan." },
                  { time: "Step 4", title: "Finalise the details", text: "Lock the functions, menus, stay and décor with the planning team." },
                  { time: "Step 5", title: "Celebrate", text: "Arrive, relax and enjoy while the team runs the day." },
                ]}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Find us</span>
                <h2 className="tbw-h2">Touchwood Bliss, Igatpuri</h2>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403.
                </p>
                <p>
                  Email: <a href="mailto:fairytale@touchwoodbliss.com">fairytale@touchwoodbliss.com</a> ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">
                    Get directions
                  </a>{" "}
                  · <a href="/contact#contactform">Contact page</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Touchwood Bliss: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="See why couples choose Touchwood Bliss"
                text="Share your dates and guest list with the team and plan a destination wedding in the hills of Igatpuri."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/best-wedding-venue-in-igatpuri", title: "Best wedding venue in Igatpuri", image: "/assets/img/classic/haldi_decor1.jpeg" },
                  { href: "/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue", title: "Why Touchwood Bliss is a perfect pure veg wedding venue", image: "/assets/img/classic/sangeet2.jpeg" },
                  { href: "/resort-wedding-vs-city-wedding-touchwood-bliss", title: "Resort wedding vs city wedding", image: "/assets/img/gallery/haldi/haldi3.webp" },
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
