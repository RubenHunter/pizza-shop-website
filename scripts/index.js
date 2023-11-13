// Wanneer de gebruiker scrolled myfunction starten
window.onscroll = function() {myFunction()};
//navbar selecteren
var navbar = document.getElementById("navbar");
//tellen hoeveel pixels de navbar verwijdert is van de top van de pagina
var sticky = navbar.offsetTop;

//banner selecteren
var banner1 = document.getElementById("banner1");

function myFunction() {
    //zien of hoeveel je al gescrolled hebt evenveel of meer is dan hoevel de navbar verwijdert is van de top
    if (window.pageYOffset >= sticky) {
        //zoja add de sticky class aan de navbar
        navbar.classList.add("sticky");
        //verwijder de class banner aan banner zodat het niet in de achtergrond komt
        banner1.classList.remove("banner");
    } else {
        //verwijder de class sticky van de navbar zodat het niet meer vanboven de site staat wanneer je naar boven scrolled
        navbar.classList.remove("sticky");
        //voeg de class banner weer aan banner toe zodat de banner weer tevoorschijnkomt vanboven aan de site
        banner1.classList.add("banner");
    }
}
