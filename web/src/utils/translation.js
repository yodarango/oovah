export const getInitialQuestionText = (targetLanguage, sourceText, translatedText) => {
  switch (targetLanguage) {
    case "Spanish":
      return `Sobre la palabra "${sourceText}" que se traduce como "${translatedText}" al español. `;
    case "Italian":
      return `Sulla parola "${sourceText}" che si traduce come "${translatedText}" in italiano. `;
    case "German":
      return `Zum Wort "${sourceText}", das als "${translatedText}" ins Deutsche übersetzt wird. `;
    case "Greek":
      return `Σχετικά με τη λέξη "${sourceText}" που μεταφράζεται ως "${translatedText}" στα ελληνικά. `;
    case "English":
    default:
      return `About the word "${sourceText}" which translates as "${translatedText}" into English. `;
  }
};