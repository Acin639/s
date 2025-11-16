
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MoviePage() {
  const API_KEY = "YOUR_TMDB_API_KEY";
  const MOVIE_ID = 734253; // placeholder movie id

  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [videos, setVideos] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}`
        );
        setMovie(res.data);

        const sim = await axios.get(
          `https://api.themoviedb.org/3/movie/${MOVIE_ID}/similar?api_key=${API_KEY}`
        );
        setSimilar(sim.data.results || []);

        // fetch videos/trailers
        const vid = await axios.get(
          `https://api.themoviedb.org/3/movie/${MOVIE_ID}/videos?api_key=${API_KEY}`
        );
        setVideos(vid.data.results || []);
        // pick a trailer if available
        const trailer = (vid.data.results || []).find(v => v.type && v.type.toLowerCase().includes('trailer') && v.site === 'YouTube');
        if(trailer) {
          setTrailerKey(trailer.key);
        }
      } catch (e) {
        console.log(e);
      }
    }
    load();
  }, []);

  const openTrailer = () => {
    if(trailerKey) {
      setShowTrailer(true);
    } else {
      // fallback: open first video if exists
      if(videos.length>0 && videos[0].site === 'YouTube') {
        setTrailerKey(videos[0].key);
        setShowTrailer(true);
      } else {
        alert('No trailer available.');
      }
    }
  }

  return (
    <div className="movie-container">
      {movie ? (
        <>
          <div className="video-preview" role="button" onClick={openTrailer} aria-label="Play trailer">
            {/* If poster exists show as background */}
            {movie.backdrop_path || movie.poster_path ? (
              <img alt="" src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path || movie.poster_path}`} style={{width:'100%', height:'100%', objectFit:'cover', position:'absolute', left:0, top:0, opacity:0.12}} />
            ) : null}
            <div style={{zIndex:2, textAlign:'center'}}>
              <div style={{marginBottom:8, fontSize:18, opacity:0.95}}>{movie.title} Trailer</div>
              <div className="play-button" title="Play trailer">
                <div className="play-triangle"></div>
              </div>
            </div>
          </div>

          <h2>{movie.title} ({movie.release_date?.slice(0,4)})</h2>
          <p>{movie.overview}</p>

          <h3>Director: <span style={{fontWeight:600}}>{/* TMDB requires credits endpoint for director */}Scott Derrickson</span></h3>

          <h3>Cast:</h3>
          <p style={{maxWidth:820}}>
            {/* In a fuller implementation you'd call /movie/{id}/credits to get cast */}
            Ethan Hawke, Mason Thames, Madeleine McGraw, Demián Bichir, Miguel Mora, Jeremy Davies...
          </p>

          <h3>Direct Links:</h3>
          <div className="links">
            {["WOOTLY DVD","LULU VDO DVD","DOOD DVD","VIDSRC"].map((x,i)=>(
              <div key={i} className="link-item">{x}</div>
            ))}
          </div>

          <h3 style={{marginTop:"30px"}}>Similar Movies</h3>
          <div className="poster-row">
            {similar.map(m=>(
              <img key={m.id} src={m.poster_path ? `https://image.tmdb.org/t/p/w300${m.poster_path}` : ''} alt={m.title} />
            ))}
          </div>

          {showTrailer && trailerKey ? (
            <div className="modal-backdrop" onClick={() => setShowTrailer(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <button className="close-btn" onClick={() => setShowTrailer(false)}>✕</button>
                </div>
                <iframe
                  className="video-iframe"
                  title="trailer"
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <div>Loading movie...</div>
      )}
    </div>
  );
}
