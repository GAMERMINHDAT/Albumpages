import React from 'react';
import './FeaturedAlbums.css';

const FeaturedAlbums: React.FC = () => {
  const albums = [
    { id: 1, title: 'Bloodlust', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh1.png' },
    { id: 2, title: 'Time flies', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh2.png' },
    { id: 3, title: 'Dark matters', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh3.png' },
    { id: 4, title: 'Eye to eye', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh4.png' },
    { id: 5, title: 'Cloud nine', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh5.png' },
    { id: 6, title: 'Cobweb of lies', artist: 'Ava Cornish & Brian Hill', image: '/image/Featured/Anh6.png' },
  ];

  return (
    <section className="featured-albums">
      <h2 className="section-title">Featured Albums</h2>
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

export default FeaturedAlbums;