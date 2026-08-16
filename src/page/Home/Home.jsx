import React from 'react';
import './Home.css';
import Navbar from '../../component/Navbar/Navbar';
import hero_benner from '../../assets/Card/hero_benner.jpg';
import hero_title from '../../assets/Card/hero_title.png';
import { Play, Info } from 'lucide-react';
import TitleCards from '../../component/TitleCards/TitleCards';
import Footer from '../../component/Footer/Footer';

const Home = () => {
  return (
    <div>
      <Navbar />

      <div className="hero">
        <img
          src={hero_benner}
          alt="The Shadow Awakens"
          className="banner-img"
        />

        <div className="hero-caption">
          <img
            src={hero_title}
            alt=""
            className="hero-title"
          />

          <p>
            A mysterious figure emerges from the darkness, surrounded by
            swirling shadows and an<br></br> otherworldly glow. As an ancient power
            awakens, the line between the living and the unknown begins to
            disappear.
          </p>

          <div className="hero-btns">
            <button className="btn">
              <Play size={20} fill="black" />
              Play
            </button>

            <button className="btn dark-btn">
              <Info size={20} />
              More Info
            </button>
          </div>

          <TitleCards />
        </div>
      </div>

      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"}category={"top_rated"} />
        <TitleCards title={"Only on Netflix"}category={"popular"} />
        <TitleCards title={"Upcoming"} category={"upcoming"}/>
        <TitleCards title={"Top Picks for You"} category={"now_playing"}/>
      </div>

      <Footer />
    </div>
  );
};

export default Home;