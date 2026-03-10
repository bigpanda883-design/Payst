import React from "react";
import Banner from "./Banner";
import Header from "./Header";
import Hero from "./Hero";
import Components from "../Components";
import Trusted from "./Trusted";


const Paystack = () => {
  const Trying=[
      {
         id:0,
         img:"https://assets.paystack.com/assets/img/content/For-International-Businesses_180823_165939.svg",
         title:"Paystack for Global Brands",
         descripton:"We help global brands accept payments from across Africa",
         Url:"Learn More"
      },
      {
        id:1,
        img:"https://assets.paystack.com/assets/img/content/For-Entrepreneurs_180823_165709.svg",
        title:"Paystack for Entrepreneurs",
        descripton:"From startup to scale-up, we can support you at every stage of your businesses’ growth",
         Url:"Learn More"
      },
      {
        id:2,
        img:"https://assets.paystack.com/assets/img/content/For-Large-Corporations_180823_165502.svg",
        title:"Paystack for Large Organizations",
        descripton:"Paystack helps many of the largest corporate and government organizations in Nigeria get paid quickly and securely.",
          Url:"Learn More"
      }
    ]
  return (
    <div className='main_body'>
      <Banner />
      <Header />
      <Hero />
      <Components />
      <Trusted  box0={Trying[0]} box1={Trying[1]} box2={Trying[2]} />
    </div>
  );
}

export default Paystack
