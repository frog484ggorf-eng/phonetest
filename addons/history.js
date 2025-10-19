function saveResult(score, answers){
  const results = JSON.parse(localStorage.getItem('history') || '[]');
  results.push({date: new Date().toLocaleString(), score});
  localStorage.setItem('history', JSON.stringify(results));
}
function showHistory(){
  const results = JSON.parse(localStorage.getItem('history') || '[]');
  if(results.length===0) return;
  const div = document.createElement('div');
  div.className = 'reco';
  div.innerHTML = '<h3>История прохождений</h3><ul>' + 
    results.map(r=>`<li>${r.date}: ${r.score} баллов</li>`).join('') + 
    '</ul>';
  document.getElementById('recommendations').appendChild(div);
}