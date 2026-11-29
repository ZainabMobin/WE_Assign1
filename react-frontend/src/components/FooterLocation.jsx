import locationPin from '../assets/img/location.png';

export default function FooterLocation(){
    return (
        <>
        <div class="footer-grid-cell" id="footer-links-location">
            <div class="location-img"> 
                <img src={locationPin} alt="Pickup Location" />
            </div>
        </div> 
        </>
    );
}