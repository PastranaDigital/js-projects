//! Presentation Logic
import View from './View.js';

class StoryView extends View {
	_parentElement = document.querySelector('#madLibOutput');
	_errorMessage = 'Could not generate the story.';

	_generateMarkup() {
		return `
			<h2 class="generated-story-title">${this._data.emoji} ${this._data.title}</h2>
			${this._data.story}
		`;
	}

	renderLoading() {
		this._clear();
		this._parentElement.classList.add('progress-loading');
		this._parentElement.insertAdjacentHTML(
			'afterbegin',
			`
				<div class="camp-progress" role="status" aria-live="polite">
					<p>Stoking the campfire…</p>
					<div class="camp-progress-track" aria-label="Preparing story">
						<div class="camp-progress-fill"><span aria-hidden="true">🔥</span></div>
					</div>
				</div>
			`
		);
	}

	render(data, render = true) {
		this._parentElement.classList.remove('progress-loading');
		return super.render(data, render);
	}

	clear() {
		this._clear();
		this._parentElement.classList.remove('progress-loading');
	}
}

export default new StoryView();
