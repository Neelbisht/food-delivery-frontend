import React from "react";
import "./About.css";
import { customer_reviews, assets } from "../../assets/assets";

const About = () => {
  return (
    <div className="about-page">

      <div className="about-header">

        <h1>Meet the People Behind Kitchen<span>Hub</span></h1>

        <p>
          From tech to taste, our team makes food delivery smarter,
          faster, and more delicious.
        </p>

        <div className="about-images">
          <div className="image">
          <img src={assets.chef_1} alt="Chef 1" />
             </div>
          <div className="image">
          <img src={assets.chef_2} alt="Chef 2" />
             </div>
          <div className="image">
          <img src={assets.chef_3} alt="Chef 3" />
             </div>
          <div className="image">
          <img src={assets.chef_4} alt="Chef 4" />
             </div>
        </div>

      </div>

      <div className="customer">
        <h1>What Our Customers Are Saying</h1>
        <p>Real reviews from happy food lovers across the city</p>
      </div>
      <div className="reviews-container">
        {customer_reviews.map((customer)=>(
          <div className="review-card" key={customer.id}>
            <img src={customer.image} alt={customer.name}/>
            <h3>{customer.name}</h3>
            <img src={assets.rating_starts} alt="Rating"/>
            <p>{customer.review}</p>

            
          </div>
           
            


        ))}
       
      
     
         
      </div>
       <div className="our-mission">
              <img src={assets.delivery}alt="delivery-image"></img>
              <div className="mission-content">
               <h1>Why We Exist </h1>
              <p>Making great food more accessible, one order at a time.</p>

          <h3>Our Mission</h3>
          <p>   By supporting local restaurants and using smart technology, we aim to
      create a platform that benefits customers, restaurant partners, and
      delivery professionals alike.</p>

              </div>
         </div>

    </div>
    
  );
};

export default About;