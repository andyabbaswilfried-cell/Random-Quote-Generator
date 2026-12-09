const quotes= [
    {
        quote:"Knowledge is power",
        author:"Francis Bacon"
    },
    {
        quote:"The unexamined life is not worth living.",
        author:"Socrates"
    },
    {
    quote:"The more we value things outside of our control, the less control we have.",
    author:"Marcus Aurelius"
    },
    {
        quote:"Defend your right to think, because even thinking in a wrong way is better than not thinking.",
        author:"Hypatia"
    },
    {
        quote:"The only certainty is that nothing is certain.",
        author:"Pliny the Elder"
    },{
    quote: "I think, therefore I am.",
    author: "René Descartes"
},
{
    quote: "Well done is better than well said.",
    author: "Benjamin Franklin"
},
{
    quote: "Lost time is never found again.",
    author: "Benjamin Franklin"
},
{
    quote: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu"
},
{
    quote: "We suffer more often in imagination than in reality.",
    author: "Seneca"
},
{
    quote: "While we teach, we learn.",
    author: "Seneca"
},
{
    quote: "No man is free who is not master of himself.",
    author: "Epictetus"
},
{
    quote: "The beginning is the most important part of the work.",
    author: "Plato"
},
{
    quote: "Energy and persistence conquer all things.",
    author: "Benjamin Franklin"
},
{
    quote: "An investment in knowledge pays the best interest.",
    author: "Benjamin Franklin"
},
{
    quote: "The only way to have a friend is to be one.",
    author: "Ralph Waldo Emerson"
},
{
    quote: "Nothing great was ever achieved without enthusiasm.",
    author: "Ralph Waldo Emerson"
},
{
    quote: "Our life is frittered away by detail. Simplify, simplify.",
    author: "Henry David Thoreau"
},
{
    quote: "The secret of success is constancy of purpose.",
    author: "Benjamin Disraeli"
},
{
    quote: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche"
},
{
    quote: "What does not kill me makes me stronger.",
    author: "Friedrich Nietzsche"
},
{
    quote: "To be conscious that you are ignorant is a great step to knowledge.",
    author: "Benjamin Disraeli"
},
{
    quote: "Fortune favors the brave.",
    author: "Virgil"
},
{
    quote: "The art of being wise is the art of knowing what to overlook.",
    author: "William James"
},
{
    quote: "Genius is eternal patience.",
    author: "Michelangelo"
},
{
    quote: "The greatest remedy for anger is delay.",
    author: "Seneca"
},
{
    quote: "He who knows others is wise; he who knows himself is enlightened.",
    author: "Lao Tzu"
},
{
    quote: "The roots of education are bitter, but the fruit is sweet.",
    author: "Aristotle"
},
{
    quote: "Beware of little expenses; a small leak will sink a great ship.",
    author: "Benjamin Franklin"
},
{
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
}
]

const currentQuote= document.getElementById("current-quote");
const currentAuthor =document.getElementById("current-author");
console.log(currentAuthor)

function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random()*quotes.length);
    
    const selectedQuote= quotes[randomIndex];
    currentQuote.textContent= selectedQuote.quote;
    currentAuthor.textContent= selectedQuote.author;
}
displayRandomQuote()

const getQuoteButton =document.querySelector("button");
getQuoteButton.addEventListener("click",()=>{
   displayRandomQuote()
})