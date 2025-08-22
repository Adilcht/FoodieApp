import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function RestaurantMenu() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  useEffect(() => {
    fetch(`/api/Restaurant/${id}/menu`)
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors de la récupération du menu");
        return res.json();
      })
      .then((data) => {
        setMenu(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mt-4"><p>Chargement du menu...</p></div>;
  if (error) return <div className="container mt-4"><p className="text-danger">Erreur : {error}</p></div>;

  return (
    <div className="container py-4">
      <h2 className="mb-4">Menu du Restaurant</h2>
      <div className="row">
        {menu.map((item) => (
          <div key={item.itemID} className="col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  className="card-img-top"
                  alt={item.itemName}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{item.itemName}</h5>
                <p className="card-text">{item.itemDescription}</p>
                <p className="card-text">
                  <strong>Prix: {item.itemPrice}€</strong>
                </p>
                <div className="mt-2">
                  <Button 
                    variant="primary" 
                    onClick={() => handleAddToCart({
                      menuItemID: item.itemID,
                      itemName: item.itemName,
                      price: item.itemPrice,
                      imageUrl: item.imageUrl
                    })}
                    className="w-100"
                  >
                    Ajouter au panier
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantMenu;
