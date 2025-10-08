import React from 'react';
import './TrendingSongs.css';

const TrendingSongs: React.FC = () => {
  const songs = [
    { id: 1, title: 'Until I Met You' },
    { id: 2, title: 'Gimme Some Courage' },
    { id: 3, title: 'Dark Alley Acoustic' },
  ];

  return (
    <section className="trending-songs">
      <h2 className="section-title">Trending Songs</h2>
      <div className="songs-list">
        {songs.map(song => (
          <div key={song.id} className="song-card">
            <div className="song-info">
              <h3 className="song-title">{song.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingSongs;