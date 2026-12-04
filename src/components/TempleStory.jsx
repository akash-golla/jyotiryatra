import { BookOpen, Landmark, Sparkles } from "lucide-react";
import { templeStories } from "../data/templeStories.js";

export default function TempleStory({ temple }) {
  const content = templeStories[temple.slug];
  return (
    <>
      <section className="content-section story-section">
        <div className="section-heading">
          <p className="eyebrow"><span /> SACRED HERITAGE</p>
          <h2>Story & history of the temple</h2>
          <p>Religious traditions and historical context are presented separately for clarity.</p>
        </div>
        <div className="story-grid">
          <article className="story-card legend-card">
            <span className="story-icon"><Sparkles size={20} /></span>
            <p className="story-kicker">TRADITIONAL LEGEND</p>
            <p>{content.story.legend}</p>
          </article>
          <article className="story-card">
            <span className="story-icon"><BookOpen size={20} /></span>
            <p className="story-kicker">HISTORICAL CONTEXT</p>
            <p>{content.story.history}</p>
          </article>
          <article className="story-card">
            <span className="story-icon"><Landmark size={20} /></span>
            <p className="story-kicker">ARCHITECTURE</p>
            <p>{content.story.architecture}</p>
          </article>
          <article className="story-card">
            <span className="story-icon"><Sparkles size={20} /></span>
            <p className="story-kicker">RITUALS & FESTIVALS</p>
            <p>{content.story.rituals}</p>
          </article>
        </div>
      </section>
      <section className="content-section famous-section">
        <div className="section-heading">
          <p className="eyebrow"><span /> WHAT MAKES THIS PLACE UNIQUE</p>
          <h2>What is {temple.name} famous for?</h2>
        </div>
        <div className="famous-list">
          {content.famous.map((fact, index) => <article key={fact}><span>{String(index + 1).padStart(2, "0")}</span><p>{fact}</p></article>)}
        </div>
      </section>
      <section className="content-section visit-section">
        <div className="visit-panel">
          <div>
            <p className="eyebrow"><span /> BEFORE YOU GO</p>
            <h2>Important visiting information</h2>
            <ul>{content.visiting.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="nearby-panel">
            <p className="eyebrow"><span /> EXPLORE NEARBY</p>
            <h3>Places to visit</h3>
            <ul>{content.nearby.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
