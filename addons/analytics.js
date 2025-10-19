function track(event, data){
  const logs = JSON.parse(localStorage.getItem('analytics') || '[]');
  logs.push({event, data, time:Date.now()});
  localStorage.setItem('analytics', JSON.stringify(logs));
}
document.addEventListener('DOMContentLoaded',()=>track('page_load'));