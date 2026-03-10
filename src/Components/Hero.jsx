import React from 'react'
import Button from './Button';
import dominos from "../assets/Dominos.png"
import others from "../assets/image1.png"
import bolt from "../assets/image2.png"
import images from "../assets/image3.png"
const Hero = () => {
    return (
        <div className="hero-Body">
            <div className="hero_wrapper">
                <div className="hero_section1">
                    <h2>Modern online and offline payments for Africa</h2>
                    <h4>Paystack helps businesses in Africa get paid by anyone,
                        anywhere in the world</h4>
                    <div className="last_part">
                        <Button />
                        or contact us
                    </div>
                </div>
                <div className="hero_section2">
                    <section className='section-left'>
                        <h4>Trusted by over 200,000 businesses</h4>
                        <div className="imageholder">
                            <img src={dominos} alt="Dominos Logo" />
                            <img src={others} alt="Other Logos" />
                            <img src={bolt} alt="Bolt Logo" />
                            <img src={images} alt="image3" />
                        </div>
                    </section>
                    <section className='section-right'>
                     <p>watch MTN chief transformation officer,olubayo</p>
                     <p>adekambi,discuss working with paystack</p>
                    </section>
                </div>
            </div>
        </div>

    );
};

export default Hero;
