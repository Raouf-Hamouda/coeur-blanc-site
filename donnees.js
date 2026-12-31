/* Ce que la fromagerie peut changer elle-même : page « gestion ». p = prix, u = unité du prix. Vide = « Prix au comptoir » */
const FAMILLES=[['frais','Fromages frais'],['filees','Pâtes filées'],['pressees','Pâtes pressées et fromages matures'],['laitiers','Produits laitiers']];
const FROMAGES={
gouda:{n:'Gouda',f:'pressees',t:'Pâte pressée, affinée de 4 à 12 semaines.',lait:'100 % lait de ferme',age:'4 à 12 semaines',v:['Royal','Fumé'],pour:'Le plateau, le sandwich, la brik',enc:1,fond:1},
testouri:{n:'Testouri',f:'pressees',t:'Notre premier fromage. Nature, au poivre, au cumin ou au thym.',lait:'Lait de ferme',age:'Pâte cuite',v:['Nature','Poivre','Cumin','Thym'],pour:'Les sandwiches, les tajines et les gratins'},
smen:{n:'Smen',f:'laitiers',t:'Au lait de ferme, en bocal.',lait:'Lait de ferme',age:'',v:[],pour:'Le couscous et les pâtes'},
mozzarella:{n:'Mozzarella',f:'filees',t:'Blanche et tendre. Cerise, en tresse ou maxi.',lait:'Lait de ferme',age:'Fraîche',v:['Cerise','Tresse','Maxi'],pour:'La pizza et la salade de tomates',enc:1,fond:1},
edam:{n:'Edam',f:'pressees',t:'Croûte rouge, cœur blanc. Affiné de 4 à 12 semaines.',lait:'100 % lait de ferme',age:'4 à 12 semaines',v:[],pour:'Le plateau et le petit déjeuner',fond:1},
ricotta:{n:'Ricotta',f:'frais',t:'Toute fraîche, 100 % lait de ferme.',lait:'100 % lait de ferme',age:'Fraîche',v:[],pour:'Les dattes, le miel, les gâteaux'},
halloumi:{n:'Halloumi',f:'pressees',t:'Notre nouveau fromage, à griller.',lait:'Lait de ferme',age:'Nouveau',v:[],pour:'La poêle et le barbecue',enc:1},
sicilien:{n:'Sicilien',f:'frais',t:'Tout frais, nature, à trancher.',lait:'Lait de ferme',age:'Frais',v:[],pour:'La salade méchouia et le kaskrout'},
sardaigne:{n:'Sardaigne',f:'frais',t:'Fraîche. Nature, à l’ail, au persil ou au basilic.',lait:'Lait de ferme',age:'Fraîche',v:['Nature','Ail','Persil','Basilic'],pour:'La salade et les sandwiches'},
tomme:{n:'Tomme de chèvre',c:'Chèvre',f:'pressees',t:'Un fromage de caractère, au lait de chèvre.',lait:'Lait de chèvre, 100 % lait de ferme',age:'4 à 12 semaines',v:[],pour:'La fin du repas'},
beurre:{n:'Beurre',f:'laitiers',t:'Toujours frais, en boutique.',lait:'Lait de ferme',age:'Frais',v:[],pour:'Le pain chaud'},
brillat:{n:'Brillat-savarin',f:'pressees',t:'Crémeux, à croûte fleurie. Vache ou chèvre.',lait:'Lait de vache ou de chèvre',age:'Croûte fleurie',v:['Vache','Chèvre'],pour:'Le plateau'},
pecorino:{n:'Pecorino',f:'pressees',t:'Maturé à point, à râper sur les pâtes.',lait:'100 % lait de ferme',age:'Maturé à point',v:[],pour:'Les pâtes'},
raieb:{n:'Raïeb',f:'laitiers',t:'À boire bien frais.',lait:'Lait de ferme',age:'Frais',v:[],pour:'Le s’hour et le goûter',enc:1},
lben:{n:'Lben',f:'laitiers',t:'Toujours disponible en boutique.',lait:'Lait de ferme',age:'Frais',v:[],pour:'Le couscous'},
yaourt:{n:'Yaourt',f:'laitiers',t:'Grand format.',lait:'Lait de ferme',age:'Frais',v:[],pour:'Le petit déjeuner'},
rape:{n:'Râpé trois fromages',c:'Râpé',f:'laitiers',t:'Trois fromages, prêts pour le four.',lait:'Lait de ferme',age:'',v:[],pour:'Les gratins et les pizzas',fond:1}};
/* les treize de l'accueil, dans l'ordre */
const ACCUEIL=['gouda','testouri','smen','mozzarella','edam','ricotta','halloumi','sardaigne','tomme','beurre','brillat','pecorino','raieb'];
const TOUS=Object.keys(FROMAGES);
/* les packs : contenus et prix des annonces de mars 2024 */
const PACKS={
gourmandise:{n:'Gourmandise',ar:'banna',p:36.2,l:[['ricotta','Ricotta','300 g'],['sardaigne','Sardaigne ail et persil','300 g'],['testouri','Testouri','200 g'],['mozzarella','Mozzarella cerise','250 g'],['sicilien','Sicilien','200 g']]},
sannafa:{n:'Sannafa',ar:'sannafa',p:45.8,l:[['ricotta','Ricotta','300 g'],['rape','Râpé trois fromages','200 g'],['mozzarella','Mozzarella','250 g'],['mozzarella','Mozzarella cerise','250 g'],['beurre','Beurre','200 g'],['smen','Smen','250 g']]},
ram:{n:'Ramadan',ar:'ramadan',p:45.6,ex:1,l:[['lben','Lben','2 x 0,5 l','à la rupture du jeûne'],['gouda','Gouda','300 g','dans la brik'],['testouri','Testouri','200 g','dans le tajine'],['smen','Smen','250 g','dans la chorba'],['ricotta','Ricotta','300 g','avec les dattes'],['beurre','Beurre','200 g','sur la tabouna']]},
 shour:{n:'S’hour',ar:'shour',p:11.5,l:[['raieb','Raïeb','2 x 0,5 l','bien froid'],['yaourt','Yaourt','4 pots','avec du miel'],['ricotta','Ricotta','300 g','sur le pain chaud']]}};
