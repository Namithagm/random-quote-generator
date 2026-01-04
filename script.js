const quotes = [
    "Believe in yourself.",
    "Consistency beats talent.",
    "Dream big and work hard.",
    "Success is built step by step.",
    "Your future depends on what you do today.",
    "Learning never exhausts the mind."
];

function generateQuote()
{
    const randomIndex = Math.floor( Math.random() * quotes.length );
    document.getElementById( "quote" ).innerText = quotes[ randomIndex ];
}
