function checkBadges(score, answers){
  const badges = [];
  if(score < 10) badges.push('Осознанный пользователь');
  if(answers[0]>=3 && answers[1]>=3) badges.push('Ночной прокрутчик');
  if(answers[2]>=3) badges.push('Соцсеть-гуру');
  if(badges.length){
    const div = document.createElement('div');
    div.className='reco';
    div.innerHTML='<h3>Ваши бейджи:</h3>' + badges.map(b=>`<span class="badge">${b}</span>`).join(' ');
    document.getElementById('recommendations').appendChild(div);
  }
}