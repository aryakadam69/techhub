fetch('data.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('cards');

    data.forEach(item => {
      const div = document.createElement('div');
      div.className = 'card';

      div.innerHTML = `
        <h2>${item.title}</h2>
        <p>${item.desc}</p>
      `;

      container.appendChild(div);
    });
  });