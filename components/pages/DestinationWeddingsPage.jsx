import HeaderAbout from "@/components/layout/HeaderAbout";
import FooterAbout from "@/components/layout/FooterAbout";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import RitualTabs from "@/components/blog/RitualTabs";
import { Stats, Split, SectionTitle, Cards, Marquee, CtaBand, Related } from "@/components/blog/BlogParts";
import { CheckList, Chips, RouteMap } from "@/components/blog/DestinationParts";
import "@/components/blog/destination-extras.css";

export default function DestinationWeddingsPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <HeaderAbout />
          <section className="position-relative aboutbanner">
            <div className="d-flex justify-content-center align-items-center h-100">
              <h1 className="text-center text-black maintitle top-down-about" style={{ fontSize: "55px" }}>
                The Best Wedding Resort Near Mumbai
              </h1>
            </div>
          </section>
          <section className="sec-padding position-relative abtwedding mt-min-4 aboutmt">
            <img
              decoding="async"
              loading="lazy"
              src="/assets/img/leftbannerleaf.svg"
              className="img-fluid leftleaf"
              data-aos-duration="1100"
              data-aos="flip-down"
              alt=""
            />{" "}
            <img
              decoding="async"
              loading="lazy"
              src="/assets/img/rightleaf.svg"
              className="img-fluid rightleaf"
              data-aos-duration="1100"
              data-aos="flip-down"
              alt=""
            />
            <div className="container-fluid">
              <div className="row justify-content-center">
                <div className="col-lg-9 text-center">
                  <div className="sec_para my-2 pt-4">
                    <p className="z-up" data-aos="fade-up" data-aos-duration="1000" data-aos-offset="100">
                      Imagine taking your wedding vows with the majestic mountains as your witness, surrounded
                      by fresh air, open skies, and the blessings of nature.
                    </p>
                  </div>
                  <div className="sec_para my-2">
                    <p className="z-up" data-aos="fade-up" data-aos-duration="1000" data-aos-offset="120">
                      Just a few hours from Mumbai, there exists a destination where weddings feel deeply
                      personal, beautifully intimate, and truly unforgettable.
                    </p>
                  </div>
                  <div className="sec_para my-2">
                    <p className="z-up" data-aos="fade-up" data-aos-duration="1000" data-aos-offset="120">
                      Welcome to Touchwood Bliss, Igatpuri, one of the most sought-after destination wedding
                      resorts near Mumbai, where families celebrate love amidst nature. Here, weddings are not
                      just events. They are heartcrafted celebrations of togetherness.
                    </p>
                  </div>
                  <div className="mt-2 mt-sm-3 mt-md-5">
                    <a
                      href="https://www.touchwoodbliss.com/igatpuri-resorts-for-wedding.php"
                      className="btn enquirebtn"
                      target="_blank"
                    >
                      Know More
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="sec-padding position-relative destibanner" style={{ height: "700px" }}>
            <div className="head_sec">
              <div className="position-relative">
                <h2
                  className="text-head sec_title "
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-offset="100"
                  style={{ fontSize: "30px" }}
                >
                  Fairytale Destination Weddings by the Mountains
                </h2>
                <img
                  decoding="async"
                  loading="lazy"
                  src="/assets/img/btmleaves.png"
                  className="img-fluid btmleaves"
                  alt=""
                />
              </div>
            </div>
          </section>

          {/* Everything above this line is your original banner, intro and mountain banner, unchanged. */}
          <div className="tbw-blog">
            <BlogEnhancer />

            <div className="tbw-flat">
              <Stats
                items={[
                  { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
                  { value: 13000, suffix: "+", label: "Google reviews" },
                  { value: 600, suffix: "+", label: "WedMeGood reviews" },
                  { value: 300, suffix: "+", label: "WeddingWire reviews" },
                ]}
              />
            </div>

            {/* ---------- why choose ---------- */}
            <section className="tbw-section">
              <SectionTitle eyebrow="Five reasons" title="Why Choose Touchwood Bliss for Your Destination Wedding" />
              <Cards
                items={[
                  {
                    title: "Scenic Mountain Wedding Venue",
                    text: "Celebrate your wedding surrounded by panoramic views of the Sahyadri mountains. The natural backdrop creates breathtaking moments for your pheras and wedding photography.",
                  },
                  {
                    title: "Perfect Destination Wedding Near Mumbai",
                    text: "Located in Igatpuri, just 2.5–3 hours from Mumbai, the venue offers a peaceful destination experience without the hassle of long travel for your guests.",
                  },
                  {
                    title: "Elegant Wedding Lawns & Banquets",
                    text: "From vibrant haldi ceremonies to grand receptions, our beautifully designed lawns and banquet spaces can host every wedding function seamlessly.",
                  },
                  {
                    title: "Pure Vegetarian & Jain Friendly Weddings",
                    text: "Touchwood Bliss specializes in pure vegetarian and Jain wedding celebrations, making it a preferred wedding destination for families who value tradition and sattvik hospitality.",
                  },
                  {
                    title: "Guest Stay & Celebration Together",
                    text: "With comfortable accommodations available for guests, families can celebrate multiple wedding functions together in a relaxed destination setting.",
                  },
                ]}
              />
            </section>

            {/* ---------- rituals ---------- */}
            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Every function" title="Celebrate Every Wedding Ritual Beautifully" />
              <RitualTabs
                items={[
                  {
                    title: "Haldi Ceremony",
                    icon: "sun",
                    text: "Bright morning celebrations filled with flowers, music, and happiness.",
                    image: "/assets/img/gallery/haldi/haldi9.webp",
                  },
                  {
                    title: "Mehendi Celebration",
                    icon: "leaf",
                    text: "Colorful gatherings where family and friends enjoy music, art, and joyful conversations.",
                    image: "/assets/img/gallery/sangeet/sangeet4.webp",
                  },
                  {
                    title: "Sangeet Night",
                    icon: "music",
                    text: "An evening of dance, music, and celebration under the stars.",
                    image: "/assets/img/gallery/sangeet/sangeet2.webp",
                  },
                  {
                    title: "Wedding Ceremony",
                    icon: "flame",
                    text: "Sacred pheras surrounded by mountains, nature, and blessings.",
                    image: "/assets/img/gallery/wedding/wedding7.webp",
                  },
                  {
                    title: "Grand Reception",
                    icon: "spark",
                    text: "An elegant evening where families celebrate the beginning of a new journey.",
                    image: "/assets/img/gallery/reception/rec5.webp",
                  },
                ]}
              />
            </section>

            {/* ---------- venue surrounded by nature ---------- */}
            <Split
              image="/assets/img/farmside.jpg"
              alt="Wedding lawn with seating and the mountains behind at Touchwood Bliss"
              eyebrow="The setting"
              title="A Wedding Venue Surrounded by Nature"
              caption="Lawns with a mountain view"
            >
              <p>
                Unlike traditional banquet halls, Touchwood Bliss offers a wedding experience where nature
                becomes part of the celebration.
              </p>
              <CheckList
                title="Couples love this venue for:"
                items={[
                  "Stunning mountain views",
                  "Fresh air and peaceful surroundings",
                  "Beautiful outdoor lawns for wedding ceremonies",
                  "Spacious settings for photography and celebrations",
                  "A calm and spiritual environment perfect for sacred rituals",
                ]}
              />
              <p>It is a place where weddings feel soulful and meaningful.</p>
            </Split>

            {/* ---------- location ---------- */}
            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <div className="tbw-wrap">
                <div className="tbw-split tbw-split--flip">
                  <div className="tbw-split__media tbw-reveal tbw-reveal--right" style={{ padding: 0 }}>
                    <RouteMap />
                  </div>
                  <div className="tbw-reveal tbw-reveal--left">
                    <span className="tbw-eyebrow">Getting here</span>
                    <h2 className="tbw-h2">Convenient Location for Guests</h2>
                    <p>One of the biggest advantages of hosting your wedding in Igatpuri is accessibility.</p>
                    <Chips
                      title="Touchwood Bliss is easily reachable from:"
                      items={["Mumbai", "Thane", "Navi Mumbai", "Pune", "Nashik"]}
                    />
                    <p>
                      Guests can enjoy a destination wedding experience without long travel, making it ideal
                      for families planning weddings near Mumbai.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- intimate and grand ---------- */}
            <Split
              image="/assets/img/venuedecor.jpg"
              alt="Floral mandap with chairs facing the mountains at Touchwood Bliss"
              eyebrow="Any guest list"
              title="Perfect for Intimate & Grand Destination Weddings"
              caption="Flexible spaces"
              flip
            >
              <p>
                Whether you are planning a close family celebration or a grand wedding event, Touchwood Bliss
                offers flexible spaces and arrangements for your special day.
              </p>
              <CheckList
                title="Families choose this venue for:"
                items={[
                  "Destination weddings near Mumbai",
                  "Mountain weddings in Igatpuri",
                  "Pure vegetarian wedding celebrations",
                  "Jain weddings and cultural ceremonies",
                  "Nature-inspired wedding experiences",
                ]}
              />
              <p>Every wedding here becomes a beautiful story of love, blessings, and togetherness.</p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="A glimpse of Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/slider1.jpeg", alt: "Guests celebrating beside the pool" },
                  { src: "/assets/img/tentlawn.jpg", alt: "Fairy-lit lawn aisle at night" },
                  { src: "/assets/img/slider3.jpeg", alt: "Couple under a sunflower arch" },
                  { src: "/assets/img/reception.jpg", alt: "Couple entering their reception under string lights" },
                  { src: "/assets/img/poolsidelawn.jpg", alt: "Poolside lawn stage with a carved backdrop" },
                  { src: "/assets/img/slider4.jpeg", alt: "Floral stage by the pool with mountains behind" },
                  { src: "/assets/img/slider2.jpeg", alt: "Sunflower mandap on the lawn" },
                  { src: "/assets/img/venuebanner.jpg", alt: "Pastel floral mandap with hills behind it" },
                ]}
              />
            </section>

            {/* ---------- closing ---------- */}
            <section className="tbw-section">
              <div className="tbw-narrow tbw-note tbw-reveal">
                <span className="tbw-eyebrow">Your day</span>
                <h2 className="tbw-h2">Plan Your Dream Wedding Near Mumbai</h2>
                <p>
                  If you are searching for the best wedding resort near Mumbai, Touchwood Bliss offers the
                  perfect combination of nature, celebration, and heartfelt hospitality.
                </p>
                <p>
                  Our team helps you create a seamless wedding experience so that you can focus on what truly
                  matters — celebrating your new journey with the people you love.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Start Your Wedding Journey With Us"
                text="Your wedding deserves a destination that reflects the beauty of your love story. Celebrate your special day amidst mountains, nature, and heartfelt celebrations at Touchwood Bliss, Igatpuri. Enquire Now to Check Availability for Your Wedding Date. Begin your forever in a place where memories are crafted with love."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  {
                    href: "/best-mountain-wedding-resort-near-mumbai",
                    title: "Best mountain wedding resort near Mumbai",
                    image: "/assets/img/weddings/weddingbanner.webp",
                  },
                  {
                    href: "/igatpuri-vs-goa-destination-wedding-near-mumbai",
                    title: "Why couples are choosing Igatpuri over Goa for destination weddings",
                    image: "/assets/img/slider1.jpeg",
                  },
                  {
                    href: "/dos-and-donts-of-planning-a-destination-wedding",
                    title: "Dos and don’ts of planning a destination wedding",
                    image: "/assets/img/slider2.jpeg",
                  },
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
                decoding="async"
                src="/assets/img/whatsapp.png"
                loading="lazy"
                width={60}
                height={60}
                alt="whatsapp icon"
                className="img-fluid"
              />
            </a>
          </div>
          <FooterAbout />
        </main>
      </div>
    </>
  );
}
