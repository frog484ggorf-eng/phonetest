const LANGS = {
  ru: {share:"Поделиться", result:"Ваш результат:"},
  en: {share:"Share", result:"Your result:"}
};
let currentLang = 'ru';
function switchLang(){
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  alert(`Language switched to ${currentLang.toUpperCase()}`);
}
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.createElement('button');
  btn.className='btn';
  btn.textContent='EN / RU';
  btn.onclick=switchLang;
  document.body.prepend(btn);
});