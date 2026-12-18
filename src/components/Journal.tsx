"use client";
import { useState } from "react";
import Link from "next/link";
import type { BlogArticle } from "@/lib/blog";
export default function Journal({
  posts,
}: {
  posts: Omit<BlogArticle, "content">[];
}) {
  const [q, Q] = useState(""),
    [cat, C] = useState("");
  const result = posts.filter(
    (p) =>
      (!cat || cat === p.category) &&
      [p.title, p.description, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const [first, ...rest] = result;
  return (
    <div className="journal">
      <header>
        <div>
          <small className="violet">RAJINIKANTH VADLA / BLOG</small>
          <h1>
            AI engineering <em>notes.</em>
          </h1>
        </div>
        <p>
          Field notes on deploying models, running agents and building a career
          in AI infrastructure.{" "}
          <Link className="underline underline-offset-4" href="/news/">See workshops and batch updates</Link>
        </p>
      </header>
      <div className="libraryTools">
        <input
          aria-label="Search articles"
          placeholder="Search articles and tools"
          type="search"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select
          aria-label="Filter articles by topic"
          value={cat}
          onChange={(e) => C(e.target.value)}
        >
          <option value="">All topics</option>
          {Array.from(new Set(posts.map((p) => p.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <span aria-live="polite">{result.length} articles</span>
      </div>
      {first ? (
        <Link className="featureStory" href={"/blog/" + first.slug + "/"}>
          <div>
            <small>
              {first.category} · {first.readTime}
            </small>
            <h2>{first.title}</h2>
            <p>{first.description}</p>
            <b>Read article</b>
          </div>
          {first.coverImage ? (
            <img alt="" src={first.coverImage} />
          ) : (
            <div className="wave" aria-hidden>
              {Array.from({ length: 32 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    transform:
                      "rotate(" + i * 5 + "deg) translateX(" + i * 2 + "px)",
                  }}
                />
              ))}
            </div>
          )}
        </Link>
      ) : (
        <button
          onClick={() => {
            Q("");
            C("");
          }}
        >
          No articles found. Reset filters
        </button>
      )}
      <div className="storyGrid">
        {rest.map((p) => (
          <Link key={p.slug} href={"/blog/" + p.slug + "/"}>
            <small>{p.category}</small>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <span>
              {p.date} · {p.readTime}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
