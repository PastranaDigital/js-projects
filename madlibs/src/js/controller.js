console.clear();

import * as model from './model.js';
import formView from './views/formView.js';
import storyView from './views/storyView.js';

const controlFormSubmit = function (answers) {
	model.saveAnswers(answers);
	formView.hide();
	storyView.render(model.generateStory());
};

const init = function () {
	model.selectRandomMadLib();
	formView.render(model.state.currentMadLib);
	formView.addHandlerSubmit(controlFormSubmit);
};

init();
