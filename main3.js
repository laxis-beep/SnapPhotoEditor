//filters
let saturate = document.getElementById('saturate');
let contrast = document.getElementById('contrast');
let brightness = document.getElementById('brightness');
let sepia = document.getElementById('sepia');
let grayscale = document.getElementById('grayscale');
let blur = document.getElementById('blur');
let huerotate = document.getElementById('huerotate');

//button
let upload = document.getElementById('upload');
let download = document.getElementById('download');
let img = document.getElementById('img');
let reset = document.querySelector('span');
let imgBox = document.querySelector('.img-box');
//.

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d')

//
function ResetValue() {
   img.style.filter = 'none'
   saturate.value = '100'
   contrast.value = '100'
   brightness.value = '100'
   sepia.value = '0'
   grayscale.value = '0'
   blur.value = '0'
   huerotate.value = '0'
}



window.onload = function() {
   download.style.display = 'none'; 
   reset.style.display = 'none'; 
   imgBox.style.display = 'none'; 
}
upload.onchange = function() {
   ResetValue();
      download.style.display = 'block'; 
   reset.style.display = 'block'; 
   imgBox.style.display = 'block';
   let file = new FileReader();
   file.readAsDataURL(upload.files[0]);
   file.onload = function() {
      img.src = file.result;
   }
   img.onload = function() {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      img.style.display = 'none';
   }
}

let filters = document.querySelectorAll("ul li input");
filters.forEach( filter =>{
   filter.addEventListener('input', function(){
       ctx.filter = `
        saturate(${saturate.value}%)
        contrast(${contrast.value}%)
        brightness(${brightness.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayscale.value})
        blur(${blur.value}px)
        hue-rotate(${huerotate.value}deg)

    `
     ctx.drawImage(img,0,0,canvas.width,canvas.height);
   })
   
}  )

download.onclick = function() {
   download.href = canvas.toDataURL('image/jpeg');
}



;(function () {
  // ---------- المحتوى: عدّل النصوص من هنا ----------
  var PAGES = {
    help: {
      title: 'Help',
      lead: 'Using the site is simple.',
      steps: [
        'Tap <strong>Select an image</strong>.',
        'Choose a photo from your gallery.'
      ]
    },
    about: {
      title: 'About',
      lead: 'This site is made for light, friendly edits to your own photos.',
      steps: []
    }
  };

  // ---------- الخط (يتحمل من Google Fonts وله بدائل لو ما اشتغل) ----------
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap';
  document.head.appendChild(font);

  // ---------- التصميم ----------
  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var css =
    /* الخلفية المعتمة خلف الصفحة */
    '.hm-page{position:fixed;inset:0;z-index:9999;background:rgba(0,0,17,.65);' +
      'opacity:0;visibility:hidden;pointer-events:none;' +
      'transition:opacity .35s ease,visibility 0s linear .5s;}' +
    '.hm-page.hm-open{opacity:1;visibility:visible;pointer-events:auto;' +
      'transition:opacity .35s ease,visibility 0s;}' +
    /* الصفحة نفسها: تطلع من تحت لفوق */
    '.hm-sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;' +
      'width:100%;max-width:720px;height:72vh;overflow-y:auto;' +
      'background:#001;color:#fff;border-radius:26px 26px 0 0;' +
      'border:1px solid rgba(255,255,255,.12);border-bottom:none;' +
      'font-family:"Outfit","Segoe UI",Tahoma,Arial,sans-serif;line-height:1.7;' +
      'transform:translateY(100%);transition:transform .5s ' + EASE + ';' +
      'padding-bottom:env(safe-area-inset-bottom,0px);}' +
    '.hm-page.hm-open .hm-sheet{transform:translateY(0);}' +
    '@media (prefers-reduced-motion:reduce){' +
      '.hm-page,.hm-sheet{transition:none !important;}}' +
    /* الشريط العلوي */
    '.hm-bar{display:flex;align-items:center;justify-content:space-between;' +
      'padding:16px 22px;position:sticky;top:0;background:#001;' +
      'border-bottom:1px solid rgba(255,255,255,.1);}' +
    '.hm-back{font:inherit;font-weight:600;font-size:.95rem;padding:8px 18px;' +
      'border-radius:999px;border:1px solid rgba(255,255,255,.5);' +
      'background:transparent;color:#fff;cursor:pointer;' +
      'transition:background .2s,color .2s;}' +
    '.hm-back:hover{background:#fff;color:#001;}' +
    '.hm-back:focus-visible{outline:3px solid #fff;outline-offset:3px;}' +
    /* المحتوى */
    '.hm-body{padding:28px 24px 48px;}' +
    '.hm-body h1{margin:0 0 10px;font-size:2.4rem;font-weight:700;' +
      'letter-spacing:-.02em;line-height:1.15;color:#fff;}' +
    '.hm-lead{margin:0 0 28px;font-size:1.15rem;font-weight:300;color:#fff;opacity:.85;}' +
    '.hm-steps{list-style:none;margin:0;padding:0;display:grid;gap:12px;}' +
    '.hm-steps li{display:flex;gap:16px;align-items:center;padding:16px 18px;' +
      'font-size:1.05rem;color:#fff;background:rgba(255,255,255,.07);' +
      'border:1px solid rgba(255,255,255,.14);border-radius:16px;}' +
    '.hm-num{flex:none;width:32px;height:32px;border-radius:50%;background:#fff;' +
      'color:#001;font-weight:700;display:flex;align-items:center;justify-content:center;}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ---------- بناء الصفحات ----------
  var lastFocused = null;

  function buildPage(key) {
    var data = PAGES[key];
    var steps = data.steps.map(function (s, i) {
      return '<li><span class="hm-num">' + (i + 1) + '</span><span>' + s + '</span></li>';
    }).join('');

    var page = document.createElement('div');
    page.className = 'hm-page';
    page.id = 'hm-page-' + key;
    page.innerHTML =
      '<section class="hm-sheet" role="dialog" aria-modal="true" aria-label="' + data.title + '">' +
        '<div class="hm-bar">' +
          '<button type="button" class="hm-back">&larr; Back</button>' +
        '</div>' +
        '<div class="hm-body">' +
          '<h1>' + data.title + '</h1>' +
          '<p class="hm-lead">' + data.lead + '</p>' +
          (steps ? '<ol class="hm-steps">' + steps + '</ol>' : '') +
        '</div>' +
      '</section>';
    document.body.appendChild(page);
  }

  function openPage(key) {
    var page = document.getElementById('hm-page-' + key);
    if (!page) return;
    lastFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    // frame واحد عشان تشتغل الحركة من تحت
    requestAnimationFrame(function () {
      page.classList.add('hm-open');
      page.querySelector('.hm-back').focus({ preventScroll: true });
    });
  }

  function closePage(page) {
    page.classList.remove('hm-open');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus({ preventScroll: true });
  }

  function init() {
    Object.keys(PAGES).forEach(buildPage);

    // فتح الصفحة عند الضغط على الرابط
    document.querySelectorAll('.navigation a').forEach(function (link) {
      var key = link.textContent.trim().toLowerCase();
      if (!PAGES[key]) return;
      link.addEventListener('click', function (e) {
        e.preventDefault();
        openPage(key);
      });
    });

    document.addEventListener('click', function (e) {
      // زر Back
      var back = e.target.closest('.hm-back');
      if (back) { closePage(back.closest('.hm-page')); return; }
      // الضغط على الخلفية المعتمة
      if (e.target.classList && e.target.classList.contains('hm-page')) {
        closePage(e.target);
      }
    });

    // زر Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.hm-page.hm-open').forEach(closePage);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();



