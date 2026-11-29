import FooterLocation from "./FooterLocation.jsx"

export default function FooterGrid({hasLocation}){
    return( 
        <>
        <div id="footer-wrapper">
                <div class="footer-grid">
                    <div class="footer-grid-cell"> 
                        <div class="footer-heading">ABOUT</div>
                        <div class="footer-links">
                            <a href="#process-wrapper">Process Walkthrough</a>
                            <a href="./catalogue.html">Browse Equipment</a>
                        </div>
                    </div>

                    <div class="footer-grid-cell"> 
                        <div class="footer-heading" id="contact">REACH OUT</div>
                        <div class="footer-links">
                            <a href="mail.to:gear.rig@email.com" target="_blank">Mail: gear.rig@email.com</a>
                            <a href="www.gearrig.com" target="_blank">Website: gearrig.com</a>
                            <br/>
                            <a href="https://maps.app.goo.gl/MR4v8sxm2oeKmf226" target="_blank">Pickup point: Lobby, SEECS UG Block, NUST H12</a>
                        </div>
                    </div>

                    {/* render footer with location if prop says so */}
                    {hasLocation?
                        <FooterLocation/> : null 
                    }

                </div>
            <div id="footer-copy">&copy; 2026 All Rights Reserved</div>
        </div>
    </>
    );
}