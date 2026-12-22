// Testi, servizi e menù: per aggiornare il sito si modifica solo questo file.
// Numero WhatsApp del locale con prefisso 39, senza spazi. Finché è fatto di zeri il sito resta in modalità demo e non apre WhatsApp.
const WHATSAPP = '390000000000';
// ESEMPI da confermare con il titolare: orari dei tavoli, gusti, preavviso per le torte.
const TAVOLI = { pranzo:['12:30','13:00','13:30','14:00'], cena:['19:30','20:00','20:30','21:00','21:30','22:00'], giorni:14, chiuso:1 };
const TORTE = { occasioni:['Compleanno','Battesimo','Comunione','Laurea','Matrimonio','Altro'], preavviso:4,
  gusti:{ Cioccolato:['#7a4326','#3b1c10','#f6e6cf'], Pistacchio:['#f3e7c6','#9ab04e','#5f7a2a'], Ricotta:['#fbf3e2','#fffdf7','#c1172c'], Mandorla:['#f0d6a8','#fff6e2','#b9793a'], Fragola:['#fbe3dc','#e8697a','#c1172c'], Limone:['#fbf1c4','#f4cf46','#5aa6bb'] } };
const SERVIZI = [
  { id:'bar', nome:'Bar', ora:330, foto:'bar.jpg', pos:'50% 62%',
    breve:'Il primo caffè della giornata, con un cornetto o un dolce da colazione.',
    titolo:'Il bar apre alle 5:30', testo:'Caffè e cornetti dal mattino presto. Più tardi l’aperitivo, e la sera i drink.',
    punti:['Caffè Lavazza','Cornetti e dolci da colazione','Aperitivi','Drink serali'], foto2:'vetrina.jpg', alt:'Espresso che scende in una tazza bianca', alt2:'La vetrina dei dolci accanto al bancone' },
  { id:'pasticceria', nome:'Pasticceria', ora:540, foto:'pasticceria.jpg', pos:'60% 82%',
    breve:'Il mestiere da cui è nato tutto, nel 1971.',
    titolo:'Pasticceria dal 1971', testo:'Per quarant’anni Scandura è stata solo questo: una pasticceria. Mignon, torte e dolci di mandorla si fanno ancora ogni giorno.',
    punti:['Pasticceria mignon','Torte','Paste di mandorla e torroncini','Praline'], foto2:'vetrina.jpg', alt:'Vassoio di mignon con cannoli, frutta e pistacchio', alt2:'Monoporzioni al cioccolato e cassatine in vetrina' },
  { id:'tavola-calda', nome:'Tavola calda', ora:690, foto:null,
    breve:'Il pranzo catanese che si mangia in piedi, con una mano sola.',
    titolo:'Tavola calda', testo:'I pezzi caldi dal banco, fatti con la stessa cura dei dolci.',
    punti:['Arancini','Cartocciate','Cipolline','Bolognesi','Siciliane'], esempio:true },
  { id:'ristorante', nome:'Ristorante', ora:780, foto:'ristorante.jpg', pos:'50% 86%',
    breve:'Cucina siciliana di mare e di terra, a volte in chiave gourmet.',
    titolo:'Dal mare alla tavola', testo:'Piatti della tradizione siciliana di carne, di pesce e vegetariani. Tra i fuori menù c’è la cremolata di gamberi.',
    punti:['Pesce spada, vongole, gamberoni','Piatti di stagione','Piatti vegetariani','Fuori menù del giorno'], foto2:'r-sala.jpg', foto3:'r-pasta.jpg', alt:'Vassoio di gamberi rossi, vongole e fasolari', alt2:'Un cameriere serve i piatti in sala', alt3:'Un piatto di pasta con un calice di rosso' },
  { id:'gelateria', nome:'Gelateria', ora:990, foto:'granite.jpg', pos:'70% 42%',
    breve:'Gelato e granite. Sulla lavagna: cioccolato, mandorla, pistacchio, caffè.',
    titolo:'Gelato e granite', testo:'I gusti li trovi scritti sulla lavagna accanto al banco.',
    punti:['Cioccolato','Mandorla','Pistacchio','Caffè'], foto2:null, alt:'L’insegna Granite sopra il banco' },
  { id:'pizzeria', nome:'Pizzeria', ora:1200, foto:'neon-on.jpg', spenta:'neon-off.jpg', pos:'62% 30%',
    breve:'Impasto maturato almeno 48 ore, farina macinata a pietra.',
    titolo:'La sera si accende il forno', testo:'Impasto contemporaneo, romano o integrale. Farina di tipo 0 macinata a pietra, lievito fresco e almeno 48 ore di maturazione.',
    punti:['Impasto classico contemporaneo','Impasto romano, sottile e friabile','Integrale semplice','Integrale panato con semi misti'], foto2:'r-mani.jpg', foto3:'r-margherita.jpg', alt:'L’insegna al neon della pizzeria', alt2:'Le mani del pizzaiolo aggiungono il basilico', alt3:'Pizza con burrata, basilico e pesto' },
  { id:'enoteca', nome:'Enoteca', ora:1350, foto:'enoteca.jpg', pos:'60% 50%',
    breve:'L’ultimo calice, scelto dalla cantina.',
    titolo:'L’ultimo calice', testo:'Vini, spumanti, whiskey e cocktail. Le bottiglie sono in vista, tutto intorno alla sala.',
    punti:['Vini','Spumanti','Whiskey','Cocktail'], foto2:'sala.jpg', alt:'Bottiglie coricate in cantinetta', alt2:'La sala con la parete delle bottiglie' }
];
const GALLERIA = [
  ['r-pistacchio.jpg','Dal forno al bancone','Pizza appena sfornata presentata dal pizzaiolo'],
  ['sala.jpg','La sala, con le colonne in pietra','Sala del ristorante con tavoli apparecchiati'],
  ['r-sala.jpg','Il servizio della sera','Cameriere con tre piatti'],
  ['ristorante.jpg','Il pescato','Gamberi rossi e frutti di mare'],
  ['pasticceria.jpg','I mignon','Vassoio di pasticceria mignon'],
  ['r-mani.jpg','Il basilico si mette alla fine','Mani che completano una pizza'],
  ['vetrina.jpg','La vetrina dei dolci','Monoporzioni in vetrina'],
  ['r-pasta.jpg','Un primo e un calice','Pasta e vino rosso'],
  ['bar.jpg','Il primo caffè','Espresso in tazza'],
  ['enoteca.jpg','La cantina','Bottiglie di vino'],
  ['granite.jpg','Il banco delle granite','Insegna delle granite'],
  ['neon-on.jpg','La pizzeria accesa','Insegna al neon Pizza'],
  ['r-margherita.jpg','Burrata e basilico','Pizza con burrata']
];
const MENU = [
  ['Le regine della tavola', [
    ['Marinara','6,50','Pomodoro, spolverata di grana 12 mesi, pomodorino confit, olio all’aglio bio, origano dell’Etna'],
    ['Margherita','6,00','Pomodoro, mozzarella fior di latte campana, olio E.V.O., basilico fresco'],
    ['Regina Margherita','7,00','Pomodoro, mozzarella fior di latte campana, spolverata di grana 12 mesi, basilico infornato e all’uscita, olio E.V.O.'],
    ['La Bionda','8,00','Salsa di pomodoro giallo, mozzarella fior di latte campana, spolverata di grana 12 mesi, olio E.V.O., basilico fresco'],
    ['Giallo Rossa','8,50','Salsa di pomodoro giallo, ciliegino confit, mozzarella fior di latte, spolverata di grana 12 mesi, olio E.V.O., basilico fresco'],
    ['Bella Napoli','8,50','Pomodoro, bufala campana a crudo, olio E.V.O., basilico, gocce di pesto di basilico']]],
  ['Le classiche', [
    ['Romana','7,50','Pomodoro, mozzarella fior di latte, acciughe, olive nere, olio E.V.O., origano dell’Etna'],
    ['Capricciosa','7,50','Pomodoro, mozzarella fior di latte, funghi, prosciutto cotto, uovo, olio E.V.O., origano dell’Etna'],
    ['Arrabbiata','8,00','Pomodoro, mozzarella fior di latte, salame piccante, cipolla, olive nere, grana tostato, olio E.V.O., origano dell’Etna'],
    ['Würstel','8,00','Pomodoro, mozzarella fior di latte, würstel, patatine, olio E.V.O., origano dell’Etna'],
    ['Norma','8,00','Pomodoro, melanzane fritte, ricotta salata, olio E.V.O., basilico fresco, gocce di pesto di basilico'],
    ['Vegetariana','8,50','Pomodoro, zucchine e melanzane grigliate, funghi, cipolla, rucola, olio E.V.O., origano dell’Etna']]],
  ['Le classiche', [
    ['Parmigiana','8,50','Pomodoro, mozzarella fior di latte, melanzane, prosciutto cotto, sbriciolata d’uovo, grana tostato, olio E.V.O., origano dell’Etna'],
    ['Tonnata','8,50','Pomodoro, mozzarella fior di latte, cipolla rossa, tonno, olive nere, olio E.V.O., origano dell’Etna'],
    ['Bruschettona','9,00','Leggero strato di salsa di pomodoro, ciliegino fresco, prosciutto crudo 18 mesi, scaglie di grana 12 mesi, basilico fresco, olio E.V.O.'],
    ['Rucoletta','9,00','Pomodoro, mozzarella fior di latte, rucola, prosciutto crudo 18 mesi, scaglie di grana 12 mesi, olio E.V.O., origano dell’Etna'],
    ['Porcina','10,00','Pomodoro, mozzarella fior di latte, funghi porcini trifolati, prosciutto crudo stagionato, scaglie di grana 12 mesi, olio E.V.O., origano dell’Etna']]],
  ['Pizze bianche', [
    ['Pizza pane','4,00','Olio E.V.O., origano dell’Etna'],
    ['Biancaneve','6,00','Mozzarella fior di latte, olio E.V.O., origano dell’Etna'],
    ['Formaggiosa','8,00','Mozzarella fior di latte, gorgonzola, grana tostato, fonduta ai 5 formaggi, origano dell’Etna, olio E.V.O.'],
    ['Novella','9,00','Crema di porri, medaglioni di patate al forno, speck, scaglie di grana 12 mesi, olio E.V.O., origano dell’Etna'],
    ['Napoli','9,00','Pomodoro, mozzarella fior di latte, ricotta, salame dolce, basilico, olio E.V.O.']]],
  ['Pizze bianche', [
    ['San Daniele','10,00','Mozzarella fior di latte, funghi, ciliegino, prosciutto crudo 18 mesi, scaglie di grana 12 mesi, olio E.V.O., origano dell’Etna'],
    ['Pistacchio','10,00','Crema di pistacchio, mozzarella fior di latte, prosciutto cotto, polvere di pistacchio, pistacchi tostati, glassa di pistacchio, olio E.V.O.'],
    ['Pistacchiosa','13,00','Crema di pistacchio, mozzarella fior di latte, mortadella, polvere di pistacchio, pistacchi tostati, glassa di pistacchio, burrata di bufala campana, olio E.V.O.'],
    ['Pizza al salmone','11,00','Mozzarella fior di latte, salsa di pomodoro giallo, salmone norvegese affumicato, granella di pistacchio, glassa al pistacchio, olio E.V.O.']]],
  ['Pizze bianche', [
    ['Noci','11,00','Crema di noci, mozzarella fior di latte, porcini, gorgonzola, speck, scaglie di grana 12 mesi, fonduta ai 5 formaggi, olio E.V.O., origano dell’Etna'],
    ['Anormale','12,50','Vellutata di basilico, tocchetti di melanzane fritte, burrata di bufala campana, ricotta salata, crema di pomodoro arrosto, basilico, olio E.V.O.'],
    ['Friarielli','12,00','Mozzarella fior di latte, friarielli, salsiccia nostrana, mousse di ricotta, basilico, olio E.V.O.'],
    ['Rustica Gourmet','12,00','Crema di patate, mozzarella fior di latte, salsiccia nostrana, confettura di cipolla, basilico, olio E.V.O.'],
    ['Sapori dell’Etna','12,00','Mozzarella fior di latte, funghi di ferla, ciliegino, speck, olio E.V.O., basilico']]],
  ['Le autunnali', [
    ['Selva','14,00','Crema di zucca, mozzarella fior di latte, funghi porcini, salsiccia, polvere di pecorino romano, basilico, olio E.V.O.'],
    ['Zucca & Fumo','12,50','Crema di zucca, provola affumicata, guanciale di maialino siculo, basilico, olio E.V.O. al rosmarino'],
    ['Bosco Rosso','12,50','Crema di pomodoro arrosto, mozzarella fior di latte, salame dolce, funghi di ferla, ricotta salata, basilico, olio E.V.O. al rosmarino'],
    ['Ambra','12,50','Crema di patate, provola affumicata, speck croccante, glassa di aceto balsamico, basilico, olio E.V.O.']]],
  ['Pizze speciali', [
    ['Tonno d’Autore','18,00','Salsa di pomodoro giallo, mozzarella fior di latte, trancio di tonno pinna gialla, confettura di cipolla, terra di olive nere, basilico, olio E.V.O. al peperoncino'],
    ['Delicatessen','17,00','Mozzarella fior di latte, funghi di ferla, rucola, bresaola, ciliegino confit, origano dell’Etna, olio E.V.O.'],
    ['Patate & Guanciale','13,00','Mozzarella fior di latte, medaglioni di patate al forno, cipolla, guanciale di maialino siculo, polvere di pecorino romano, basilico, olio E.V.O.'],
    ['Amatriciana','15,00','Crema di pomodoro arrosto, mozzarella fior di latte, guanciale di maialino siculo, polvere di pecorino romano, basilico, olio E.V.O.']]],
  ['I calzoni', [
    ['Calzone siciliano','8,00','Pomodoro, mozzarella fior di latte, prosciutto cotto, olio E.V.O.'],
    ['5 Formaggi','9,00','Mozzarella fior di latte, gorgonzola, grana tostato, fonduta ai 5 formaggi, origano dell’Etna, olio E.V.O.'],
    ['Casereccio','9,00','Mozzarella fior di latte, salsiccia, porcini, uovo, origano dell’Etna, olio E.V.O.'],
    ['3 Pistacchi','10,00','Crema di pistacchio, mozzarella fior di latte, prosciutto cotto, polvere di pistacchio, glassa di pistacchio, olio E.V.O.'],
    ['Arrotolata al pistacchio','10,00','Mozzarella fior di latte, crema di pistacchio, speck, polvere di pistacchio, glassa di pistacchio, scaglie di grana 12 mesi, olio E.V.O.']]],
  ['I saltimbocca', [
    ['Caprese','6,00','Mozzarella fior di latte, ciliegino, olio E.V.O., origano dell’Etna'],
    ['Frittoloso','7,00','Mozzarella fior di latte, prosciutto cotto, patatine, olio E.V.O., origano dell’Etna'],
    ['Pistacchioso','9,00','Mozzarella fior di latte, crema di pistacchio, prosciutto cotto, granella di pistacchio, olio E.V.O.'],
    ['Delicatessen','9,00','Mozzarella fior di latte, ciliegino, funghi porcini trifolati, rucola, salsiccia nostrana, olio E.V.O., origano dell’Etna'],
    ['Milano','10,00','Mozzarella fior di latte, ciliegino, bresaola, rucola, scaglie di grana, olio E.V.O., origano dell’Etna']]]
];
