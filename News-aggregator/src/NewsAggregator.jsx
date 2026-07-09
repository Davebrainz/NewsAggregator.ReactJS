import { useMemo, useState } from 'react';

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

function getWeeklyUpdateWindow() {
  const today = new Date();
  const day = today.getDay();
  const daysSinceMonday = day === 0 ? 6 : day - 1;
  const lastMonday = new Date(today);
  lastMonday.setDate(today.getDate() - daysSinceMonday);

  const nextMonday = new Date(lastMonday);
  nextMonday.setDate(lastMonday.getDate() + 7);

  return {
    lastUpdated: dateFormatter.format(lastMonday),
    nextUpdate: dateFormatter.format(nextMonday),
  };
}

const stories = [
  {
    id: 1,
    scope: 'Nigeria',
    category: 'Economy',
    title: 'CBN policy signals keep markets watching inflation and rates',
    source: 'Business Desk',
    time: 'Mon, 9:10 AM',
    summary:
      'Analysts are tracking monetary policy, food prices, and exchange-rate movement as businesses plan for the next quarter.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    scope: 'Nigeria',
    category: 'Politics',
    title: 'National Assembly committees resume hearings on public finance',
    source: 'Civic Wire',
    time: 'Tue, 1:35 PM',
    summary:
      'Lawmakers are reviewing budget implementation, revenue targets, and agency spending in a week of committee sessions.',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    scope: 'Nigeria',
    category: 'Technology',
    title: 'Lagos startups expand digital payments and logistics tools',
    source: 'Tech Nigeria',
    time: 'Wed, 11:20 AM',
    summary:
      'Founders are focusing on small-business software, cross-border payments, and delivery infrastructure for urban traders.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    scope: 'International',
    category: 'World',
    title: 'Global leaders push for new agreements on trade and security',
    source: 'Global Report',
    time: 'Mon, 7:45 AM',
    summary:
      'Diplomats are balancing regional security concerns with supply-chain stability and energy-market priorities.',
    image:
      'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    scope: 'International',
    category: 'Climate',
    title: 'Cities prepare new heat response plans ahead of peak season',
    source: 'Earth Watch',
    time: 'Thu, 4:15 PM',
    summary:
      'Municipal teams are expanding cooling centers, public alerts, and emergency health guidance as temperatures rise.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    scope: 'International',
    category: 'Business',
    title: 'Tech shares move as investors study AI infrastructure demand',
    source: 'Market Brief',
    time: 'Fri, 10:05 AM',
    summary:
      'Chipmakers, cloud firms, and power providers remain in focus as artificial intelligence spending shapes forecasts.',
    image:
      'https://images.unsplash.com/photo-1642543348745-03b1219733d9?auto=format&fit=crop&w=900&q=80',
  },
];

const tickerItems = [
  'Nigeria: fuel supply, food prices, and state budgets remain key weekly watches',
  'Africa: regional trade and power projects draw fresh policy attention',
  'World: markets track central-bank language and geopolitical risk',
  'Technology: AI infrastructure and cybersecurity lead boardroom updates',
];

function NewsAggregator() {
  const [activeScope, setActiveScope] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const { lastUpdated, nextUpdate } = useMemo(() => getWeeklyUpdateWindow(), []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(stories.map((story) => story.category)))],
    [],
  );

  const filteredStories = stories.filter((story) => {
    const matchesScope = activeScope === 'All' || story.scope === activeScope;
    const matchesCategory = activeCategory === 'All' || story.category === activeCategory;

    return matchesScope && matchesCategory;
  });

  const featuredStory = filteredStories[0] ?? stories[0];
  const secondaryStories = filteredStories.slice(1);

  return (
    <main className="news-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Weekly news briefing</p>
          <h1>Nigerian and international current news in one clear dashboard.</h1>
          <p className="hero-text">
            Track major updates across politics, business, technology, climate, and world affairs
            with a weekly refresh schedule built into the experience.
          </p>
          <div className="update-strip" aria-label="Update schedule">
            <span>Last updated: {lastUpdated}</span>
            <span>Next weekly update: {nextUpdate}</span>
          </div>
        </div>
        <article className="lead-card">
          <img src={featuredStory.image} alt="" />
          <div>
            <span className="pill">{featuredStory.scope}</span>
            <h2>{featuredStory.title}</h2>
            <p>{featuredStory.summary}</p>
            <small>
              {featuredStory.source} • {featuredStory.time}
            </small>
          </div>
        </article>
      </section>

      <section className="ticker" aria-label="Top update ticker">
        {tickerItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      <section className="controls" aria-label="News filters">
        <div className="segmented-control">
          {['All', 'Nigeria', 'International'].map((scope) => (
            <button
              className={activeScope === scope ? 'active' : ''}
              key={scope}
              onClick={() => setActiveScope(scope)}
              type="button"
            >
              {scope}
            </button>
          ))}
        </div>
        <div className="category-row">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? 'active' : ''}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="story-grid" aria-live="polite">
        {secondaryStories.map((story) => (
          <article className="story-card" key={story.id}>
            <img src={story.image} alt="" />
            <div className="story-content">
              <div className="story-meta">
                <span>{story.scope}</span>
                <span>{story.category}</span>
              </div>
              <h3>{story.title}</h3>
              <p>{story.summary}</p>
              <small>
                {story.source} • {story.time}
              </small>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default NewsAggregator;
