//! Presentation Logic
import View from './View.js';

class SelectionView extends View {
	_parentElement = document.querySelector('#storySelection');
	_errorMessage = 'Could not load the story choices.';
	_activeCategory = 'All';

	_generateMarkup() {
		const categories = ['All', ...new Set(this._data.map((story) => story.category).filter(Boolean))];
		const visibleStories =
			this._activeCategory === 'All'
				? this._data
				: this._data.filter((story) => story.category === this._activeCategory);

		return `
			<section class="story-selection-card">
				<p class="story-selection-eyebrow">Choose your adventure</p>
				<h2>Pick One</h2>
				<div class="category-filters" aria-label="Story categories">
					${categories
						.map(
							(category) => `
								<button
									class="category-filter ${this._activeCategory === category ? 'active' : ''}"
									type="button"
									data-category="${category}"
									aria-pressed="${this._activeCategory === category}"
								>
									${category}
								</button>
							`
						)
						.join('')}
				</div>
				<button class="random-story-button" type="button" data-random-story>
					<span aria-hidden="true">🎲</span>
					Random Story
				</button>
				<div class="story-list">
					${visibleStories
						.map(
							(story) => `
								<button class="story-choice" type="button" data-story-id="${story.id}">
									<span class="story-choice-emoji" aria-hidden="true">${story.emoji}</span>
									<span class="story-choice-copy">
										<strong>${story.shortTitle}</strong>
										<small>${story.description}</small>
										<span class="story-category-label">${story.category}</span>
									</span>
									<span aria-hidden="true">→</span>
								</button>
							`
						)
						.join('')}
				</div>
			</section>
		`;
	}

	addHandlerCategorySelect() {
		this._parentElement.addEventListener('click', (event) => {
			const button = event.target.closest('[data-category]');
			if (!button) return;
			this._activeCategory = button.dataset.category;
			this.render(this._data);
		});
	}

	addHandlerStorySelect(handler) {
		this._parentElement.addEventListener('click', (event) => {
			const button = event.target.closest('[data-story-id]');
			if (!button) return;
			handler(button.dataset.storyId);
		});
	}

	addHandlerRandomStory(handler) {
		this._parentElement.addEventListener('click', (event) => {
			const button = event.target.closest('[data-random-story]');
			if (!button) return;
			handler();
		});
	}

	hide() {
		this._parentElement.hidden = true;
	}

	show() {
		this._parentElement.hidden = false;
	}
}

export default new SelectionView();
