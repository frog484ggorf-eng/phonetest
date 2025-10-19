function showChart(answers) {
  const ctx = document.createElement('canvas');
  document.getElementById('recommendations').appendChild(ctx);
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: answers.map((_, i) => `Вопрос ${i+1}`),
      datasets: [{label: 'Ваши ответы', data: answers}]
    },
    options: {scales:{y:{beginAtZero:true,max:4}}}
  });
}