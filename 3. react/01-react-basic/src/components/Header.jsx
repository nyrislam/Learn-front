import React from 'react';
import logo from '/src/assets/logo.svg';

function whenOpen(){
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    if (hours >= 9 && hours < 21) {
        return 'Open';
    } else {
        return 'Close';
    }
}

function Header(){
  return (
      <header className='header'>
        <img src={logo} alt="five nights at freddy's" className='header-left'/>
        <div className='header-center'>
          <h3>Five Nights at Freddy's</h3>
        </div>
        <div className='header-right'>
          <samp>buy pizza</samp>
          <samp>Now fazber {whenOpen()}</samp>
        </div>
      </header>
  );
};

export default Header;