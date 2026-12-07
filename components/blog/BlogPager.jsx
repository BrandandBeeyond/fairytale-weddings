"use client";
import { useEffect, useState } from "react";
import "./blog-pager.css";

// Paginates the blog cards that are already rendered inside #<targetId>.
// All cards stay in the server HTML (good for SEO / no-JS); this only hides the ones not on the current page.
export default function BlogPager({ targetId = "blog-grid", perPage = 6 }) {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);

  useEffect(() => {
    const grid = document.getElementById(targetId);
    if (!grid) return;
    const count = grid.children.length;
    const pages = Math.max(1, Math.ceil(count / perPage));
    setTotal(pages);
    const q = parseInt(new URLSearchParams(window.location.search).get("page") || "1", 10);
    if (q >= 1 && q <= pages) setPage(q);
  }, [targetId, perPage]);

  useEffect(() => {
    const grid = document.getElementById(targetId);
    if (!grid) return;
    [...grid.children].forEach((el, i) => {
      const show = i >= (page - 1) * perPage && i < page * perPage;
      el.style.display = show ? "" : "none";
    });
  }, [page, total, targetId, perPage]);

  const go = (p) => {
    if (p < 1 || p > total || p === page) return;
    setPage(p);
    try {
      const url = p === 1 ? window.location.pathname : `${window.location.pathname}?page=${p}`;
      window.history.replaceState(null, "", url);
    } catch (e) {}
    const grid = document.getElementById(targetId);
    if (grid) {
      const y = grid.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (total <= 1) return null;
  const nums = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav className="blog-pager" aria-label="Blog pages">
      <button type="button" className="blog-pager__btn" onClick={() => go(page - 1)} disabled={page === 1}>
        &larr; Previous
      </button>
      <div className="blog-pager__nums">
        {nums.map((n) => (
          <button
            key={n}
            type="button"
            className={`blog-pager__num${n === page ? " is-active" : ""}`}
            onClick={() => go(n)}
            aria-current={n === page ? "page" : undefined}
            aria-label={`Page ${n}`}
          >
            {n}
          </button>
        ))}
      </div>
      <button type="button" className="blog-pager__btn" onClick={() => go(page + 1)} disabled={page === total}>
        Next &rarr;
      </button>
    </nav>
  );
}
