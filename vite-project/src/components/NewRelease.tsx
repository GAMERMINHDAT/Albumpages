import React from 'react';
import './NewReleases.css';

const NewReleases: React.FC = () => {
  const releases = [
    { id: 1, title: 'Dark Alley Acoustic', artist: 'Ava Cornish', duration: '5:10', image: '/placeholder-album.jpg' },
    { id: 2, title: 'Dark Alley Acoustic', artist: 'Ava Cornish', duration: '5:10', image: '/placeholder-album.jpg' },
    { id: 3, title: 'Dark Alley Acoustic', artist: 'Ava Cornish', duration: '5:10', image: '/placeholder-album.jpg' },
    { id: 4, title: 'Dark Alley Acoustic', artist: 'Ava Cornish', duration: '5:10', image: '/placeholder-album.jpg' },
  ];

  return (
    <section className="new-releases">
      <h2 className="section-title">New Releases</h2>
      <div className="releases-grid">
        {releases.map(release => (
          <div key={release.id} className="release-card">
            <div className="release-image">
              <img src={release.image} alt={release.title} />
            </div>
            <div className="release-info">
              <h3 className="release-title">{release.title}</h3>
              <p className="release-artist">{release.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewReleases;