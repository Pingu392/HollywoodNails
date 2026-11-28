import './Footer.css'
import logo from '../../assets/placeholder_logo.png'

export default function Footer(){
    return(
        <>
        <footer className="site-footer">
            <hr className="site-footer-division" />

            <div className="site-footer-content">
                <address className="site-footer-address">
                    Hollywood Nails<br />
                    9721 Mall Rd<br />
                    Morgantown, WV 26501<br />
                    <a href="tel=+13049836160">(304) 983-6160</a>
                </address>

                <img className="site-footer-logo" src={logo} alt="Hollywood Nails logo" />

                <section className="site-footer-hours">
                    <h2>Business Hours</h2>
                    <dl>
                        <dt>Monday to Saturday</dt>
                        <dd>11am - 8pm</dd>
                        <dt>Sunday</dt>
                        <dd>12pm - 6pm</dd>
                    </dl>
                </section>
            </div>
        </footer>

        </>
    )
}