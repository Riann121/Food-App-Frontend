import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id = 'footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="" />
            <p>
  Welcome to our food delivery platform, where we are committed to bringing you the 
  freshest meals from your favorite restaurants, delivered straight to your door with 
  speed, care, and reliability. Whether you're craving a quick snack, a hearty meal, 
  or something sweet, we make sure every order reaches you hot, fresh, and on time. 
  Enjoy a seamless ordering experience designed to make your life easier and your 
  meals more enjoyable, anytime and anywhere.
</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivary</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+880 18-5834-2384</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">© 2025 FoodApp. Made with ❤️ for our amazing customers.</p>
    </div>
  )
}

export default Footer
