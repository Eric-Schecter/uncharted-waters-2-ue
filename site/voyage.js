/* UE 5.9 intro shell. UE owns the progress value, keyboard, audio and handoff. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
  #shell {background:#061932 url("harbor.png") 50% 50%/cover no-repeat; color:#ffedc0;
    font-family:"Microsoft YaHei",sans-serif; --gold:#f6c475; --ink:#071b31}
  #shell::before {content:"";position:absolute;inset:0;background:linear-gradient(90deg,#02142aa8,#02142a55 38%,transparent 65%),linear-gradient(0deg,#021226bb,transparent 27%)}
  #voyage {position:absolute;left:6%;top:47%;transform:translateY(-50%);width:42%;text-align:center;
    font-size:min(1vw,2vh);color:#ffe7ac;text-shadow:0 3px 5px #03101f;white-space:nowrap}
  #voyage .rose {width:6em;height:6em;color:var(--gold);vertical-align:middle}
  #voyage .rule {display:flex;align-items:center;gap:1.5em;margin:auto;width:76%}
  #voyage .rule::before,#voyage .rule::after {content:"";height:1px;flex:1;background:linear-gradient(90deg,transparent,#f7ce82)}
  #voyage .rule::after {transform:rotate(180deg)}
  #voyage h2 {margin:.22em 0 .16em;line-height:1.18;font-size:6.35em;font-family:STKaiti,KaiTi,SimSun,serif;
    font-weight:900;color:#fff0bf;letter-spacing:.015em;text-shadow:0 .04em #aa622d,0 .08em #351c20,0 .11em .14em #031024}
  #voyage h2 span {font-family:Georgia,serif;color:var(--gold);margin-left:.08em;letter-spacing:-.065em}
  #voyage .legend {font:600 1.27em/1.5 Georgia,serif;letter-spacing:.37em;padding-left:.37em;color:#ffda91}
  #voyage .load {margin:5em auto 0;width:75%;height:5.2em;display:grid;align-content:center}
  #voyage .readout {display:flex;justify-content:space-between;align-items:baseline;font-size:clamp(12px,1.22em,24px);letter-spacing:.12em;color:#fff3d4}
  #voyage .percent {font:normal 1.2em Georgia,serif;letter-spacing:.06em;color:var(--gold)}
  #voyage .track {position:relative;background:#081831;border:1px solid #ca9959;padding:2px;height:clamp(4px,.47em,11px);margin-top:1em}
  #voyage .fill {height:100%;background:linear-gradient(90deg,#d1823e,#ffe3a1);transition:width .24s;width:0}
  #voyage .launch {display:none;justify-self:center;align-items:center;justify-content:center;gap:1em;
    padding:0 2.5em;height:2.9em;border:1px solid #ffedb8;outline:1px solid #ce934f;outline-offset:3px;
    background:linear-gradient(#ffdf94,#e6a551);color:#291b17;font:bold clamp(15px,1.65em,32px) SimSun,serif;letter-spacing:.24em;
    box-shadow:0 6px 20px #03122780;cursor:pointer;border-radius:0;text-shadow:none}
  #voyage .launch:hover,#voyage .launch:focus-visible {background:#ffe9aa}
  #voyage .launch::after {content:"";border:solid transparent;border-width:.32em 0 .32em .47em;border-left-color:currentColor}
  #cover.click .launch {display:flex}
  #cover.click .readout,#cover.click .track {display:none}
  #cover.click:focus {outline:none}
  #keys {position:absolute;left:6%;bottom:6%;width:42%;display:flex;align-items:center;justify-content:center;gap:1.6em;
    color:#ffedcc;font-size:clamp(11px,1.05vw,21px);text-shadow:0 2px 3px #001027}
  #keys kbd {font:600 .95em Georgia,serif;letter-spacing:.1em;border:1px solid #dfc295a6;background:#03172ccc;padding:.24em .45em;margin-right:.5em;border-radius:3px}
  #cover:has(#voyage) #steps {display:none}
  #cover:has(#voyage) #art .title {top:2%}
  #cover:has(#voyage) #art h1 {position:absolute;clip-path:inset(100%)}
  #cover.unsupported #voyage,#cover.unsupported #keys,body:is([data-cover="failed"],[data-cover="ended"]) :is(#voyage,#keys) {display:none}
  @media(max-aspect-ratio: 6/5){
    #shell {background-position:70% center}
    #shell::before {background:linear-gradient(#00132bc7,transparent 45%,#01132bfa 94%)}
    #voyage {left:5%;width:90%;top:7%;transform:none;font-size:1.8vw}
    #voyage .load {position:fixed;left:12%;width:76%;bottom:17%;margin:0}
    #keys {left:0;width:100%;bottom:6%}
  }
  @media(max-height:380px) and (orientation:landscape){#keys {bottom:4%;font-size:10px}#voyage .load {margin-top:3.4em}}
  @media(prefers-reduced-motion:reduce){#voyage .fill {transition:none}}
  `;
  let observer;
  window.ue.shell.register({
    hideLoader:true,
    show(shell) {
      document.head.append(style);
      shell.lang = 'zh-CN';
      shell.innerHTML = `
        <section id="voyage">
          <div class="rule" aria-hidden="true">
            <svg viewBox="0 0 100 100" class="rose" fill="none" stroke="currentColor">
              <circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="28" stroke-dasharray="1 3"/>
              <path d="M22 22L50 42 78 22 58 50 78 78 50 58 22 78 42 50Z" fill="#b27d45"/>
              <path d="M50 2L58 42 98 50 58 58 50 98 42 58 2 50 42 42Z" fill="#102840"/>
              <path d="M50 2V50L42 42ZM98 50H50L58 42ZM50 98V50L58 58ZM2 50H50L42 58Z" fill="#ffdc8c"/>
              <circle cx="50" cy="50" r="5" fill="#f6c475"/>
            </svg>
          </div>
          <h2>大航海时代<span>II</span></h2>
          <div class="legend">UNCHARTED WATERS</div>
          <div class="load">
            <div class="readout"><span role="status" class="phase"></span><span class="percent"></span></div>
            <div class="track"><div class="fill"></div></div>
            <button type="button" class="launch">扬帆起航</button>
          </div>
        </section>
        <div id="keys"><span><kbd>W A S D</kbd>移动</span><span><kbd>↑ ← ↓ →</kbd>移动</span><span><kbd>E</kbd>进港</span></div>`;
      const progress = document.getElementById('progressbar');
      const phases = {engine:'正在启动引擎',level:'正在载入港口',ready:'正在准备画面'};
      function update() {
        const value = Number(progress.getAttribute('aria-valuenow'));
        const phase = phases[document.body.dataset.cover] || (value ? '正在加载游戏资源' : '正在检查运行环境');
        const label = shell.querySelector('.phase');
        if (label.textContent !== phase) label.textContent = phase;
        shell.querySelector('.percent').textContent = value + '%';
        shell.querySelector('.fill').style.width = value + '%';
      }
      observer = new MutationObserver(update);
      observer.observe(progress,{attributeFilter:['aria-valuenow']});
      observer.observe(document.body,{attributeFilter:['data-cover']});
      update();
    },
    handoff() { observer?.disconnect(); }
  });
})();
