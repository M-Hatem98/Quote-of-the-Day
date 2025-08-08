var quotes = [
  {
    "text" : '“Be yourself; everyone else is already taken.”',
    "author" : '"Oscar Wilde"',
  },
  {
    "text" : '“So many books, so little time.”',
    "author" : '"Frank Zappa"',
    },
  {
      "text" : '“Two things are infinite: the universe and human stupidity; and Iam not sure about the universe.”',
      "author" : '"Albert Einstein"',
      },
  {
      "text" : '“A room without books is like a body without a soul.”',
      "author" : '"Marcus Tullius Cicero"',
      },
  {
      "text" : '“You only live once, but if you do it right, once is enough.”',
      "author" : '"Mae West"',
      },
  {
      "text" : '“Be the change that you wish to see in the world.”',
      "author" : '"Mahatma Gandhi"',
      },
  {
      "text" : '“In three words I can sum up everything I have learned about life: it goes on.”',
      "author" : '"Robert Frost"',
      },
  {
      "text" : '“If you tell the truth, you do not have to remember anything.”',
      "author" : '" Mark Twain"',
      }
    ]


let lastIndex = -1;

function generateQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);

  if (randomIndex === lastIndex && quotes.length > 1) {
    randomIndex = (randomIndex + 1) % quotes.length;
  }
  lastIndex = randomIndex;
  const randomQuote = quotes[randomIndex];
  document.getElementById('quote').innerHTML = `${randomQuote.text}`;
  document.getElementById('auther').innerHTML = `${randomQuote.author}`;

}