import React, { useEffect, useState, useMemo } from 'react';
import { useShow } from '../hooks/useShow';
import UpdateTitle from '../components/UpdateTitle';
import DeleteShow from '../components/DeleteShow';

const Movie = () => {
  const { shows, fetchShows } = useShow();
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(20);

  useEffect(() => {
    fetchShows();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!Array.isArray(shows)) return [];
    const q = query.trim().toLowerCase();
    if (!q) return shows;
    return shows.filter(s => (s.title || '').toLowerCase().includes(q) || (s.year && String(s.year).includes(q)));
  }, [shows, query]);

  const visibleShows = filtered.slice(0, visible);

  return (
    <main className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <h1>All Movies</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input className="input" placeholder="Search title or year" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
      </div>

      <p className="small-muted">Showing {visibleShows.length} of {filtered.length} results</p>

      <div className="show-list" style={{ marginTop: 12 }}>
        {visibleShows.map(show => (
          <div className="show-card" key={show.id}>
            <div>
              <div className="title">{show.title}</div>
              <div className="meta">{show.year ? `Released ${show.year}` : 'Year unknown'}</div>
            </div>
            <div className="actions">
              <UpdateTitle showId={show.id} currentTitle={show.title} />
              <DeleteShow showId={show.id} />
            </div>
          </div>
        ))}
      </div>

      {visible < filtered.length && (
        <div style={{ marginTop: 18, textAlign: 'center' }}>
          <button className="btn btn-primary" onClick={() => setVisible(v => v + 20)}>Load more</button>
        </div>
      )}
    </main>
  );
};

export default Movie;
