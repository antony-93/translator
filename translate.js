const translatedTextEl = document.createElement('p');
translatedTextEl.classList.add('translator-tool');
translatedTextEl.classList.add('translated-text');

document.body.appendChild(translatedTextEl);

let translator = Translator.create({
    sourceLanguage: 'en',
    targetLanguage: 'pt',
});

const show = (rect) => {
    const reactTranslatorTool = translatedTextEl.getBoundingClientRect();

    translatedTextEl.style.setProperty('--y', `${rect.top + window.scrollY - reactTranslatorTool.height - 10}px`);
    translatedTextEl.style.setProperty('--x', `${rect.left + window.scrollX}px`);
    translatedTextEl.classList.add('show');
}

const hide = () => {
    translatedTextEl.classList.remove('show');
}

const onSelectText = async () => {
    const selection = window.getSelection();
    const text = selection.toString().trim().replaceAll('\n', '. ');

    if (!text) {
        hide();
        return;
    }

    if (translator instanceof Promise) translator = await translator;

    try {
        translatedTextEl.textContent = await translator.translate(text);
        show(selection.getRangeAt(0).getBoundingClientRect());
    } catch (error) {
        hide();
    }
}

document.addEventListener('mouseup', onSelectText);