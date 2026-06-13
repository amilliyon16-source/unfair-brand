import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        
        <div className="logo">UNFAIR™</div>
        <div className="nav-links">
        <a href="#manifesto">Manifesto</a>
<a href="#code">The Code</a>
<a href="#join">Join Us</a>
        </div>
      </nav>

      <section className="hero">
      <p className="tagline">LOS ANGELES • EST. 2025</p>
<h1>
Some people adapt.
Some people change the rules.
</h1>

<p className="description">
  Nobody handed us a lane. We built one.
</p>

<a href="#manifesto" className="shop-btn">
  START HERE
</a>


      </section>

      <section className="featured">
        <div className="card">
         <h3>NO PERMISSION</h3>
<p>Do it before you're ready.</p>
        </div>

        <div className="card">
         <h3>MOVE DIFFERENT</h3>
<p>Normal was never the goal.</p>

        </div>

        <div className="card">
         <h3>STAY UNFAIR</h3>
<p>Keep building. Keep pushing.</p>


        </div>
      </section>


<section id="manifesto" className="manifesto">
  <h2>THE MANIFESTO</h2>

  <p>Life wasn't fair.</p>

<p>Nobody was coming to save us.</p>

<p>The odds didn't make sense.</p>

<p>We built anyway.</p>

<p>We moved anyway.</p>

<p>We kept going anyway.</p>

<p>That's UNFAIR.</p>
</section>
<section id="join" className="who-is-unfair">
  <h2>IF THIS HITS, YOU'RE ONE OF US.</h2>

  <p>For the creators.</p>

  <p>For the builders.</p>

  <p>For the people nobody bet on.</p>

  <p>For the ones making something out of nothing.</p>

  <p>For the ones who kept going when quitting would've made more sense.</p>
</section>
<section className="principles">
  <h2>OUR PRINCIPLES</h2>

  <div className="featured">

   <div className="card">
  <h3>BUILD</h3>
  <p>Start before you're ready.</p>
</div>

<div className="card">
  <h3>MOVE</h3>
  <p>Keep going. Figure it out later.</p>
</div>

<div className="card">
  <h3>CREATE</h3>
  <p>Nobody's coming. Build it yourself.</p>
</div>
  </div>
</section>
<section id="code" className="code">
  <h2>THE CODE</h2>

  <p>Don't wait.</p>
  <p>Don't ask.</p>
  <p>Build anyway.</p>
  <p>Move anyway.</p>
  <p>Become undeniable.</p>
</section>
<footer className="footer">
  <p>UNFAIR™</p>

  <p>Nobody handed us a lane.</p>

  <p>We built one.</p>

  <p>Los Angeles • Est. 2025</p>
</footer>
</div>
);
}

export default App;

