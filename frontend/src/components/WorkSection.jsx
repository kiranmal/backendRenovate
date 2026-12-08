import { imageUrl, cropStyles } from '../hooks/useContent.js';

/**
 * Selected Work section on the Home page.
 * Cards come ONLY from Admin -> Website Images ("Selected Work" sections) so there is one place to edit.
 * `fallback` = the DB list (or the built-in defaults while the DB is empty / offline).
 */
export default function WorkSection({ category, eyebrow, fallback = [], limit }) {
  let items = fallback;
  if (limit) items = items.slice(0, limit);
  if (items.length === 0) return null;

  return (
    <section className="triad" id={`work-${category.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="container">
        <div className="head">
          <h2>Selected Work</h2>
          <div className="line"></div>
        </div>
        <div className="triad-grid">
          {items.map((p, i) => {
            const c = cropStyles(p);
            return (
              <article className="card" key={p.id || i}>
                <div className="thumb" style={c.thumb}>
                  <img src={imageUrl(p.image)} alt={p.title || 'Project'} style={c.img} loading="lazy" decoding="async" />
                </div>
                <h3>{p.title || 'Project'}</h3>
                <p>{p.description || ''}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
