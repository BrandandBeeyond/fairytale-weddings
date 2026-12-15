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

const SLUG = "pure-veg-wedding-menu-ideas-destination-wedding-touchwood-bliss";
const TITLE = "Pure Veg Wedding Menu Ideas: How to Plan a Delicious Menu for Your Destination Wedding";
const DESC =
  "Pure veg and Jain wedding menu ideas for haldi, sangeet and the wedding feast, plus tips to plan a crowd-pleasing menu at Touchwood Bliss, Igatpuri.";

const FAQS = [
  {
    q: "Is Touchwood Bliss a pure vegetarian wedding venue?",
    a: "Yes. Touchwood Bliss has a fully pure veg kitchen with in-house catering, so you do not need to arrange separate vegetarian food or worry about mixing kitchens.",
  },
  {
    q: "Can Jain food be arranged for our wedding guests?",
    a: "Yes. Jain menus can be planned function by function. Share your requirements with the team early so Jain dishes can be planned and prepared separately where needed.",
  },
  {
    q: "Can we customise the wedding menu?",
    a: "Menus are planned around your functions and guests. Share your favourite dishes, regional preferences and dietary needs with the team, and discuss what can be created for each function.",
  },
  {
    q: "What should we serve at a haldi or mehendi?",
    a: "Light, easy-to-eat food works best: snacks, chaat, fresh juices and chaas, with something warm for cooler days. Keep portions small so guests can enjoy the rituals.",
  },
  {
    q: "How many dishes should a wedding menu have?",
    a: "Quality matters more than quantity. A balanced spread of starters, a few mains, breads and rice, and a good dessert section usually pleases everyone better than an endless list. Your caterer can suggest the right balance for your guest count.",
  },
  {
    q: "How do we handle guests from different regions?",
    a: "Include a few dishes from each region your guests come from, such as Maharashtrian, Gujarati, Punjabi or South Indian favourites, and balance them with crowd-pleasers. A pure veg kitchen makes this simple because every guest can eat everything.",
  },
  {
    q: "What about kids and elders?",
    a: "Add mild, simple dishes for kids and softer, lighter options for elders. Keep sweets and fried items balanced with fresh and steamed dishes.",
  },
  {
    q: "How do I plan a menu discussion with Touchwood Bliss?",
    a: "Send your dates, guest count and functions through the contact page or WhatsApp, and mention your food preferences. The team will guide you on the menu for each function.",
  },
];

