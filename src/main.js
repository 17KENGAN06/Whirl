import './styles/style.css';

import Header from './components/Header.js';
import Hero from './components/Hero.js';
import Footer from './components/Footer.js';

document.querySelector('#app').innerHTML = `
  ${Header()}
  ${Hero()}
  ${Footer()}
`;
