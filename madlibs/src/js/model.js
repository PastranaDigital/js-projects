export const madLibs = [
	{
		id: 'koopa-trouble',
		shortTitle: 'Koopa Trouble',
		title: 'A Mario Adventure',
		description: 'Join Mario and Luigi on a silly Mushroom Kingdom quest.',
		emoji: '🍄',
		template:
			'<p>Mario: What a/an {ADJECTIVE} day, eh Luigi? The perfect day for {VERB_ENDING_IN_ING} some Koopas. The {TYPE_OF_FOOD} Kingdom is crawling with them!</p><p>Luigi: You’re right about that, dear {NOUN}. I hope you’re ready to {VERB}.</p>',
		placeholders: ['ADJECTIVE', 'VERB_ENDING_IN_ING', 'TYPE_OF_FOOD', 'NOUN', 'VERB'],
	},
	{
		id: 'campfire-mystery',
		shortTitle: 'Campfire Mystery',
		title: 'The Mystery by the Lake',
		description: 'Explore the woods and solve a strange nighttime mystery.',
		emoji: '🏕️',
		template:
			'<p>At midnight, a {ADJECTIVE} sound woke everyone in the campground. We grabbed our {NOUN} and followed glowing footprints toward the lake.</p><p>Behind a {COLOR} tent, we found a shy {ANIMAL} trying to {VERB} a bag of marshmallows. Everyone cheered and went back to {VERB_ENDING_IN_ING}.</p>',
		placeholders: ['ADJECTIVE', 'NOUN', 'COLOR', 'ANIMAL', 'VERB', 'VERB_ENDING_IN_ING'],
	},
	{
		id: 'dragon-quest',
		shortTitle: 'Dragon Quest',
		title: 'The Brave Little Knight',
		description: 'Set out on a ridiculous quest to meet a very unusual dragon.',
		emoji: '🐉',
		template:
			'<p>The {ADJECTIVE} knight entered the cave with a {WEAPON} in one hand and a {TYPE_OF_FOOD} in the other.</p><p>At the end of the tunnel waited a dragon with {NUMBER} shiny wings. “Please {VERB}!” shouted the dragon, before beginning to {VERB_ENDING_IN_ING} around the {PLACE}.</p>',
		placeholders: ['ADJECTIVE', 'WEAPON', 'TYPE_OF_FOOD', 'NUMBER', 'VERB', 'VERB_ENDING_IN_ING', 'PLACE'],
	},
	{
		id: 'camp-breakfast',
		shortTitle: 'Camp Breakfast',
		title: 'The Wild Morning Meal',
		description: 'Invent the most unusual breakfast a campsite has ever seen.',
		emoji: '🥞',
		template:
			'<p>Every camper smelled the {ADJECTIVE} breakfast sizzling over the fire. The cook poured {LIQUID} into the pan and added {NUMBER} {TYPE_OF_FOOD}.</p><p>A {ANIMAL} appeared from the woods and began to {VERB} beside the table. We shared the meal while {VERB_ENDING_IN_ING} and watching the {COLOR} sunrise.</p>',
		placeholders: ['ADJECTIVE', 'LIQUID', 'NUMBER', 'TYPE_OF_FOOD', 'ANIMAL', 'VERB', 'VERB_ENDING_IN_ING', 'COLOR'],
	},
];

export const state = {
	currentMadLib: null,
	answers: {},
	story: '',
};

export const selectMadLib = function (madLibId) {
	state.currentMadLib = madLibs.find((madLib) => madLib.id === madLibId) || null;
	state.answers = {};
	state.story = '';
	return state.currentMadLib;
};

export const selectRandomMadLib = function () {
	const randomIndex = Math.floor(Math.random() * madLibs.length);
	return selectMadLib(madLibs[randomIndex].id);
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
