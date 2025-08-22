
import React, { useEffect, useState } from "react";
import { getRandomRestaurantImage } from "../utils/unsplash";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function TousRestaurants() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [restaurantImages, setRestaurantImages] = useState({});

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/restaurant/${restaurantId}/menu`);
  };

  useEffect(() => {
    
    fetch("/api/Restaurant")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors de la récupération des restaurants");
        return res.json();
      })
      .then(async (data) => {
        setRestaurants(data);
        
        // Fetch images for each restaurant
        const images = {};
        for (const restaurant of data) {
          images[restaurant.restaurantID] = await getRandomRestaurantImage();
        }
        setRestaurantImages(images);
        
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement en cours...</p>;
  if (error) return <p style={{ color: "red" }}>Erreur : {error}</p>;

  return (
    <div className="container py-4">
      <h2 className="mb-4">Tous les restaurants 🍽️</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {restaurants.map((resto) => (
          <div key={resto.restaurantID} className="col">
            <div 
              className="card h-100 shadow-sm" 
              style={{ cursor: 'pointer' }}
              onClick={() => handleRestaurantClick(resto.restaurantID)}
            >
              <img
                src={restaurantImages[resto.restaurantID] || 'https://placehold.co/600x400?text=Restaurant'}
                className="card-img-top"
                alt={resto.restaurantName}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{resto.restaurantName}</h5>
                <p className="card-text">
                  <span className="badge bg-primary me-2">{resto.type}</span>
                  <small className="text-muted">{resto.address}</small>
                </p>
                <div className="mt-2">
                  <button className="btn btn-outline-primary btn-sm">Voir le menu</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TousRestaurants;
