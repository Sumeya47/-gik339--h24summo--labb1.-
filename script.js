/*Uppgift 2 */
console.log(typeof namn);
console.log( typeof ålder);

console.log(antal);
console.log(pris);

console.log( typeof FAVORIT_MAT);
console.log( typeof Födelsedag);



{
    
let namn = 'Sara'; 
let ålder = 24;


var antal = 5;
var pris = 100 ;


const FAVORIT_MAT = 'TACOS';
const Födelsedag = '5 Maj';

console.log(typeof namn);
console.log( typeof ålder);

console.log(antal);
console.log(pris);

console.log( typeof FAVORIT_MAT);
console.log( typeof Födelsedag);

}

console.log(typeof namn);
console.log( typeof ålder);

console.log(antal);
console.log(pris);

console.log( typeof FAVORIT_MAT);
console.log( typeof Födelsedag);

/* Reflektion Uppgift 2
1. Beskriver hur var, let och const skiljer sig gällande block.
var: Deklarerar variabel med funktion eller global scope och tillåter 
omdeklaration och uppdateringar inom samma scope.
let: Deklarerar variabel med block scope, vilket tillåter uppdateringar men inte omdeklarationer 
inom samma scope.
const: Deklarerar variabel med block scope som inte kan omtilldelas 
efter sin initiala tilldelning.

2. Reflekterar över vad som händer vid olika placering av console.log() (före 
blocket, i blocket, efter blocket). 

Före blocket
let och var behöver jag använda typeof för att det ska vara odefinierat och inte få upp 
ett fel meddelande  men variabel var behöver inte och var redan odefinierad och färgen på
 meddelandet oidendiferat är grå istället för svart.

Innuti blocket
 Funkar allt bra. let variablerna står det string och number. var variablerna skrivs värdet ut.
och const variablerna står det string och string.

Efter blocket 
Funkar bara var variablerna och deras värde skrivs ut. let och const variablerna
skrivs det ut oidentifierade.

 */

/*Uppgift 3 */
console.log('3'== 3);
console.log('3'=== 3);

console.log('10'== 10);
console.log('10'=== 10);

console.log(NaN == NaN);
console.log(NaN === NaN)

console.log(null == undefined);
console.log(null=== undefined);

console.log(undefined? 'truthy' : 'falsey');

/* Reflektion Uppgift 3
1. Förklarar output för de olika värdena som du testade med == och === och på 
vilket sätt de skiljer sig åt. 
== - Gör en typomvandling och sen jämför den värderna efter omvandling till samma datatyp. '3'== 3 
konveteras sträng '3' till nummer 3. null == undefined true då båda är tomma.
=== - Den kräver exakt samma datatyp och värde. Ingen typomvandling. 3'== 3 false
 för ena är en sträng '3' och den andra är ett nummer 3. null == undefined false för de är 
 olika data typer.
 NaN- NaN == NaN false (unikt fall) NaN === NaN false är alltid false även med sig själv.

2. Förklarar vad som händer när ett uttryck står för sig självt i exempelvis en 
tenerary operator eller inom parenteserna hos en if-sats.  
När ett uttryck står för sig självt i  en tenerary operator eller hos en if-sats
utväderas uttrycket truthiness eller falsiness. Konverterar automatiskt till boolean truth/false
undefined ?'truthy' : 'falsey' => falsey. falsey värden - false, 0, null, undefined, NaN
truthy värden - Alla andra värden: true, 1, 'text', [],{}, funktion(){}
3. Förklarar vad NaN, undefined och null representerar. 
NaN - ogiltig matematisk operation tex Number('text') och är av typen number men är fel. 
Unik inte likt något inte heller sig själv
Null - tomt värde 
Undefined - Är en deklarerad variabel men saknar värde. Som funktion retunerar det
inget explicit värde.

 */




/*Uppgift 4 */
function greet(name)  {
    return 'Hej ' + name;
}

let name = 'Sara';

console.log(name);

const greetValue = greet('Sumeya');
console.log(greetValue);

const greetArrow = (name) => {
    return 'Hej ' + name
}
console.log(greetArrow('Salma'));
console.log(greetArrow(name));
console.log(name);

/* Reflektion Uppgift 4 
1. Beskriver skillnaden mellan de olika sätten att skapa en funktion 
(funktionsdeklaration, funktionsuttryck och arrowfunktion), samt varför du valde 
den varianten som du valde.  

Funktionsdeklaration har alltid ett funktionsnamn, den kräver ingen variabeltilldelning,
kan inte nästlas inuti ett funktionsblock, exekveras före annan kod och kan anropas både före
och efter definition.

Funktionuttryck saknar funktionsnamn , lagras i en variabeltilldelning , laddas och exekveras
endast när kodraden nås och kan bara anropas efter definition.

Arrow funktion är en modern variant av funktionuttryck, kortare syntax , har hoisting
som funktionsuttryck och måste deklareras före anrop. 

Jag valde Funktionsdeklaration för enkelhet och hoisting fördelar och Arrow funktion för modern
syntax och visning av alternativ.


2. Reflekterar över vad du behöver tänka på gällande varifrån du kan anropa dina 
funktioner (innan/efter funktionerna har skapats). 

Funktionsdeklaration - Kan anropas överallt även innan funktionerna har skapats. Och pågrund
 av hoisting flyttas hela funktionen till toppen

Arrow funktion och Funktionsuttryck - Kan anropas efter deklaration och const greet = () => {} måste 
komma före anrop. Laddas när kodraden nås

3. Förklararar vad som händer om du ändrar variabeln/parametern name i de olika 
situationerna och hur det påverkar utskrifterna på de olika ställena i koden.  
Global variabel (let name = 'Sara')- Finns i globalt scope , kan nås överallt om man ändrar namnet
påverkar det alla console.log(name) efter ändreingen
 Funktionsparameter- finns bara i funktionens scope om man ändrar parametern inuti funktionen
 påverkar det bara funktionens interna scope påverkar inte den globala variabeln,


4. Förklarar skillnaden mellan parameter, variabel och argument. 
Parameter - Definierar vad funktionen förväntar sig ta emot.
Variabel- Behållare för data och kan vara global eller lokal inuti funktioner
Argument - Det faktiska värdet som skickas till funktionen och det som skickas in vid anrop
*/