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

const SLUG = "nri-destination-wedding-in-india-touchwood-bliss";
const TITLE = "NRI Wedding in India: How to Plan a Destination Wedding at Touchwood Bliss From Abroad";
const DESC =
  "Planning an NRI wedding in India? Plan it from abroad at Touchwood Bliss, Igatpuri near Mumbai: timeline, checklist, stay and pure veg food.";

const FAQS = [
  {
    q: "Can we plan an NRI wedding in India from abroad?",
    a: "Yes. Many families plan from overseas by sharing their dates, guest count and wishlist with the resort team over a call, WhatsApp or the contact form. Choosing a venue where haldi, mehendi, sangeet and the wedding all happen in one place, with in-house catering and stay, makes remote planning much simpler.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai airport?",
    a: "Igatpuri is around 120 km from Mumbai, roughly two and a half to three hours by road. The exact time depends on traffic and where in Mumbai you start from, so keep a buffer on arrival day. Ask the team whether they can help with transport suggestions for your guests.",
  },
  {
    q: "How early should an NRI family start planning a destination wedding?",
    a: "Many families start eight to twelve months ahead, and earlier for popular dates or a large guest list. That gives relatives time to book flights and take leave. Share your preferred dates with the team as early as you can.",
  },
  {
    q: "Can all wedding functions be held at one place?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding ceremony can all be hosted at Touchwood Bliss, so guests who have flown in do not have to travel between venues.",
  },
  {
    q: "Is there stay for guests at the resort?",
    a: "Yes. The resort has luxury rooms and suites so family and guests can stay on site. Share your guest count and arrival dates and the team will help plan the stay.",
  },
  {
    q: "Is the food pure vegetarian?",
    a: "Yes. Touchwood Bliss has a pure veg kitchen with in-house catering, and Jain options can be arranged on request. This keeps menu planning simple for large family groups travelling from different countries.",
  },
  {
    q: "How many days should we plan to spend in India for the wedding?",
    a: "It depends on the functions you want. Many families plan a few days at the resort around the celebrations, plus a buffer day at the start for travel and rest after a long flight. The team can suggest a schedule once you share your plan.",
  },
  {
    q: "How do I enquire or book from another country?",
    a: "Use the contact page or message the team on WhatsApp at +91 70300 60902, which works from any country. Mention your dates, guest count, functions and your time zone so the team can reply at a convenient time.",
  },
];

export default function NriDestinationWeddingInIndiaTouchwoodBlissPage() {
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
              image="/assets/img/1.webp"
              datePublished="2026-12-15T11:00:00+05:30"
              keywords={["NRI wedding in India", "destination wedding near Mumbai", "plan wedding in India from abroad", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/1.webp"
              alt="A floral mandap with mountain views at Touchwood Bliss, a destination wedding resort in Igatpuri near Mumbai"
              kicker="For NRI families"
              title="NRI Wedding in India: How to Plan a Destination Wedding From Abroad"
              meta={["Touchwood Bliss Weddings", "9 min read", "15 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "Mumbai to Igatpuri (approx.)" },
                { value: 100, suffix: "%", label: "Pure veg kitchen" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  You live abroad. Your family is spread across three countries. Everyone has a few days of
                  leave, and the wedding has to feel completely Indian. Sound familiar?
                </p>
                <p>
                  <strong>In short:</strong> the easiest way to plan an <strong>NRI wedding in India</strong>{" "}
                  is to pick one resort where every function, meal and room is in the same place. Touchwood
                  Bliss in Igatpuri, around 120 km from Mumbai, is built for exactly that: a pure veg kitchen,
                  rooms and suites on site, themed décor and a team that handles the details while you plan
                  from afar.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat4.webp"
              alt="Family members dancing and celebrating together during the baraat at Touchwood Bliss"
              eyebrow="The NRI puzzle"
              title="Why an Indian wedding is harder to plan from abroad"
              caption="Everyone, finally together"
            >
              <p>
                Time zones make calls awkward. Relatives fly in from different cities. Short leave means
                nobody wants to spend days driving between venues, and a long flight leaves little energy
                for logistics on arrival.
              </p>
              <p>
                The fewer vendors, venues and transfers in the plan, the calmer the whole wedding becomes.
                That is the idea behind a destination wedding resort near Mumbai.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Problems, solved" title="Seven NRI wedding worries and how a resort helps" />
              <Cards
                items={[
                  { title: "1. Short leave", text: "Every function in one place means fewer travel days and more time actually celebrating." },
                  { title: "2. Planning from a distance", text: "One team for venue, stay, food and décor, instead of coordinating many vendors by phone." },
                  { title: "3. Jet lag and long journeys", text: "Guests check in once, rest in their rooms and stay on site through the celebrations." },
                  { title: "4. Relatives in many cities", text: "A venue a few hours from Mumbai and on the Mumbai to Nashik rail route is easy to reach for most." },
                  { title: "5. Food for a mixed group", text: "A pure veg kitchen with Jain options on request keeps menus simple for every guest." },
                  { title: "6. Wanting it to feel Indian", text: "Mandaps, haldi, baraat and pheras, all set against green hills and open lawns." },
                  { title: "7. Elders and kids travelling", text: "Short walks between rooms, lawns and dining keep the days comfortable for all ages." },
                ]}
              />
            </section>

            <Split
              image="/assets/img/vows/scenic_venue.jpeg"
              alt="A white aisle between flower-lined chairs leading to a mandap with green hills behind"
              eyebrow="The setting"
              title="A wedding that looks like India's best postcard"
              caption="Aisle, mandap, mountains"
              flip
            >
              <p>
                For many NRI families, the wedding is also a chance to show friends from abroad where the
                family comes from. Green hills, open lawns and a floral mandap make a setting that needs very
                little explaining.
              </p>
              <p>
                Touchwood Bliss is a pure veg <strong>destination wedding resort in Igatpuri</strong> with
                lawns, a poolside area and mountain views, designed for guests who want a real Indian
                celebration without long drives between events.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations your guests will talk about" />
              <Marquee
                images={[
                  { src: "/assets/img/classic/grand-entry1.jpeg", alt: "Couple making a grand entry through cold fireworks at night" },
                  { src: "/assets/img/gallery/haldi/haldi9.webp", alt: "Marigold and sunflower haldi stage beside the pool" },
                  { src: "/assets/img/gallery/sangeet/sangeet4.webp", alt: "Couple on a sofa under a pampas-grass arch at the sangeet" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "Couple walking down a lit aisle at the reception" },
                  { src: "/assets/img/crafted/crafted_haldi2.jpeg", alt: "Family throwing petals over the couple at haldi" },
                  { src: "/assets/img/gallery/wedding/wedding7.webp", alt: "Newlyweds raising their hands on the wedding stage" },
                  { src: "/assets/img/gallery/sangeet/sangeet2.webp", alt: "Dance floor with palm leaf décor and blue lights" },
                  { src: "/assets/img/2.webp", alt: "Couple celebrating on a floating stage over the pool" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="A sample plan" title="Your planning timeline, from anywhere in the world" />
              <Timeline
                items={[
                  { time: "8 to 12 months before", title: "Pick the date and the venue", text: "Share preferred dates and guest count with the resort. Early planning helps relatives book flights and leave." },
                  { time: "6 to 8 months before", title: "Lock the functions and stay", text: "Decide which functions you want, how many rooms you need and the overall flow of the days." },
                  { time: "4 to 6 months before", title: "Choose themes and décor", text: "Share inspiration and colours for haldi, sangeet and the wedding with the design team." },
                  { time: "2 to 3 months before", title: "Finalise menus and rituals", text: "Confirm menus, Jain or special food needs, and the ritual order with your priest." },
                  { time: "1 month before", title: "Share the guest details", text: "Send the final guest list, arrival dates and any special needs for elders or children." },
                  { time: "Wedding week", title: "Land, rest, celebrate", text: "Plan a buffer day after the flight, then enjoy the functions while the team runs the details." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> this is a general sample. Your own timeline can be shorter or
                  longer depending on dates, season and guest list, so confirm it with the Touchwood Bliss team.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/vows/perfect_event.jpg"
              alt="Round tables under fairy lights on a lawn at dusk at Touchwood Bliss"
              eyebrow="Arrival and stay"
              title="From the airport to your room, without stress"
              caption="Fairy-lit lawns at dusk"
            >
              <p>
                From Mumbai it is around two and a half to three hours by road to Igatpuri, depending on
                traffic. Plan a buffer day after your flight lands, and ask the team about transport options
                for your guests.
              </p>
              <p>
                Once you arrive, rooms and suites at the resort mean you check in once. Meals, functions and
                rest are all a short walk away.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Side by side" title="Wedding in your home city vs at Touchwood Bliss" />
              <Compare
                head={["What matters", "Wedding in a city hall", "Destination wedding at Touchwood Bliss"]}
                rows={[
                  ["Planning from abroad", "Many vendors, venues and calls to coordinate.", "One resort team for venue, stay, food and décor."],
                  ["Time needed in India", "Days lost moving between halls, hotels and homes.", "All functions and stay at one property."],
                  ["Guest stay", "Hotels booked separately and far from the hall.", "Rooms and suites on site."],
                  ["Food", "Outside caterers to brief and manage.", "In-house catering with a pure veg kitchen; Jain options on request."],
                  ["Setting", "Indoor halls with standard décor.", "Open lawns, poolside setups and mountain views."],
                  ["Getting there", "Depends on your city.", "Around 120 km from Mumbai; Nashik is also nearby."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Before you fly" title="Your NRI wedding checklist" />
              <Cards
                items={[
                  { title: "Dates and leave", text: "Confirm dates early so relatives can take leave and book flights." },
                  { title: "Passports and visas", text: "Check passport, visa or OCI validity for every traveller well before the trip." },
                  { title: "Guest list and rooms", text: "Share the final headcount and arrival days so rooms can be planned." },
                  { title: "Food needs", text: "Tell the team about Jain, allergy or special diet needs for guests." },
                  { title: "Rituals and priest", text: "Agree the ritual order and book your priest, and share any setup needs." },
                  { title: "Legal paperwork", text: "Check marriage registration and legal requirements separately for your situation." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Who does what" title="What you handle, and what we handle" />
              <Duo
                left={{
                  title: "You handle",
                  points: [
                    "Dates, guest list and budget",
                    "Flights, visas and leave",
                    "Rituals and priest",
                    "Outfits and personal choices",
                  ],
                }}
                right={{
                  title: "The resort team handles",
                  points: [
                    "Venue setup and themed décor",
                    "Pure veg in-house catering",
                    "Rooms and suites for guests",
                    "Day-of coordination across all functions",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Saurabh & Rutuja"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Start the conversation</span>
                <h2 className="tbw-h2">Talk to Touchwood Bliss from anywhere</h2>
                <p>
                  Send your dates, guest count and functions through the{" "}
                  <a href="/contact#contactform">contact page</a>, or message the team on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning an NRI wedding in India and would like to discuss Touchwood Bliss. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Browse the <a href="/gallery">photo gallery</a> or explore{" "}
                  <a href="/destination-weddings">destination weddings</a> to get ideas first.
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
              <SectionTitle eyebrow="Good to know" title="NRI wedding in India: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Planning an NRI wedding in India?"
                text="Tell the Touchwood Bliss team your dates and guest list, and plan a destination wedding in the hills of Igatpuri."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/dos-and-donts-of-planning-a-destination-wedding", title: "Do's and don'ts of planning a destination wedding", image: "/assets/img/blogs/guest-stay-1.jpg" },
                  { href: "/wedding-accommodation-how-to-make-your-guests-feel-at-home", title: "Wedding accommodation: make your guests feel at home", image: "/assets/img/banners/classic_weddings.webp" },
                  { href: "/igatpuri-vs-goa-destination-wedding-near-mumbai", title: "Igatpuri vs Goa for a destination wedding", image: "/assets/img/3.webp" },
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
