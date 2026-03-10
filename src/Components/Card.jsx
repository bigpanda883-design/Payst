import React from "react";
import "../Components.css"

const Card = ({ data }) => {
  const features = data?.features || [];

  const isVideo = data?.image?.endsWith(".mp4");

  return (
    <div
      className="card_body"
      style={{ flexDirection: data.layout}}
      >
      <div className="card_image">
        {isVideo ? (
          <video src={data.image} autoPlay loop muted />
        ) : (
          <img src={data.image} alt={data.title}  />
        )}
      </div>

      <div className="card_content">
        <h2>{data?.titleOne || data.title}</h2>
        <h4>{data?.descriptionOne || data.description}</h4>

        <div className="map_features">
          {data?.benefitOne ? 
              (
                <ul className="map_features_ul" style={{listStyle: "none"}}>{data?.benefitOne?.map((tite, index) =>{
                return <li key={index}>{tite}</li>
                })}
                </ul>
              ) : 

              data?.benefitTwo ? 
              (  
              <ul className="map_features_ul" style={{listStyle: "none"}}>{data?.benefitTwo?.map((tite, index) =>{
              return <li key={index}>{tite}</li>
              })}
              </ul>
              ) : 

              data.benefits ? 
              (
                <ul className="map_features_ul" style={{listStyle: "none"}}>{data?.benefits?.map((tite, index) =>{
                return <li key={index}>{tite}</li>
                })}
                </ul>
              ) :

              (
                <ul className="map_features_ul" style=    {{listStyle: "none"}}>{features?.map((tite,   index) =>{
                return <li key={index}>{tite}</li>
                })}
                </ul>
              )
          }
          
                <ul className="map_features_ul" style={{listStyle: "none"}}>{data?.benefitTwo?.map((tite, index) =>{
                return <li key={index}>{tite}</li>
                })}
                </ul>
              
        </div>

        <h2>{data?.titleTwo}</h2>
        <h4>{data?.descriptionTwo}</h4>
      </div>
    </div>
  );
};

export default Card;