/* le menu de la boutique */
const RAYONS=[['Les packs','#/offres','packs'],['Votre pack','#/offres/votre','votre'],['Carte de fidélité','#/offres/fidelite','fidelite'],['Livraison ou retrait','#/offres/collect','sacs2'],['Fondues et raclettes','#/fromages/fondre','prix'],['Ramadan','#/ramadan','lune'],['Exclusivité','#/fromage/halloumi','set_halloumi']];
const RECETTES={
pizza:{n:'Pizza',t:'Pizza à la mozzarella',k:'mozzarella',m:'20 minutes, pour 2',i:['200 g de mozzarella','1 pâte à pizza','15 cl de sauce tomate','Basilic, huile d’olive'],g:['Chauffer le four au maximum, plaque dedans.','Étaler la sauce tomate sur la pâte.','Égoutter la mozzarella et la déchirer dessus.','Cuire 8 à 10 minutes, ajouter le basilic.']},
pates:{n:'Pâtes',t:'Pâtes au pecorino',k:'pecorino',m:'15 minutes, pour 2',i:['100 g de pecorino, râpé très fin','200 g de spaghetti','1 cuillère de poivre noir concassé'],g:['Cuire les pâtes, garder une tasse d’eau.','Chauffer le poivre à sec dans la poêle.','Hors du feu, lier le pecorino avec un peu d’eau.','Ajouter les pâtes, mélanger, servir aussitôt.']},
makloub:{n:'Kaskrout',t:'Kaskrout au testouri',k:'testouri',m:'25 minutes, pour 2',i:['150 g de testouri','2 boules de pâte à pain','200 g de poulet grillé','Tomate, salade, harissa'],g:['Étaler la pâte en deux ronds.','Les cuire 3 minutes par face, à la poêle.','Garnir : harissa, salade, tomate, poulet, testouri.','Plier en deux et réchauffer 1 minute.']},
brik:{n:'Brik',t:'Brik au gouda',k:'gouda',m:'15 minutes, pour 4',i:['120 g de gouda, sans la cire','4 feuilles de malsouka, 4 œufs','Persil, citron','Huile pour la friture'],g:['Râper le gouda, ajouter le persil.','En faire un nid sur la feuille, y casser l’œuf.','Plier en triangle.','Frire 1 minute par face, servir avec le citron.']}};
/* une idée par soir de Ramadan, avec ce qu'il y a en boutique */
const SOIRS=[['raieb','Raïeb et dattes, pour commencer.'],['gouda','La brik au gouda, l’œuf dedans.'],['testouri','Du testouri dans le tajine.'],['ricotta','Dattes fendues, ricotta et amande.'],['smen','Une cuillère de smen dans la chorba.'],['mozzarella','Tomates, mozzarella, huile d’olive.'],['edam','Edam et olives, avant le repas.'],['halloumi','Halloumi grillé, un filet de citron.'],['yaourt','Yaourt et miel, pour le s’hour.'],['sardaigne','Sardaigne au persil dans la salade.'],['pecorino','Pâtes au pecorino et au poivre.'],['brillat','Brillat-savarin et figues, à la veillée.'],['beurre','Pain chaud et beurre frais.'],['tomme','Tomme de chèvre et miel.'],['gouda','Croque au gouda, au four.'],['lben','Lben glacé avec le couscous.'],['rape','Gratin de pommes de terre, trois fromages.'],['ricotta','Ricotta aux épinards, dans la brik.'],['testouri','Kaskrout au testouri.'],['raieb','Raïeb et grenade.'],['mozzarella','Pizza maison, mozzarella en tresse.'],['smen','Smen sur les pâtes du soir.'],['edam','Edam râpé dans les briks.'],['halloumi','Halloumi en brochettes.'],['yaourt','Yaourt aux dattes mixées.'],['pecorino','Salade de fenouil et pecorino.'],['sardaigne','Sardaigne à l’ail sur pain grillé.'],['beurre','Beurre et dattes sur la tabouna.'],['brillat','Brillat-savarin, la dernière semaine.'],['tomme','Tomme de chèvre, le matin de l’Aïd.']];

