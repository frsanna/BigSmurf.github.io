const { esc } = require('../lib/html');
const { icon } = require('../lib/icons');

module.exports = {
  id: 'hero',
  nav: 'Home',
  render({ person, hero, experience }) {
    const facts = hero.facts
      .map((f) => `<li><span class="fact-value">${esc(f.value)}</span><span class="fact-label">${esc(f.label)}</span></li>`)
      .join('');
    const now = experience[0];
    const nowLine = now ? `${now.company} · ${now.start} – ${now.end}` : '';
    return `
<section id="hero" class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 id="hero-title">${esc(person.name)}</h1>
      <p class="hero-role">${esc(person.headline)}</p>
      ${nowLine ? `<p class="hero-now">${esc(nowLine)}</p>` : ''}
      <p class="hero-place">${esc(person.location)}</p>
      <p class="hero-lead">${esc(hero.lead)}</p>
      <p class="hero-setup">${esc(person.workSetup)}</p>
      <ul class="facts" aria-label="At a glance">${facts}</ul>
      <div class="hero-actions">
        <a class="btn btn-primary" href="resources/curriculum.pdf" download="Francesco-Sanna-CV.pdf">${icon('download')}Download CV</a>
        <a class="btn btn-ghost" href="#contact">Get in touch ${icon('arrow')}</a>
      </div>
    </div>
    <div class="hero-portrait">
      <div class="avatar" id="trigger-logo">
        <img src="assets/francesco-sanna.jpg" srcset="assets/francesco-sanna-280.jpg 280w, assets/francesco-sanna-360.jpg 360w, assets/francesco-sanna.jpg 560w" sizes="(max-width: 640px) 132px, clamp(200px, 30vw, 360px)" width="560" height="560" alt="Portrait of ${esc(person.name)}" fetchpriority="high" decoding="async">
      </div>
    </div>
  </div>
</section>`;
  }
};
