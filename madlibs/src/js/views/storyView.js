//! Presentation Logic
import View from './View.js';

class StoryView extends View {
	_parentElement = document.querySelector('#madLibOutput');
	_errorMessage = 'Could not generate the story.';

	_generateMarkup() {
		return this._data;
	}

	clear() {
		this._clear();
	}
}

export default new StoryView();
