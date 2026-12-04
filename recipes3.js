// Petits-déjeuners et desserts, saisons et régimes (chargé après recipes2.js)
Object.assign(ING, {
  zucchero:["zucchero","sucre","🍬","base"], cioccolato:["cioccolato fondente","chocolat noir","🍫","base"],
  biscotti:["biscotti secchi","biscuits secs","🍪","base"], caffe:["caffè","café","☕","base"],
  avena:["fiocchi d'avena","flocons d'avoine","🌾","base"], miele:["miele","miel","🍯","base"],
  mele:["mele","pommes","🍎","veg"], banane:["banane","bananes","🍌","veg"], fragole:["fragole","fraises","🍓","veg"],
  yogurt:["yogurt","yaourt","🥛","lat"], mascarpone:["mascarpone","mascarpone","🧀","lat"]
});

// k:'sweet' = petit-déjeuner ou dessert (le type n'est pas déduit des ingrédients)
R.push(
 {id:108,e:"☕",k:"sweet",n:["Tiramisù","Tiramisu"],t:30,c:3,v:1,i:[["mascarpone",60,"g"],["uova",1,"pz"],["biscotti",40,"g"],["caffe",50,"ml"],["zucchero",15,"g"],["cioccolato",5,"g"]],
  s:["Monta i tuorli con lo zucchero, unisci il mascarpone e poi gli albumi montati. Alterna biscotti bagnati nel caffè e crema, finisci con cioccolato grattugiato. Riposo in frigo almeno 2 ore.","Fouette les jaunes avec le sucre, ajoute le mascarpone puis les blancs en neige. Alterne biscuits trempés dans le café et crème, finis avec du chocolat râpé. Au frigo au moins 2 heures."]},
 {id:109,e:"🥞",k:"sweet",n:["Crêpes","Crêpes"],t:20,c:1,v:1,i:[["farina",40,"g"],["latte",80,"ml"],["uova",0.5,"pz"],["zucchero",5,"g"],["burro",5,"g"]],
  s:["Sbatti farina, uova, latte e zucchero fino a una pastella liscia. Cuoci mestolo per mestolo in una padella imburrata, un minuto per lato.","Fouette farine, œufs, lait et sucre jusqu'à une pâte lisse. Cuis louche par louche dans une poêle beurrée, une minute par face."]},
 {id:110,e:"🍎",k:"sweet",n:["Mele al forno","Pommes au four"],t:35,c:1,v:1,i:[["mele",1,"pz"],["zucchero",10,"g"],["burro",5,"g"],["noci",10,"g"]],
  s:["Svuota le mele dal torsolo, riempile con zucchero, burro e noci tritate. Cuoci a 180° per 30 minuti.","Évide les pommes, remplis-les de sucre, beurre et noix concassées. Cuis à 180° pendant 30 minutes."]},
 {id:111,e:"🥣",k:"sweet",n:["Porridge alla banana","Porridge à la banane"],t:10,c:1,v:1,i:[["avena",50,"g"],["latte",200,"ml"],["banane",1,"pz"],["miele",10,"g"]],
  s:["Cuoci l'avena nel latte 5 minuti mescolando. Servi con banana a rondelle e un filo di miele.","Cuis l'avoine dans le lait 5 minutes en remuant. Sers avec la banane en rondelles et un filet de miel."]},
 {id:112,e:"🍓",k:"sweet",n:["Yogurt, fragole e avena","Yaourt, fraises et avoine"],t:5,c:2,v:1,i:[["yogurt",150,"g"],["fragole",80,"g"],["avena",25,"g"],["miele",10,"g"]],
  s:["Metti lo yogurt in una ciotola, aggiungi le fragole tagliate, l'avena e il miele.","Mets le yaourt dans un bol, ajoute les fraises coupées, l'avoine et le miel."]},
 {id:113,e:"🥞",k:"sweet",n:["Pancake","Pancakes"],t:20,c:1,v:1,i:[["farina",50,"g"],["latte",60,"ml"],["uova",0.5,"pz"],["zucchero",5,"g"],["burro",5,"g"],["miele",10,"g"]],
  s:["Mescola farina, zucchero, uova e latte. Cuoci piccoli dischi in padella imburrata finché compaiono le bolle, gira e servi con il miele.","Mélange farine, sucre, œufs et lait. Cuis de petits disques dans une poêle beurrée jusqu'aux bulles, retourne et sers avec le miel."]},
 {id:114,e:"🍫",k:"sweet",n:["Mousse al cioccolato","Mousse au chocolat"],t:20,c:2,v:1,i:[["cioccolato",50,"g"],["uova",1.5,"pz"],["zucchero",5,"g"]],
  s:["Sciogli il cioccolato, unisci i tuorli, poi incorpora delicatamente gli albumi montati con lo zucchero. Frigo almeno 3 ore.","Fais fondre le chocolat, ajoute les jaunes, puis incorpore délicatement les blancs montés avec le sucre. Au frigo au moins 3 heures."]},
 {id:115,e:"🍓",k:"sweet",n:["Fragole al limone","Fraises au citron"],t:10,c:3,v:1,i:[["fragole",150,"g"],["limone",0.25,"pz"],["zucchero",10,"g"]],
  s:["Taglia le fragole, condiscile con zucchero e succo di limone e lasciale riposare 10 minuti.","Coupe les fraises, ajoute sucre et jus de citron et laisse reposer 10 minutes."]},
 {id:116,e:"🍳",k:"sweet",n:["Uova strapazzate e pane tostato","Œufs brouillés et pain grillé"],t:10,c:1,v:1,i:[["uova",2,"pz"],["pane",60,"g"],["burro",5,"g"],["pepe",1,"g"]],
  s:["Sbatti le uova e cuocile a fuoco dolce nel burro mescolando sempre. Servi su pane tostato con pepe.","Bats les œufs et cuis-les à feu doux dans le beurre en remuant sans arrêt. Sers sur du pain grillé avec du poivre."]},
 {id:117,e:"🍰",k:"sweet",n:["Torta di mele","Gâteau aux pommes"],t:60,c:1,v:1,i:[["farina",40,"g"],["mele",1,"pz"],["uova",0.5,"pz"],["zucchero",25,"g"],["burro",15,"g"],["latte",30,"ml"]],
  s:["Monta uova e zucchero, aggiungi burro fuso, latte e farina. Versa nello stampo, copri con fette di mela e cuoci a 180° per 40 minuti.","Fouette œufs et sucre, ajoute beurre fondu, lait et farine. Verse dans le moule, couvre de lamelles de pomme et cuis à 180° pendant 40 minutes."]},
 {id:118,e:"🍌",k:"sweet",n:["Frullato banana e fragole","Smoothie banane-fraise"],t:5,c:2,v:1,i:[["banane",1,"pz"],["fragole",80,"g"],["yogurt",100,"g"],["latte",100,"ml"]],
  s:["Frulla tutto insieme finché è liscio e servi subito.","Mixe le tout jusqu'à ce que ce soit lisse et sers tout de suite."]},
 {id:119,e:"🍫",k:"sweet",n:["Salame di cioccolato","Saucisson au chocolat"],t:20,c:2,v:1,i:[["cioccolato",40,"g"],["biscotti",40,"g"],["burro",20,"g"],["zucchero",10,"g"]],
  s:["Sciogli cioccolato e burro, unisci zucchero e biscotti spezzettati. Forma un cilindro nella carta forno e metti in frigo 3 ore.","Fais fondre chocolat et beurre, ajoute sucre et biscuits concassés. Forme un boudin dans du papier cuisson et mets au frigo 3 heures."]}
);
R.forEach(r=>{RMAP[r.id]=r});

// Saisons : mois (1-12) où l'ingrédient est de saison en Italie et en France
const SEASON = {
  pomodoro:[6,7,8,9], zucchine:[5,6,7,8,9], melanzane:[6,7,8,9], peperoni:[6,7,8,9], fagiolini:[6,7,8,9],
  basilico:[5,6,7,8,9], piselli:[4,5,6], fragole:[4,5,6], zucca:[9,10,11,12,1],
  broccoli:[10,11,12,1,2,3], cavolfiore:[10,11,12,1,2,3], finocchi:[10,11,12,1,2,3,4], spinaci:[10,11,12,1,2,3,4,5],
  funghi:[9,10,11], mele:[8,9,10,11,12,1,2,3], bietole:[3,4,5,6,7,8,9,10,11]
};
// Régimes. Lactose = catégorie « laitiers » sauf les œufs. Végan = végétarien sans laitiers, œufs ni miel.
const GLUTEN = ['pasta','pane','gnocchi','farina','biscotti','avena'];
const ANIMAL = ['uova','miele'];
