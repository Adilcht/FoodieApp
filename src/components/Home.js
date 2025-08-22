import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination, Autoplay } from 'swiper/modules';

export default function MyHome() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap');

        #app {
          height: 100%;
        }
        html, body {
          position: relative;
          height: 100%;
        }
        body {
          background: #000;
          font-family: 'Dancing Script', cursive;
          font-size: 14px;
          color: #fff;
          margin: 0;
          padding: 0;
        }
        .swiper {
          width: 100%;
          height: 100vh;
        }
        .swiper-slide {
          text-align: center;
          font-size: 18px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }
        .swiper-slide img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.5); /* rend l'image plus sombre */
        }

        /* Pagination custom */
        .swiper-pagination-bullet {
          background: white !important;
          width: 15px !important;
          height: 15px !important;
          opacity: 0.8;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          transform: scale(1.3);
        }

        /* Overlay texte */
        .overlay {
          position: absolute;
          top: 50%;
          left: 50px; 
          transform: translateY(-50%);
          z-index: 10;
          max-width: 420px;
          font-family: 'Dancing Script', cursive;
        }
        .overlay h1 {
          font-size: 48px;
          font-weight: bold;
          margin-bottom: 20px;
          margin-top: 120px;
          color: #fff;
        }
        .overlay p {
          font-size: 22px;
          margin-bottom: 25px;
          color: #f5f5f5;
          line-height: 1.6;
        }
        .overlay button {
          background: #426d49;
          border: none;
          padding: 14px 30px;
          color: white;
          font-size: 20px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Dancing Script', cursive;
        }
        .overlay button:hover {
          transform: scale(1.1);
          background: #34573a;
        }
      `}</style>

      <div className="overlay">
        <h1>Bienvenue sur RestauFinder</h1>
        <p>
          Découvrez les meilleurs restaurants autour de vous et explorez leurs menus variés.
          Une expérience culinaire unique à portée de clic !
        </p>
        <button>Voir tous les restaurants</button>
      </div>

      <Swiper
        slidesPerView={1}
        centeredSlides={true}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2000, // 2 secondes
          disableOnInteraction: false,
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="/back1.jpg" alt="Restaurant 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/back2.jpg" alt="Restaurant 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/back3.jpg" alt="Restaurant 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/back4.jpg" alt="Restaurant 4" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
