"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { PortfolioProject } from "@/lib/cms";

export default function PortfolioList({projects}: {projects: PortfolioProject[]}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All projects");
  const groups = [
    {title: "Client work", items: projects.filter(p => p.category === "client")},
    {title: "Products", items: projects.filter(p => p.category === "product")},
    {title: "Open source", items: projects.filter(p => p.category === "open-source")},
  ].filter(group => group.items.length);
  const results = groups
    .filter(group => filter === "All projects" || filter === group.title)
    .map(group => ({ ...group, items: group.items.filter(p =>
      [p.title, p.summary, p.problem, p.solution, ...p.stack].join(" ").toLowerCase().includes(search.trim().toLowerCase())
    )})).filter(group => group.items.length);
  return (
    <section className="portfolioList" id="case-studies">
      <div className="libraryTools">
        <div role="group" aria-label="Project type">
          {["All projects", ...groups.map(group => group.title)].map(name =>
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          )}
        </div>
        <input type="search" value={search} aria-label="Search projects" placeholder="Search projects or tools" onChange={event => setSearch(event.target.value)}/>
      </div>
      {!results.length && <p role="status">No matching projects. <button className="rv-subtle-link" onClick={() => {setSearch("");setFilter("All projects")}}>Clear filters</button></p>}
      {results.map(group => <div key={group.title}>
        <h2>{group.title}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {group.items.map(p => <ProjectCard key={p.slug} project={p} detailed />)}
        </div>
      </div>)}
    </section>
  );
}
