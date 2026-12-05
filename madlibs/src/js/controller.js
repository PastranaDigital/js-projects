console.clear();

import * as model from './model.js';
import selectionView from './views/selectionView.js';
import formView from './views/formView.js';
import storyView from './views/storyView.js';

const controlStorySelect = function (madLibId) {
	const selectedMadLib = model.selectMadLib(madLibId);
	if (!selectedMadLib) return;

	selectionView.hide();
	formView.show();
	formView.render(selectedMadLib);
};

const controlFormSubmit = function (answers) {
	model.saveAnswers(answers);
	formView.hide();
	storyView.renderLoading();

	window.setTimeout(() => {
		storyView.render({
			title: model.state.currentMadLib.title,
			emoji: model.state.currentMadLib.emoji,
			story: model.generateStory(),
		});
	}, 1000);
};

const controlRandomStory = function () {
	const selectedMadLib = model.selectRandomMadLib();
	if (!selectedMadLib) return;

	selectionView.hide();
	formView.show();
	formView.render(selectedMadLib);
};

const init = function () {
	formView.hide();
	selectionView.render(model.madLibs);
	selectionView.addHandlerCategorySelect();
	selectionView.addHandlerStorySelect(controlStorySelect);
	selectionView.addHandlerRandomStory(controlRandomStory);
	formView.addHandlerSubmit(controlFormSubmit);
};

init();
