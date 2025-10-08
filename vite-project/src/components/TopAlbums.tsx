import React from 'react';
import './TopAlbums.css';

const TopAlbums: React.FC = () => {
  const albums = [
    { id: 1, rank: 1, title: 'Until I Met You', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A1.jpg' },
    { id: 2, rank: 2, title: 'Walking Promises', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A2.jpg' },
    { id: 3, rank: 3, title: 'Gimme Some Courage', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A3.jpg' },
    { id: 4, rank: 4, title: 'Desired Games', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A4.jpg' },
    { id: 5, rank: 5, title: 'Dark Alley Acoustic', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A5.jpg' },
    { id: 6, rank: 6, title: 'Walking Promises', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A6.jpg' },
    { id: 7, rank: 7, title: 'Endless Things', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A7.jpg' },
    { id: 8, rank: 8, title: 'Dream Your Moments', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A8.jpg' },
    { id: 9, rank: 9, title: 'Until I Met You', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A9.jpg' },
    { id: 10, rank: 10, title: 'Gimme Some Courage', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A10.jpg' },
    { id: 11, rank: 11, title: 'Dark Alley Acoustic', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A11.jpg' },
    { id: 12, rank: 12, title: 'The Heartbeat Steps', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A12.jpg' },
    { id: 13, rank: 13, title: 'One More Stranger', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A13.jpg' },
    { id: 14, rank: 14, title: 'Walking Promises', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A14.jpg' },
    { id: 15, rank: 15, title: 'Endless Things', duration: '5:10', artist: 'Ava Cornish', image: '/image/Top15Albums/A15.jpg' },
  ];

  return (
    <section className="top-albums">
      <h2 className="section-title">Top 15 Albums</h2>
      <div className="albums-list">
        {albums.map(album => (
          <div key={album.id} className="album-row">
            <div className="album-rank">{album.rank.toString().padStart(2, '0')}</div>
            <div className="album-image">
              <img src={album.image} alt={album.title} />
            </div>
            <div className="album-details">
              <h3 className="album-title">{album.title}</h3>
              <p className="album-artist">{album.artist}</p>
            </div>
            <div className="album-duration">{album.duration}</div>
            <button className="menu-btn">⋯</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopAlbums;