# Mad Libs

Mobile site for use at campfires and while waiting in line with others

Parts:
1. Choose a category/theme => retruns a random mad lib with its prompts
2. Prompts for user input (has random generator for support)
3. Reveal story button
4. Story is revealed
5. site is refreshed to start over

## Understanding the View method for Sight Words

The inherited methods from View provide:

-`render(data)` — stores data, generates markup, clears the container, and inserts the markup.
-`update(data)` — updates existing elements instead of replacing the entire screen.
-`renderError()` — displays an error message.
-`renderMessage()` — displays a message.
-`_clear()` — empties the view container.

The separation is:

-`model.js`: application data and state changes.
-`controller.js`: coordinates model and views.
-`welcomeView.js`, `questionView.js`, etc.: presentation and DOM event handling.
-`View.js`: shared rendering behavior.
-`index.html`: existing elements and `<script type="module" src="...">`.

```js
class MadLib {
    constructor(template, placeholders) {
        this.template = template;
        this.placeholders = placeholders;
    }

    promptUser() {
        const prompts = {};
        for (const placeholder of this.placeholders) {
            prompts[placeholder] = prompt(`Enter a ${placeholder}:`);
        }
        return prompts;
    }

    render(prompts) {
        let story = this.template;
        for (const [key, value] of Object.entries(prompts)) {
            story = story.replace(new RegExp(`{${key}}`, 'g'), value);
        }
      const outputDiv = document.getElementById('madLibOutput');
outputDiv.innerHTML = `${story}`;
        return story;
    }
}

const madLibs = [
    new MadLib(
        "<p>Mario: What a/an {ADJECTIVE} day, eh Luigi? The perfect day for {VERB_ENDING_IN_ING} some Koopas. The {TYPE_OF_FOOD} Kingdom is crawling with them!</p><p>Luigi: You’re right about that, dear {NOUN}. I hope you’re ready to {VERB}.</p>",
        ['ADJECTIVE', 'VERB_ENDING_IN_ING', 'TYPE_OF_FOOD', 'NOUN', 'VERB']
    ),
    // Add more Mad Libs as needed
];
```