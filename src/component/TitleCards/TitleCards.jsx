import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef(null);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMmM0MDM2ZjgzOTMzNzEwZjU4NTY3YjgxMDYzOWM0OSIsIm5iZiI6MTc4NTU3NzYyNy40NjMsInN1YiI6IjZhNmRjMDliNmY1YWFhYWEzOGU1OGVhNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v_JuvUF8AVPx7OjgEudbCsYrvl0ZMno9ixuxxUVMQrs",
    },
  };

  // Horizontal scroll with mouse wheel
  const handleWheel = (event) => {
    event.preventDefault();

    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY;
    }
  };

  useEffect(() => {
   fetch(
  `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
  options
)
      .then((res) => res.json())
      .then((data) => {
        setApiData(data.results || []);
      })
      .catch((err) => console.error(err));

    const current = cardsRef.current;

    if (current) {
      current.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (current) {
        current.removeEventListener("wheel", handleWheel);
      }
    };
  }, [category]);

  return (
    <div className="title-card">
      <h2>{title}</h2>

      <div className="card-list" ref={cardsRef}>
        {apiData.map((movie) => (
          <Link to={`/player/${movie.id}`} className="card" key={movie.id}>
            <img
              src={
                movie.backdrop_path
                  ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
                  : "https://via.placeholder.com/500x281?text=No+Image"
              }
              alt={movie.original_title}
            />

            <p>{movie.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;