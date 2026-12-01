import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import { Hero, Stats, SectionTitle, Marquee, CtaBand, Related } from "@/components/blog/BlogParts";

export default function GiveYourBrideASpecialBeginningAtTheBridalVillaPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />

            <Hero
              image="/assets/img/blogs/bridal-villa-1.jpg"
              alt="Bridal Villa at Touchwood Bliss Igatpuri"
              kicker="Bridal Villa · Touchwood Bliss"
              title="Give Your Bride a Special Beginning at the Bridal Villa at Touchwood Bliss"
              meta={["Touchwood Bliss, Igatpuri", "3 min read", "Bridal Villa guide"]}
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
              <h3 className="mb-3">Before the pheras, the haldi and the dance floor, there is the morning she wakes up as a bride</h3>
              <p className="tbw-lead">
                The days before a wedding set the tone for everything that follows. A calm, comfortable
                space for the bride and her family can change how the whole celebration feels.
              </p>
              <p>
                {"At "}<strong>Touchwood Bliss</strong>{" in Igatpuri, that space is the Bridal Villa, described by the resort as India&rsquo;s first and only biophilic bridal villa, set in the Sahyadri hills."}
              </p>
              <h3 className="mt-5">A Villa Designed Around Nature</h3>
              <p>
                Biophilic design brings nature into the space itself. The idea is simple: a bride who wakes up to birdsong, soft light and green hills starts her wedding day calm instead of rushed. Mehendi, getting ready and quiet family moments all happen in a setting that feels peaceful.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/blogs/bridal-villa-1.jpg" alt="Bridal Villa at Touchwood Bliss Igatpuri" loading="lazy" decoding="async" />
                </div>
                <figcaption>The Bridal Villa</figcaption>
              </figure>
              <h3 className="mt-5">A Bridal Closet for Every Outfit</h3>
              <p>
                A wedding means many outfits across many functions. The villa includes a bridal closet, so lehengas, jewellery and accessories stay organised and within reach while she gets ready.
              </p>
              <h3 className="mt-5">A Bathtub Experience to Unwind</h3>
              <p>
                Pre-wedding days can be tiring. A bathtub in the villa gives the bride a quiet moment to relax before haldi, mehendi or the main ceremony begins.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/blogs/bridal-villa-2.jpg" alt="Bridal Villa interior with bathtub" loading="lazy" decoding="async" />
                </div>
                <figcaption>Space to unwind</figcaption>
              </figure>
              <h3 className="mt-5">A Family Haven for Her Closest People</h3>
              <p>
                A bride rarely gets ready alone. Sisters, cousins, friends and parents tend to gather around her. The villa is built with comfort for her closest family in mind, so everyone can be together instead of scattered across rooms.
              </p>
              <h3 className="mt-5">Indoor Games and a Kids Pavilion</h3>
              <p>
                The villa&rsquo;s amenities include indoor games and a kids pavilion, so younger family members have something to enjoy while the bride and adults get ready. It keeps the atmosphere light for everyone.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/blogs/bridal-villa-3.jpg" alt="Family time at the Bridal Villa" loading="lazy" decoding="async" />
                </div>
                <figcaption>Time with family</figcaption>
              </figure>
              <h3 className="mt-5">Connected to the Full Touchwood Bliss Experience</h3>
              <p>
                The villa is part of the larger resort, so lawns, venues and functions are close by. The bride can move from getting ready to the celebration without long travel or stress. The resort is pure vegetarian and can also cater to Jain food preferences.
              </p>
              <h3 className="mt-5">Bridal Villa at Touchwood Bliss for Your Wedding in Igatpuri</h3>
              <p>
                {"If you are searching for a "}<strong>bridal villa for a destination wedding near Mumbai</strong>{", Touchwood Bliss offers a calm, nature-led space for the bride and her family. Speak to the team to check availability for your dates."}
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
                  { href: "/winter-wedding-decor-ideas-for-a-magical-celebration", title: "Winter Wedding Décor Ideas for a Magical Celebration", image: "/assets/img/tentlawn.jpg" },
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
