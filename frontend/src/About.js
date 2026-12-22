import React from 'react';
import myPic from './assets/images/myPic.jpg';
import Computer from './assets/images/computer.png';
import Sakura from './assets/images/sakura.png';
import Hand from './assets/images/hand.png';


const About = () => {
  return (
    <div className='about-me'>
        <div className='about-window'>
            <div className='title-bar'>
                <span className='about-title'>About Me</span>
                <div className="buttons">
                    <button class="btn">–</button>
                    <button class="btn">☐</button>
                    <button class="btn">✕</button>
                </div>
            </div>
            <div className='window-body'>
                <div className='picture-side'>
                    <div className='my-pic'>
                        <img src={myPic} alt="author's pic"/>
                    </div>
                    <div className='emojis'>
                        <img src={Computer} alt='computer'/>
                        <img src={Sakura} alt='sakura'/>
                        <img src={Hand} alt='heart hands'/>
                    </div>
                </div>
                <div className='text'>
                    <p>Hi, I’m Puja! I’m a Computing Science student at SFU with a love for building things, solving interesting problems, and occasionally going down rabbit holes just to understand how something works.</p>
                    <p>My favourite part of any project is the moment things click: an idea leaves the screen and works in the real world, like a robot that finally picks up the right object, a model that makes sense of messy data, or a site that turns out to be exactly what a small business needed. I’m happiest on problems that are just a little bit hard, learning from the people around me, and building technology that people actually use.</p>
                    <p>When I’m not at a keyboard, I’m probably reading, baking, hiking, or halfway through a new Lego set or art project (usually more than one at once).</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About