import React, { useEffect } from 'react';
import { useShow } from '../hooks/useShow';
import AddShow from '../components/AddShow';
import DeleteShow from '../components/DeleteShow';
import UpdateTitle from '../components/UpdateTitle';

const Home = () => {
	const { shows, fetchShows } = useShow();

	useEffect(() => {
		fetchShows();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const visibleShows = Array.isArray(shows) ? shows.slice(0, 12) : [];

	return (
		<main className="container">
			<h1>Shows</h1>

			<section style={{ marginBottom: 16 }}>
				<h2 style={{ marginBottom: 8 }}>Add a new show</h2>
				<AddShow />
			</section>

			{(!shows || shows.length === 0) ? (
				<p>No shows found.</p>
			) : (
				<>
					<p className="mb-2 small-muted">Showing {visibleShows.length} of {shows.length} shows</p>
					<div className="show-list">
						{visibleShows.map((show) => (
							<div className="show-card" key={show.id}>
								<div>
									<div className="title">{show.title}</div>
									<div className="meta">{show.year ? `Released ${show.year}` : 'Year unknown'} • {show.is_adult ? 'Adult' : 'All ages'}</div>
								</div>
								<div className="actions">
									<UpdateTitle showId={show.id} currentTitle={show.title} />
									<DeleteShow showId={show.id} />
								</div>
							</div>
						))}
					</div>
				</>
			)}
		</main>
	);
};

export default Home;
