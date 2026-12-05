export const madLibs = [
	{
		template:
			'<p>Mario: What a/an {ADJECTIVE} day, eh Luigi? The perfect day for {VERB_ENDING_IN_ING} some Koopas. The {TYPE_OF_FOOD} Kingdom is crawling with them!</p><p>Luigi: You’re right about that, dear {NOUN}. I hope you’re ready to {VERB}.</p>',
		placeholders: ['ADJECTIVE', 'VERB_ENDING_IN_ING', 'TYPE_OF_FOOD', 'NOUN', 'VERB'],
	},
];

export const state = {
	currentMadLib: null,
	answers: {},
	story: '',
};

export const selectRandomMadLib = function () {
	const randomIndex = Math.floor(Math.random() * madLibs.length);
	state.currentMadLib = madLibs[randomIndex];
	state.answers = {};
	state.story = '';
	return state.currentMadLib;
};

export const saveAnswers = function (answers) {
	state.answers = { ...answers };
};

export const generateStory = function () {
	let story = state.currentMadLib.template;

	for (const [placeholder, answer] of Object.entries(state.answers)) {
		const safeAnswer = answer.trim() || `a ${placeholder.toLowerCase().replaceAll('_', ' ')}`;
		story = story.replaceAll(`{${placeholder}}`, safeAnswer);
	}

	state.story = story;
	return state.story;
};
