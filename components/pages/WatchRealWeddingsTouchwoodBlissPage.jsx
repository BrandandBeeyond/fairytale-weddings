import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
import "@/components/blog/blog-rush.css";
import "@/components/blog/blog-watch.css";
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

const SLUG = "watch-real-weddings-at-touchwood-bliss-igatpuri-video-photos";
const TITLE = "Watch Real Weddings at Touchwood Bliss, Igatpuri: Video and Photos";
const DESC =
  "See real moments from weddings at Touchwood Bliss, Igatpuri: a resort video, a photo wall and what to expect for your own wedding near Mumbai.";

const FAQS = [
  {
    q: "Where can I watch videos of weddings at Touchwood Bliss?",
    a: "You can watch the resort video on this page and see more on the official Touchwood Bliss YouTube channel and Instagram page.",
  },
  {
    q: "Are the photos on this page from real weddings?",
    a: "The photos in the photo wall are from celebrations at Touchwood Bliss. The gallery page has many more.",
  },
  {
    q: "Can all wedding functions be hosted at Touchwood Bliss?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at the resort, with in-house catering and rooms for guests.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly three hours by road, and a short drive from Nashik.",
  },
  {
    q: "Do you offer pure veg and Jain menus?",
    a: "Yes. Touchwood Bliss is a pure vegetarian resort, and Jain menus can be planned function by function.",
  },
  {
    q: "Can I visit before booking?",
    a: "Yes. Message the team on WhatsApp or use the contact page to arrange a visit.",
  },
  {
    q: "How do I check dates for my wedding?",
    a: "Send your dates and guest count through the contact page or WhatsApp, and the team will tell you what is available.",
  },
  {
    q: "Where can I see more wedding photos?",
    a: "Visit the gallery page on this website, and follow Touchwood Bliss on Instagram for recent celebrations.",
  },
];

export default function WatchRealWeddingsTouchwoodBlissPage() {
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
              image="/assets/img/gallery/barat_swagat/baarat5.webp"
              datePublished="2026-12-24T11:30:00+05:30"
              keywords={["Touchwood Bliss wedding video", "real weddings Igatpuri", "wedding photos Touchwood Bliss", "Fairytale Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/barat_swagat/baarat5.webp"
              alt="A couple arriving on a flower-decked quad bike amid coloured smoke and family at Touchwood Bliss"
              kicker="See it to believe it"
              title="Watch Real Weddings at Touchwood Bliss, Igatpuri"
              meta={["Touchwood Bliss Weddings", "4 min read", "24 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Photos on a website are one thing. Moving pictures of real families, real music and real hills
                  are another. Here is a look at what a wedding at Touchwood Bliss feels like.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-video tbw-reveal">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/96lBBs1730o"
                    title="Touchwood Bliss: nature inspired weddings by the mountains, an intimate wedding destination near Mumbai"
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="tbw-video-cap">
                  Touchwood Bliss: Nature Inspired Weddings by the Mountains, an intimate wedding destination near Mumbai.
                  Video from the official Touchwood Bliss YouTube channel.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Moments" title="A photo wall from our celebrations" />
              <div className="tbw-wrap">
                <div className="tbw-wall">
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/barat_swagat/baarat3.webp" alt="Family celebrating a baraat welcome with coloured smoke" loading="lazy" /><figcaption>The baraat welcome</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/sangeet/sangeet4.webp" alt="A couple on a sofa under fairy lights during a sangeet" loading="lazy" /><figcaption>Sangeet evening</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/haldi/haldi6.webp" alt="A yellow drape swing with marigold garlands and hills behind" loading="lazy" /><figcaption>Haldi décor</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/barat_swagat/baarat6.webp" alt="A baraat with a band, a groom on a horse and guests in colourful outfits" loading="lazy" /><figcaption>Baraat band</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/sangeet/sangeet5.webp" alt="A couple making an entry with sparklers and smoke" loading="lazy" /><figcaption>Grand entry</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/haldi/haldi10.webp" alt="A yellow and white floral entrance with a marigold path" loading="lazy" /><figcaption>Haldi entrance</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/wedding/wedding7.webp" alt="A newly married couple celebrating under a purple canopy" loading="lazy" /><figcaption>Just married</figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/gallery/wedding/wedding9.webp" alt="A couple seated in front of a green and lilac floral arch" loading="lazy" /><figcaption>Wedding portraits</figcaption></figure>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="What you will see" title="From the first dance to the last goodbye" />
              <Cards
                items={[
                  { title: "Arrivals and baraat", text: "Colour, music and family dancing at the welcome." },
                  { title: "Haldi and mehendi", text: "Yellow drapes, marigolds and sunlit lawns." },
                  { title: "Sangeet nights", text: "Fairy lights, grand entries and a big dance floor." },
                  { title: "The wedding itself", text: "Mandaps and stages with the Igatpuri hills behind." },
                  { title: "Stay and food", text: "Rooms for family on the property and a pure veg kitchen." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Liked what you saw?</h3>
                    <p>Tell the team your dates and ideas and plan a visit.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I watched the wedding video and photos on your blog and would like to plan a wedding at Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Plan a visit on WhatsApp</a>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Follow along" title="More real celebrations, every week" />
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
                <h2 className="tbw-h2">Your wedding could be next</h2>
                <p>
                  Share your dates and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I watched the wedding video and photos on your blog and would like to plan a wedding at Touchwood Bliss. Kindly connect - Thanks"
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
              <SectionTitle eyebrow="Good to know" title="Real weddings: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Want a wedding like this?"
                text="Share your dates with the Touchwood Bliss team and start planning your own fairytale."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/sangeet-night-ideas-destination-wedding-touchwood-bliss", title: "14 sangeet night ideas", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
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