/* comment ca se vend : [unite, contenance d'une piece en g ou en ml]. Le reste se vend au poids. */
const VENTE={smen:['pot',250],raieb:['bouteille',500],lben:['bouteille',500],yaourt:['pot',0],rape:['pot',200]};
/* le plateau : tant que la fromagerie n'a pas saisi son prix au kilo dans « Gestion », un exemple, annonce comme tel (le niveau de ses packs : Gourmandise, 36,200 DT pour 1,25 kg) */
const PLATEAU_KG=30;
/* prix d'EXEMPLE en DT : au kilo, ou a la piece. Ils tombent juste avec les packs (36,200, 45,800, 11,500). Chaque vrai prix saisi dans « Gestion » prend la place du sien */
const EXEMPLE={gouda:[42],testouri:[38],edam:[40],halloumi:[46],sardaigne:[38],sicilien:[21],mozzarella:[34],ricotta:[15],tomme:[58],brillat:[62],pecorino:[60],beurre:[30],smen:[11.3,'piece'],rape:[7,'piece'],raieb:[2,'piece'],lben:[1.8,'piece'],yaourt:[.75,'piece']},SICILIEN=21;
const PSAC={};
/* va bien avec */
const AVEC={gouda:['tomme','edam','beurre'],testouri:['gouda','smen','sardaigne'],smen:['lben','pecorino','raieb'],mozzarella:['rape','ricotta','pecorino'],edam:['gouda','beurre','testouri'],ricotta:['raieb','beurre','yaourt'],halloumi:['sardaigne','testouri','lben'],sardaigne:['halloumi','sicilien','gouda'],sicilien:['sardaigne','testouri','ricotta'],tomme:['brillat','gouda','beurre'],beurre:['ricotta','edam','raieb'],brillat:['tomme','pecorino','sardaigne'],pecorino:['smen','brillat','mozzarella'],raieb:['ricotta','yaourt','beurre'],lben:['smen','raieb','testouri'],yaourt:['raieb','ricotta','beurre'],rape:['mozzarella','smen','ricotta']};
/* grammes de fromage dans une piece de chaque recette */
const PAR={pizza:[200,'une pizza','pizzas'],pates:[50,'une assiette de pâtes','assiettes de pâtes'],makloub:[75,'un kaskrout','kaskrouts'],brik:[30,'une brik','briks']};
