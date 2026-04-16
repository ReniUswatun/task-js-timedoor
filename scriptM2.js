(() => {
  var paragraph =
    "JavaScript is a programming languange or, in other word, a means by a computer is instructed to do things";

  var paragraphLen = paragraph.length;

  var paragraphLowercase = paragraph.toLowerCase();

  console.log("Paragraph Length : " + paragraphLen);
  console.log("Is all same? " + (paragraph == paragraphLowercase));
})();
