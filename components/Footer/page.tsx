

const Footer = () => {
  return (
    <footer className="footer">
      <div>
        <h1 className="fh">Motosport CA</h1>
        <p className="fp">Holding Motosport Sp.z.o.o</p>

        <span className="flinks"> 
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </span>
      </div>

      <div>
        <h1 className="ff">Get in Touch with Us</h1>
        <input className="finput" type="text" placeholder="Enter Email Address" />
      </div>
    </footer>
  );
};

export default Footer;