import React from 'react'
import ContactTile from './ContactTile'

const Contact = () => {
  return (
    <div className='contact-me'>
      <div className='contact-title'>
        Contact Me
      </div>
      <div className='contact-grid'>
        <ContactTile 
        img="email.png" 
        text1="pks37@sfu.ca"
        text2="puja.shah321@gmail.com"
        link1=""
        link2=""
        
        />
        <ContactTile 
        img="linkedin.png" 
        text1="linkedin/puja-shah"
        text2=""
        link1="https://linkedin.com/in/puja-shah-711a79177"
        link2=""
        />
        <ContactTile 
        img="github.png" 
        text1="github/Puja304"
        text2=""
        link1="https://github.com/Puja304"
        link2=""
        />
      </div>
    </div>
  )
}

export default Contact