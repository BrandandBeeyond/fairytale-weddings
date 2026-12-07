import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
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

const FAQS = [
  {
    "q": "What is the main difference between a resort wedding and a city wedding?",
    "a": "A city wedding usually takes place in a banquet hall with separate vendors, a fixed time slot and guests going home or to hotels afterwards. A resort wedding keeps the celebration, stay and food in one place, so the event feels more relaxed and unhurried."
  },
  {
    "q": "Is Touchwood Bliss far from Mumbai and Nashik?",
    "a": "Igatpuri is around two and a half to three hours from Mumbai by road and also sits on the Mumbai to Nashik rail route. Guests from Nashik can reach it by road as well. Check travel time for your own guest list when you plan the dates."
  },
  {
    "q": "Can all functions be held at the resort?",
    "a": "Yes. Haldi, mehendi, sangeet and the wedding ceremony can all be hosted at Touchwood Bliss, with in-house catering and rooms for family and guests."
  },
  {
    "q": "Is the food pure vegetarian?",
    "a": "Yes. Touchwood Bliss has a pure veg kitchen, and Jain options can be arranged on request."
  },
  {
    "q": "Is a resort wedding more expensive than a city hall?",
    "a": "It depends on your guest count, dates and plan. A resort package often bundles venue, stay, food and décor, which can replace several separate bookings in the city. Ask the team for a quote based on your own requirements."
  }
];

