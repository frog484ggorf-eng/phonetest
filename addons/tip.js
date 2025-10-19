const TIPS = [
  "Сделай 10-минутный перерыв без экрана.",
  "Выключи уведомления хотя бы на час.",
  "Проведи завтрак без телефона.",
  "Отложи телефон на 30 минут перед сном.",
  "Проведи прогулку без телефона."
];
function showDailyTip(){
  const day = new Date().getDate();
  const tip = TIPS[day % TIPS.length];
  const div = document.createElement('div');
  div.className='reco';
  div.innerHTML=`<h3>Совет дня</h3><p>${tip}</p>`;
  document.querySelector('main').prepend(div);
}
document.addEventListener('DOMContentLoaded', showDailyTip);