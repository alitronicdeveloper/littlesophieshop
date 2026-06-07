const videos = [
  { id: 1, title: 'Unboxing Mashuka Premium', thumbnail: 'https://picsum.photos/id/20/300/169', videoId: 'dQw4w9WgXcQ' },
  { id: 2, title: 'Blender 1000W - Demonstration', thumbnail: 'https://picsum.photos/id/26/300/169', videoId: 'dQw4w9WgXcQ' },
  { id: 3, title: 'Rack ya Vyombo - Mwongozo', thumbnail: 'https://picsum.photos/id/28/300/169', videoId: 'dQw4w9WgXcQ' },
];

export default function VideoSection() {
  const openVideo = (videoId) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };
  return (
    <div className="video-row">
      {videos.map(v => (
        <div key={v.id} className="video-card" onClick={() => openVideo(v.videoId)}>
          <div className="video-thumb">
            <img src={v.thumbnail} alt={v.title} />
            <div className="play-btn">▶️</div>
          </div>
          <div className="video-info">
            <div className="video-title">{v.title}</div>
          </div>
        </div>
      ))}
    </div>
  );
}