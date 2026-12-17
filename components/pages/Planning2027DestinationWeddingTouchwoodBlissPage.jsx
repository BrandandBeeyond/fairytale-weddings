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

const SLUG = "planning-2027-destination-wedding-near-mumbai-touchwood-bliss";
const TITLE = "Planning a 2027 Wedding? Your Destination Wedding Guide for Touchwood Bliss";
const DESC =
  "Planning a 2027 wedding near Mumbai? Ideas, a month-by-month booking timeline and a venue checklist for Touchwood Bliss, Igatpuri.";

const FAQS = [
  {
    q: "How early should I book a destination wedding venue for 2027?",
    a: "Start looking about a year ahead, and book your venue as soon as you have shortlisted your dates. Popular weekends fill up first, so an early enquiry gives you more choice of dates and décor.",
  },
  {
    q: "Which season is best for a wedding near Mumbai?",
    a: "Many couples pick the cooler months for outdoor ceremonies, while others love the green hills of the monsoon. Each season has its own look, and the team can guide you on setups and covered backups for your dates.",
  },
  {
    q: "Can I host all my wedding functions at Touchwood Bliss?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at one resort, with in-house catering, rooms and suites for guests and themed décor for each function.",
  },
  {
    q: "Is Touchwood Bliss easy to reach from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly two and a half to three hours by road, so most guests can arrive comfortably in a day.",
  },
  {
    q: "Do you offer pure veg and Jain menus?",
    a: "Yes. The kitchen is pure vegetarian, and Jain menus can be planned function by function with the in-house catering team.",
  },
  {
    q: "What should I check before booking a wedding venue?",
    a: "Check guest rooms, outdoor and covered spaces, catering, parking, décor options, the distance for guests and how the team handles planning. A site visit makes all of this much easier to judge.",
  },
  {
    q: "Can I visit the venue before booking?",
    a: "Yes. Message the team on WhatsApp or use the contact page to arrange a visit and walk through the lawns, poolside, banquet and rooms.",
  },
  {
    q: "How do I start planning my wedding at Touchwood Bliss?",
    a: "Send your preferred dates, guest count and ideas through the contact page or WhatsApp. The team will get back to you with options and next steps.",
  },
];

export default function Planning2027DestinationWeddingTouchwoodBlissPage() {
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
              image="/assets/img/gallery/wedding/wedding7.webp"
              datePublished="2026-12-17T11:30:00+05:30"
              keywords={["2027 wedding planning", "destination wedding near Mumbai", "wedding venue booking timeline", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/wedding/wedding7.webp"
              alt="A newly married couple celebrating on a lawn stage under a purple canopy at Touchwood Bliss, Igatpuri"
              kicker="Upcoming wedding season"
              title="Planning a 2027 Wedding? Start Here"
              meta={["Touchwood Bliss Weddings", "7 min read", "17 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 12, suffix: "+", label: "Months ahead to start planning" },
                { value: 6, label: "Wedding ideas for the new season" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A new year is almost here, and so is a new wedding season. If your wedding is in 2027, the
                  best time to start planning is right now.
                </p>
                <p>
                  <strong>In short:</strong> shortlist your venue early, pick dates with some flexibility and
                  choose a place where all your functions can happen together. This guide covers six
                  ideas for the new season, a simple booking timeline and a venue checklist for your{" "}
                  <strong>2027 destination wedding near Mumbai</strong>.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/vows/scenic_venue.jpeg"
              alt="A white aisle between rows of guests leading to a floral mandap with green mountains behind"
              eyebrow="Idea one"
              title="Say your vows with a mountain view"
              caption="Green hills behind the aisle"
            >
              <p>
                An open lawn ceremony with hills in the background needs very little extra décor. A long
                white aisle, big floral urns and a floral mandap are enough to make the frame beautiful.
              </p>
              <p>
                <strong>Best for:</strong> couples who want natural beauty in every photo.
              </p>
            </Split>

            <Split
              image="/assets/img/venuebanner.jpg"
              alt="A tall pink and white floral mandap with a flower rangoli on a mirror floor and mountains behind"
              eyebrow="Idea two"
              title="A floral mandap that becomes the centrepiece"
              caption="Flowers, mirrors and mountains"
              flip
            >
              <p>
                Statement mandaps in soft pinks and whites, with a floral floor design, are one of the most
                loved looks. Ask the team to plan the colours to match your outfits and the season.
              </p>
              <p>
                <strong>Best for:</strong> couples who want a grand, photogenic ceremony.
              </p>
            </Split>

            <Split
              image="/assets/img/poolsidelawn.jpg"
              alt="A poolside stage with a carved screen and white chairs at Touchwood Bliss"
              eyebrow="Idea three"
              title="Make the poolside part of the celebration"
              caption="A poolside stage"
            >
              <p>
                A poolside stage makes a lovely setting for a haldi, a cocktail evening or a relaxed
                pre-wedding function. Guests can stay close to their rooms and the party stays easy.
              </p>
              <p>
                <strong>Best for:</strong> smaller functions and relaxed evenings.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/fwedding1.jpeg"
              alt="A floral mandap with a pink canopy and white chairs set up on a lawn"
              eyebrow="Idea four"
              title="A classic mandap with a modern lawn setup"
              caption="Traditional, with a fresh look"
              flip
            >
              <p>
                Keep the rituals traditional and refresh the setting with white seating, soft fabric and
                fairy lights. It gives family elders what they expect and gives you photos that feel modern.
              </p>
              <p>
                <strong>Best for:</strong> families who value tradition and want a clean, bright look.
              </p>
            </Split>

            <Split
              image="/assets/img/slider2.jpeg"
              alt="A bright yellow floral frame mandap with sunflowers and colourful ceiling drapes"
              eyebrow="Idea five"
              title="Bold colour for a cheerful wedding"
              caption="Sunshine yellow and bright drapes"
            >
              <p>
                A sunny colour story with yellow flowers and bright drapes works beautifully for daytime
                functions. It feels joyful and stands out in photos.
              </p>
              <p>
                <strong>Best for:</strong> couples who want a happy, colourful wedding.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="One more idea" title="Idea six: keep everything in one place" />
              <div className="tbw-narrow tbw-reveal">
                <p>
                  Many couples now prefer to host haldi, mehendi, sangeet and the wedding at the same
                  resort. Guests stay on site, travel is simple and the family can enjoy every function
                  without rushing between venues. Touchwood Bliss offers all of these in one place, along
                  with in-house catering and rooms and suites.
                </p>
                <p>
                  <strong>Please note:</strong> the ideas above are inspiration for the new season. Final
                  setups depend on your date, guest count and the team's plan, so discuss them early.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Weddings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/wedding/wedding9.webp", alt: "A couple seated on a sofa in front of a green and lilac floral arch" },
                  { src: "/assets/img/gallery/wedding/wedding2.webp", alt: "A couple in traditional outfits under a floral frame" },
                  { src: "/assets/img/classic/fwedding2.jpeg", alt: "A bride and groom exchanging garlands at night" },
                  { src: "/assets/img/venuedecor.jpg", alt: "Pink and gold floral mandap with mountain views" },
                  { src: "/assets/img/gallery/wedding/wedding3.webp", alt: "A wedding setup on the lawn at Touchwood Bliss" },
                  { src: "/assets/img/gallery/wedding/wedding1.webp", alt: "A wedding celebration at Touchwood Bliss" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Your timeline" title="A simple booking timeline" />
              <Timeline
                items={[
                  { time: "About a year before", title: "Shortlist and visit venues", text: "Pick two or three places, check dates and arrange a site visit." },
                  { time: "Ten to nine months", title: "Book the venue and dates", text: "Lock your venue so your preferred weekend is secure." },
                  { time: "Eight to six months", title: "Plan décor, menus and functions", text: "Choose your themes, colours and a pure veg or Jain menu plan." },
                  { time: "Four to three months", title: "Guest rooms and travel", text: "Plan room allocation, travel and a guest information note." },
                  { time: "One month before", title: "Final guest count", text: "Confirm numbers, seating and the schedule of each function." },
                  { time: "Wedding week", title: "Relax and celebrate", text: "Reach the resort early, enjoy the haldi and mehendi and let the team handle the rest." },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Choose wisely" title="What to check before you book" />
              <Compare
                head={["Checklist", "Why it matters", "At Touchwood Bliss"]}
                rows={[
                  ["Guest rooms", "Guests should stay close to the celebration.", "Rooms and suites on site."],
                  ["Outdoor and covered spaces", "A backup keeps your plan safe in any weather.", "Lawns, poolside and banquet spaces."],
                  ["Catering", "Food is what guests remember most.", "In-house pure veg kitchen, Jain menus on request."],
                  ["All functions in one place", "Less travel and less stress for everyone.", "Haldi, mehendi, sangeet and wedding at one resort."],
                  ["Distance from Mumbai", "A short drive means more guests can attend.", "About 120 km, around three hours."],
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Early planner or last-minute?" />
              <Duo
                left={{
                  title: "Plan early if…",
                  points: [
                    "You have a particular weekend in mind",
                    "You expect a large guest list",
                    "You want custom décor and themes",
                  ],
                }}
                right={{
                  title: "Stay flexible if…",
                  points: [
                    "You are open to different dates",
                    "You want a smaller, simpler celebration",
                    "You can choose a weekday or off-peak day",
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
                <span className="tbw-eyebrow">Start planning</span>
                <h2 className="tbw-h2">Check your 2027 dates with us</h2>
                <p>
                  Send your preferred dates and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding in 2027 at Touchwood Bliss and would like to check dates and plan a site visit. Kindly connect - Thanks"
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
              <SectionTitle eyebrow="Good to know" title="2027 wedding planning: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready to plan your 2027 wedding?"
                text="Share your dates and ideas with the Touchwood Bliss team and secure the wedding you have been dreaming of."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/best-time-for-destination-wedding-near-mumbai-igatpuri", title: "Best time for a destination wedding near Mumbai", image: "/assets/img/weddings/winterwedding.jpg" },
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
