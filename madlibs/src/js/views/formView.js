//! Presentation Logic
import View from './View.js';

class FormView extends View {
	_parentElement = document.querySelector('#madLibForm');
	_errorMessage = 'Could not load the word form.';

	formatLabel(placeholder) {
		return placeholder
			.toLowerCase()
			.replaceAll('_', ' ')
			.replace(/\b\w/g, (letter) => letter.toUpperCase());
	}

	_generateMarkup() {
		return `<h2 class="form-story-title">${this._data.emoji} ${this._data.title}</h2>` + this._data.placeholders
			.map(
				(placeholder) => `
					<label for="${placeholder}">${this.formatLabel(placeholder)}:</label>
					<input type="text" id="${placeholder}" name="${placeholder}" required />
				`
			)
			.join('') + '<button type="submit">Generate Story</button>';
	}

	addHandlerSubmit(handler) {
		this._parentElement.addEventListener('submit', (event) => {
			event.preventDefault();
			const formData = new FormData(this._parentElement);
			handler(Object.fromEntries(formData));
		});
	}

	hide() {
		this._parentElement.hidden = true;
	}

	show() {
		this._parentElement.hidden = false;
	}
}

export default new FormView();
