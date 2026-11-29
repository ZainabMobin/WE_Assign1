import { Link } from 'react-router-dom';

export default function Hero(){
    return(
        <>
        <div id="hero-wrapper">
            <div id="hero-content">
                <div class="hero-badge">
                    Production-ready <br/> Inventory
                </div>

                <p id="hero-subtitle">
                    Fast, relaible gear management for urgent student production needs 
                </p>
                <div id="hero-cta">
                    <Link to="/catalogue" className="cta-btn">Browse Catalogue</Link>
                    <a href="#process-section-title" class="cta-btn">Learn More</a>
                </div>
            </div>
        </div>
        </>
    );
}