// Invented data for the demo. Map shapes: Natural Earth (public domain).
var regions=[
{"n":"Porto & North","at":[372,110],"places":[["Porto",337,148],["Douro",441,146]],"stars":[10,14,6],"exp":[7,3,4,2],"sold":41,"d":"M502,161 488,156 486,148 463,147 453,139 441,144 419,147 412,143 391,153 378,153 356,164 353,160 333,165 332,150 325,135 320,117 321,107 316,84 318,78 311,73 312,57 335,33 363,27 375,20 378,32 388,34 374,54 379,64 392,63 424,52 435,56 434,61 455,61 470,57 475,44 481,41 490,47 496,44 509,47 512,42 519,47 537,49 542,56 536,73 543,84 548,81 566,87 573,94 562,113 544,129 530,133 519,147 513,160Z"},
{"n":"Centre","at":[395,265],"places":[["Coimbra",355,267],["Serra da Estrela",436,252]],"stars":[5,8,3],"exp":[3,2,5,2],"sold":17,"d":"M333,165 353,160 356,164 378,153 391,153 412,143 419,147 441,144 453,139 463,147 486,148 488,156 502,161 511,187 513,212 510,222 513,230 509,238 515,249 505,261 491,271 507,293 502,310 495,319 491,334 477,335 440,335 427,338 416,350 410,340 402,336 400,327 392,328 391,342 375,339 375,326 370,320 353,327 351,315 332,323 331,349 323,360 308,363 299,377 282,393 274,381 265,384 264,374 275,368 290,348 292,335 312,278 308,268 312,259 323,212 334,206 328,195 323,211Z"},
{"n":"Azores","at":[125,55],"places":[["São Miguel",215,153],["Faial",107,119]],"stars":[2,6,4],"exp":[2,1,9,2],"sold":15,"d":"M230,188 230,189 225,189 224,187 227,185ZM226,153 224,155 213,156 207,155 202,150 202,148 205,148 207,150 212,151 224,150ZM129,126 124,126 122,128 120,126 115,126 112,123 112,121 114,120 117,120 123,124 128,125ZM110,120 109,122 106,122 102,118 104,118 106,116 110,118ZM138,120 129,119 124,116 119,112ZM163,114 160,117 153,116 150,111 153,109 159,110 162,112ZM128,100 128,98 129,97 132,100ZM24,80 25,83 24,85 21,86 20,83 21,79ZM25,73 25,71 27,70 26,73Z"},
{"n":"Lisbon area","at":[310,465],"places":[["Lisbon",285,454],["Setúbal",310,481]],"stars":[15,13,7],"exp":[8,7,5,6],"sold":66,"d":"M265,384 274,381 282,393 299,377 308,363 323,360 331,349 332,323 351,315 353,327 370,320 375,326 375,339 391,342 392,328 400,327 402,336 410,340 416,350 410,355 403,351 396,362 401,367 388,385 368,400 364,408 374,423 371,432 380,438 382,450 369,439 360,440 343,451 347,458 333,471 334,478 346,482 361,480 368,493 367,500 381,508 384,520 363,530 358,539 368,551 365,568 346,567 338,579 330,579 318,570 316,558 309,554 317,541 321,525 319,503 304,487 332,497 325,491 321,477 320,487 303,484 294,492 279,496 281,478 274,464 294,460 304,449 298,432 306,415 288,445 288,458 271,460 267,463 251,458 251,444 257,430 256,417 264,396Z"},
{"n":"Alentejo","at":[420,510],"places":[["Évora",406,476],["Comporta",320,500]],"stars":[4,9,3],"exp":[6,4,3,2],"sold":29,"d":"M444,608 426,612 399,625 390,634 380,633 369,621 347,627 334,627 318,618 316,599 318,570 330,579 338,579 346,567 365,568 368,551 358,539 363,530 384,520 381,508 367,500 368,493 361,480 346,482 334,478 333,471 347,458 343,451 360,440 369,439 382,450 380,438 371,432 374,423 364,408 368,400 388,385 401,367 396,362 403,351 410,355 416,350 427,338 440,335 444,346 456,358 464,363 463,378 470,387 471,396 478,400 479,407 491,407 498,419 488,433 489,440 468,455 460,492 479,514 485,526 500,523 493,546 483,543 480,548 468,551 462,572 453,580Z"},
{"n":"Madeira","at":[110,380],"places":[["Funchal",81,466]],"stars":[3,7,2],"exp":[2,2,6,1],"sold":24,"d":"M133,490 127,477 131,482ZM74,467 49,456 41,448 41,441 48,434 62,443 81,439 96,449 111,451 101,455 94,466 89,468ZM144,410 151,401 154,400 157,401 158,400 158,405 159,407 153,407 148,411Z"},
{"n":"Algarve","at":[355,655],"places":[["Lagos",331,662],["Tavira",431,659]],"stars":[8,13,5],"exp":[2,3,9,3],"sold":38,"d":"M444,608 426,612 399,625 390,634 380,633 369,621 347,627 334,627 318,618 310,636 310,646 299,673 330,665 335,660 354,665 379,664 397,674 415,676 445,654 455,655 448,613Z"}];
var kinds=["Food & wine","Culture","Nature","Workshops"];
var tasks=[
["Reply to Blue Wave Boats about child prices","New rates","Urgent","To do","Ask if children under 4 travel free"],
["Create the pottery workshop","New products","Today","In progress","Texts are ready, photos still to choose"],
["Renegotiate with Hotel Miradouro Azul","Accommodation","Today","To do","Strong seller with a low commission"],
["Confirm the vineyard picnic meeting point","Meeting points","This week","Waiting","Waiting for Quinta do Pinhal Alto"],
["Choose videos for the coast collection","Media","This week","In progress","Three of eight chosen"],
["Send the weekly summary","Report","This week","To do","Draft is ready on Friday"]];
var rates=[
["Blue Wave Boats","Experience","Lisbon area","Replied",320,340,"Children's price"],
["Casa da Sal Cooking","Experience","Algarve","Replied",150,155,""],
["Vale Verde Wines","Experience","Alentejo","Updated",210,210,""],
["Trilho Norte Hikes","Experience","Porto & North","Updated",95,98,""],
["Hotel Miradouro Azul","Accommodation","Lisbon area","Requested",0,0,""],
["Quinta do Pinhal Alto","Accommodation","Porto & North","Requested",0,0,""],
["Ilha Clara Whales","Experience","Azores","Missing",0,0,"Supplier email"]];
var partners={"Kyma Blue Travel":[["Olive Grove Kitchen","Experience","Replied"],["Hotel Asteri Bay","Accommodation","Requested"],["Little Cove Sailing","Experience","Updated"]],"Jadro Lane Tours":[["Stone Town Walks","Experience","Requested"],["Villa Lavanda","Accommodation","Missing"]]};
var lanes=[["New","Collecting information"],["To validate","Waiting for the manager"],["To create","Approved ideas"],["Created","Hidden until reviewed"]];
var ideas=[
["Island cheese tasting","Azores",0,"Reinforces","No food experience there yet"],
["Lighthouse e-bike tour","Algarve",0,"Repeated","Very close to an existing tour"],
["Vineyard picnic","Alentejo",1,"Secondary","Backup for a popular experience"],
["Night photography walk","Lisbon area",1,"Reinforces","New type of activity"],
["Pottery workshop","Lisbon area",2,"Reinforces","Few workshops in the area"],
["Hidden courtyards walk","Porto & North",3,"Secondary","Private version of a classic"]];
var hotels=[["Hotel Miradouro Azul","Lisbon area",42,12,"2026"],["Quinta do Pinhal Alto","Porto & North",35,18,"2027"],["Casa das Marés","Algarve",31,10,"2026"],["Hotel Baía Serena","Madeira",22,null,"2025"],["Herdade da Lua Nova","Alentejo",17,20,"2027"],["Solar das Camélias","Centre",9,14,"2027"]];
var food=[["Tasca do Farol","Algarve","Open","4.6"],["Mesa Nove","Lisbon area","To review","Temporarily closed"],["O Alpendre Verde","Alentejo","Open","4.4"],["Cais 27","Porto & North","To review","Not found online"]];
var contacts=[["Rita Valverde","Blue Wave Boats","Address no longer works"],["Tomás Quintela","Casa da Sal Cooking","No emails for over a year"],["Info inbox","Vale Verde Wines","Duplicate"]];
var videos=[["Sunset boat trip",28,"Requested"],["Private wine tour",21,"In editing"],["Old town walk",17,"Not requested"]];
var photos=[["Private cooking class",19,"Vertical photo"],["Sunset boat trip",28,"Brand name visible"],["Coastal hike",11,"Low quality"]];
var meeting=[["Sunset boat trip","Lisbon area","Dock 4, by the ticket office","Complete"],["Private wine tour","Alentejo","Hotel pick-up","Complete"],["Pottery workshop","Lisbon area","","Missing"],["Coastal hike","Algarve","Address without instructions","To review"]];
var autos=[
["Read new rates","Twice a day","OK","Reads supplier replies, extracts prices and flags what is missing"],
["Prepare new products","Twice a week","OK","Drafts texts and collects photos for approved ideas"],
["Update the database","Every morning","OK","Copies the catalog and CRM into one source"],
["Clean contacts","Every day","OK","Finds contacts that look outdated"],
["Check restaurants","Monthly","Not run yet","Checks which places are still open"],
["Weekly report","Fridays","OK","Drafts the summary from the week's tasks"]];