export default function PureVegWeddingMenuIdeasTouchwoodBlissPage() {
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
              image="/assets/img/vows/nutri_food.webp"
              datePublished="2026-12-15T13:00:00+05:30"
              keywords={["pure veg wedding menu ideas", "Jain wedding menu", "pure veg destination wedding resort", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/vows/nutri_food.webp"
              alt="Lit wedding food counters on a lawn at dusk at Touchwood Bliss, Igatpuri"
              kicker="Wedding food guide"
              title="Pure Veg Wedding Menu Ideas for Your Destination Wedding"
              meta={["Touchwood Bliss Weddings", "8 min read", "15 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 100, suffix: "%", label: "Pure veg kitchen" },
                { value: 5, label: "Functions, each with its own menu plan" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Ask any guest what they remember about a wedding, and the answer is usually the food. A great
                  menu is warm, generous and thoughtful, and no one leaves wondering what they could eat.
                </p>
                <p>
                  <strong>In short:</strong> a pure veg wedding is not a limitation, it is a menu where every
                  guest can eat everything. At Touchwood Bliss, a pure veg kitchen with Jain menus planned
                  function by function makes it easy. Here are menu ideas and planning tips for your{" "}
                  <strong>pure veg destination wedding</strong>.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/vows/perfect_event.jpg"
              alt="Round tables laid out under fairy lights on a lawn at dusk at Touchwood Bliss"
              eyebrow="Why pure veg works"
              title="One kitchen, every guest at the same table"
              caption="Food for everyone"
            >
              <p>
                In a pure veg kitchen there are no awkward questions about what is safe to eat. Elders who
                follow strict food customs, Jain families, and young guests who just want a good meal can
                all enjoy the same spread.
              </p>
              <p>
                It also keeps pooja days, fasting guests and sattvik preferences simple, because the whole
                menu is designed around them from the start.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Menu building blocks" title="Eight parts of a memorable wedding menu" />
              <Cards
                items={[
                  { title: "1. Welcome drinks", text: "Fresh juices, cooling coolers and mocktails to greet guests after the journey." },
                  { title: "2. Starters and snacks", text: "Hot, crisp starters and a few chaat options to keep the first hour lively." },
                  { title: "3. Live counters", text: "Counters where dishes are made fresh add energy and let guests pick what they like." },
                  { title: "4. Main course", text: "A balanced mix of dals, vegetables, paneer dishes and regional favourites." },
                  { title: "5. Breads and rice", text: "Fresh breads, pulao or biryani-style rice and simple steamed options." },
                  { title: "6. Regional corners", text: "A few dishes from each guest region make everyone feel at home." },
                  { title: "7. Desserts", text: "A mix of traditional sweets and a few modern desserts to end on a high." },
                  { title: "8. Something late", text: "Hot tea, coffee or a light bite for late-night guests after the sangeet." },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Function by function" title="What to serve at each celebration" />
              <Timeline
                items={[
                  { time: "Haldi", title: "Light and fresh", text: "Easy snacks, fresh juices, chaas and fruit, so guests can enjoy the rituals without feeling heavy." },
                  { time: "Mehendi", title: "Chaat and comfort", text: "Chaat counters, finger food and warm drinks that are easy to eat while sitting and chatting." },
                  { time: "Sangeet", title: "Starters, counters and mocktails", text: "Crisp starters, live counters and a festive mocktail bar to keep the energy up." },
                  { time: "Wedding", title: "The grand feast", text: "A full lunch or dinner with a balanced spread of mains, breads, rice and desserts." },
                  { time: "Reception", title: "Celebration dinner", text: "A rich, varied spread with regional favourites and a standout dessert section." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> these are ideas to start the conversation. Your final menu is
                  planned with the resort team based on your guests, functions and season.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/haldi/haldi8.webp"
              alt="Family and friends celebrating around the couple at a haldi ceremony"
              eyebrow="Sattvik and Jain"
              title="Menus that respect every tradition"
              caption="Food and family together"
              flip
            >
              <p>
                Touchwood Bliss is known for pure vegetarian and Jain-friendly weddings. Jain menus are
                planned function by function, so families who follow Jain food customs can enjoy every
                celebration without compromise.
              </p>
              <p>
                If you want sattvik menus for pooja or specific rituals, share your needs early so the team
                can plan accordingly.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Know your guests" title="Plan the menu around who is coming" />
              <Compare
                head={["Guest group", "What they usually enjoy", "Menu tip"]}
                rows={[
                  ["Elders", "Simple, familiar, easy-to-digest dishes.", "Offer lighter options and a seated meal area."],
                  ["Kids", "Mild flavours, pasta, fries and sweets.", "Add a small kids' section with simple dishes."],
                  ["Jain guests", "Dishes prepared according to Jain customs.", "Plan Jain dishes separately for each function."],
                  ["Health-conscious guests", "Fresh salads, grilled and steamed dishes.", "Balance fried and rich food with lighter picks."],
                  ["Regional families", "Dishes from home, such as Maharashtrian, Gujarati, Punjabi or South Indian.", "Include a few signature dishes from each region."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations worth feasting at" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/reception/rec4.webp", alt: "Reception lawn with tables and fairy lights" },
                  { src: "/assets/img/blogs/guest-stay-1.jpg", alt: "Lawn seating with lanterns and mountains at dusk" },
                  { src: "/assets/img/gallery/barat_swagat/baarat3.webp", alt: "Women in colourful sarees celebrating at the baraat" },
                  { src: "/assets/img/gallery/sangeet/sangeet3.webp", alt: "Couple under chandeliers at the sangeet" },
                  { src: "/assets/img/classic/swgat-2.jpeg", alt: "Staff welcoming guests with letter boards" },
                  { src: "/assets/img/crafted/reception_pinjara.jpeg", alt: "Fairy-lit lawn set for the reception dinner" },
                  { src: "/assets/img/gallery/haldi/haldi3.webp", alt: "Haldi guests dancing and laughing together" },
                  { src: "/assets/img/gallery/reception/rec2.webp", alt: "Family watching the couple on the reception stage" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Choose your style" title="Live counters or traditional thali?" />
              <Duo
                left={{
                  title: "Live counters",
                  points: [
                    "Fresh, lively and interactive",
                    "Lets guests pick what they like",
                    "Great for sangeet and reception",
                  ],
                }}
                right={{
                  title: "Traditional thali or seated meal",
                  points: [
                    "Warm, familiar and unhurried",
                    "Perfect for the wedding feast and rituals",
                    "Comfortable for elders and large families",
                    "Many couples mix both across functions",
                  ],
                }}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Avoid the slip-ups" title="Six menu mistakes to avoid" />
              <Cards
                items={[
                  { title: "Too many dishes", text: "A shorter, well-made menu beats a huge one where nothing is memorable." },
                  { title: "Ignoring dietary needs", text: "Collect Jain, allergy and special diet needs before you finalise the menu." },
                  { title: "Forgetting the elders", text: "Make sure there are soft, light and familiar options and comfortable seating." },
                  { title: "Skipping a kids' section", text: "Hungry children can make a long evening harder for everyone." },
                  { title: "Not matching the season", text: "Serve warm, comforting dishes in cooler months and cooling drinks in summer." },
                  { title: "Deciding too late", text: "Discuss the menu with the team well before the wedding week." },
                ]}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Saurabh & Rutuja"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan your menu</span>
                <h2 className="tbw-h2">Talk food with Touchwood Bliss</h2>
                <p>
                  Share your dates, guest count and food preferences through the{" "}
                  <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to discuss pure veg and Jain menu options. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Read why families love us as a{" "}
                  <a href="/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue">pure veg wedding venue</a>{" "}
                  or browse the <a href="/gallery">photo gallery</a>.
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
              <SectionTitle eyebrow="Good to know" title="Pure veg wedding menu: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Let's plan a menu your guests will remember"
                text="Tell the Touchwood Bliss team your guest list and food preferences, and plan a pure veg destination wedding in Igatpuri."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue", title: "Why Touchwood Bliss is a perfect pure veg wedding venue", image: "/assets/img/haldi_decor.jpeg" },
                  { href: "/best-wedding-venue-in-igatpuri", title: "Best wedding venue in Igatpuri", image: "/assets/img/slider3.jpeg" },
                  { href: "/wedding-accommodation-how-to-make-your-guests-feel-at-home", title: "Wedding accommodation: make your guests feel at home", image: "/assets/img/gallery/reception/rec6.webp" },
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
