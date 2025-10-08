import React from 'react';
import './TrendingAlbums.css';

const TrendingAlbums: React.FC = () => {
  const albums = [
    { id: 1, title: 'Dream Your Moments (Dust)', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh7.jpg' },
    { id: 2, title: 'Until I Met You', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh8.jpg' },
    { id: 3, title: 'Gimme Some Courage', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh9.jpg' },
    { id: 4, title: 'Dark Alley Acoustic', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh10.jpg' },
    { id: 5, title: 'Walking Premises', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh11.jpg' },
    { id: 6, title: 'Desired Games', artist: 'Ava Cornish & Brian Hill', image: '/images/Trending Albums/Anh12.jpg' },
  ];

  return (
    <section className="trending-albums">
      <h2 className="section-title">Trending Albums</h2>
      <div className="albums-grid">
        {albums.map(album => (
          <div key={album.id} className="album-card">
            <div className="album-image">
              <img src={album.image} alt={album.title} />
            </div>
            <div className="album-info">
              <h3 className="album-title">{album.title}</h3>
              <p className="album-artist">{album.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingAlbums;