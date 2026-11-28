import "./Home.css"
import paintingNails from '../../assets/placeholder_painting_nails.png'
import furniture from '../../assets/placeholder_furniture.png'
import salon from '../../assets/placeholder_salon.png'

function Home(){
    return (
        <>
        
        <div className="salon-intro">
            <h1>Feel Like A Superstar!</h1>
            <hr />
            <p>Our quality will make you feel like a superstar</p>
        </div>
              
        <div className="gallery-container">
        
            <article className="gallery-card">
                <a className="gallery-image" href="/about">
                  <img src={salon} alt="Inside Hollywood Nails" />
                </a>  
                <h2>Our Story</h2>
                <p>What began as a passion for nail care and creativity grew into a welcoming space where beauty meets comfort. Discover the journey behind our salon and what inspires us every day.</p>
                <a className="gallery-card-link" href="/about">About Us</a>
            </article>  
        
            <article className="gallery-card">
                <a className="gallery-image" href="/services">
                  <img src={paintingNails} alt="Nail tech painting nails" />
                </a>
                <h2>Services</h2>
                <p>From classic manicures to stunning nail art, explore our range of professional nail care services designed to complement your unique style.</p>
                <a className="gallery-card-link" href="/services">Services</a>
            </article>
        
            <article className="gallery-card">
                <a className="gallery-image" href="/contact">
                  <img src={furniture} alt="Hollywood Nails Furniture" />
                </a>
                <h2>Location</h2>
                <p>We're located inside the Morgantown Mall just across Dunhams!</p>
                <a className="gallery-card-link" href="/contact">Visit Us</a>
            </article>
        
        </div>

        </>
    )
}

export default Home