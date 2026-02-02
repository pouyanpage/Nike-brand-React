export default function App() {
  return (
    <div>
      {/* header */}
      <header className="header">
        <div>
          <img
            className="nike"
            src="./images/45175a94d5389cc06b9d40c646878c60ac4bf7ed (1).png"
            alt="123"
          />
        </div>
        <div>
          <nav>
            <ul className="navbar">
              <li className="nav">MENU</li>
              <li className="nav">LOCATION</li>
              <li className="nav">ABOUT</li>
              <li className="nav">CONTACT</li>
            </ul>
          </nav>
        </div>
        <div>
          <button className="login-but">Login</button>
        </div>
      </header>
      {/* main */}
      <main className="main">
        <div className="informations">
          <h1 className="title">YOUR FEET DESERVE THE BEST</h1>
          <p className="detail">
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.
          </p>
          <div className="buts">
            <button className="shop-but">Shop Now</button>
            <button className="category-but">Category</button>
          </div>
          <div>
            <p className="watermark-detail">Also Available On</p>
            <div className="watermarks">
              <img
                className="watermark"
                src="./images/4331d1d3fe15236a1a9843e35f7b3b8467e998ff (1).png"
                alt="132"
              />
              <img
                className="watermark"
                src="./images/9669ba8f4f98c0bc6952e9281673372fcb16cfc0 (1).png"
                alt="123"
              />
            </div>
          </div>
        </div>
        <div>
          <img
            className="shoes"
            src="./images/ccd9e7f69d4cbfcf331c69b8e21db35d2e158410 (1).png"
            alt="123"
          />
        </div>
      </main>
    </div>
  );
}
