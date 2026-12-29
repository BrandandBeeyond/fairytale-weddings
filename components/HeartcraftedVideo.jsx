"use client";
import { useEffect, useRef } from "react";

// "Our Heartcrafted Moments" with a silent background video.
// The video downloads and plays only when the section scrolls into view, and pauses when it leaves.
export default function HeartcraftedVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // browsers only allow autoplay when muted
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <section className="ourwork mt-15">
      <img
        decoding="async"
        loading="lazy"
        src="/assets/img/workdhabba.svg"
        className="img-fluid workcut"
        alt=""
      />
      <div className="ourworkoverlay" style={{ height: 160 }} />
      <h4 className="text-head sec_title worktitle">Our Heartcrafted Moments</h4>
      {/* The video is taller than its frame so the black bars in the footage are cropped out */}
      <div className="workslide1 w-100 overflow-hidden" style={{ height: "clamp(340px, 38vw, 620px)" }}>
        <video
          ref={ref}
          style={{
            position: "absolute",
            top: "-18%",
            left: 0,
            width: "100%",
            height: "136%",
            objectFit: "cover",
          }}
          src="/assets/img/weddings/heartcrafted-bg.mp4"
          poster="/assets/img/weddings/heartcrafted-bg-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
