(function(){
  function init(){
    var tools=document.getElementById('tools');
    if(!tools||document.getElementById('downloadable-toolkit')) return;
    var wrap=tools.querySelector('.wrap')||tools;
    var block=document.createElement('section');
    block.id='downloadable-toolkit';
    block.innerHTML=`
      <div class="toolkit-download">
        <div>
          <div class="kicker">Downloadable procurement toolkit</div>
          <h3>Contingent Labor Procurement Toolkit</h3>
          <p>Use one Excel workbook to analyze spend, standardize rate cards, normalize supplier bids, score RFP responses and prepare negotiation.</p>
          <div class="toolkit-badges"><span>Spend analysis</span><span>Currency normalization</span><span>Rate cards</span><span>Bid comparison</span><span>RFP scorecard</span><span>Negotiation planner</span></div>
        </div>
        <div class="toolkit-actions">
          <a class="toolkit-primary" href="/downloads/Spend_Tales_Contingent_Labor_Toolkit.xlsx" download>↓ Download Excel Toolkit</a>
          <a class="toolkit-secondary" href="/categories/contingent-labor/toolkit/">See what is inside →</a>
          <p class="toolkit-note">Illustrative sample data only. Validate FX, employment, tax and sourcing assumptions before use.</p>
        </div>
      </div>
      <div class="toolkit-grid">
        <article class="toolkit-card"><span class="chip">Analyze</span><h4>Spend Diagnostic</h4><p>Identify supplier fragmentation, off-contract spend, long tenure, rate variance and rate-card leakage.</p><div class="toolkit-use">Use when inheriting an existing program.</div></article>
        <article class="toolkit-card"><span class="chip">Standardize</span><h4>Rate Card Builder</h4><p>Normalize roles by job family, skill, level, geography, work mode, currency, pay, markup and bill rate.</p><div class="toolkit-use">Use before comparing supplier pricing.</div></article>
        <article class="toolkit-card"><span class="chip">Compare</span><h4>Bid Normalization</h4><p>Compare pay-plus-markup and fixed-bill-rate bids using consistent hours, overtime, burden, fees and pass-through costs.</p><div class="toolkit-use">Use during RFQ/RFP commercial evaluation.</div></article>
        <article class="toolkit-card"><span class="chip">Evaluate</span><h4>RFP Scorecard</h4><p>Apply different weightings for specialist IT, industrial, healthcare and enterprise MSP sourcing.</p><div class="toolkit-use">Use during supplier evaluation.</div></article>
        <article class="toolkit-card"><span class="chip">Negotiate</span><h4>Negotiation Planner</h4><p>Prepare objectives, evidence, supplier interests, potential trades, opening position and contract capture.</p><div class="toolkit-use">Use before commercial negotiations.</div></article>
        <article class="toolkit-card"><span class="chip">Control</span><h4>Assumptions & Dictionary</h4><p>Maintain reporting currency, FX, as-of date, tenure threshold, fee basis and overtime methodology.</p><div class="toolkit-use">Use to keep analysis consistent and auditable.</div></article>
      </div>`;
    wrap.appendChild(block);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
