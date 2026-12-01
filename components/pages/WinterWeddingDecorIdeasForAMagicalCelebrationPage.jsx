import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import { Hero, Stats, SectionTitle, Marquee, CtaBand, Related } from "@/components/blog/BlogParts";

export default function WinterWeddingDecorIdeasForAMagicalCelebrationPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />

            <Hero
              image="/assets/img/banners/vowbanner.jpg"
              alt="Winter wedding décor ideas at Touchwood Bliss Igatpuri"
              kicker="Wedding Décor · Touchwood Bliss"
              title="Winter Wedding Décor Ideas for a Magical Celebration"
              meta={["Touchwood Bliss, Igatpuri", "4 min read", "Décor ideas"]}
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

            <article className="tbw-article">
              <h3 className="mb-3">Winter in the hills already looks like a celebration. Décor just completes it</h3>
              <p className="tbw-lead">
                Winter is one of the most loved wedding seasons in India, and in the hills of Igatpuri it
                feels even more special. Cool evenings, soft light and misty mountains give every
                celebration a warm, dreamy mood before a single flower is placed.
              </p>
              <p>
                {"At "}<strong>Touchwood Bliss</strong>{", a destination wedding resort in Igatpuri, the mountain backdrop does much of the work. These winter wedding décor ideas show how to build on it."}
              </p>
              <h3 className="mt-5">1. Let Fairy Lights Do the Glow</h3>
              <p>
                Winter evenings arrive early, which makes lighting the star of the décor. Warm fairy lights over the lawn aisle, strung across trees and draped over seating areas turn an ordinary evening into a glowing one. Warm white tones feel cosy and photograph beautifully against the dark hills.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/tentlawn.jpg" alt="Fairy-lit lawn aisle at night at Touchwood Bliss" loading="lazy" decoding="async" />
                </div>
                <figcaption>A lawn that glows</figcaption>
              </figure>
              <h3 className="mt-5">2. Choose a Warm, Rich Colour Palette</h3>
              <p>
                Cool weather suits deeper, warmer shades. Think marigold and saffron against ivory, blush with gold, or deep reds with touches of green. These colours feel festive and sit naturally against the green slopes of Igatpuri.
              </p>
              <h3 className="mt-5">3. Bring in Fresh Flowers and Marigolds</h3>
              <p>
                Marigold garlands, jasmine strings and seasonal blooms give a mandap or stage a traditional, fragrant look. Florals framing the pheras area or a heart-shaped photo frame for the reception add colour without feeling heavy.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/gallery/reception/rec1.webp" alt="Couple in a heart-shaped floral frame" loading="lazy" decoding="async" />
                </div>
                <figcaption>Florals that frame the moment</figcaption>
              </figure>
              <h3 className="mt-5">4. Candles and Lanterns for Evening Functions</h3>
              <p>
                Lanterns along walkways and candles at the sangeet or reception tables add intimacy. They also guide guests across the lawns after sunset in a soft, natural way.
              </p>
              <h3 className="mt-5">5. Create Cosy Corners for Guests</h3>
              <p>
                Winter weddings are as much about comfort as style. Cushioned lounge seating, warm blankets and a snack or chai counter give guests a place to sit and enjoy the evening. These small touches keep the celebration relaxed, which is what a destination wedding should feel like.
              </p>
              <h3 className="mt-5">6. Use the Mountains as Your Backdrop</h3>
              <p>
                The best décor works with the setting, not against it. An open-air stage beside the pool or a floral canopy on the lawn lets the hills frame every photograph.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/slider4.jpeg" alt="Floral stage by the pool with mountains behind" loading="lazy" decoding="async" />
                </div>
                <figcaption>Open-air ceremonies</figcaption>
              </figure>
              <h3 className="mt-5">7. Plan Décor Around the Time of Day</h3>
              <p>
                A haldi in soft morning light calls for bright yellows and marigold, while evening functions suit lights and candles. Planning décor around the time of each function keeps every event looking its best.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/haldi_decor.jpeg" alt="Yellow Haldi setup beside the pool" loading="lazy" decoding="async" />
                </div>
                <figcaption>Haldi in morning light</figcaption>
              </figure>
              <h3 className="mt-5">Winter Wedding Décor at Touchwood Bliss, Igatpuri</h3>
              <p>
                {"If you are searching for "}<strong>winter wedding décor ideas</strong>{" in a destination setting, Touchwood Bliss offers lawns, poolside spaces and mountain views that suit all of them. It is a pure vegetarian wedding resort near Mumbai and Nashik, and the team can help you plan décor for each function."}
              </p>
              <h3 className="mt-5">Explore More Wedding Venue Guides</h3>
              <ul>
                <li><a href="/best-wedding-venue-in-igatpuri">Best wedding venue in Igatpuri</a></li>
                <li><a href="/best-mountain-wedding-resort-near-mumbai">Best mountain wedding resort near Mumbai</a></li>
                <li><a href="/best-destination-wedding-resorts-near-mumbai">Best destination wedding resorts near Mumbai</a></li>
                <li><a href="/dos-and-donts-of-planning-a-destination-wedding">Dos and don&rsquo;ts of planning a destination wedding</a></li>
              </ul>
            </article>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="A glimpse of Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/slider4.jpeg", alt: "Floral stage by the pool with mountains behind" },
                  { src: "/assets/img/haldi_decor.jpeg", alt: "Yellow Haldi setup beside the pool" },
                  { src: "/assets/img/gallery/wedding/wedding2.webp", alt: "Couple under a floral mandap" },
                  { src: "/assets/img/gallery/reception/rec1.webp", alt: "Couple in a heart-shaped floral frame" },
                  { src: "/assets/img/slider3.jpeg", alt: "Couple under a sunflower arch" },
                  { src: "/assets/img/gallery/wedding/wedding1.webp", alt: "Bride and groom under a floral canopy" },
                  { src: "/assets/img/slider1.jpeg", alt: "Guests celebrating beside the pool at Touchwood Bliss" },
                  { src: "/assets/img/farmside.jpg", alt: "Evening lawn setup with hills behind at Touchwood Bliss" },
                ]}
              />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready to plan your fairytale wedding?"
                text="Share your dates and ideas with the Touchwood Bliss team and let your celebration start taking shape in the hills of Igatpuri."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/give-your-bride-a-special-beginning-at-the-bridal-villa-at-touchwood-bliss", title: "Give Your Bride a Special Beginning at the Bridal Villa at Touchwood Bliss", image: "/assets/img/blogs/bridal-villa-1.jpg" },
                  { href: "/wedding-accommodation-how-to-make-your-guests-feel-at-home", title: "Wedding Accommodation: How to Make Your Guests Feel at Home", image: "/assets/img/blogs/guest-stay-1.jpg" },
                  { href: "/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue", title: "Top Reasons Touchwood Bliss Is the Perfect Pure Veg Wedding Venue", image: "/assets/img/best-wedding-resort-near-mumbai.jpeg" },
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
              <img
                src="/assets/img/whatsapp.png"
                loading="lazy"
                width={60}
                height={60}
                alt="whatsapp icon"
                className="img-fluid"
              />
            </a>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}
