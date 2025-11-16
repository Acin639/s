
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MoviePage() {
  const API_KEY = "YOUR_TMDB_API_KEY";
  const MOVIE_ID = 734253; // Black Phone 2 placeholder if exists

  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);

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
      } catch (e) {
        console.log(e);
      }
    }
    load();
  }, []);

  return (
    <div className="movie-container">
      {movie && (
        <>
          <h2>{movie.title} ({movie.release_date?.slice(0,4)})</h2>
          <p>{movie.overview}</p>
          <h3>Direct Links:</h3>
          <div className="links">
            {["WOOTLY DVD","LULU VDO DVD","DOOD DVD","VIDSRC"].map((x,i)=>(
              <div key={i} className="link-item">{x}</div>
            ))}
          </div>

          <h3 style={{marginTop:"30px"}}>Similar Movies</h3>
          <div className="poster-row">
            {similar.map(m=>(
              <img key={m.id} src={`https://image.tmdb.org/t/p/w300${m.poster_path}`} alt="" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
