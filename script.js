import debounce from 'lodash.debounce';
import fetchCountries from './fetchCountries.js';
import { alert, defaults } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';

defaults.delay = 2000;

const inputRef = document.querySelector('.country-input');
const outputRef = document.querySelector('.js-output');

inputRef.addEventListener('input', debounce(onInput, 500));

function onInput(event) {
    const query = event.target.value.trim();

    clearMarkup();

    if (!query) return;

    fetchCountries(query)
        .then(renderCountries)
        .catch(() => {
            alert({
                text: 'Країну не знайдено',
            });
        });
}

function renderCountries(countries) {
    if (countries.length > 10) {
        alert({
            text: 'Too many matches found. Please enter a more specific query!',
        });
        return;
    }

    if (countries.length >= 2 && countries.length <= 10) {
        outputRef.innerHTML = createCountryList(countries);
        return;
    }

    if (countries.length === 1) {
        outputRef.innerHTML = createCountryCard(countries[0]);
    }
}

function createCountryList(countries) {
    return `
    <ul class="country-list">
      ${countries.map(country => `<li>${country.name}</li>`).join('')}
    </ul>
  `;
}

function createCountryCard(country) {
    return `
    <div class="country-card">
      <h2>${country.name}</h2>
      <p><b>Столиця:</b> ${country.capital}</p>
      <p><b>Населення:</b> ${country.population}</p>

      <p><b>Мови:</b></p>
      <ul>
        ${country.languages
            .map(lang => `<li>${lang.name}</li>`)
            .join('')}
      </ul>

      <img src="${country.flag}" alt="flag of ${country.name}" />
    </div>
  `;
}

function clearMarkup() {
    outputRef.innerHTML = '';
}