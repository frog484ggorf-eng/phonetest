function shareResult(score){
  const text = `Мой результат в тесте "Сколько я сижу в телефоне" — ${score} баллов!`;
  if(navigator.share){
    navigator.share({title:'Мой результат', text, url:location.href});
  } else {
    navigator.clipboard.writeText(text);
    alert('Результат скопирован в буфер обмена!');
  }
}