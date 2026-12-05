//! Presentation Logic
import View from './View.js';

class SelectionView extends View {
	_parentElement = document.querySelector('#storySelection');
	_errorMessage = 'Could not load the story choices.';

	_generateMarkup() {
		return `
			<section class="story-selection-card">
				<p class="story-selection-eyebrow">Choose your adventure</p>
				<h2>Pick a MadLib</h2>
				<div class="story-list">
					${this._data
						.map(
							(story) => `
								<button class="story-choice" type="button" data-story-id="${story.id}">
									<span class="story-choice-emoji" aria-hidden="true">${story.emoji}</span>
									<span class="story-choice-copy">
										<strong>${story.shortTitle}</strong>
										<small>${story.description}</small>
									</span>
									<span aria-hidden="true">→</span>
								</button>
							`
						)
						.join('')}
				</div>
				<button class="random-story-button" type="button" data-random-story>
					<span aria-hidden="true">🎲</span>
					Random story
				</button>
			</section>
		`;
	}

	addHandlerStorySelect(handler) {
		this._parentElement.addEventListener('click', (event) => {
			const button = event.target.closest('[data-story-id]');
			if (!button) return;
			handler(button.dataset.storyId);
		});
	}

	addHandlerRandomStory(handler) {
		const button = this._parentElement.querySelector('[data-random-story]');
		button.addEventListener('click', handler);
	}

	hide() {
		this._parentElement.hidden = true;
	}

	show() {
		this._parentElement.hidden = false;
	}
}

export default new SelectionView();
