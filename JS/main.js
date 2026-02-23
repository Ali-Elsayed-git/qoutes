const quote = [
    {
        quote:'“Be yourself; everyone else is already taken.”',
        auther: '― Oscar Wilde'
    },
    {
        quote:'“So many books, so little time.”',
        auther: '― Frank Zappa'
    },
    {
        quote:'“A room without books is like a body without a soul.”',
        auther: '― Marcus Tullius Cicero'
    },
    {
        quote:'“You only live once, but if you do it right, once is enough.”',
        auther: '― Mae West'
    },
    {
        quote:'“To live is the rarest thing in the world. Most people exist, that is all.”',
        auther: '― Oscar Wilde'
    }
];
function getQuote() {
   const num = Math.trunc(Math.random()*quote.length);
   document.getElementById("quote").innerHTML=quote[num].quote;
   document.getElementById("auther").innerHTML=quote[num].auther;

}

