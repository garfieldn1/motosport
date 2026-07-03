import Image from 'next/image';
import logo from '../../assets/Logo.png';
import Slider from '../Slider';
import ferrari from '../../assets/ferrari.jpg';
import dataimg1 from '../../assets/Mask group.png'
import dataimg2 from '../../assets/Mask group copy.png'

const Header = () => {
  return (
    <header className="header">
      <nav>
        <ul className="flex justify-between items-center py-4 px-6">
          <div className="logo">
            <a href="/"><Image src={logo} alt="Logo" /></a>
          </div>
          <div className="nav-links flex space-x-10 font-medium text-lg">
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </div>
        </ul>
      </nav>

      <Slider />
    </header>
  );
};

export default Header;