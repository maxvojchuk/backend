document.addEventListener('DOMContentLoaded', () => {
    const countrySelect = document.getElementById('countrySelect'); // замени ID на тот, что у тебя в index.html для выбора стран
    const infoContainer = document.getElementById('infoContainer'); // блок для вывода информации

    // 1. Загружаем список стран при загрузке страницы
    fetch('http://localhost:8000/backend/1.1/getcountrieslist')
        .then(response => response.json())
        .then(countries => {
            countries.forEach(country => {
                const option = document.createElement('option');
                option.value = country.slug;
                option.textContent = country.name;
                countrySelect.appendChild(option);
            });
        })
        .catch(error => console.error('Помилка завантаження країн:', error));

    // 2. Обрабатываем выбор страны
    countrySelect.addEventListener('change', (e) => {
        const slug = e.target.value;
        if (!slug) return;

        fetch(`http://localhost:8000/backend/1.1/getcountry/${slug}`)
            .then(response => response.json())
            .then(data => {
                // Выводим столицу и список городов на экран
                let citiesHtml = data.cities.map(c => `<li>${c.name}</li>`).join('');
                infoContainer.innerHTML = `
                    <h3>Столиця: ${data.capital}</h3>
                    <h4>Міста:</h4>
                    <ul>${citiesHtml}</ul>
                `;
            })
            .catch(error => console.error('Помилка завантаження даних країни:', error));
    });
});