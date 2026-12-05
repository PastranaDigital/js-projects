export const madLibs = [
	{
		id: 'koopa-trouble',
		shortTitle: 'Koopa Trouble',
		title: 'A Mario Adventure',
		description: 'Join Mario and Luigi on a silly Mushroom Kingdom quest.',
		emoji: '🍄',
		category: 'Gaming',
		template:
			'<p>Mario spotted a {ADJECTIVE} Koopa while {VERB_ENDING_IN_ING} beside {PLACE}. “Grab the {OBJECT}!” shouted {HERO}.</p><p>Luigi {VERB_PAST} toward the castle with a {COLOR} shell on his {BODY_PART}. Then Princess {NAME} arrived with {NUMBER} slices of {TYPE_OF_FOOD}.</p><p>They crossed the {ADJECTIVE_TWO} bridge, dodged a/an {ANIMAL}, and yelled “{EXPRESSION}” while {VERB_ENDING_IN_ING_TWO} all the way home.</p>',
		placeholders: ['ADJECTIVE','PLACE','OBJECT','HERO','VERB_PAST','COLOR','BODY_PART','NAME','NUMBER','TYPE_OF_FOOD','ADJECTIVE_TWO','ANIMAL','EXPRESSION','VERB_ENDING_IN_ING','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'campfire-mystery',
		shortTitle: 'Campfire Mystery',
		title: 'The Mystery by the Lake',
		description: 'Explore the woods and solve a strange nighttime mystery.',
		emoji: '🏕️',
		category: 'Nature',
		template:
			'<p>At {TIME}, a {ADJECTIVE} sound woke {NAME} at Camp {PLACE}. Everyone grabbed a {OBJECT}, a {LIGHT_SOURCE}, and a {COLOR} map.</p><p>They {VERB_PAST} toward the lake and found {NUMBER} glowing footprints beside a/an {ANIMAL}. A voice whispered “{EXPRESSION}.”</p><p>The group followed the tracks while {VERB_ENDING_IN_ING}, then discovered a shy {NOUN} hiding inside a {TYPE_OF_FOOD}-covered tent. Everyone cheered and began {VERB_ENDING_IN_ING_TWO}.</p>',
		placeholders: ['TIME','ADJECTIVE','NAME','PLACE','OBJECT','LIGHT_SOURCE','COLOR','VERB_PAST','NUMBER','ANIMAL','EXPRESSION','VERB_ENDING_IN_ING','NOUN','TYPE_OF_FOOD','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'dragon-quest',
		shortTitle: 'Dragon Quest',
		title: 'The Brave Little Knight',
		description: 'Set out on a ridiculous quest to meet a very unusual dragon.',
		emoji: '🐉',
		category: 'Fantasy',
		template:
			'<p>The {ADJECTIVE} knight entered {PLACE} carrying a {WEAPON}, a {OBJECT}, and {NUMBER} sandwiches filled with {TYPE_OF_FOOD}.</p><p>At the cave door, a {ANIMAL} {VERB_PAST} and handed the knight a {COLOR} map. The knight began {VERB_ENDING_IN_ING} without a plan.</p><p>At the final chamber, the dragon had {NUMBER_TWO} wings and wore a {CLOTHING_ITEM}. “{EXPRESSION}!” shouted the dragon before asking the knight to {VERB} beside the {NOUN}.</p>',
		placeholders: ['ADJECTIVE','PLACE','WEAPON','OBJECT','NUMBER','TYPE_OF_FOOD','ANIMAL','VERB_PAST','COLOR','VERB_ENDING_IN_ING','NUMBER_TWO','CLOTHING_ITEM','EXPRESSION','VERB','NOUN'],
	},
	{
		id: 'camp-breakfast',
		shortTitle: 'Camp Breakfast',
		title: 'The Wild Morning Meal',
		description: 'Invent the most unusual breakfast a campsite has ever seen.',
		emoji: '🥞',
		category: 'Food',
		template:
			'<p>At {TIME}, the cook poured {LIQUID} into a {ADJECTIVE} pan beside {PLACE}. The pan contained {NUMBER} eggs, {TYPE_OF_FOOD}, and a/an {OBJECT}.</p><p>A {ANIMAL} {VERB_PAST} past the table while campers began {VERB_ENDING_IN_ING}. {NAME} dropped a {COLOR} pancake onto the tablecloth.</p><p>Everyone agreed the breakfast smelled like {SMELL}, and should be eaten while {VERB_ENDING_IN_ING_TWO} under the {WEATHER} sky.</p>',
		placeholders: ['TIME','LIQUID','ADJECTIVE','PLACE','NUMBER','TYPE_OF_FOOD','OBJECT','ANIMAL','VERB_PAST','VERB_ENDING_IN_ING','NAME','COLOR','SMELL','VERB_ENDING_IN_ING_TWO','WEATHER'],
	},
	{
		id: 'pixel-pirates',
		shortTitle: 'Pixel Pirates',
		title: 'The Pirate of Level Seven',
		description: 'A video-game pirate searches for a legendary high score.',
		emoji: '🏴‍☠️',
		category: 'Gaming',
		template:
			'<p>Captain {NAME} sailed a {ADJECTIVE} ship through level {NUMBER}. The pirate carried a {WEAPON}, wore a {COLOR} hat, and hid a {OBJECT} under the deck.</p><p>At checkpoint {NUMBER_TWO}, a {ANIMAL} {VERB_PAST} the ship and dropped {TYPE_OF_FOOD}. The boss shouted “{EXPRESSION}” while {VERB_ENDING_IN_ING}.</p><p>The crew chose to {VERB} toward {PLACE}, collected coins, and celebrated with {VERB_ENDING_IN_ING_TWO} around the high-score board.</p>',
		placeholders: ['NAME','ADJECTIVE','NUMBER','WEAPON','COLOR','OBJECT','NUMBER_TWO','ANIMAL','VERB_PAST','TYPE_OF_FOOD','EXPRESSION','VERB_ENDING_IN_ING','VERB','PLACE','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'speedway-squirrel',
		shortTitle: 'Speedway Squirrel',
		title: 'The Fastest Raccoon Racer',
		description: 'A woodland racer prepares for the biggest race of the season.',
		emoji: '🏎️',
		category: 'Gaming',
		template:
			'<p>Before the race, {NAME} installed a {ADJECTIVE} engine and wheels made from {OBJECT}. The starting banner was {COLOR} and covered with {PATTERN} spots.</p><p>The squirrel {VERB_PAST} across the track while {VERB_ENDING_IN_ING}. Its rival, a {ANIMAL}, shouted “{EXPRESSION}” from lane {NUMBER}.</p><p>Everyone ate {TYPE_OF_FOOD} in the pits, then the squirrel decided to {VERB} through {PLACE} instead of {VERB_ENDING_IN_ING_TWO}. It crossed the finish line {EMOTION}.</p>',
		placeholders: ['NAME','ADJECTIVE','OBJECT','COLOR','PATTERN','VERB_PAST','VERB_ENDING_IN_ING','ANIMAL','EXPRESSION','NUMBER','TYPE_OF_FOOD','VERB','PLACE','VERB_ENDING_IN_ING_TWO','EMOTION'],
	},
	{
		id: 'forest-music',
		shortTitle: 'Forest Music',
		title: 'The Woodland Concert',
		description: 'The animals create an unforgettable outdoor performance.',
		emoji: '🎵',
		category: 'Nature',
		template:
			'<p>The {ADJECTIVE} orchestra gathered beside {PLACE} at {TIME}. Owls tuned their {INSTRUMENT}, while frogs tapped {OBJECT} and {ANIMAL_PLURAL} hummed.</p><p>The conductor wore a {COLOR} hat and began {VERB_ENDING_IN_ING}. A {ANIMAL} stepped onto the {TYPE_OF_FOOD}-sized stage and {VERB_PAST} in front of {NUMBER} fans.</p><p>The audience yelled “{EXPRESSION},” then began {VERB} and {VERB_ENDING_IN_ING_TWO} until the moon rose.</p>',
		placeholders: ['ADJECTIVE','PLACE','TIME','INSTRUMENT','OBJECT','ANIMAL_PLURAL','COLOR','VERB_ENDING_IN_ING','ANIMAL','TYPE_OF_FOOD','VERB_PAST','NUMBER','EXPRESSION','VERB','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'weather-watchers',
		shortTitle: 'Weather Watchers',
		title: 'The Amazing Sky Report',
		description: 'Campers investigate an extremely unusual forecast.',
		emoji: '🌦️',
		category: 'Nature',
		template:
			'<p>The {ADJECTIVE} clouds looked like a {OBJECT} above {PLACE}. Ranger {NAME} checked a {COLOR} radar and predicted {WEATHER}.</p><p>Then {NUMBER} drops of {LIQUID} fell, followed by a storm of {ANIMAL_PLURAL}. Everyone began {VERB_ENDING_IN_ING} and held onto a {CLOTHING_ITEM}.</p><p>The ranger shouted “{EXPRESSION}” and told everyone to {VERB} beneath the {NOUN}. Afterward, campers celebrated with {VERB_ENDING_IN_ING_TWO}.</p>',
		placeholders: ['ADJECTIVE','OBJECT','PLACE','NAME','COLOR','WEATHER','NUMBER','LIQUID','ANIMAL_PLURAL','VERB_ENDING_IN_ING','CLOTHING_ITEM','EXPRESSION','VERB','NOUN','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'enchanted-library',
		shortTitle: 'Enchanted Library',
		title: 'The Book that Glowed',
		description: 'A magical book sends two friends on a strange quest.',
		emoji: '📚',
		category: 'Fantasy',
		template:
			'<p>In the {ADJECTIVE} library, {NAME} discovered a {COLOR} book behind a shelf shaped like a {ANIMAL}. The book whispered “Please {VERB} before {TIME}.”</p><p>The heroes grabbed a {WEAPON}, {NUMBER} cookies, and a map leading to {PLACE}. An owl {VERB_PAST} above them as they began {VERB_ENDING_IN_ING}.</p><p>Inside, a ghost guarded a {OBJECT}. It yelled “{EXPRESSION},” so everyone decided to {VERB_TWO} while {VERB_ENDING_IN_ING_TWO} toward the exit.</p>',
		placeholders: ['ADJECTIVE','NAME','COLOR','ANIMAL','VERB','TIME','WEAPON','NUMBER','PLACE','VERB_PAST','VERB_ENDING_IN_ING','OBJECT','EXPRESSION','VERB_TWO','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'wizard-laundry',
		shortTitle: 'Wizard Laundry',
		title: 'The Day the Socks Vanished',
		description: 'A wizard discovers that his laundry spell went horribly wrong.',
		emoji: '🧙',
		category: 'Fantasy',
		template:
			'<p>Wizard {NAME} cast a/an {ADJECTIVE} spell on {NUMBER} pairs of socks. The socks became {COLOR}, grew {BODY_PART}, and flew toward {PLACE}.</p><p>His assistant held a {WEAPON} and began {VERB_ENDING_IN_ING}. A {ANIMAL} {VERB_PAST} through the window carrying laundry.</p><p>“{EXPRESSION}!” cried the wizard. “Quick, {VERB} before they reach the {NOUN}!” They saved the laundry while {VERB_ENDING_IN_ING_TWO} and rewarded themselves with {TYPE_OF_FOOD}.</p>',
		placeholders: ['NAME','ADJECTIVE','NUMBER','COLOR','BODY_PART','PLACE','WEAPON','VERB_ENDING_IN_ING','ANIMAL','VERB_PAST','EXPRESSION','VERB','NOUN','VERB_ENDING_IN_ING_TWO','TYPE_OF_FOOD'],
	},
	{
		id: 'picnic-blast',
		shortTitle: 'Picnic Blast',
		title: 'The Most Giant Sandwich',
		description: 'Campers attempt to build the largest picnic sandwich ever.',
		emoji: '🥪',
		category: 'Food',
		template:
			'<p>Chef {NAME} stacked {TYPE_OF_FOOD}, {LIQUID}, and {NUMBER} {ADJECTIVE} pickles onto a loaf beside {PLACE}.</p><p>A {ANIMAL} {VERB_PAST} onto the picnic table, so the campers began {VERB_ENDING_IN_ING}. They covered the sandwich with a {COLOR} sauce that smelled like {SMELL}.</p><p>“{EXPRESSION}!” shouted Chef {NAME_TWO}. “Everyone {VERB}!” The crowd ate it while {VERB_ENDING_IN_ING_TWO} and wore funny hats.</p>',
		placeholders: ['NAME','TYPE_OF_FOOD','LIQUID','NUMBER','ADJECTIVE','PLACE','ANIMAL','VERB_PAST','VERB_ENDING_IN_ING','COLOR','SMELL','EXPRESSION','NAME_TWO','VERB','VERB_ENDING_IN_ING_TWO'],
	},
	{
		id: 'moonlight-bakery',
		shortTitle: 'Moonlight Bakery',
		title: 'Cookies Before Sunrise',
		description: 'A baker makes an extraordinary batch beneath the moon.',
		emoji: '🍪',
		category: 'Food',
		template:
			'<p>At {TIME}, Baker {NAME} mixed {LIQUID}, {NUMBER} cups of {TYPE_OF_FOOD}, and a {ADJECTIVE} spoonful of stardust in {PLACE}.</p><p>The {COLOR} cookies began {VERB_ENDING_IN_ING} as a {ANIMAL} {VERB_PAST} across the counter. Their sugar danced like {NOUN} in the moonlight.</p><p>Everyone shouted “{EXPRESSION}” and decided to {VERB} before sunrise. The baker packed cookies into a basket while {VERB_ENDING_IN_ING_TWO}.</p>',
		placeholders: ['TIME','NAME','LIQUID','NUMBER','TYPE_OF_FOOD','ADJECTIVE','PLACE','COLOR','VERB_ENDING_IN_ING','ANIMAL','VERB_PAST','NOUN','EXPRESSION','VERB','VERB_ENDING_IN_ING_TWO'],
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

	for (const placeholder of state.currentMadLib.placeholders) {
		const answer = state.answers[placeholder]?.trim() || '';
		const readablePlaceholder = placeholder
			.toLowerCase()
			.replaceAll('_', ' ')
			.replace(/\b\w/g, (letter) => letter.toUpperCase());
		const safeAnswer = answer || `[${readablePlaceholder}]`;
		story = story.replaceAll(`{${placeholder}}`, safeAnswer);
	}

	state.story = story;
	return state.story;
};
