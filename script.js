
(() => {
  let menuBtn = document.querySelector('#menu-btn');
  let navbar = document.querySelector('.header .navbar');
  

  function closeNavbar() {
   navbar.classList.remove('active');
   menuBtn.classList.add('fa-bars-staggered');
   menuBtn.classList.remove('fa-xmark');
  }

 
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
       navbar.classList.toggle('active');
       menuBtn.classList.toggle('fa-bars-staggered');
       menuBtn.classList.toggle('fa-xmark');
      
    });
  

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) closeNavbar();
  });

   navbar.addEventListener('click', (e) => e.stopPropagation());
  window.addEventListener('scroll', closeNavbar);
})();

// function inputLimit(el, maxVal, maxLen){
//   if(el.value.length > maxLen) el.value = el. value.slice(0, maxLen);
//   if(parseFloat(el.value) > maxVal) el.value = maxVal
// }

  (() => {
  let home = document.querySelector('.home');
  let title = document.querySelector(' .home h1');

  home.onmousemove = e => {
      let r = home.getBoundingClientRect();
      let x = (e.clientX - r.left - r.width / 2) / r.width * 40;
      let y = (e.clientY - r.top - r.height / 2) / r.height * 40;

        title.style.transform = `translate(${-x}px, ${-y}px)`;
  };

  home.onmouseleave = () => title.style.transform = ''

})();
    
    


  (() => {
  document.addEventListener('DOMContentLoaded', () => {
    const selector = '.services .box, .products .box, .table .workout p' ;
    const els = document.querySelectorAll(selector);
    const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    if (isTouch && els.length) {
      els.forEach(el => {
        el.addEventListener('touchstart', (ev) => {
          ev.stopPropagation();
          const was = el.classList.contains('hover');
          document.querySelectorAll(selector + '.hover').forEach(x => x.classList.remove('hover'));
          if (!was) el.classList.add('hover');
        }, { passive: false });
      });
      document.addEventListener('touchstart', (ev) => {
        if (!ev.target.closest(selector)) document.querySelectorAll(selector + '.hover').forEach(x => x.classList.remove('hover'));
      });
    }
  });
  })();


  (() =>{
  let cslider = document.querySelector('.c-slider .slide');
  if (!cslider) return;
    let clip = cslider.querySelector('.s2');
    let handle = cslider.querySelector('.handle');

    let isDragging = false;

    let updateSlider =  e =>{
      if(!isDragging) return;

      let rect = cslider.getBoundingClientRect();
      let clientX = e.touches ? e.touches[0].clientX : e.clientX;
      let x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
      let percentage = (x / rect.width) * 100 + '%';

      clip.style.width = percentage;
      handle.style.left = percentage;

      if(e.cancelable) e.preventDefault();

    };

    let startDragging = e =>{

      isDragging = true
      updateSlider(e);

      document.addEventListener('mousemove', updateSlider);
      document.addEventListener('touchmove', updateSlider,{passive : true});
      document.addEventListener('mouseup', stopDragging);
      document.addEventListener('touchend', stopDragging);


    };

    let stopDragging = () => {
      isDragging = false;

      document.querySelector('mousemove', updateSlider);
      document.querySelector('touchmove', updateSlider);
      document.querySelector('mouseup', stopDragging);
      document.querySelector('touchend', stopDragging);
    };

    handle.addEventListener('mousedown', startDragging);
    handle.addEventListener('touchstart', startDragging,{passive:false});


})();

(() => {

let result = document.getElementById('result')
let height = document.getElementById('height')
let weight = document.getElementById('weight')
let btn = document.getElementById('BMIbtn')

function calculateBMI(){
  
  let w = parseFloat(weight.value);
  let h = parseFloat(height.value);

  if(isNaN(w) || isNaN(h) || w <= 0 || h <= 0){
        result.textContent = 'Please Enter Valid Values';
        result.style.color = 'orange';
        return;
  }

  let hM = h / 100;
  let bmi = w / (hM * hM);
  let rounded = bmi.toFixed(1);

  let category = 
  bmi < 18.5 ? 'Underweight' : 
  bmi < 25 ? 'Normal weight' : 
  bmi < 30 ? 'Overweight' : 'obesity';

  result.style.color = 'var(--white)';
  result.innerHTML = `Your BMI is <strong>${rounded}</strong>(${category})`;

}

btn.addEventListener('click', calculateBMI);


})();

(() => {

let rSlider = document.querySelector('.review .r-slider'),
rSlides = [...rSlider.querySelectorAll('.slide')],
next = document.querySelector('#next'),
prev = document.querySelector('#prev');

let i = 0, auto;

let padSides = () => {
  if(!rSlides.length) return;
  let p = Math.max(0, (rSlider.clientWidth - rSlides[0].offsetWidth) /2);
  rSlider.style.paddingLeft = `${p}px`;
  rSlider.style.paddingRight = `${p}px`;

};

let setActive = x => rSlides.forEach((s, j) =>
   s.classList.toggle('active', j === x));

let center = x =>{
  if(!rSlides[x]) return;
  let s = rSlides[x];
  rSlider.style.scrollBehavior = 'smooth';
let target = Math.max(0,Math.min(s.offsetLeft + s.offsetWidth / 2 - rSlider.clientWidth / 2, rSlider.scrollWidth - rSlider.clientWidth));
rSlider.scrollLeft = target;
i = x;
setActive(x);
};

let nextSlide = () => center((i + 1) % rSlides.length);
let prevSlide = () => center((i - 1 + rSlides.length) % rSlides.length);

let startAuto = (d = 3000) => (stopAuto(), auto = setInterval(nextSlide, d));
let stopAuto = () => clearInterval(auto);

[next, prev].forEach((btn, idx) =>
  btn?.addEventListener('click', () =>{
 stopAuto;
 idx ? nextSlide() : prevSlide();
 setTimeout(startAuto, 1000);

  })
);

window.addEventListener('resize', () => {
 rSlider.style.scrollBehavior = 'auto';
 padSides();
 requestAnimationFrame(() => center(i));

});
padSides();

window.addEventListener('load', () => setTimeout(() => {
  center(i);
  startAuto();
},50))

})();



(() => {

let switcher = document.querySelector('.pricing .price-switch');
let switchBtn = switcher.querySelectorAll('button');
let prices = document.querySelectorAll('.pricing .price');
let periods = document.querySelectorAll('.pricing .period');

switchBtn.forEach(btn =>{

  btn.addEventListener('click', () =>{
    switchBtn.forEach(b => b.classList.remove('active'));

    btn.classList.add('active');

    let yearly = btn.textContent.trim().toLowerCase() === 'yearly';
    
    
    prices.forEach(price => {

      let amount = yearly ? price.dataset.y : price.dataset.m;

      price.textContent = amount;
    });

    periods.forEach(p => p.textContent = yearly ? '/ yr' : '/ mo');

  });
});

})();

(() =>{

  let loops = document.querySelectorAll('.contact .image .loop');

  window.addEventListener('load', () => {
    
    
  let updateAll = () => {
    loops.forEach(loop => {
     let slide = loop.querySelector('.slide');
     if(!slide) return;

     let parentWidth = loop.offsetWidth;
     let slideWidth = slide.scrollWidth;
     let distance = slideWidth - parentWidth;

     slide.style.setProperty('--move-distance', `-${distance}px`);

    });
  };
  
  updateAll();

  window.addEventListener('resize', updateAll);


  });





})();
