import React, { useState } from 'react'
import '../css/ContactUs.css'
import phone from '../assets/ContactUs_img/phone_icon.png'
import email from '../assets/ContactUs_img/email.png'
import location from '../assets/ContactUs_img/location.png'

const ContactUs = () => {
    const [username, setUserName] = useState()
    const submitHandler = (e) => {
        console.log("hiiiiiii")
        e.preventDefault()
    }
    return (
        <div className='main-container'>
            <div className='heading'>
                <h3>GET SUPPORT</h3>
                <h1>We're Here to    <span className='help'> Help </span></h1>
                <p>Have questions about our premium products or your order? Reach out

                </p>
                <p>to our dedicated support team.</p>
            </div>
            <div className="information">
                <h1 className='h1'>Contact Information</h1>

                <div className="phone-section">
                    <img className="phone_img" src={phone} alt="phone icon" />

                    <div className="phone-details">
                        <h3>Phone Number</h3>
                        <p>+91 9359246038</p>
                        <p>+91 9988776690</p>
                        <p>Mon-Sat, 9am - 6pm</p>
                    </div>
                </div>
                <br></br>
                <h1 className='h2'>Email Address</h1>
                <div className='email-section'>
                    <img className='email-img' src={email} />
                    <div className='email-details'>
                        <p>juned@tekiskyMart.com</p>
                        <p>We reply within 24 hours</p>
                    </div>
                </div>
                <br></br>
                <h1 className='h3'>Headquarters</h1>
                <div className='address-section'>
                    <img className='location-img' src={location} alt="" />
                    <div className='addreaa-details'>
                        <p>Tekisky Mart Pvt Ltd.</p>
                        <p> 2nd Floor, Opposite Water Tank,</p>
                        <p> Workshop Corner, Nanded, Maharashtra 431605, India</p>

                    </div>
                </div>
            </div>
            <div className="form-container">
                <h1>Send us a Message</h1>

                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className="contact-form">

                    {/* Row 1 - First & Last Name */}
                    <div className="row">
                        <div className="input-group">
                            <label>First Name</label>
                            <input
                                value={username}
                                onChange={(e) => {
                                    setUserName(e.target.value)
                                }}
                                type="text"
                                placeholder="First Name" />
                        </div>

                        <div className="input-group">
                            <label>Last Name</label>
                            <input type="text" placeholder="Last Name" />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="input-group full">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" />
                    </div>

                    {/* Message */}
                    <div className="input-group full">
                        <label>Message</label>
                        <textarea placeholder="Write your message..." rows="5"></textarea>
                    </div>

                    {/* Button */}
                    <button type="submit" className="send-btn">
                        Send Message
                    </button>

                </form>
            </div>
        </div>
    )
}

export default ContactUs