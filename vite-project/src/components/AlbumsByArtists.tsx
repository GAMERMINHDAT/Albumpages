import React from 'react';
import './AlbumsByArtists.css';

const AlbumsByArtists: React.FC = () => {
  const artists = [
    { id: 1, name: 'Best Of Ava Cornish', image: '/images/Albums By Artists/song1.jpg' },
    { id: 2, name: 'Until I Met You', image: '/images/Albums By Artists/song2.jpg' },
    { id: 3, name: 'Gimme Some Courage', image: '/images/Albums By Artists/song3.jpg' },
    { id: 4, name: 'Dark Alley Acoustic', image: '/images/Albums By Artists/song4.jpg' },
    { id: 5, name: 'Walking Premises', image: '/images/Albums By Artists/song5.jpg' },
    { id: 6, name: 'Desired Games', image: '/images/Albums By Artists/song6.jpg' },
  ];

  return (
    <section className="albums-by-artists">
      <div className="section-header">
        <h2 className="section-title">Albums By Artists</h2>
        <button className="view-more">View More</button>
      </div>
      <div className="artists-grid">
        {artists.map(artist => (
          <div key={artist.id} className="artist-card">
            <div className="artist-image">
              <img src={artist.image} alt={artist.name} />
            </div>
            <h3 className="artist-name">{artist.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AlbumsByArtists;