export default function ResortWeddingVsCityWeddingTouchwoodBlissPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />

            <Hero
              image="/assets/img/weddings/classical.jpg"
              alt="Open lawn wedding setup with a floral entrance and mountains in the distance at Touchwood Bliss"
              kicker="Resort vs city"
              title="Resort Wedding vs Traditional City Wedding: Why Touchwood Bliss Is the Perfect Destination"
              meta={["Touchwood Bliss", "6 min read", "Venue comparison"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 100, suffix: "%", label: "Pure veg kitchen" },
                { value: 4, suffix: " in 1", label: "Functions at one venue" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  For decades the wedding hall in the city was the default: book a date, call the vendors and
                  hope the traffic is kind. Today more couples ask a better question. Why not celebrate where
                  the whole family can stay, relax and be together?
                </p>
                <p>
                  Here is an honest comparison of a <strong>resort wedding in Igatpuri</strong> and a
                  traditional city wedding, for families looking for a <strong>luxury wedding venue near
                  Mumbai</strong> or a <strong>wedding venue near Nashik</strong>.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/blog1.jpg"
              alt="Floral mandap on a platform beside a pool with hills behind"
              eyebrow="The setting"
              title="A backdrop no banquet hall can copy"
              caption="Pool, lawns and hills"
            >
              <p>
                In a city hall the walls are the backdrop. At Touchwood Bliss, the lawns, the pool and the
                mountains do the work, and every photograph has open sky in it.
              </p>
              <p>
                Morning haldi in daylight, an evening ceremony with hills in the distance and a sparkling
                night reception are all possible at one venue.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Side by side" title="City hall vs Touchwood Bliss" />
              <Compare
                head={["What matters", "Traditional city wedding", "Resort wedding at Touchwood Bliss"]}
                rows={[
                  ["Setting", "Indoor halls with fixed décor and limited views.", "Open lawns, poolside setups and mountain views."],
                  ["Stay", "Guests book hotels or travel home late at night.", "Rooms and suites on site for family and guests."],
                  ["Functions", "Different venues or time slots for each event.", "Haldi, mehendi, sangeet and wedding at one resort."],
                  ["Food", "Outside caterers to coordinate.", "In-house catering with a pure veg kitchen; Jain options on request."],
                  ["Time", "A strict hall slot and city traffic.", "A relaxed schedule without rushing between places."],
                  ["Décor", "Standard hall décor, often rented.", "Themed décor designed around your story."],
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Where the city still wins:</strong> if most of your guests live minutes from the
                  hall and you want a short, simple event, a city banquet can be the most convenient choice.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Less stress" title="What a resort takes off your plate" />
              <Cards
                items={[
                  { title: "One booking", text: "Venue, stay, food and décor can be planned with one team instead of many vendors." },
                  { title: "No daily commute", text: "Family and guests stay on site, so nobody is stuck in traffic between functions." },
                  { title: "Easy for elders", text: "Short walks between rooms, lawns and dining keep the day comfortable for grandparents." },
                  { title: "Time together", text: "Guests share meals, evenings and mornings, which a one-night hall event rarely allows." },
                  { title: "Weather-aware setups", text: "Covered and open options help the team plan around the season." },
                  { title: "A coordinated team", text: "The in-house team runs the day so your parents can enjoy it." },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="What a resort wedding feels like" />
              <Marquee
                images={[
                  { src: "/assets/img/about_banner.jpeg", alt: "Colourful canopy beside the resort pool" },
                  { src: "/assets/img/banners/our_magic.jpg", alt: "Floral mandap under a white canopy with lawns around" },
                  { src: "/assets/img/gallery/reception/rec4.webp", alt: "Fairy-light reception lawn at night" },
                  { src: "/assets/img/crafted/reception_pinjara2.jpeg", alt: "Dome stage with flowers and a floral aisle" },
                  { src: "/assets/img/gallery/reception/rec8.webp", alt: "Couple on a swan-themed sofa at the reception" },
                  { src: "/assets/img/banners/anjsudmusic.webp", alt: "Couple dancing under cold fireworks at sangeet" },
                  { src: "/assets/img/gallery/wedding/wedding4.webp", alt: "Couple under a floral mandap with colour smoke" },
                  { src: "/assets/img/gallery_banner.jpeg", alt: "Purple floral mandap with hills behind" },
                ]}
              />
            </section>

            <Split
              image="/assets/img/banners/nehavilla.jpg"
              alt="A bride standing in front of the resort villa and pool"
              eyebrow="Stay"
              title="Luxury that is part of the celebration"
              caption="Rooms and suites on site"
              flip
            >
              <p>
                The bride gets ready, the family rests and guests wake up on the same property where the
                celebration happens. That is the real luxury of a resort wedding.
              </p>
              <p>
                It also helps if you are hosting a large family from different cities, since nobody has to
                think about where to stay or how to get back.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="A resort weekend" title="How the days can flow" />
              <Timeline
                items={[
                  { time: "Arrival", title: "Check in and relax", text: "Guests settle into their rooms and enjoy the lawns before the first function." },
                  { time: "Day 1 · Morning", title: "Haldi", text: "Daylight, open lawns and yellow décor." },
                  { time: "Day 1 · Evening", title: "Mehendi and sangeet", text: "Music, dance and lights by the pool or lawn." },
                  { time: "Day 2", title: "Wedding ceremony", text: "Pheras under the mandap, with hills in the frame." },
                  { time: "Day 2 · Night", title: "Reception", text: "Fairy lights, a shared dinner and time with everyone." },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Decide with confidence" title="Which one is right for you?" />
              <Duo
                left={{
                  title: "Choose a city wedding if…",
                  points: [
                    "Most guests live close to the hall",
                    "You want a short one-day event",
                    "Convenience matters more than the setting",
                  ],
                }}
                right={{
                  title: "Choose Touchwood Bliss if…",
                  points: [
                    "You want every function and stay at one place",
                    "A pure veg menu and traditional rituals matter",
                    "You want mountains and open lawns as your backdrop",
                    "A calm venue only a few hours from Mumbai or Nashik appeals to you",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Resort vs city wedding: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Celebrate where everyone can stay"
                text="Tell the Touchwood Bliss team your guest list and dates, and see how a resort wedding in Igatpuri can fit your family."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/best-mountain-wedding-resort-near-mumbai", title: "Best mountain wedding resort near Mumbai", image: "/assets/img/gallery/reception/rec6.webp" },
                  { href: "/igatpuri-vs-goa-destination-wedding-near-mumbai", title: "Igatpuri vs Goa for a destination wedding", image: "/assets/img/gallery/sangeet/sangeet5.webp" },
                  { href: "/dos-and-donts-of-planning-a-destination-wedding", title: "Do's and don'ts of planning a destination wedding", image: "/assets/img/crafted/ladkiwale.jpeg" },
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
