import React from 'react'
import "./Trusted.css"

const Trusted = ({box1,box2,box0}) => {
  return (
    <div className="Trustee" >
        <section className="Trusted">
        <article className='Blank'>
          
        </article>
        <article className="Trust">
          <div className="Boxing" >
             <h1>
Trusted by 200,000+ businesses
</h1>
<p>Thousands of organizations of all
 sizes trust Paystack to grow their business.</p>
            </div> 
        <div className="Boxing2">
                <div className="Box">
                    <img src={box0.img}/>
                    <div>
                         <h2>{box0.title}</h2><br/>
                    <p>{box0.descripton}</p>

                    </div>
                 <a href="">{box0.Url}</a>
                </div>
                <div className="Box">
                      <img src={box1.img}/>
                      <div>
                         <h2>{box1.title}</h2><br/>
                    <p>{box1.descripton}</p>

                    </div>
                 <a href="">{box1.Url}</a>
                
                </div>
                <div className="Box">
                    <img src={box2.img}/>
                    <div>
                         <h2>{box2.title}</h2><br/>
                    <p>{box2.descripton}</p>

                    </div>
                 <a href="">{box2.Url}</a>
              
                </div>
            </div>
</article>
      </section>
    </div>
  )
}

export default Trusted