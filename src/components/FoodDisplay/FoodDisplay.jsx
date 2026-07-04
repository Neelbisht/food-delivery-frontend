import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = () => {
  const { food_list, category } = useContext(StoreContext);

  const filteredItems = food_list.filter((item) =>
    category === "All"
      ? true
      : item.category?.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="food-display">
      <h2>Top Dishes Near You</h2>

      <div className="food-display-list">
        {filteredItems.length ? (
          filteredItems.map((item) => (
            <FoodItem key={item._id} {...item} />
          ))
        ) : (
          <p className="no-results">No food found 😔</p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;