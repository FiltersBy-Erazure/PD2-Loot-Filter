
(function () {
  "use strict";
  const SCRIPT_SRC = document.currentScript && document.currentScript.src;
  /* calc-data:start */
  const IAS_DATA = {"v":"2026-11-27","cls":[["ama","Amazon","AM"],["sor","Sorceress","SO"],["nec","Necromancer","NE"],["pal","Paladin","PA"],["bar","Barbarian","BA"],["dru","Druid","DZ"],["ass","Assassin","AI"]],"wcs":["hth","1ht","2ht","1hs","2hs","bow","xbw","stf","1js","1jt","1ss","1st","ht1","ht2"],"fb":{"ama":{"hth":1,"1hs":2,"1ht":2,"stf":2,"2hs":2,"2ht":2,"bow":0,"xbw":0,"ht1":0},"sor":{"hth":1,"1hs":2,"1ht":2,"stf":2,"2hs":2,"2ht":2,"bow":0,"xbw":0,"ht1":0}},"a":{"40A1HTH":[13,256,[7]],"40A2HTH":[13,256,[7]],"40NUHTH":[9,144,[]],"40RNHTH":[8,104,[]],"40S1HTH":[16,256,[]],"40S3HTH":[10,240,[6]],"40S4HTH":[7,152,[4]],"AIA11HS":[15,256,[7]],"AIA11HT":[15,256,[7]],"AIA12HS":[23,256,[11]],"AIA12HT":[23,256,[10]],"AIA1BOW":[16,256,[7]],"AIA1HT1":[11,208,[6]],"AIA1HT2":[11,208,[6]],"AIA1HTH":[11,256,[6]],"AIA1STF":[19,256,[9]],"AIA1XBW":[21,294,[10]],"AIA21HS":[15,256,[7]],"AIA21HT":[15,256,[7]],"AIA22HS":[23,256,[11]],"AIA22HT":[23,256,[10]],"AIA2HT1":[12,208,[6]],"AIA2HT2":[12,208,[6]],"AIA2HTH":[12,256,[6]],"AIA2STF":[19,256,[9]],"AIKK1HS":[13,256,[4]],"AIKK1HT":[13,256,[4]],"AIKK2HS":[13,256,[4]],"AIKK2HT":[13,256,[4]],"AIKKBOW":[13,256,[4]],"AIKKHT1":[13,256,[4]],"AIKKHT2":[13,256,[4]],"AIKKHTH":[13,256,[4]],"AIKKSTF":[13,256,[4]],"AIKKXBW":[13,256,[4]],"AINU1HS":[8,128,[]],"AINU1HT":[8,128,[]],"AINU2HS":[8,128,[]],"AINU2HT":[8,128,[]],"AINUBOW":[8,128,[]],"AINUHT1":[8,128,[]],"AINUHT2":[8,128,[]],"AINUHTH":[8,128,[]],"AINUSTF":[8,128,[]],"AINUXBW":[8,128,[]],"AIRN1HS":[8,256,[]],"AIRN1HT":[8,256,[]],"AIRN2HS":[8,256,[]],"AIRN2HT":[8,256,[]],"AIRNBOW":[8,256,[]],"AIRNHT1":[8,256,[]],"AIRNHT2":[8,256,[]],"AIRNHTH":[8,256,[]],"AIRNSTF":[8,256,[]],"AIRNXBW":[8,256,[]],"AIS11HS":[15,256,[10]],"AIS11HT":[15,256,[10]],"AIS12HS":[15,256,[10]],"AIS12HT":[15,256,[10]],"AIS1BOW":[15,256,[10]],"AIS1HT1":[17,256,[10]],"AIS1HT2":[15,256,[10]],"AIS1HTH":[17,256,[10]],"AIS1STF":[15,256,[10]],"AIS1XBW":[15,256,[10]],"AIS21HS":[8,128,[4]],"AIS21HT":[8,128,[4]],"AIS22HS":[8,128,[4]],"AIS22HT":[8,128,[4]],"AIS2BOW":[8,128,[4]],"AIS2HT1":[8,128,[4]],"AIS2HT2":[8,128,[4]],"AIS2HTH":[8,128,[4]],"AIS2STF":[8,128,[4]],"AIS2XBW":[8,128,[4]],"AIS31HS":[10,256,[]],"AIS31HT":[10,256,[]],"AIS32HS":[10,256,[]],"AIS32HT":[10,256,[]],"AIS3BOW":[10,256,[]],"AIS3HT1":[10,256,[]],"AIS3HT2":[10,256,[]],"AIS3HTH":[10,256,[]],"AIS3STF":[10,256,[]],"AIS3XBW":[10,256,[]],"AIS4HT1":[12,208,[6]],"AIS4HT2":[12,208,[6]],"AITH1HS":[16,256,[7]],"AITH1HT":[16,256,[7]],"AMA11HS":[16,256,[10]],"AMA11HT":[15,256,[9]],"AMA12HS":[20,256,[12]],"AMA12HT":[18,256,[11]],"AMA1BOW":[14,256,[6]],"AMA1HTH":[13,256,[8]],"AMA1STF":[20,256,[12]],"AMA1XBW":[20,294,[9]],"AMA21HS":[16,256,[10]],"AMA21HT":[15,256,[9]],"AMA22HS":[20,256,[12]],"AMA22HT":[18,256,[11]],"AMA2HTH":[13,256,[8]],"AMA2STF":[20,256,[12]],"AMKK1HS":[12,256,[5]],"AMKK1HT":[12,256,[5]],"AMKK2HS":[12,256,[5]],"AMKK2HT":[12,256,[5]],"AMKKBOW":[12,256,[5]],"AMKKHTH":[12,256,[5]],"AMKKSTF":[12,256,[5]],"AMKKXBW":[12,256,[5]],"AMNU1HS":[8,128,[]],"AMNU1HT":[8,128,[]],"AMNU2HS":[8,128,[]],"AMNU2HT":[8,128,[]],"AMNUBOW":[8,128,[]],"AMNUHTH":[8,128,[]],"AMNUSTF":[8,128,[]],"AMNUXBW":[8,128,[]],"AMRN1HS":[8,256,[]],"AMRN1HT":[8,256,[]],"AMRN2HS":[8,256,[]],"AMRN2HT":[8,256,[]],"AMRNBOW":[8,256,[]],"AMRNHTH":[8,256,[]],"AMRNSTF":[8,256,[]],"AMRNXBW":[8,256,[]],"AMS11HS":[9,256,[]],"AMS11HT":[9,256,[]],"AMS12HS":[9,256,[2]],"AMS12HT":[9,256,[2]],"AMS1BOW":[9,256,[2]],"AMS1HTH":[9,256,[2]],"AMS1STF":[9,256,[2]],"AMS1XBW":[9,256,[]],"AMTH1HS":[16,256,[9]],"AMTH1HT":[16,256,[9]],"AMTHHTH":[16,256,[9]],"BAA11HS":[16,256,[7]],"BAA11HT":[16,256,[7]],"BAA11JS":[16,256,[7]],"BAA11JT":[16,256,[7]],"BAA11SS":[16,256,[7]],"BAA11ST":[16,256,[7]],"BAA12HS":[18,256,[8]],"BAA12HT":[19,256,[9]],"BAA1BOW":[15,256,[7]],"BAA1HTH":[12,256,[6]],"BAA1STF":[19,256,[9]],"BAA1XBW":[20,294,[10]],"BAA21HS":[16,256,[7]],"BAA21HT":[16,256,[7]],"BAA21JS":[16,256,[8]],"BAA21JT":[16,256,[7]],"BAA21SS":[16,256,[7]],"BAA21ST":[16,256,[7]],"BAA22HS":[18,256,[8]],"BAA22HT":[19,256,[9]],"BAA2STF":[19,256,[9]],"BAKK1HS":[12,256,[4]],"BAKK1HT":[12,256,[4]],"BAKK1JS":[12,256,[4]],"BAKK1JT":[12,256,[4]],"BAKK1SS":[12,256,[4]],"BAKK1ST":[12,256,[4]],"BAKK2HS":[12,256,[4]],"BAKK2HT":[12,256,[4]],"BAKKBOW":[12,256,[4]],"BAKKHTH":[12,256,[4]],"BAKKSTF":[12,256,[4]],"BAKKXBW":[12,256,[4]],"BANU1HS":[8,96,[]],"BANU1HT":[8,96,[]],"BANU1JS":[8,96,[]],"BANU1JT":[8,96,[]],"BANU1SS":[8,96,[]],"BANU1ST":[8,96,[]],"BANU2HS":[8,96,[]],"BANU2HT":[8,96,[]],"BANUBOW":[8,96,[]],"BANUHTH":[8,96,[]],"BANUSTF":[8,96,[]],"BANUXBW":[8,96,[]],"BARN1HS":[8,216,[]],"BARN1HT":[8,216,[]],"BARN1JS":[8,216,[]],"BARN1JT":[8,216,[]],"BARN1SS":[8,216,[]],"BARN1ST":[8,216,[]],"BARN2HS":[8,216,[]],"BARN2HT":[8,216,[]],"BARNBOW":[8,256,[]],"BARNHTH":[8,216,[]],"BARNSTF":[8,216,[]],"BARNXBW":[8,216,[]],"BAS11HS":[15,256,[]],"BAS11HT":[15,256,[]],"BAS11JS":[15,256,[]],"BAS11JT":[15,256,[]],"BAS11SS":[15,256,[]],"BAS11ST":[15,256,[]],"BAS12HS":[15,256,[]],"BAS12HT":[15,256,[]],"BAS1BOW":[15,256,[]],"BAS1HTH":[15,256,[]],"BAS1STF":[15,256,[]],"BAS1XBW":[15,256,[]],"BAS21HT":[14,256,[9]],"BAS31JS":[12,256,[8]],"BAS31JT":[12,256,[8]],"BAS31SS":[12,256,[7]],"BAS31ST":[12,256,[7]],"BAS41JS":[16,256,[8]],"BAS41JT":[16,256,[8]],"BAS41SS":[16,256,[9]],"BAS41ST":[16,256,[9]],"BATH1HS":[16,256,[8]],"BATH1HT":[16,256,[8]],"BATH1JS":[16,256,[8]],"BATH1JT":[16,256,[8]],"BATH1SS":[16,256,[8]],"BATH1ST":[16,256,[8]],"BATHHTH":[16,256,[8]],"DZA11HS":[19,256,[9]],"DZA11HT":[19,256,[8]],"DZA12HS":[21,256,[10]],"DZA12HT":[23,256,[9]],"DZA1BOW":[16,256,[8]],"DZA1HTH":[16,256,[8]],"DZA1STF":[17,256,[9]],"DZA1XBW":[20,282,[10]],"DZA21HS":[19,256,[9]],"DZA21HT":[19,256,[8]],"DZA22HS":[21,256,[10]],"DZA22HT":[23,256,[9]],"DZA2STF":[17,256,[9]],"DZKK1HS":[12,224,[5]],"DZKK1HT":[12,256,[5]],"DZKK2HS":[12,224,[5]],"DZKK2HT":[12,256,[5]],"DZKKBOW":[12,256,[5]],"DZKKHTH":[12,256,[5]],"DZKKSTF":[12,256,[5]],"DZKKXBW":[12,256,[5]],"DZNU1HS":[6,120,[]],"DZNU1HT":[6,120,[]],"DZNU2HS":[6,120,[]],"DZNU2HT":[6,120,[]],"DZNUBOW":[6,120,[]],"DZNUHTH":[6,120,[]],"DZNUSTF":[6,120,[]],"DZNUXBW":[6,120,[]],"DZRN1HS":[8,168,[]],"DZRN1HT":[8,168,[]],"DZRN2HS":[8,168,[]],"DZRN2HT":[8,168,[]],"DZRNBOW":[8,168,[]],"DZRNHTH":[8,168,[]],"DZRNSTF":[8,168,[]],"DZRNXBW":[8,168,[]],"DZS11HS":[15,256,[9]],"DZS11HT":[15,256,[8]],"DZS12HS":[15,208,[8]],"DZS12HT":[15,208,[8]],"DZS1BOW":[15,208,[8]],"DZS1HTH":[15,256,[8]],"DZS1STF":[15,208,[8]],"DZS1XBW":[15,256,[8]],"DZTH1HS":[18,256,[8]],"DZTH1HT":[18,256,[8]],"DZTHHTH":[18,256,[9]],"NEA11HS":[19,256,[9]],"NEA11HT":[19,256,[9]],"NEA12HS":[23,256,[11]],"NEA12HT":[24,256,[10]],"NEA1BOW":[18,256,[9]],"NEA1HTH":[15,256,[8]],"NEA1STF":[20,256,[11]],"NEA1XBW":[20,282,[11]],"NEA21HS":[19,256,[9]],"NEA21HT":[19,256,[9]],"NEA22HS":[23,256,[11]],"NEA22HT":[24,256,[10]],"NEA2HTH":[15,256,[8]],"NEA2STF":[20,256,[11]],"NEKK1HS":[12,256,[6]],"NEKK1HT":[12,256,[6]],"NEKK2HS":[12,256,[6]],"NEKK2HT":[12,256,[6]],"NEKKBOW":[12,256,[6]],"NEKKHTH":[12,256,[6]],"NEKKSTF":[12,256,[6]],"NEKKXBW":[12,256,[6]],"NENU1HS":[8,128,[]],"NENU1HT":[8,128,[]],"NENU2HS":[8,128,[]],"NENU2HT":[8,128,[]],"NENUBOW":[8,128,[]],"NENUHTH":[8,128,[]],"NENUSTF":[8,128,[]],"NENUXBW":[8,128,[]],"NERN1HS":[8,256,[]],"NERN1HT":[8,256,[]],"NERN2HS":[8,256,[]],"NERN2HT":[8,256,[]],"NERNBOW":[8,256,[]],"NERNHTH":[8,256,[]],"NERNSTF":[8,256,[]],"NERNXBW":[8,256,[]],"NES11HS":[16,256,[8]],"NES11HT":[16,256,[8]],"NES12HS":[16,256,[8]],"NES12HT":[16,256,[8]],"NES1BOW":[16,256,[8]],"NES1HTH":[16,256,[8]],"NES1STF":[16,256,[8]],"NES1XBW":[16,256,[8]],"NETH1HS":[20,256,[10]],"NETH1HT":[20,256,[10]],"NETHHTH":[20,256,[10]],"PAA11HS":[15,256,[7]],"PAA11HT":[17,256,[8]],"PAA12HS":[18,256,[8]],"PAA12HT":[20,256,[8]],"PAA1BOW":[16,256,[8]],"PAA1HTH":[14,256,[7]],"PAA1STF":[18,256,[9]],"PAA1XBW":[20,282,[10]],"PAA21HS":[15,256,[7]],"PAA21HT":[17,256,[8]],"PAA22HS":[19,256,[8]],"PAA22HT":[20,256,[9]],"PAA2HTH":[14,256,[7]],"PAA2STF":[18,256,[9]],"PAKK1HS":[12,256,[5]],"PAKK1HT":[12,256,[5]],"PAKK2HS":[12,256,[5]],"PAKK2HT":[12,256,[5]],"PAKKBOW":[12,256,[5]],"PAKKHTH":[12,256,[5]],"PAKKSTF":[12,256,[5]],"PAKKXBW":[12,256,[5]],"PANU1HS":[8,128,[]],"PANU1HT":[8,184,[]],"PANU2HS":[8,184,[]],"PANU2HT":[8,184,[]],"PANUBOW":[8,184,[]],"PANUHTH":[8,184,[]],"PANUSTF":[8,184,[]],"PANUXBW":[8,128,[]],"PARN1HS":[8,256,[]],"PARN1HT":[8,256,[]],"PARN2HS":[8,184,[]],"PARN2HT":[8,184,[]],"PARNBOW":[8,184,[]],"PARNHTH":[8,256,[]],"PARNSTF":[8,184,[]],"PARNXBW":[8,256,[]],"PAS11HS":[12,256,[7]],"PAS11HT":[12,256,[7]],"PAS1HTH":[12,256,[7]],"PATH1HS":[16,256,[8]],"PATH1HT":[16,256,[8]],"PATHHTH":[12,256,[6]],"SOA11HS":[20,256,[12]],"SOA11HT":[19,256,[11]],"SOA12HS":[24,256,[14]],"SOA12HT":[23,256,[13]],"SOA1BOW":[17,256,[9]],"SOA1HTH":[16,256,[9]],"SOA1STF":[18,256,[11]],"SOA1XBW":[20,282,[11]],"SOA21HS":[20,256,[12]],"SOA21HT":[19,256,[11]],"SOA22HS":[24,256,[14]],"SOA22HT":[23,256,[13]],"SOA2HTH":[16,256,[8]],"SOA2STF":[18,256,[11]],"SOKK1HS":[12,256,[6]],"SOKK1HT":[12,256,[6]],"SOKK2HS":[12,256,[6]],"SOKK2HT":[12,256,[6]],"SOKKBOW":[12,256,[6]],"SOKKHTH":[12,256,[6]],"SOKKSTF":[12,256,[6]],"SOKKXBW":[12,256,[6]],"SONU1HS":[8,128,[]],"SONU1HT":[8,128,[]],"SONU2HS":[8,128,[]],"SONU2HT":[8,128,[]],"SONUBOW":[8,128,[]],"SONUHTH":[8,128,[]],"SONUSTF":[8,128,[]],"SONUXBW":[8,128,[]],"SORN1HS":[8,256,[]],"SORN1HT":[8,256,[]],"SORN2HS":[8,256,[]],"SORN2HT":[8,256,[]],"SORNBOW":[8,256,[]],"SORNHTH":[8,256,[]],"SORNSTF":[8,256,[]],"SORNXBW":[8,256,[]],"SOS11HS":[14,256,[7]],"SOS11HT":[14,256,[7]],"SOS12HS":[14,256,[7]],"SOS12HT":[14,256,[7]],"SOS1BOW":[14,256,[7]],"SOS1HTH":[14,256,[7]],"SOS1STF":[14,256,[7]],"SOS1XBW":[14,256,[7]],"SOTH1HS":[20,256,[10]],"SOTH1HT":[20,256,[10]],"SOTHHTH":[20,256,[10]],"TGA1HTH":[12,224,[7]],"TGA2HTH":[12,224,[7]],"TGNUHTH":[10,136,[]],"TGRNHTH":[8,120,[]],"TGS1HTH":[16,256,[]],"TGS3HTH":[10,208,[6]],"TGS4HTH":[7,152,[4]],"RGA1HTH":[15,256,[6]],"GUA1HTH":[16,256,[11]],"0AA12HS":[16,256,[5,12]],"0AA22HS":[16,256,[6,12]]},"types":{"shie":["shld"],"shld":["armo","seco"],"seco":[],"armo":[],"2han":["weap"],"weap":[],"2hcs":["2hsw","pala"],"pala":["clas"],"clas":[],"2hsw":["swor","2han"],"swor":["mgen"],"mgen":["mele","gen"],"gen":[],"mele":["weap"],"1han":["weap"],"ajav":["jave","amaz"],"amaz":["clas"],"jave":["comb","spea"],"spea":["mele","pas"],"pas":[],"comb":["mele","thro"],"thro":["weap","rng"],"rng":[],"aspe":["spea","amaz"],"abow":["bow","amaz"],"bow":["miss","rng"],"miss":["weap","rng"],"orb":["weap","sorc"],"sorc":["clas"],"xbow":["miss","rng"],"staf":["rod"],"rod":["blun"],"blun":["mgen"],"sc9":["pole"],"pole":["mele","pas"],"taxe":["comb","axe"],"axe":["mgen"],"tkni":["comb","knif"],"knif":["mgen","asm"],"asm":[],"crys":["1han"],"hamm":["blun"],"mace":["blun"],"club":["blun"],"scep":["rod","gen"],"wand":["rod"],"h2h2":["h2h"],"h2h":["mele","assn"],"assn":["clas","asm"]},"tcls":{"2hcs":"pal","pala":"pal","ajav":"ama","amaz":"ama","aspe":"ama","abow":"ama","orb":"sor","sorc":"sor","asm":"ass","h2h2":"ass","h2h":"ass","assn":"ass"},"kinds":[["abow","Amazon bows"],["aspe","Amazon spears"],["ajav","Amazon javelins"],["h2h","Claws"],["orb","Orbs"],["tkni","Throwing knives"],["taxe","Throwing axes"],["jave","Javelins"],["knif","Daggers"],["axe","Axes"],["swor","Swords"],["spea","Spears"],["pole","Polearms"],["club","Clubs"],["mace","Maces"],["hamm","Hammers"],["scep","Scepters"],["wand","Wands"],["staf","Staves"],["bow","Bows"],["xbow","Crossbows"]],"b":[{"c":"hax","n":"Hand Axe","t":"N","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"axe","n":"Axe","t":"N","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"2ax","n":"Double Axe","t":"N","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"mpi","n":"Military Pick","t":"N","k":"axe","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"wax","n":"War Axe","t":"N","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"lax","n":"Large Axe","t":"N","k":"axe","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"bax","n":"Broad Axe","t":"N","k":"axe","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"btx","n":"Battle Axe","t":"N","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"gax","n":"Great Axe","t":"N","k":"axe","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"gix","n":"Giant Axe","t":"N","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"GIX","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"wnd","n":"Wand","t":"N","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"WND","lv":0,"m":80,"mh":"crafted (20) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ywn","n":"Yew Wand","t":"N","k":"wand","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"YWN","lv":0,"m":80,"mh":"crafted (20) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"bwn","n":"Bone Wand","t":"N","k":"wand","w":-20,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":0,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"gwn","n":"Grim Wand","t":"N","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":0,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"clb","n":"Club","t":"N","k":"club","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"scp","n":"Scepter","t":"N","k":"scep","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"gsc","n":"Grand Scepter","t":"N","k":"scep","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"wsp","n":"War Scepter","t":"N","k":"scep","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"WHM","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"spc","n":"Spiked Club","t":"N","k":"club","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"mac","n":"Mace","t":"N","k":"mace","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"mst","n":"Morning Star","t":"N","k":"mace","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"fla","n":"Flail","t":"N","k":"mace","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"FLA","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"whm","n":"War Hammer","t":"N","k":"hamm","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["hamm","1han"],"g":"WHM","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"mau","n":"Maul","t":"N","k":"hamm","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"gma","n":"Great Maul","t":"N","k":"hamm","w":20,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"ssd","n":"Short Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SSD","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"scm","n":"Scimitar","t":"N","k":"swor","w":-20,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"sbr","n":"Sabre","t":"N","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"flc","n":"Falchion","t":"N","k":"swor","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"crs","n":"Crystal Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","crys"],"g":"CRS","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"bsd","n":"Broad Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"BSD","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"lsd","n":"Long Sword","t":"N","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"LSD","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"wsd","n":"War Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"2hs","n":"Two-Handed Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":0,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"clm","n":"Claymore","t":"N","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"gis","n":"Giant Sword","t":"N","k":"swor","w":0,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"bsw","n":"Bastard Sword","t":"N","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"flb","n":"Flamberge","t":"N","k":"swor","w":-10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"gsd","n":"Great Sword","t":"N","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"dgr","n":"Dagger","t":"N","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":0,"m":120,"mh":"crafted (60) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"dir","n":"Dirk","t":"N","k":"knif","w":0,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":0,"m":120,"mh":"crafted (60) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"kri","n":"Kris","t":"N","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"bld","n":"Blade","t":"N","k":"knif","w":-10,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"tkf","n":"Throwing Knife","t":"N","k":"tkni","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":0,"m":120,"mh":"crafted (60) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"tax","n":"Throwing Axe","t":"N","k":"taxe","w":10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":0,"m":120,"mh":"crafted (60) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"bkf","n":"Balanced Knife","t":"N","k":"tkni","w":-20,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"bal","n":"Balanced Axe","t":"N","k":"taxe","w":-10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"jav","n":"Javelin","t":"N","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":0,"m":120,"mh":"crafted (60) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"javelin"},{"c":"pil","n":"Pilum","t":"N","k":"jave","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"pilum"},{"c":"ssp","n":"Short Spear","t":"N","k":"jave","w":10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"javelin"},{"c":"glv","n":"Glaive","t":"N","k":"jave","w":20,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"GLV","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"tsp","n":"Throwing Spear","t":"N","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"pilum"},{"c":"spr","n":"Spear","t":"N","k":"spea","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"SPR","lv":0,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"tri","n":"Trident","t":"N","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"brn","n":"Brandistock","t":"N","k":"spea","w":-20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"BRN","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"spt","n":"Spetum","t":"N","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"pik","n":"Pike","t":"N","k":"spea","w":20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"PIK","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"bar","n":"Bardiche","t":"N","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":0,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"vou","n":"Voulge","t":"N","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"scy","n":"Scythe","t":"N","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"pax","n":"Poleaxe","t":"N","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"hal","n":"Halberd","t":"N","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"PAX","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"wsc","n":"War Scythe","t":"N","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"sst","n":"Short Staff","t":"N","k":"staf","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"BST","lv":0,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"lst","n":"Long Staff","t":"N","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":0,"m":120,"mh":"crafted (20) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"cst","n":"Gnarled Staff","t":"N","k":"staf","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"CST","lv":0,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"bst","n":"Battle Staff","t":"N","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":0,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"wst","n":"War Staff","t":"N","k":"staf","w":20,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"LST","lv":0,"m":140,"mh":"crafted (20) + a corruption's 6 sockets, all Shael"},{"c":"sbw","n":"Short Bow","t":"N","k":"bow","w":5,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":0,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"hbw","n":"Hunter's Bow","t":"N","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"lbw","n":"Long Bow","t":"N","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"cbw","n":"Composite Bow","t":"N","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"sbb","n":"Short Battle Bow","t":"N","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"lbb","n":"Long Battle Bow","t":"N","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"swb","n":"Short War Bow","t":"N","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"lwb","n":"Long War Bow","t":"N","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"lxb","n":"Light Crossbow","t":"N","k":"xbow","w":-10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":0,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"mxb","n":"Crossbow","t":"N","k":"xbow","w":0,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"hxb","n":"Heavy Crossbow","t":"N","k":"xbow","w":10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":0,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"bolt"},{"c":"rxb","n":"Repeating Crossbow","t":"N","k":"xbow","w":-40,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":0,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"g33","n":"The Gidbinn","t":"N","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"leg","n":"Wirt's Leg","t":"N","k":"club","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"hdm","n":"Horadric Malus","t":"N","k":"hamm","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["hamm","1han"],"g":"WHM","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"hfh","n":"Hell Forge Hammer","t":"N","k":"hamm","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["hamm","1han"],"g":"WHM","lv":0,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"hst","n":"Horadric Staff","t":"N","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"BST","lv":0,"m":170,"mh":"Horadric Staff (50) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"msf","n":"Shaft of the Horadric Staff","t":"N","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"BST","lv":0,"m":150,"mh":"Staff of Kings (50) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ha","n":"Hatchet","t":"X","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":19,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ax","n":"Cleaver","t":"X","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":22,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"92a","n":"Twin Axe","t":"X","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9mp","n":"Crowbill","t":"X","k":"axe","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9wa","n":"Naga","t":"X","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9la","n":"Military Axe","t":"X","k":"axe","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":22,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ba","n":"Bearded Axe","t":"X","k":"axe","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9bt","n":"Tabar","t":"X","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ga","n":"Gothic Axe","t":"X","k":"axe","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9gi","n":"Ancient Axe","t":"X","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"GIX","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9wn","n":"Burnt Wand","t":"X","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"WND","lv":19,"m":80,"mh":"crafted (20) + 1 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9yw","n":"Petrified Wand","t":"X","k":"wand","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"YWN","lv":25,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9bw","n":"Tomb Wand","t":"X","k":"wand","w":-20,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":25,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9gw","n":"Grave Wand","t":"X","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":25,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9cl","n":"Cudgel","t":"X","k":"club","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":18,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9sc","n":"Rune Scepter","t":"X","k":"scep","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":19,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9qs","n":"Holy Water Sprinkler","t":"X","k":"scep","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ws","n":"Divine Scepter","t":"X","k":"scep","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"WHM","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9sp","n":"Barbed Club","t":"X","k":"club","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":20,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ma","n":"Flanged Mace","t":"X","k":"mace","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":23,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9mt","n":"Jagged Star","t":"X","k":"mace","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":25,"m":145,"mh":"Aldur's Rhythm (45) + Shael in its own 3 sockets + corruption 40"},{"c":"9fl","n":"Knout","t":"X","k":"mace","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"FLA","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9wh","n":"Battle Hammer","t":"X","k":"hamm","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["hamm","1han"],"g":"WHM","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9m9","n":"War Club","t":"X","k":"hamm","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9gm","n":"Martel de Fer","t":"X","k":"hamm","w":20,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9ss","n":"Gladius","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SSD","lv":18,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9sm","n":"Cutlass","t":"X","k":"swor","w":-30,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9sb","n":"Shamshir","t":"X","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":23,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9fc","n":"Tulwar","t":"X","k":"swor","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9cr","n":"Dimensional Blade","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","crys"],"g":"CRS","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9bs","n":"Battle Sword","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"BSD","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9ls","n":"Rune Sword","t":"X","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"LSD","lv":25,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"9wd","n":"Ancient Sword","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"92h","n":"Espandon","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":25,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9cm","n":"Dacian Falx","t":"X","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9gs","n":"Tusk Sword","t":"X","k":"swor","w":0,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9b9","n":"Gothic Sword","t":"X","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9fb","n":"Zweihander","t":"X","k":"swor","w":-10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9gd","n":"Executioner Sword","t":"X","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9dg","n":"Poignard","t":"X","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":19,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9di","n":"Rondel","t":"X","k":"knif","w":0,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":24,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9kr","n":"Cinquedeas","t":"X","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9bl","n":"Stiletto","t":"X","k":"knif","w":-10,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9tk","n":"Battle Dart","t":"X","k":"tkni","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":19,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"9ta","n":"Francisca","t":"X","k":"taxe","w":10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":22,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"9bk","n":"War Dart","t":"X","k":"tkni","w":-20,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"9b8","n":"Hurlbat","t":"X","k":"taxe","w":-10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"9ja","n":"War Javelin","t":"X","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":18,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"javelin"},{"c":"9pi","n":"Great Pilum","t":"X","k":"jave","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"9s9","n":"Simbilan","t":"X","k":"jave","w":10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"9gl","n":"Spiculum","t":"X","k":"jave","w":20,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"GLV","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"9ts","n":"Harpoon","t":"X","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":25,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"9sr","n":"War Spear","t":"X","k":"spea","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"SPR","lv":21,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9tr","n":"Fuscina","t":"X","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":24,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9br","n":"War Fork","t":"X","k":"spea","w":-20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"BRN","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9st","n":"Yari","t":"X","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9p9","n":"Lance","t":"X","k":"spea","w":20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"PIK","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9b7","n":"Lochaber Axe","t":"X","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":21,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9vo","n":"Bill","t":"X","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9s8","n":"Battle Scythe","t":"X","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9pa","n":"Partizan","t":"X","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":23,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9h9","n":"Bec-de-Corbin","t":"X","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"PAX","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"9wc","n":"Grim Scythe","t":"X","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"8ss","n":"Jo Staff","t":"X","k":"staf","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"BST","lv":18,"m":120,"mh":"crafted (20) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"8ls","n":"Quarterstaff","t":"X","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":23,"m":150,"mh":"Ribcracker (50) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"8cs","n":"Cedar Staff","t":"X","k":"staf","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"CST","lv":25,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"8bs","n":"Gothic Staff","t":"X","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":25,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"8ws","n":"Rune Staff","t":"X","k":"staf","w":20,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"LST","lv":25,"m":140,"mh":"crafted (20) + a corruption's 6 sockets, all Shael"},{"c":"8sb","n":"Edge Bow","t":"X","k":"bow","w":5,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":18,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8hb","n":"Razor Bow","t":"X","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":21,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8lb","n":"Cedar Bow","t":"X","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":23,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8cb","n":"Double Bow","t":"X","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8s8","n":"Short Siege Bow","t":"X","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8l8","n":"Large Siege Bow","t":"X","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":25,"m":200,"mh":"Cliffkiller (80) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"8sw","n":"Rune Bow","t":"X","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"8lw","n":"Gothic Bow","t":"X","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"8lx","n":"Arbalest","t":"X","k":"xbow","w":-10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":22,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"8mx","n":"Siege Crossbow","t":"X","k":"xbow","w":0,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"8hx","n":"Ballista","t":"X","k":"xbow","w":10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":25,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"bolt"},{"c":"8rx","n":"Chu-Ko-Nu","t":"X","k":"xbow","w":-60,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":25,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"qf1","n":"Khalim's Flail","t":"N","k":"mace","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"FLA","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"qf2","n":"Khalim's Will","t":"N","k":"mace","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"FLA","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ktr","n":"Katar","t":"N","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"KTR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"wrb","n":"Wrist Blade","t":"N","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"KTR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"axf","n":"Hatchet Hands","t":"N","k":"h2h","w":10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"AXF","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ces","n":"Cestus","t":"N","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"AXF","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"clw","n":"Claws","t":"N","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"CLW","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"btl","n":"Blade Talons","t":"N","k":"h2h","w":-20,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"CLW","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"skr","n":"Scissors Katar","t":"N","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"SKR","lv":0,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9ar","n":"Quhab","t":"X","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"KTR","lv":21,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9wb","n":"Wrist Spike","t":"X","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"KTR","lv":24,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9xf","n":"Fascia","t":"X","k":"h2h","w":10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h","1han"],"g":"AXF","lv":27,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9cs","n":"Hand Scythe","t":"X","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"AXF","lv":30,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9lw","n":"Greater Claws","t":"X","k":"h2h","w":-20,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"CLW","lv":33,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9tw","n":"Greater Talons","t":"X","k":"h2h","w":-30,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"CLW","lv":37,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"9qr","n":"Scissors Quhab","t":"X","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"SKR","lv":40,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ar","n":"Suwayyah","t":"E","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"KTR","lv":44,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7wb","n":"Wrist Sword","t":"E","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"KTR","lv":46,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7xf","n":"War Fist","t":"E","k":"h2h","w":10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"AXF","lv":51,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7cs","n":"Battle Cestus","t":"E","k":"h2h","w":-10,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"AXF","lv":54,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7lw","n":"Feral Claws","t":"E","k":"h2h","w":-20,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"CLW","lv":58,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7tw","n":"Runic Talons","t":"E","k":"h2h","w":-30,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"CLW","lv":60,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7qr","n":"Scissors Suwayyah","t":"E","k":"h2h","w":0,"wc":"ht1","wc2":"ht1","f":0,"ty":["h2h2","1han"],"g":"SKR","lv":64,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ha","n":"Tomahawk","t":"E","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":40,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ax","n":"Small Crescent","t":"E","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":45,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"72a","n":"Ettin Axe","t":"E","k":"axe","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":52,"m":180,"mh":"Rune Master (40) + Shael in its own 5 sockets + corruption 40"},{"c":"7mp","n":"War Spike","t":"E","k":"axe","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"AXE","lv":59,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7wa","n":"Berserker Axe","t":"E","k":"axe","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["axe","1han"],"g":"HAX","lv":64,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7la","n":"Feral Axe","t":"E","k":"axe","w":-15,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":42,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ba","n":"Silver-edged Axe","t":"E","k":"axe","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"LAX","lv":48,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7bt","n":"Decapitator","t":"E","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":54,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ga","n":"Champion Axe","t":"E","k":"axe","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"BTX","lv":61,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7gi","n":"Glorious Axe","t":"E","k":"axe","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["axe","2han"],"g":"GIX","lv":66,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7wn","n":"Polished Wand","t":"E","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"WND","lv":41,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7yw","n":"Ghost Wand","t":"E","k":"wand","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"YWN","lv":48,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7bw","n":"Lich Wand","t":"E","k":"wand","w":-20,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":56,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7gw","n":"Unearthed Wand","t":"E","k":"wand","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["wand","1han"],"g":"BWN","lv":64,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7cl","n":"Truncheon","t":"E","k":"club","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":39,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7sc","n":"Mighty Scepter","t":"E","k":"scep","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":46,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7qs","n":"Seraph Rod","t":"E","k":"scep","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"MAC","lv":57,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ws","n":"Caduceus","t":"E","k":"scep","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["scep","1han"],"g":"WHM","lv":66,"m":180,"mh":"Griswold's Redemption (40) + Shael in its own 5 sockets + corruption 40"},{"c":"7sp","n":"Tyrant Club","t":"E","k":"club","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["club","1han"],"g":"CLB","lv":42,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7ma","n":"Reinforced Mace","t":"E","k":"mace","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":47,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7mt","n":"Devil Star","t":"E","k":"mace","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"MAC","lv":52,"m":145,"mh":"Aldur's Rhythm (45, upgraded from Jagged Star) + Shael in its own 3 sockets + corruption 40"},{"c":"7fl","n":"Scourge","t":"E","k":"mace","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["mace","1han"],"g":"FLA","lv":57,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7wh","n":"Legendary Mallet","t":"E","k":"hamm","w":20,"wc":"1hs","wc2":"1hs","f":0,"ty":["hamm","1han"],"g":"WHM","lv":61,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7m7","n":"Ogre Maul","t":"E","k":"hamm","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":51,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7gm","n":"Thunder Maul","t":"E","k":"hamm","w":20,"wc":"stf","wc2":"stf","f":2,"ty":["hamm","2han"],"g":"MAU","lv":65,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7ss","n":"Falcata","t":"E","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SSD","lv":42,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7sm","n":"Ataghan","t":"E","k":"swor","w":-20,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":45,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7sb","n":"Elegant Blade","t":"E","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"SCM","lv":47,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7fc","n":"Hydra Edge","t":"E","k":"swor","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":51,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7cr","n":"Phase Blade","t":"E","k":"swor","w":-30,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","crys"],"g":"CRS","lv":54,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7bs","n":"Conquest Sword","t":"E","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"BSD","lv":58,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7ls","n":"Cryptic Sword","t":"E","k":"swor","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"LSD","lv":61,"m":140,"mh":"crafted (60) + a corruption's 4 sockets, all Shael"},{"c":"7wd","n":"Mythical Sword","t":"E","k":"swor","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["swor","1han"],"g":"FLC","lv":66,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"72h","n":"Legend Sword","t":"E","k":"swor","w":-15,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":44,"m":160,"mh":"crafted (60) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7cm","n":"Highland Blade","t":"E","k":"swor","w":-5,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":49,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7gs","n":"Balrog Blade","t":"E","k":"swor","w":0,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":53,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7b7","n":"Champion Sword","t":"E","k":"swor","w":-10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":57,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7fb","n":"Colossus Sword","t":"E","k":"swor","w":10,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"CLM","lv":60,"m":185,"mh":"Odium (65) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7gd","n":"Colossus Blade","t":"E","k":"swor","w":5,"wc":"1hs","wc2":"2hs","f":3,"ty":["swor","2hsw"],"g":"GSD","lv":63,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7dg","n":"Bone Knife","t":"E","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":43,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7di","n":"Mithril Point","t":"E","k":"knif","w":0,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":52,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7kr","n":"Fanged Knife","t":"E","k":"knif","w":-20,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DIR","lv":62,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7bl","n":"Legend Spike","t":"E","k":"knif","w":-10,"wc":"1ht","wc2":"1ht","f":0,"ty":["knif","1han"],"g":"DGR","lv":66,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7tk","n":"Flying Knife","t":"E","k":"tkni","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":48,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"7ta","n":"Flying Axe","t":"E","k":"taxe","w":10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":42,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"7bk","n":"Winged Knife","t":"E","k":"tkni","w":-20,"wc":"1ht","wc2":"1ht","f":4,"ty":["tkni","1han"],"g":"DGR","lv":57,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwknife"},{"c":"7b8","n":"Winged Axe","t":"E","k":"taxe","w":-10,"wc":"1hs","wc2":"1hs","f":4,"ty":["taxe","1han"],"g":"HAX","lv":60,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"throwaxe"},{"c":"7ja","n":"Hyperion Javelin","t":"E","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":40,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"javelin"},{"c":"7pi","n":"Stygian Pilum","t":"E","k":"jave","w":0,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":46,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"7s7","n":"Balrog Spear","t":"E","k":"jave","w":10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"JAV","lv":53,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"7gl","n":"Ghost Glaive","t":"E","k":"jave","w":20,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"GLV","lv":59,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"7ts","n":"Winged Harpoon","t":"E","k":"jave","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["jave","1han"],"g":"PIL","lv":65,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"glaive"},{"c":"7sr","n":"Hyperion Spear","t":"E","k":"spea","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"SPR","lv":43,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7tr","n":"Stygian Pike","t":"E","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":49,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7br","n":"Mancatcher","t":"E","k":"spea","w":-20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"BRN","lv":55,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7st","n":"Ghost Spear","t":"E","k":"spea","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"TRI","lv":62,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7p7","n":"War Pike","t":"E","k":"spea","w":20,"wc":"2ht","wc2":"2ht","f":2,"ty":["spea","2han"],"g":"PIK","lv":66,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7o7","n":"Ogre Axe","t":"E","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":45,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7vo","n":"Colossus Voulge","t":"E","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":48,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7s8","n":"Thresher","t":"E","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":53,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"7pa","n":"Cryptic Axe","t":"E","k":"pole","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"HAL","lv":59,"m":200,"mh":"Tomb Reaver (60) + Shael in its own 5 sockets + corruption 40"},{"c":"7h7","n":"Great Poleaxe","t":"E","k":"pole","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["pole","2han"],"g":"PAX","lv":63,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"7wc","n":"Giant Thresher","t":"E","k":"pole","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["sc9","2han"],"g":"SCY","lv":66,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"6ss","n":"Walking Stick","t":"E","k":"staf","w":-10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"BST","lv":43,"m":120,"mh":"crafted (20) + 3 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"6ls","n":"Stalagmite","t":"E","k":"staf","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":49,"m":170,"mh":"Ribcracker (50, upgraded from Quarterstaff) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"6cs","n":"Elder Staff","t":"E","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"CST","lv":55,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"6bs","n":"Shillelagh","t":"E","k":"staf","w":0,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"SST","lv":62,"m":140,"mh":"crafted (20) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"6ws","n":"Archon Staff","t":"E","k":"staf","w":10,"wc":"stf","wc2":"stf","f":2,"ty":["staf","2han"],"g":"LST","lv":66,"m":140,"mh":"crafted (20) + a corruption's 6 sockets, all Shael"},{"c":"6sb","n":"Spider Bow","t":"E","k":"bow","w":5,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":41,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"6hb","n":"Blade Bow","t":"E","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBW","lv":45,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"6lb","n":"Shadow Bow","t":"E","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":47,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"6cb","n":"Great Bow","t":"E","k":"bow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBW","lv":51,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"6s7","n":"Diamond Bow","t":"E","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":54,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"6l7","n":"Crusader Bow","t":"E","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":57,"m":200,"mh":"Cliffkiller (80, upgraded from Large Siege Bow) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"6sw","n":"Ward Bow","t":"E","k":"bow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"SBB","lv":60,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"6lw","n":"Hydra Bow","t":"E","k":"bow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["bow"],"g":"LBB","lv":63,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael","ms":"arrow"},{"c":"6lx","n":"Pellet Bow","t":"E","k":"xbow","w":-10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":42,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"6mx","n":"Gorgon Crossbow","t":"E","k":"xbow","w":0,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"LXB","lv":50,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"6hx","n":"Colossus Crossbow","t":"E","k":"xbow","w":10,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":56,"m":200,"mh":"Hellrack (60) + Shael in its own 5 sockets + corruption 40","ms":"bolt"},{"c":"6rx","n":"Demon Crossbow","t":"E","k":"xbow","w":-60,"wc":"xbw","wc2":"xbw","f":2,"ty":["xbow"],"g":"HXB","lv":63,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"bolt"},{"c":"ob1","n":"Eagle Orb","t":"N","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":0,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob2","n":"Sacred Globe","t":"N","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":0,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob3","n":"Smoked Sphere","t":"N","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB3","lv":8,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob4","n":"Clasped Orb","t":"N","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":13,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob5","n":"Jared's Stone","t":"N","k":"orb","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":18,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"am1","n":"Stag Bow","t":"N","k":"abow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM1","lv":14,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"am2","n":"Reflex Bow","t":"N","k":"abow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM2","lv":20,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"am3","n":"Maiden Spear","t":"N","k":"aspe","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"AM3","lv":14,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"am4","n":"Maiden Pike","t":"N","k":"aspe","w":0,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"PIK","lv":20,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"am5","n":"Maiden Javelin","t":"N","k":"ajav","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["ajav","1han"],"g":"PIL","lv":17,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"pilum"},{"c":"ob6","n":"Glowing Orb","t":"X","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":24,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob7","n":"Crystalline Globe","t":"X","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":27,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob8","n":"Cloudy Sphere","t":"X","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB3","lv":30,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"ob9","n":"Sparkling Ball","t":"X","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":34,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"oba","n":"Swirling Crystal","t":"X","k":"orb","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":37,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"am6","n":"Ashwood Bow","t":"X","k":"abow","w":0,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM1","lv":29,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"am7","n":"Ceremonial Bow","t":"X","k":"abow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM2","lv":35,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"am8","n":"Ceremonial Spear","t":"X","k":"aspe","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"AM3","lv":32,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"am9","n":"Ceremonial Pike","t":"X","k":"aspe","w":10,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"PIK","lv":38,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"ama","n":"Ceremonial Javelin","t":"X","k":"ajav","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["ajav","1han"],"g":"PIL","lv":26,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"pilum"},{"c":"obb","n":"Heavenly Stone","t":"E","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":44,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"obc","n":"Eldritch Orb","t":"E","k":"orb","w":-10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB1","lv":50,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"obd","n":"Demon Heart","t":"E","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB3","lv":56,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"obe","n":"Vortex Orb","t":"E","k":"orb","w":0,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":63,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"obf","n":"Dimensional Shard","t":"E","k":"orb","w":10,"wc":"1hs","wc2":"1hs","f":0,"ty":["orb"],"g":"OB4","lv":66,"m":100,"mh":"crafted (20) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40"},{"c":"amb","n":"Matriarchal Bow","t":"E","k":"abow","w":-10,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM1","lv":39,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"amc","n":"Grand Matron Bow","t":"E","k":"abow","w":10,"wc":"bow","wc2":"bow","f":2,"ty":["abow"],"g":"AM2","lv":58,"m":180,"mh":"crafted (60) + 4 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"arrow"},{"c":"amd","n":"Matriarchal Spear","t":"E","k":"aspe","w":-10,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"AM3","lv":45,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"ame","n":"Matriarchal Pike","t":"E","k":"aspe","w":10,"wc":"2ht","wc2":"2ht","f":2,"ty":["aspe","2han"],"g":"PIK","lv":60,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"},{"c":"amf","n":"Matriarchal Javelin","t":"E","k":"ajav","w":-10,"wc":"1ht","wc2":"1ht","f":4,"ty":["ajav","1han"],"g":"PIL","lv":48,"m":140,"mh":"crafted (60) + 2 Shael in Larzuk's Puzzlebox sockets + corruption 40","ms":"pilum"},{"c":"7cr2","n":"Phase Blade (two-handed)","t":"E","k":"swor","w":-30,"wc":"2hs","wc2":"2hs","f":2,"ty":["2hcs","2han"],"g":"CRS","lv":54,"m":180,"mh":"crafted (60) + a corruption's 6 sockets, all Shael"}],"sk":[{"id":2,"n":"Throw","c":"","m":"TH","q":0,"rl":1,"ia":["thro"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":6,"n":"Magic Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":1,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","magicarrow","",""]},{"id":7,"n":"Fire Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":6,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","firearrow","",""]},{"id":10,"n":"Jab","c":"ama","m":"SQ","q":1,"tb":"Javelin and Spear","ti":3,"rl":1,"ia":["spea"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":11,"n":"Cold Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":6,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","coldarrow","",""]},{"id":12,"n":"Multiple Shot","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":6,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","multipleshotarrow","multipleshotbolt",""],"mc":[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25]},{"id":14,"n":"Power Strike","c":"ama","m":"A1","q":0,"tb":"Javelin and Spear","ti":3,"rl":6,"ia":["spea"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":15,"n":"Poison Javelin","c":"ama","m":"TH","q":0,"tb":"Javelin and Spear","ti":3,"rl":1,"ia":["jave"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["poisonjav","","",""]},{"id":16,"n":"Exploding Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":18,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["explodingarrow","","",""]},{"id":20,"n":"Lightning Bolt","c":"ama","m":"TH","q":0,"tb":"Javelin and Spear","ti":3,"rl":12,"ia":["jave"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","lightningjavelin","",""]},{"id":21,"n":"Ice Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":12,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["icearrow","","",""]},{"id":22,"n":"Guided Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":18,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","guidedarrow","guidedarrow","guidedarrow"]},{"id":24,"n":"Charged Strike","c":"ama","m":"A1","q":0,"tb":"Javelin and Spear","ti":3,"rl":18,"ia":["spea"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":25,"n":"Plague Javelin","c":"ama","m":"TH","q":0,"tb":"Javelin and Spear","ti":3,"rl":18,"ia":["jave"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["plaguejavelin","","",""],"cd":[25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25]},{"id":26,"n":"Strafe","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":24,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"rb":50,"hits":[2,3,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"hmin":[2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"msl":["","strafearrow","strafebolt",""]},{"id":27,"n":"Immolation Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":30,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["immolationarrow","","",""]},{"id":30,"n":"Fend","c":"ama","m":"A1","q":0,"tb":"Javelin and Spear","ti":3,"rl":18,"ia":["spea"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"rb":60,"hits":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]},{"id":31,"n":"Freezing Arrow","c":"ama","m":"A1","q":0,"tb":"Bow and Crossbow","ti":1,"rl":30,"ia":["miss"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["freezingarrow","","",""]},{"id":34,"n":"Lightning Strike","c":"ama","m":"A1","q":0,"tb":"Javelin and Spear","ti":3,"rl":30,"ia":["spea"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":35,"n":"Lightning Fury","c":"ama","m":"TH","q":0,"tb":"Javelin and Spear","ti":3,"rl":30,"ia":["jave"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","lightningfury","",""]},{"id":73,"n":"Poison Strike","c":"nec","m":"A1","q":0,"tb":"Poison and Bone","ti":2,"rl":1,"ia":["knif","sc9"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":96,"n":"Sacrifice","c":"pal","m":"A1","q":0,"tb":"Combat","ti":1,"rl":6,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":97,"n":"Smite","c":"pal","m":"S1","q":0,"tb":"Combat","ti":1,"rl":1,"ia":["shld"],"ea":[],"ib":[],"eb":[],"ws":4,"fm":["human"]},{"id":106,"n":"Zeal","c":"pal","m":"A1","q":0,"tb":"Combat","ti":1,"rl":1,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"rb":100,"hits":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]},{"id":107,"n":"Charge","c":"pal","m":"SQ","q":4,"tb":"Combat","ti":1,"rl":12,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"chg":65},{"id":111,"n":"Vengeance","c":"pal","m":"A1","q":0,"tb":"Combat","ti":1,"rl":18,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":126,"n":"Bash","c":"bar","m":"A1","q":0,"tb":"Combat","ti":1,"rl":1,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":133,"n":"Double Swing","c":"bar","m":"SQ","q":11,"tb":"Combat","ti":1,"rl":1,"ia":["mele"],"ea":[],"ib":["mele"],"eb":[],"ws":3,"fm":["human"],"ar":50},{"id":139,"n":"Stun","c":"bar","m":"A1","q":0,"tb":"Combat","ti":1,"rl":6,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":140,"n":"Double Throw","c":"bar","m":"SQ","q":15,"tb":"Combat","ti":1,"rl":12,"ia":["comb"],"ea":[],"ib":["comb"],"eb":[],"ws":3,"fm":["human"],"msl":["","doublethrowaxe","doublethrowknife","doublethrowjav"]},{"id":144,"n":"Concentrate","c":"bar","m":"A1","q":0,"tb":"Combat","ti":1,"rl":12,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":147,"n":"Frenzy","c":"bar","m":"SQ","q":11,"tb":"Combat","ti":1,"rl":6,"ia":["mele"],"ea":[],"ib":["mele"],"eb":[],"ws":3,"fm":["human"]},{"id":151,"n":"Whirlwind","c":"bar","m":"SQ","q":10,"tb":"Combat","ti":1,"rl":30,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":2,"fm":["human"],"ff":6},{"id":152,"n":"Berserk","c":"bar","m":"SQ","q":11,"tb":"Combat","ti":1,"rl":24,"ia":["mele"],"ea":[],"ib":["mele"],"eb":[],"ws":3,"fm":["human"]},{"id":232,"n":"Feral Rage","c":"dru","m":"A1","q":0,"tb":"Shape Shifting","ti":2,"rl":6,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["wolf"],"rh":1},{"id":233,"n":"Maul","c":"dru","m":"A1","q":0,"tb":"Shape Shifting","ti":2,"rl":6,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["bear"]},{"id":238,"n":"Rabies","c":"dru","m":"S3","q":0,"tb":"Shape Shifting","ti":2,"rl":18,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["wolf"]},{"id":239,"n":"Fire Claws","c":"dru","m":"A1","q":0,"tb":"Shape Shifting","ti":2,"rl":24,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["wolf","bear"],"rs":1},{"id":242,"n":"Hunger","c":"dru","m":"S3","q":0,"tb":"Shape Shifting","ti":2,"rl":12,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["bear"]},{"id":248,"n":"Fury","c":"dru","m":"A1","q":0,"tb":"Shape Shifting","ti":2,"rl":30,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["wolf"],"re":1,"rb":100,"hits":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]},{"id":251,"n":"Fire Blast","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":1,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","bomb in air","",""],"bomb":[[1,1],[1,1],[2,2],[2,2],[2,2],[3,2],[3,2],[3,2],[4,3],[4,3],[4,3],[5,3],[5,3],[5,3],[6,4],[6,4],[6,4],[7,4],[7,4],[7,4],[8,4],[8,4],[8,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4],[9,4]],"bh":1},{"id":254,"n":"Tiger Strike","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":1,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":3,"fm":["human"]},{"id":255,"n":"Dragon Talon","c":"ass","m":"KK","q":0,"tb":"Martial Arts","ti":3,"rl":1,"ia":[],"ea":[],"ib":[],"eb":[],"ws":4,"fm":["human"],"rb":100,"hits":[1,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3]},{"id":256,"n":"Shock Web","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":6,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","shock field in air","",""],"bomb":[[4,2],[4,2],[5,2],[5,2],[5,2],[6,3],[6,3],[6,3],[7,3],[7,3],[7,3],[8,3],[8,3],[8,3],[9,4],[9,4],[9,4],[10,4],[10,4],[10,4],[11,4],[11,4],[11,4],[12,5],[12,5],[12,5],[13,5],[13,5],[13,5],[14,5],[14,5],[14,5],[15,6],[15,6],[15,6],[16,6],[16,6],[16,6],[17,6],[17,6],[17,6],[18,7],[18,7],[18,7],[19,7],[19,7],[19,7],[20,7],[20,7],[20,7],[21,8],[21,8],[21,8],[22,8],[22,8],[22,8],[23,8],[23,8],[23,8],[24,9]],"cd":[25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25]},{"id":257,"n":"Blade Sentinel","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":6,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":259,"n":"Fists of Fire","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":6,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":3,"fm":["human"]},{"id":260,"n":"Dragon Claw","c":"ass","m":"SQ","q":16,"tb":"Martial Arts","ti":3,"rl":6,"ia":["h2h"],"ea":[],"ib":["h2h"],"eb":[],"ws":3,"fm":["human"]},{"id":261,"n":"Charged Bolt Sentry","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":12,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":262,"n":"Wake of Fire","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":12,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":265,"n":"Cobra Strike","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":12,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":266,"n":"Blade Fury","c":"ass","m":"SQ","q":23,"tb":"Traps","ti":1,"rl":18,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"ch":3,"ct":4},{"id":269,"n":"Claws of Thunder","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":18,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":3,"fm":["human"]},{"id":270,"n":"Dragon Tail","c":"ass","m":"KK","q":0,"tb":"Martial Arts","ti":3,"rl":18,"ia":[],"ea":[],"ib":[],"eb":[],"ws":4,"fm":["human"],"ar":-20},{"id":271,"n":"Chain Lightning Sentry","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":30,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":272,"n":"Wake of Inferno","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":24,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":274,"n":"Blades of Ice","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":24,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":3,"fm":["human"]},{"id":275,"n":"Dragon Flight","c":"ass","m":"KK","q":0,"tb":"Martial Arts","ti":3,"rl":24,"ia":[],"ea":[],"ib":[],"eb":[],"ws":4,"fm":["human"],"cd":[50,49,48,47,46,45,44,43,42,41,40,39,38,37,36,35,34,33,32,31,30,29,28,27,26,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25]},{"id":276,"n":"Death Sentry","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":30,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":280,"n":"Phoenix Strike","c":"ass","m":"A1","q":0,"tb":"Martial Arts","ti":3,"rl":30,"ia":["asm"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":366,"n":"Lightning Sentry","c":"ass","m":"S2","q":0,"tb":"Traps","ti":1,"rl":24,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"]},{"id":375,"n":"Split Throw","c":"bar","m":"TH","q":0,"tb":"Combat","ti":1,"rl":18,"ia":["comb"],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"msl":["","splitthrowaxe","splitthrowknife","splitthrowjav"],"ar":10},{"id":378,"n":"Joust","c":"pal","m":"A1","q":0,"tb":"Combat","ti":1,"rl":24,"ia":[],"ea":[],"ib":[],"eb":[],"ws":0,"fm":["human"],"cd":[102,99,97,94,92,89,87,84,82,79,77,74,72,69,67,64,62,59,57,54,52,49,47,44,42,39,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38,38],"cdr":[["Alma Negra",13,"pal","pac",0,"shield"],["Leoric's Mithril Bane",19,"","7cm",20,"weapon"],["Zerae's Resolve",38,"ama","ame",20,"weapon"]]},{"id":380,"n":"Blade Dance","c":"ass","m":"SQ","q":10,"io":1,"rl":30,"ia":["mele"],"ea":[],"ib":[],"eb":[],"ws":2,"fm":["human"],"ff":6}],"sq":{"1":{"hth":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,0],["A1",7,0],["A1",8,1],["A1",9,0],["A1",10,0],["A1",11,0],["A1",12,0]],"1ht":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,3],["A1",8,0],["A1",9,1],["A1",12,0],["A2",6,3],["A2",8,0],["A2",9,1],["A2",12,0],["A1",6,3],["A1",8,0],["A1",9,1],["A1",10,0],["A1",12,0]],"2ht":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",4,0],["A1",7,3],["A1",9,0],["A1",11,1],["A1",14,0],["A2",6,3],["A2",9,0],["A2",10,1],["A2",14,0],["A1",7,3],["A1",9,0],["A1",11,1],["A1",12,0],["A1",14,0],["A1",16,0]]},"4":{"hth":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]],"1ht":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]],"2ht":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]],"1hs":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]],"2hs":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]],"stf":[["RN",0,1],["RN",1,1],["RN",2,1],["RN",3,1],["RN",4,1],["RN",5,1],["RN",6,1],["RN",7,1],["A1",1,0],["A1",4,0],["A1",5,3],["A1",6,1],["A1",8,0],["A1",10,0],["A1",12,0]]},"10":{"hth":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1ht":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"2ht":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1hs":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"2hs":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"stf":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1js":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1jt":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1ss":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"1st":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"ht1":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]],"ht2":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",3,0],["A1",4,0],["A1",5,0],["A1",6,1]]},"11":{"hth":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1ht":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"2ht":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1hs":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"2hs":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"bow":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"xbw":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"stf":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1js":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1jt":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1ss":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"1st":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"ht1":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]],"ht2":[["A1",1,0],["A1",2,0],["A1",4,0],["A1",6,0],["A1",7,1],["A1",9,0],["A1",11,0],["A1",13,0],["A1",14,0],["S3",2,1],["S3",4,0],["S3",5,0],["S3",6,0],["S3",8,0],["S3",9,0],["S3",10,0],["S3",11,0]]},"15":{"hth":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1ht":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"2ht":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1hs":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"2hs":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"bow":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"xbw":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"stf":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1js":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1jt":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1ss":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"1st":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"ht1":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]],"ht2":[["TH",2,0],["TH",3,0],["TH",4,0],["TH",6,0],["TH",7,0],["TH",8,1],["S3",2,0],["S3",4,0],["S3",5,0],["S3",7,1],["S3",8,0],["S3",10,0]]},"16":{"hth":[["A2",0,0],["A2",1,0],["A2",2,0],["A2",3,0],["A2",4,0],["A2",5,0],["A2",6,1],["A2",7,0],["A2",8,0],["A2",9,0],["A2",10,0],["A2",11,0]],"ht1":[["A2",0,0],["A2",1,0],["A2",2,0],["A2",3,0],["A2",4,0],["A2",5,0],["A2",6,1],["A2",7,0],["A2",8,0],["A2",9,0],["A2",10,0],["A2",11,0]],"ht2":[["A2",0,0],["A2",1,0],["A2",2,0],["A2",3,0],["A2",4,0],["A2",5,0],["A2",6,1],["S4",3,0],["S4",4,0],["S4",5,0],["S4",6,1],["S4",7,0],["S4",8,0],["S4",9,0],["S4",10,0],["S4",11,0]]},"23":{"hth":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1ht":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"2ht":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1hs":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"2hs":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"bow":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"xbw":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"stf":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1js":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1jt":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1ss":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"1st":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"ht1":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]],"ht2":[["SC",4,0],["SC",8,0],["SC",10,0],["SC",10,1],["SC",10,0],["SC",11,0],["SC",12,0],["SC",13,0],["SC",14,0],["SC",15,0],["SC",16,0]]}},"sp":{"fana":[14,18,20,23,25,26,27,28,29,30,31,31,32,33,33,34,34,34,34,35,35,35,36,36,36,36,37,37,37,37,37,37,37,37,37,38,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,39,39,39,39,39,39,39,40],"frenzy":[7,13,18,22,25,27,29,31,33,34,35,36,37,38,39,40,40,41,41,42,42,43,43,44,44,44,45,45,45,45,46,46,46,46,46,47,47,47,47,47,47,48,48,48,48,48,48,48,49,49,49,49,49,49,49,49,49,49,49,50],"wolf":[20,28,35,40,45,48,51,53,56,57,59,61,62,63,64,66,66,67,68,68,69,70,70,71,71,72,73,73,73,73,74,74,75,75,75,75,75,76,76,76,76,77,77,77,77,77,77,77,78,78,78,78,78,79,79,79,79,79,79,80],"bos":[22,27,31,34,37,39,41,43,44,45,47,48,48,49,50,51,51,52,52,53,53,53,54,54,54,55,55,55,56,56,56,56,56,57,57,57,57,57,57,58,58,58,58,58,58,58,58,59,59,59,59,59,59,59,59,59,59,59,59,60],"inc":[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120],"hustle":15},"os":[[73,"Infernal Spire","set bonus",2,2,"",["dgr"],null],[11,"Pluckeye","unique",2,3,"",["sbw"],null],[16,"Blastbark","unique",2,3,"",["lwb"],null],[106,"Boneslayer Blade","unique",10,12,"",["9ga"],[40,40]],[30,"The Impaler","unique",3,4,"",["9sr"],[20,20]],[10,"The Impaler","unique",4,6,"",["9sr"],[20,20]],[26,"Endlesshail","unique",3,5,"",["8cb"],null],[22,"Widowmaker","unique",3,5,"",["6sw"],null],[12,"Widowmaker","unique",3,5,"",["6sw"],null],[232,"Wolfhowl","unique",4,6,"bar",[],null],[378,"Zerae's Resolve","unique",5,5,"ama",["ame"],[20,20]],[73,"Venom","runeword",6,6,"",["2ax","2hs","6bs","6cb","6cs","6hb","6hx","6l7","6lb","6ls","6lw","6lx","6mx","6rx","6s7","6sb","6ss","6sw","6ws","72a","72h","7ar","7ax","7b7","7b8","7ba","7br","7bs","7bt","7cl","7cm","7cr","7cr2","7cs","7fb","7fc","7fl","7ga","7gd","7gi","7gl","7gm","7gs","7h7","7ha","7kr","7la","7ls","7lw","7m7","7ma","7mp","7mt","7o7","7p7","7pa","7qr","7qs","7s8","7sb","7sc","7sm","7sp","7sr","7ss","7st","7tr","7ts","7tw","7vo","7wa","7wb","7wc","7wd","7wh","7ws","7xf","8bs","8cb","8cs","8hb","8hx","8l8","8lb","8ls","8lw","8lx","8mx","8rx","8s8","8sb","8ss","8sw","8ws","92a","92h","9ar","9ax","9b7","9b8","9b9","9ba","9br","9bs","9bt","9cl","9cm","9cr","9cs","9fb","9fc","9fl","9ga","9gd","9gi","9gl","9gm","9gs","9h9","9ha","9kr","9la","9ls","9lw","9m9","9ma","9mp","9mt","9p9","9pa","9qr","9qs","9s8","9sb","9sc","9sm","9sp","9sr","9ss","9st","9tr","9ts","9tw","9vo","9wa","9wb","9wc","9wd","9wh","9ws","9xf","am1","am2","am3","am4","am6","am7","am8","am9","amb","amc","amd","ame","amf","axe","bal","bar","bax","brn","bsd","bst","bsw","btl","btx","cbw","clm","clw","crs","cst","fla","flb","gax","gis","gix","glv","gma","gsc","gsd","hal","hbw","hfh","hst","hxb","kri","lax","lbb","lbw","leg","lsd","lst","lwb","lxb","mau","mpi","msf","mst","mxb","ob1","ob2","ob3","ob4","ob5","ob6","ob7","ob8","ob9","oba","obb","obc","obd","obe","obf","pax","pik","qf1","qf2","rxb","sbb","sbw","scy","skr","spr","spt","swb","tri","tsp","vou","wax","whm","wsc","wsd","wsp","wst"],null],[111,"Kingslayer","runeword",10,10,"",["2ax","72a","7ax","7b7","7ba","7bs","7bt","7cm","7cr","7cr2","7fb","7ga","7gd","7gi","7gs","7la","7ls","7mp","7wa","92a","9ax","9b9","9ba","9bs","9bt","9cm","9cr","9fb","9ga","9gd","9gi","9gs","9la","9ls","9mp","9wa","axe","bax","bsd","bsw","btx","clm","crs","flb","gax","gis","gix","gsd","lax","lsd","mpi","wax"],[30,30]],[106,"Passion","runeword",10,10,"",["2ax","6bs","6cb","6cs","6hb","6hx","6l7","6lb","6ls","6lw","6lx","6mx","6rx","6s7","6sb","6sw","6ws","72a","7ax","7b7","7ba","7br","7bs","7bt","7cm","7cr","7cr2","7fb","7fl","7ga","7gd","7gi","7gm","7gs","7h7","7la","7ls","7m7","7mp","7o7","7p7","7pa","7s8","7sr","7st","7tr","7vo","7wa","7wc","7wh","7ws","8bs","8cb","8cs","8hb","8hx","8l8","8lb","8lw","8lx","8mx","8rx","8s8","8sb","8sw","8ws","92a","9ax","9b7","9b9","9ba","9br","9bs","9bt","9cm","9cr","9fb","9fl","9ga","9gd","9gi","9gm","9gs","9h9","9la","9ls","9m9","9mp","9p9","9pa","9s8","9sr","9st","9tr","9vo","9wa","9wc","9wh","9ws","am1","am2","am3","am4","am6","am7","am8","am9","amb","amc","amd","ame","axe","bax","brn","bsd","bst","bsw","btx","cbw","clm","crs","cst","fla","flb","gax","gis","gix","gma","gsd","hal","hbw","hfh","hst","hxb","lax","lbb","lbw","lsd","lwb","mau","mpi","mxb","ob1","ob2","ob3","ob4","ob5","ob6","ob7","ob8","ob9","oba","obb","obc","obd","obe","obf","pax","pik","rxb","sbb","scy","spt","swb","tri","vou","wax","whm","wsc","wsp","wst"],[25,25]],[144,"Passion","runeword",10,10,"",["2ax","6bs","6cb","6cs","6hb","6hx","6l7","6lb","6ls","6lw","6lx","6mx","6rx","6s7","6sb","6sw","6ws","72a","7ax","7b7","7ba","7br","7bs","7bt","7cm","7cr","7cr2","7fb","7fl","7ga","7gd","7gi","7gm","7gs","7h7","7la","7ls","7m7","7mp","7o7","7p7","7pa","7s8","7sr","7st","7tr","7vo","7wa","7wc","7wh","7ws","8bs","8cb","8cs","8hb","8hx","8l8","8lb","8lw","8lx","8mx","8rx","8s8","8sb","8sw","8ws","92a","9ax","9b7","9b9","9ba","9br","9bs","9bt","9cm","9cr","9fb","9fl","9ga","9gd","9gi","9gm","9gs","9h9","9la","9ls","9m9","9mp","9p9","9pa","9s8","9sr","9st","9tr","9vo","9wa","9wc","9wh","9ws","am1","am2","am3","am4","am6","am7","am8","am9","amb","amc","amd","ame","axe","bax","brn","bsd","bst","bsw","btx","cbw","clm","crs","cst","fla","flb","gax","gis","gix","gma","gsd","hal","hbw","hfh","hst","hxb","lax","lbb","lbw","lsd","lwb","mau","mpi","mxb","ob1","ob2","ob3","ob4","ob5","ob6","ob7","ob8","ob9","oba","obb","obc","obd","obe","obf","pax","pik","rxb","sbb","scy","spt","swb","tri","vou","wax","whm","wsc","wsp","wst"],[25,25]],[380,"Chaos","runeword",2,2,"ass",["7ar","7cs","7lw","7qr","7tw","7wb","7xf","9ar","9cs","9lw","9qr","9tw","9wb","9xf","btl","clw","skr"],null],[242,"Beast","runeword",6,6,"",["2ax","6ws","72a","7ba","7bt","7ga","7gi","7gm","7la","7m7","7mp","7wa","7ws","8ws","92a","9ba","9bt","9ga","9gi","9gm","9la","9m9","9mp","9wa","9ws","bax","btx","gax","gix","gma","hfh","mau","mpi","wax","wsp","wst"],[40,40]],[233,"Beast","runeword",6,6,"",["2ax","6ws","72a","7ba","7bt","7ga","7gi","7gm","7la","7m7","7mp","7wa","7ws","8ws","92a","9ba","9bt","9ga","9gi","9gm","9la","9m9","9mp","9wa","9ws","bax","btx","gax","gix","gma","hfh","mau","mpi","wax","wsp","wst"],[40,40]],[375,"Jealousy","runeword",12,12,"ama",["amf"],null],[106,"Ferocity","runeword",18,18,"",[],null]],"forms":{"wolf":{"t":"40","skill":223},"bear":{"t":"TG","skill":228}},"mercs":[{"k":"m1","n":"Rogue Scout","act":1,"tok":"RG","bw":"hth","kinds":["bow","xbow"],"atk":[{"id":385,"n":"Fire Arrow","m":"A1","msl":["mercfirearrow","","",""]},{"id":16,"n":"Exploding Arrow","m":"A1","msl":["explodingarrow","","",""]},{"id":386,"n":"Cold Arrow","m":"A1","msl":["merccoldarrow","","",""]},{"id":31,"n":"Freezing Arrow","m":"A1","msl":["freezingarrow","","",""]},{"id":545,"n":"Magic Arrow","m":"A1","msl":["","magicarrow","",""]},{"id":26,"n":"Strafe","m":"A1","rb":50,"hits":[5,5],"lv":16,"msl":["","strafearrow","strafebolt",""]}],"skip":[],"lk":{"HD":"LIT","TR":"LIT","LG":"LIT","RA":"LIT","LA":"LIT","LH":"SBW","S1":"LIT","S2":"LIT"},"h":3},{"k":"m2","n":"Desert Mercenary","act":2,"tok":"GU","bw":"hth","kinds":["spea","pole"],"atk":[{"id":10,"n":"Jab","m":"SQ","q":"seq_act2guardjab"}],"skip":[],"lk":{"HD":"LIT","TR":"LIT","LG":"LIT","RA":"LIT","LA":"LIT","RH":"SPR","S1":"LIT","S2":"LIT","S3":"LIT"},"h":3},{"k":"m5","n":"Barbarian","act":5,"tok":"0A","bw":"2hs","kinds":["axe","swor","mace","hamm"],"atk":[{"id":144,"n":"Concentrate","m":"A2"},{"id":126,"n":"Bash","m":"A2"},{"id":425,"n":"Whirlwind","m":"SQ","mw":1,"q":"seq_ancientwhirlwind"}],"skip":[],"lk":{"HD":"FHM","TR":"HVY","RH":"BSD","S1":"LIT","S2":"LIT"},"h":3}],"msq":{"seq_act2guardjab":[["A1",2,0],["A1",4,0],["A1",6,0],["A1",8,0],["A1",10,0],["A1",11,1],["A1",10,0],["A1",9,0],["A1",10,0],["A1",11,1],["A1",12,0],["A1",13,0],["A1",14,0],["A1",15,0]],"seq_ancientwhirlwind":[["A1",0,0],["A1",1,0],["A1",2,0],["A1",3,1],["A1",4,0],["A1",5,0],["A1",6,0],["A1",7,1]]},"mis":{"throwknife":{"c":"MissileDagger","v":30,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"throwaxe":{"c":"MissileHandAxe","v":30,"t":0,"r":40,"x":"","g":1,"l":1,"s":16},"javelin":{"c":"Javelin","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"pilum":{"c":"Pilum","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"glaive":{"c":"Glaive","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"arrow":{"c":"Arrow","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"bolt":{"c":"XBowBolt","v":24,"t":0,"r":50,"x":"","g":1,"l":0,"s":16},"magicarrow":{"c":"SafeArrow","v":24,"t":1,"r":25,"x":"teethexplode","g":1,"l":1,"s":16},"teethexplode":{"c":"teethexplode","v":0,"t":1,"r":13,"x":"","g":0,"l":0,"s":16},"firearrow":{"c":"FireArrow","v":30,"t":1,"r":15,"x":"firearrow firewall","g":1,"l":1,"s":16},"firearrow firewall":{"c":"groundFireSmall","v":0,"t":1,"r":50,"x":"","g":0,"l":1,"s":16},"coldarrow":{"c":"IceArrow","v":22,"t":1,"r":23,"x":"iceexplode","g":1,"l":1,"s":16},"iceexplode":{"c":"IceArrowExplode","v":0,"t":1,"r":16,"x":"","g":1,"l":0,"s":16},"multipleshotarrow":{"c":"Arrow","v":24,"t":0,"r":27,"x":"","g":1,"l":0,"s":16},"multipleshotbolt":{"c":"XBowBolt","v":24,"t":0,"r":27,"x":"","g":1,"l":0,"s":16},"poisonjav":{"c":"Javelin","v":30,"t":0,"r":22,"x":"","g":1,"l":0,"s":16},"explodingarrow":{"c":"FireArrow","v":24,"t":1,"r":30,"x":"fireexplosion3","g":1,"l":1,"s":16},"fireexplosion3":{"c":"ExpArrowExplode","v":0,"t":1,"r":16,"x":"","g":1,"l":0,"s":16},"lightningjavelin":{"c":"LightningJavelin","v":30,"t":1,"r":25,"x":"","g":1,"l":1,"s":16},"icearrow":{"c":"IceArrow","v":40,"t":1,"r":12,"x":"iceexplode","g":1,"l":1,"s":16},"guidedarrow":{"c":"SafeArrow","v":24,"t":1,"r":40,"x":"","g":1,"l":1,"s":16},"plaguejavelin":{"c":"Javelin","v":30,"t":0,"r":17,"x":"plaguejavcloud","g":1,"l":0,"s":16},"plaguejavcloud":{"c":"PoisonSparks","v":0,"t":1,"r":60,"x":"","g":0,"l":1,"s":16},"strafearrow":{"c":"Arrow","v":30,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"strafebolt":{"c":"XBowBolt","v":30,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"immolationarrow":{"c":"FireArrow","v":24,"t":1,"r":30,"x":"firewall","g":1,"l":1,"s":16},"firewall":{"c":"groundFireBig","v":0,"t":1,"r":75,"x":"","g":0,"l":1,"s":16},"freezingarrow":{"c":"IceArrow","v":24,"t":1,"r":20,"x":"freezingarrowexp1","g":1,"l":1,"s":16},"freezingarrowexp1":{"c":"FreezeExplodeCenter","v":0,"t":1,"r":16,"x":"","g":1,"l":0,"s":16},"lightningfury":{"c":"LightningJavelin","v":30,"t":1,"r":25,"x":"","g":1,"l":1,"s":16},"doublethrowaxe":{"c":"MissileHandAxe","v":24,"t":0,"r":40,"x":"","g":1,"l":1,"s":16},"doublethrowknife":{"c":"MissileDagger","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"doublethrowjav":{"c":"Javelin","v":24,"t":0,"r":40,"x":"","g":1,"l":0,"s":16},"bomb in air":{"c":"expansion\\FireTraumaMissile","v":16,"t":0,"r":50,"x":"bomb on ground","g":0,"l":1,"s":16},"bomb on ground":{"c":"expansion\\FireTraumaGround","v":0,"t":0,"r":5,"x":"bomb explosion","g":1,"l":0,"s":16},"bomb explosion":{"c":"expansion\\FireTraumaXplosion","v":0,"t":1,"r":20,"x":"","g":1,"l":0,"s":16},"shock field in air":{"c":"expansion\\caltrops","v":12,"t":0,"r":50,"x":"shock field on ground","g":0,"l":0,"s":16},"shock field on ground":{"c":"Expansion\\ShockField","v":0,"t":1,"r":90,"x":"","g":0,"l":1,"s":16},"splitthrowaxe":{"c":"MissileHandAxe","v":36,"t":1,"r":29,"x":"","g":1,"l":1,"s":16},"splitthrowknife":{"c":"MissileDagger","v":36,"t":1,"r":29,"x":"","g":1,"l":0,"s":16},"splitthrowjav":{"c":"Javelin","v":36,"t":1,"r":29,"x":"","g":1,"l":0,"s":16},"mercfirearrow":{"c":"FireArrow","v":30,"t":1,"r":20,"x":"fireexplode","g":1,"l":1,"s":16},"fireexplode":{"c":"FireArrowExplode2","v":0,"t":1,"r":12,"x":"","g":1,"l":0,"s":16},"merccoldarrow":{"c":"IceArrow","v":22,"t":1,"r":23,"x":"iceexplode","g":1,"l":1,"s":16}},"shots":["AIA1BOW","AIA1XBW","AIS21HS","AIS21HT","AIS22HS","AIS22HT","AIS2BOW","AIS2HT1","AIS2HT2","AIS2HTH","AIS2STF","AIS2XBW","AITH1HS","AITH1HT","AMA1BOW","AMA1XBW","AMTH1HS","AMTH1HT","AMTHHTH","BAA1BOW","BAA1XBW","BAS41JS","BAS41JT","BAS41SS","BAS41ST","BATH1HS","BATH1HT","BATH1JS","BATH1JT","BATH1SS","BATH1ST","BATHHTH","DZA1BOW","DZA1XBW","DZTH1HS","DZTH1HT","DZTHHTH","NEA1BOW","NEA1XBW","NETH1HS","NETH1HT","NETHHTH","PAA1BOW","PAA1XBW","PATH1HS","PATH1HT","PATHHTH","RGA1HTH","SOA1BOW","SOA1XBW","SOTH1HS","SOTH1HT","SOTHHTH"],"targets":[{"k":"zombie","n":"Zombie","tok":"ZM","bw":"hth","h":3,"lk":{"HD":"LIT","TR":"LIT","LG":"LIT","RA":"LIT","LA":"LIT","S1":"LIT","S2":"LIT","S3":"BLD"}},{"k":"fallen","n":"Fallen","tok":"FA","bw":"hth","h":1,"lk":{"TR":"LIT","RH":"SSD","S1":"LIT","S2":"LIT","S8":"LIT"}},{"k":"bird","n":"Carrion Bird","tok":"VD","bw":"hth","h":2,"lk":{"TR":"LIT"}}],"slow":{"chill":-50,"list":[{"k":"decrep","name":"Decrepify","oa":false,"opts":[{"v":-30,"who":["Oblivion Knight (one curse in four)","Baal (on his throne)","Madness (Canight The Corrupted's minion)","Shadow of Mendeln (one curse in four)","Void Knight (one curse in four)","Thonos the Many-Limbed"]},{"v":-32,"who":["Onion the Accused"]},{"v":-46,"who":["Nathkill The Numb"]}]},{"k":"hfreeze","name":"Holy Freeze","oa":true,"opts":[{"v":-30,"who":["Aura-enchanted unique, monster level 1–13"]},{"v":-34,"who":["Aura-enchanted unique, monster level 14–20"]},{"v":-37,"who":["Aura-enchanted unique, monster level 21–27"]},{"v":-40,"who":["Aura-enchanted unique, monster level 28–34"]},{"v":-42,"who":["Duriel (Normal)","Duriel (Nightmare)","Aura-enchanted unique, monster level 35–41"]},{"v":-44,"who":["Duriel (Hell)","Corrupted Paladin","Aura-enchanted unique, monster level 42–48"]},{"v":-45,"who":["Aura-enchanted unique, monster level 49–55"]},{"v":-46,"who":["Aura-enchanted unique, monster level 56–62"]},{"v":-48,"who":["Shattered Soul","Aura-enchanted unique, monster level 63–76"]},{"v":-49,"who":["Aura-enchanted unique, monster level 77–83"]},{"v":-50,"who":["Aura-enchanted unique, monster level 84–90"]},{"v":-51,"who":["Aura-enchanted unique, monster level 91+"]},{"v":-55,"who":["Uber Duriel"]}]}]},"mapias":[[1,-15,-5],[1,20,30],[2,-20,-15],[2,30,40],[3,-20,-20],[3,40,50],[4,-20,-20],[4,40,50]],"sock":{"shael rune":20}};
  /* calc-data:end */

  /* ias-engine:start */
  const IAS = (function (D) {
    const A = D.a, CLS = {}, BASE = {}, SKILL = {}, MERC = {};
    D.cls.forEach(([key, name, tok]) => { CLS[key] = {key, name, tok}; });
    D.b.forEach(b => { BASE[b.c] = b; });
    D.sk.forEach(s => { SKILL[s.id] = s; });
    (D.mercs || []).forEach(m => { MERC[m.k] = m; });
    const TGT = {};
    (D.targets || []).forEach(x => { TGT[x.k] = x; });
    const tdiv = (a, b) => Math.trunc(a / b);
    const cdiv = (a, b) => Math.floor((a + b - 1) / b);  // ceil for a >= 0, b > 0
    const eias = ias => (ias === -120 ? 0 : tdiv(120 * ias, 120 + ias));
    // the least IAS whose effective IAS reaches e (below 0 too: a corrupted map can take IAS off, and the rounding
    // toward zero then rounds up: eias(ias) >= e from ias > 120 (e - 1) / (121 - e))
    const needIAS = e => (e > 0 ? cdiv(120 * e, 120 - e) : Math.floor(120 * (e - 1) / (121 - e)) + 1);
    const ANC = {};
    D.b.forEach(b => {
      const out = new Set(), todo = b.ty.slice();
      while (todo.length) { const t = todo.pop(); if (!t || out.has(t)) continue; out.add(t); (D.types[t] || []).forEach(p => todo.push(p)); }
      ANC[b.c] = out;
    });
    // a class-only base: its own item type is one class's (Amazon bows, claws, orbs); daggers reach the Assassin's
    // item types only as one of several parents
    const classOf = code => { for (const t of (BASE[code] || {ty: []}).ty) if (D.tcls[t]) return D.tcls[t]; return ""; };
    // a mercenary holds the kinds of weapon its act's mercenaries take, never a class's own
    const canHold = (cls, code) => {
      const c = classOf(code), m = MERC[cls];
      return m ? !c && !!BASE[code] && m.kinds.includes(BASE[code].k) : !c || c === cls;
    };
    const isA = (code, types) => types.some(t => (ANC[code] || new Set()).has(t));
    const twoHanded = (cls, b) => !!b && !!(b.f & 2) && !((b.f & 1) && cls === "bar");
    const dualClass = cls => cls === "bar" || cls === "ass";
    // what a class can hold in its second hand as a weapon
    const canSecond = (cls, b) => !!b && canHold(cls, b.c) && (cls === "ass" ? b.wc === "ht1" :
      cls === "bar" && b.wc !== "ht1" && b.wc !== "bow" && b.wc !== "xbw" && (!(b.f & 2) || (b.f & 1)));
    function dual(s) {
      const w = BASE[s.w], w2 = BASE[s.w2];
      return dualClass(s.cls) && s.oh === "weapon" && !!w && canSecond(s.cls, w2) && canSecond(s.cls, w);
    }
    // the weapon class the human animations use
    function humanWC(s) {
      const w = BASE[s.w];
      if (!w) return "hth";
      if (dual(s)) {
        const w2 = BASE[s.w2];
        if (s.cls === "ass") return "ht2";
        const a = w.wc, b = w2.wc;
        if (a === "1hs") return b === "1ht" ? "1js" : "1ss";
        if (a === "1ht") return b === "1ht" ? "1jt" : b === "1hs" ? "1st" : "1ss";
        return "1ss";
      }
      if (w.f & 2) return (w.f & 1) && s.cls === "bar" && s.oh !== "none" ? w.wc : w.wc2;
      return w.wc;
    }
    // the weapon whose speed modifier and IAS count
    function counted(s, over) {
      const w = BASE[s.w], wi = over && over.wi !== undefined ? over.wi : s.wi;
      if (!w) return {wsm: 0, ias: 0, which: ""};
      if (dual(s)) {
        const w2 = BASE[s.w2], a1 = -w.w + wi, a2 = -w2.w + s.wi2;
        return a1 > a2 ? {wsm: w.w, ias: wi, which: "first"} : {wsm: w2.w, ias: s.wi2, which: "second"};
      }
      return {wsm: w.w, ias: wi, which: "first"};
    }
    const lv = (arr, n) => (n > 0 ? arr[Math.min(n, arr.length) - 1] : 0);
    function anim(tok, mode, wc) {
      const code = tok + mode + wc.toUpperCase(), r = A[code];
      return r ? {code, mode, frames: r[0], speed: r[1], hits: r[2], start: 0} : null;
    }
    // can this setup use this attack? (why not, or "")
    function usable(s, sk) {
      if (!sk) return "";
      const form = s.form || "human";
      if (!sk.fm.includes(form)) return form === "human" ? `${sk.n} is only used in ${sk.fm.map(f => f === "wolf" ? "werewolf" : "werebear").join(" or ")} form.` :
        `${sk.n} can't be used in ${form === "wolf" ? "werewolf" : "werebear"} form.`;
      const w = BASE[s.w], w2 = BASE[s.w2];
      if (sk.ia.includes("shld")) return s.oh === "shield" ? "" : `${sk.n} needs a shield.`;
      if (sk.ia.length && !sk.ia.includes("asm")) {
        if (!w || !isA(w.c, sk.ia)) return `${sk.n} needs a weapon of another kind.`;
      }
      if (sk.ia.includes("asm") && w && !isA(w.c, sk.ia)) return `${sk.n} needs a claw, a dagger, or no weapon.`;
      if (w && sk.ea.length && isA(w.c, sk.ea)) return `${sk.n} can't be used with this weapon.`;
      if (sk.ib.length) {
        if (s.oh !== "weapon" || !w2 || !isA(w2.c, sk.ib) || !dual(s)) return `${sk.n} needs a weapon in each hand.`;
      }
      return "";
    }
    // a mercenary's attack: its own animations (token, mode and the weapon class its monster always shows), the
    // monster sequences of its skills
    function planMerc(s, m) {
      const atk = s.atk ? m.atk.find(x => x.id === s.atk) || null : null;
      const p = {s, merc: m, cl: {key: m.k, name: m.n, tok: m.tok}, sk: atk, form: "human", tok: m.tok, wc: m.bw, wcH: m.bw,
                 why: "", notes: [], dual: false};
      if (s.w && !canHold(s.cls, s.w)) p.why = `The ${m.n} can't use this weapon.`;
      else if (atk && atk.q) {
        const steps = D.msq[atk.q];
        p.seq = {num: atk.q, steps, frames: steps.length, hits: steps.filter(x => x[2] === 1).length};
        if (atk.mw) {
          // The Act 5 mercenary's Whirlwind (traced 2026-11-27, the full audit's DA-01): the game sets its spin to a step
          // a game frame and never speeds it up (no UseAttackRate), and each hit puts it back to its first step, the hit
          // step's event still to come; its timer (1 frame) never holds a hit back. So the first hit comes on the hit
          // step's frame + 1 (4 frames in) and then one every hit-step frames (3), whatever IAS, the weapon or slows.
          const ev = steps.findIndex(x => x[2] === 1);
          Object.assign(p, {fixed: ev, fixedHits: 1, fx: true, mfirst: ev + 1});
        }
      } else {
        p.anims = [anim(m.tok, atk ? atk.m : "A1", m.bw)].filter(Boolean);
        if (!p.anims.length) p.why = "No attack animation.";
        else if (atk && atk.rb) {
          // the Act 1 Rogue's Strafe: its arrows (a Hell Rogue's: 5) and its rollback, as the game makes the player's
          const a = p.anims[0], [lo, hi] = atk.hits;
          p.rollback = {hits: Math.min(hi, Math.max(lo, s.tg || 1)), action: a.hits.length ? a.hits[0] : a.frames - 1, pct: atk.rb, lv: atk.lv};
        }
      }
      return p;
    }
    // everything about a setup that doesn't depend on IAS
    function plan(s) {
      if (MERC[s.cls]) return planMerc(s, MERC[s.cls]);
      const cl = CLS[s.cls], sk = s.atk ? SKILL[s.atk] : null;
      const form = s.form || "human";
      const tok = form === "wolf" ? "40" : form === "bear" ? "TG" : cl.tok;
      const p = {s, cl, sk, form, tok, wcH: humanWC(s), why: usable(s, sk), notes: [], dual: dual(s)};
      p.wc = form === "human" ? p.wcH : "hth";
      const w = BASE[s.w];
      if (p.why) return p;
      if (sk && sk.m === "SQ") {
        const steps = (D.sq[sk.q] || {})[p.wc];
        if (!steps) { p.why = `${sk.n} can't be used with this weapon.`; return p; }
        p.seq = {num: sk.q, steps, frames: steps.length, hits: steps.filter(x => x[2] === 1).length};
        if (sk.chg !== undefined) p.charge = sk.chg;
        // a channel (Blade Fury): held, the game casts it again on reaching step `at`, a blade a loop; with a timer of
        // its own (Blade Fury's 4 frames between blades) a blade every max(loop, timer + 1) frames, as counted in game
        if (sk.ch) p.channel = {at: sk.ch, timer: sk.ct || 0};
        // Whirlwind, Blade Dance: a hit at most every Param3 frames by the game's timer, with each weapon when there
        // are two; their sequence runs at the other animation rate
        if (sk.ff) { p.fixed = sk.ff; p.fixedHits = p.dual ? 2 : 1; p.fx = true; }
      } else {
        // a normal attack: the game draws attack 1 or attack 2, half the time each, but always attack 1 with a bow, a
        // crossbow or no weapon; else by the target's size (MonStats2 Height): small, attack 1; flying, attack 2
        const size = (TGT[s.mon] || {h: 3}).h;
        const modes = sk ? [sk.m] : !w || w.wc === "bow" || w.wc === "xbw" || size === 1 ? ["A1"] : size === 2 ? ["A2"] : ["A1", "A2"];
        p.anims = modes.map(m => anim(tok, m, p.wc)).filter(Boolean);
        if (!sk && modes[0] === "A2") {  // attack 2 drawn, but the game's hit comes at attack 1's hit frame
          p.a1 = anim(tok, "A1", p.wc);
          if (!p.anims.length && p.a1) p.anims = [p.a1];
        }
        if (!p.anims.length) { p.why = sk ? `${sk.n} has no animation with this weapon.` : "No attack animation with this weapon."; return p; }
        if (form === "human" && D.fb[s.cls]) {
          const row = w ? w.wc : "hth";
          p.anims.forEach(a => { if (a.mode === "A1" || a.mode === "A2") a.start = D.fb[s.cls][row] || 0; });
          if (p.a1) p.a1.start = D.fb[s.cls][row] || 0;
        }
        if (sk && sk.rb !== undefined) {
          const n = Math.max(1, Math.min(60, s.lvl || 1));
          let hits = sk.hits[n - 1];
          if (sk.hmin) hits = Math.min(Math.max(s.tg || hits, sk.hmin[n - 1]), hits);
          p.rollback = {pct: sk.rb, hits, action: p.anims[0].hits.length ? p.anims[0].hits[0] : 0};
        }
      }
      if (sk && sk.fx) p.fx = true;  // drawn at the game's other animation rate: IAS, the weapon and skills don't count
      if (form !== "human" && !p.fx) p.formBase = formBase(s, p);
      // a cooldown (Skills.txt delay, game frames: Shock Web and Plague Javelin 25, Dragon Flight and Joust by level),
      // less what an item takes off (s.cdr names it: Joust's Alma Negra, Leoric's Mithril Bane, Zerae's Resolve)
      if (sk && sk.cd) {
        const it = (sk.cdr || []).find(x => x[0] === s.cdr) || null;
        p.cd = Math.max(0, lv(sk.cd, Math.max(1, Math.min(60, s.lvl || 1))) - (it ? it[1] : 0));
        p.cdItem = it;
      }
      return p;
    }
    // a form's base speed, from the weapon (over: another IAS on the weapon). The game works it out as an attack starts
    // from the length of the animation the character was in (held: standing, 9 frames as a werewolf, 10 as a
    // werebear), and again from the attack's own length whenever something works attack speed out during the attack
    // (traced 2026-11-26): `full`. The game's own side always does (its hits come at that rate); your character does
    // as Fire Claws starts (its own speed buff, Skills.txt's cltstfunc 9: `rs`, at: "start", the whole swing) and when
    // Feral Rage hits (the game sends its state again with its movement speed, a stat that works attack speed out
    // again: `rh`, at: "hit", the rest of the swing)
    function formBase(s, p, over) {
      const w = BASE[s.w], wi = over && over.wi !== undefined ? over.wi : s.wi;
      let H, h = null;
      if (!w) H = 19;
      else {
        // the class's own attack 1 with the weapon's one-handed weapon class, however it's held
        h = A[p.cl.tok + "A1" + w.wc.toUpperCase()];
        if (!h) H = 45;
        else {
          const ar = tdiv((100 - w.w + wi) * h[1], 100);
          H = ar > 0 ? tdiv(h[0] * 256, ar) : 0;
        }
      }
      const stand = A[p.tok + "NUHTH"][0], fallback = A[p.tok + (p.anims && p.anims[0] ? p.anims[0].mode : "A1") + "HTH"];
      const len = p.anims && p.anims[0] ? p.anims[0].frames : 0, dflt = fallback ? fallback[1] : 256;
      const base = (H > 0 ? tdiv(stand * 256, H) : 0) || dflt, full = (H > 0 && len ? tdiv(len * 256, H) : 0) || dflt;
      // re (Fury): the game's own, faster copy finishes first, its standing mode ends the skill's temporary state, and
      // your character works its speed out again when told, for the rest of the attack (the audit of 2026-11-26)
      const at = p.sk && p.sk.rs ? "start" : p.sk && p.sk.rh ? "hit" : p.sk && p.sk.re ? "end" : "";
      return {H, stand, len, full, at, base: at === "start" ? full : base, weaponTime: h ? p.cl.tok + "A1" + w.wc.toUpperCase() : "", own: wi};
    }
    // the setup's slows: chill and Holy Freeze take speed off attacks and the other animation rate alike, Decrepify off
    // attacks only; each holds what it takes off (0 for none)
    const SLOW = D.slow || {chill: -50, list: []};
    function slowed(s, fx, add) {
      if (s.chill) add(SLOW.chill, "Chilled");
      SLOW.list.forEach(sl => { if (s[sl.k] && (!fx || sl.oa)) add(s[sl.k], sl.name); });
    }
    // the speed (over: other IAS on the weapon, or from other gear)
    function speed(s, p, over) {
      const c = counted(s, over), gear = over && over.gear !== undefined ? over.gear : s.gear;
      const inc = s.cls === "bar" ? lv(D.sp.inc, s.inc) : 0;
      const map = p.merc ? 0 : s.map || 0;  // a corrupted map's IAS for players: a mercenary gets neither its players' stats nor its monsters' (traced 2026-11-27)
      const ias = Math.max(-119, c.ias + gear + inc + map), e = eias(ias);  // no setup goes below -119 (the boxes)
      let skill = 0;
      const parts = [];
      const add = (v, what) => { if (v) { skill += v; parts.push([what, v]); } };
      if (p.fx) {  // Whirlwind, Blade Dance: their sequence plays a step a game frame, whatever the speed, Frenzy or slows
        // (traced 2026-11-18: nothing writes a sequence's own speed for them; until then the page drew the spin at the
        // other animation rate, with Frenzy's charges and the slows)
        return {wsm: 0, which: "", weaponIAS: c.ias, gear, inc, map, ias, eias: e, skill: 0, parts: [], sq: false, raw: 100, speed: 100, capped: false, hi: 175, fx: true};
      }
      add(lv(D.sp.fana, s.fana), "Fanaticism");
      if (!p.merc) {
        // Frenzy's speed comes with its charges: a fifth of it per charge (up to 5), rounded down
        if (s.cls === "bar") add(tdiv(lv(D.sp.frenzy, s.frenzy) * Math.max(0, Math.min(5, s.fst === undefined ? 5 : s.fst)), 5), "Frenzy");
        const bos = Math.max(s.hustle ? D.sp.hustle : 0, s.cls === "ass" ? lv(D.sp.bos, s.bos) : 0);
        add(bos, "Burst of Speed");
        if (p.form === "wolf") add(lv(D.sp.wolf, s.ww), "Werewolf");
      } else if (s.hustle) add(D.sp.hustle, "Burst of Speed");  // a mercenary wearing Hustle armor gets it too (traced 2026-11-18)
      slowed(s, false, add);
      add(s.other || 0, "Other speed");
      if (p.sk && p.sk.ar) add(p.sk.ar, p.sk.n);
      let raw = 100 + skill - c.wsm + e;
      const sq = !!p.seq && p.charge === undefined && !p.merc;  // a monster's sequence isn't slower
      if (sq) raw -= 30;
      if (p.charge !== undefined) raw += p.charge;
      const hi = p.charge !== undefined ? 256 : 175;
      const v = Math.max(15, Math.min(hi, raw));
      return {wsm: c.wsm, which: c.which, weaponIAS: c.ias, gear, inc, map, ias, eias: e, skill, parts, sq, raw, speed: v, capped: raw >= hi, hi};
    }
    const rateOf = (base, sp) => Math.max(0, Math.min(32767, tdiv(base * sp, 100)));
    const held = (frames, start, rate) => (rate > 0 ? cdiv((frames - start) * 256, rate) - 1 : Infinity);
    // held, a swing that runs at `rate` and at `rate2` from game frame `from` on (Feral Rage once it hits): each frame
    // moves it on by the rate then, and it ends on the first frame where one more step would reach its end (held's
    // look-ahead, by the rate of that frame)
    function sped(frames, start, rate, rate2, from) {
      if (rate <= 0) return Infinity;
      const end = (frames - start) * 256;
      for (let j = 1, pos = 0; ; j++) {
        const r = j < from ? rate : rate2;
        pos += r;
        if (pos + r >= end) return j;
      }
    }
    // the connection a Feral Rage hit's speed-up waits on: 0 single player, 1 online with about 40 ms ping, 2 about
    // 80 ms (each 40 ms or so makes it a game frame later)
    const pingOf = s => Math.max(0, Math.min(2, Math.trunc(Number(s.ping) || 0)));
    // A rollback attack held, frame by frame (the preview's timeline loop and the held end test; at one rate it gives
    // rollback()'s swing lengths exactly), its rate going up to rate2 from frame `from` on: the swing lengths, each
    // hit on its swing's last frame, the last swing running on to the end
    function rollbackSped(hits, action, total, start, rate, rate2, from, pct) {
      if (rate <= 0) return null;
      const act = action * 256, end = total * 256, at = [];
      let pos = start * 256, left = hits, more = false;
      if (left > 0 && pos >= act) { left--; at.push(0); more = left > 0; }
      for (let j = 1; j < 5000; j++) {
        const r = j < from ? rate : rate2;
        pos = more ? tdiv((pos >> 8) * (100 - pct), 100) * 256 + r : pos + r;
        if (left === 0 && pos + r >= end) {
          const out = at.map((h, i) => h - (i ? at[i - 1] : -1));
          out[out.length - 1] += j - 1 - at[at.length - 1];
          return out;
        }
        const hit = left > 0 && pos >= act;
        if (hit) { left--; at.push(j); }
        more = hit && left > 0;
      }
      return null;
    }
    // the game's own copy of an attack ends (its END) after the steps whose position stays short of the end, plus 1;
    // each follow-up swing starts it again from where it went back to (PD2's restart: END at now + n + 1)
    function serverEnd(hits, action, total, start, rate, pct) {
      const end = total * 256;
      const steps = pos0 => { let n = 0; for (let pos = pos0 + rate; pos < end; pos += rate) n++; return Math.max(n, 1) + 1; };
      if (rate <= 0) return Infinity;
      if (hits < 2) return steps(start * 256);
      const g = serverHits(hits, action, total, start, rate, pct), r = g.length === hits ? hits - 1 : g.length;
      if (!r) return steps(start * 256);
      let began = 0, back = start;
      for (let i = 0; i < r; i++) { back = tdiv((g[i] - began) * (100 - pct), 100); began = g[i] - back; }
      return g[r - 1] + steps(back * 256);
    }
    // the swing lengths of an attack that rolls back after each hit
    function rollback(hits, action, total, start, rate, pct) {
      const af = new Array(hits).fill(0), out = new Array(hits).fill(0);
      let base = 0, next = 0;
      af[0] = start * 256 + cdiv((action - start) * 256, rate) * rate;
      for (let i = 1; i < hits; i++) {
        base = tdiv((af[i - 1] >> 8) * (100 - pct), 100);
        next = base * 256 + rate;
        af[i] = base * 256 + cdiv((action - base) * 256, rate) * rate;
        out[i] = 1;
        while (next < af[i]) { next += rate; out[i] += 1; }
      }
      af[hits - 1] = base * 256 + cdiv((total - base) * 256, rate) * rate - rate * 2;
      while (next < af[hits - 1]) { next += rate; out[hits - 1] += 1; }
      out[0] = cdiv(af[0] - start * 256, rate) + 1;
      return out;
    }
    // The hits the game itself makes of an attack that rolls back part of the way (Strafe, Fend; traced 2026-11-18): after
    // each hit it goes back by the game frames the swing has run x (100 - pct)%, not by the animation's frame, and looks
    // for the hit frame from one frame before there. The game frames of its hits from the attack's start; a hit it can't
    // reach before the swing's end is never made. Held, a hit after the next attack starts is lost (the next attack
    // clears it); one on that very frame lands (the request is handled after that frame's hits).
    function serverHits(hits, action, total, start, rate, pct) {
      const end = total * 256, out = [];
      const reach = (from, lo, pos0) => {
        for (let k = 1; ; k++) {
          const pos = pos0 + k * rate;
          if (pos >= end) return -1;
          if (lo <= action && action <= pos >> 8) return from + k;
          lo = Math.max(lo, (pos >> 8) + 1);
        }
      };
      let g = reach(0, start, start * 256), began = 0;
      while (g >= 0) {
        out.push(g);
        if (out.length >= hits) break;
        const back = tdiv((g - began) * (100 - pct), 100);
        began = g - back;
        g = reach(g, back - 1, back * 256);
      }
      return out;
    }
    // the frames of every part of the attack at a speed
    function timing(p, sp, over) {
      const t = {parts: []};
      if (p.merc) return mercTiming(p, sp, t);
      if (p.seq) {
        if (p.fixed) {
          // The game runs the skill's hit check every frame (each check puts the spin back at step 3, whose own event
          // comes the next frame), and its timer lets a hit through Param3 frames after the last one. The rate only
          // sets how fast the spin is drawn.
          const rate = rateOf(256, sp.speed);
          Object.assign(t, {base: 256, rate, len: p.seq.frames});
          t.parts.push({label: "Each hit", frames: p.fixed, hits: p.fixedHits, fixed: true});
          return t;
        }
        if (p.charge !== undefined) {
          // Charge's strike: steps 8-14 of its sequence at a rate the game sets when the charge connects (speed, no
          // base speed, at most 256), the hit at step 11
          const rate = Math.max(1, Math.min(256, sp.speed));
          Object.assign(t, {base: 100, rate, len: 7, hitAt: cdiv(768, rate) - 1});
          t.parts.push({label: "The charge's strike", frames: cdiv(1792, rate), hits: 1});
          return t;
        }
        const base = 256, rate = rateOf(base, sp.speed), len = p.seq.frames;
        t.base = base; t.rate = rate; t.len = len;
        if (p.channel) {
          // held: a loop of steps 0 to `at`, ceil(at x 256 / rate) + 2 frames as counted in game (the author, 2026-11-18:
          // 69 blades in 20 s at speed 70, a loop of 7; the code's order gives + 1 as the least it can be), the timer
          // letting a hit through on the first loop at least `timer` frames after the last one (counted: about every
          // timer + 1 frames once the loop is that short, 95 blades in 20 s at speed 156)
          const at = p.channel.at, loop = cdiv(at * 256, rate) + 2, every = p.channel.timer ? Math.max(loop, p.channel.timer + 1) : loop;
          Object.assign(t, {loop, first: Math.floor(at * 256 / rate) + 1, len: at});
          t.parts.push({label: `Each ${p.sk.n === "Blade Fury" ? "blade" : "hit"}, held`, frames: every, hits: 1, channel: true});
          return t;
        }
        t.parts.push({label: "One " + p.sk.n, frames: held(len, 0, rate), hits: p.seq.hits});
        return t;
      }
      const fb = p.formBase && over && over.wi !== undefined ? formBase(p.s, p, over) : p.formBase;
      p.anims.forEach((a, i) => {
        const base = fb ? fb.base : a.speed, rate = rateOf(base, sp.speed);
        const part = {label: p.anims.length > 1 ? `Attack ${i + 1}` : p.sk ? p.sk.n : a.mode === "A2" ? "Attack 2" : "Attack", anim: a, base, rate,
                      frames: held(a.frames, a.start, rate), hits: 1};
        if (fb) {
          // in a form the game's own side runs the attack at the base from its own length, and makes its hit by that
          part.srate = rateOf(fb.full, sp.speed);
          if (fb.at === "hit" && i === 0 && part.srate > rate) {
            // Feral Rage: the game makes its hit d frames in, sends its state again, and your character works the
            // speed out again on the frame that arrives (single player: frame d; online about a frame later per 40 ms
            // of ping): the rest of the swing at the faster rate. A miss sends nothing.
            const h = a.hits.length ? a.hits[0] : a.frames - 1, d = Math.max(1, cdiv((h - a.start) * 256, part.srate));
            const from = d + pingOf(p.s);
            Object.assign(part, {miss: part.frames, hitAt: d, from, rate2: part.srate, base2: fb.full,
                                 frames: sped(a.frames, a.start, rate, part.srate, from)});
          }
        }
        if (p.rollback && i === 0) {
          part.swings = rollback(p.rollback.hits, p.rollback.action, a.frames, a.start, rate, p.rollback.pct);
          part.frames = part.swings.reduce((x, y) => x + y, 0);
          part.hits = p.rollback.hits;
          if (fb && fb.at === "end" && part.srate > rate) {
            // Fury as a werewolf: the game runs its own Fury at its rate and finishes first; standing again ends the
            // skill's temporary state, and your character works its speed out again when told (single player on the
            // game's finishing frame, online about a frame later per 40 ms of ping): the rest at the faster rate
            const endAt = serverEnd(p.rollback.hits, p.rollback.action, a.frames, a.start, part.srate, p.rollback.pct);
            const from = endAt + pingOf(p.s);
            const sw = rollbackSped(p.rollback.hits, p.rollback.action, a.frames, a.start, rate, part.srate, from, p.rollback.pct);
            if (sw) Object.assign(part, {slow: part.frames, slowSwings: part.swings, endAt, from, rate2: part.srate, base2: fb.full,
                                         swings: sw, frames: sw.reduce((x, y) => x + y, 0)});
          }
          if (p.rollback.pct < 100) {  // Zeal, Fury, Dragon Talon go all the way back on both sides: every hit lands
            part.server = serverHits(p.rollback.hits, p.rollback.action, a.frames, a.start, rate, p.rollback.pct);
            part.landed = part.server.filter(g => g <= part.frames).length;
            part.tie = part.server.includes(part.frames);
          }
        }
        t.parts.push(part);
      });
      t.base = t.parts[0].base; t.rate = t.parts[0].rate; t.len = p.anims[0].frames;
      if (p.a1 && p.anims[0].mode === "A2") {  // against a flying monster: attack 2 lasts, attack 1's hit frame hits
        const q = t.parts[0], h = p.a1.hits.length ? p.a1.hits[0] : p.a1.frames - 1;
        q.lost = q.frames < cdiv((h - p.a1.start) * 256, rateOf(fb ? fb.base : p.a1.speed, sp.speed));
      }
      if (t.parts.length === 2) {
        // A held normal attack lasts as long as the attack the game draws, attack 1 or attack 2, half the time each.
        // The hit always comes at attack 1's hit frame: an attack 2 that ends before it loses that attack's hit.
        const [a1, a2] = t.parts, h = a1.anim.hits.length ? a1.anim.hits[0] : a1.anim.frames - 1;
        const hitAt = cdiv((h - a1.anim.start) * 256, a1.rate);
        a2.lost = a2.frames < hitAt;
        t.avg = {frames: (a1.frames + a2.frames) / 2, hits: (1 + (a2.lost ? 0 : 1)) / 2};
      }
      return t;
    }
    // a mercenary: its attack ends when its animation does, and its AI picks the next one the frame after (a
    // sequence: two frames after)
    function mercTiming(p, sp, t) {
      if (p.fixed) {  // the Act 5 mercenary's Whirlwind: a hit every p.fixed frames while it spins (planMerc)
        Object.assign(t, {base: 256, rate: 256, len: p.seq.frames, first: p.mfirst});
        t.parts.push({label: "Each hit", frames: p.fixed, hits: 1, fixed: true});
        return t;
      }
      if (p.rollback) {
        // the Act 1 Rogue's Strafe: the game alone paces it, arrow by arrow (mercRollback); each arrow ends its length,
        // the last length runs on to the animation's end and the frame its AI acts
        const a = p.anims[0], rate = rateOf(a.speed, sp.speed), m = mercRollback(p.rollback.hits, p.rollback.action, a.frames, rate, p.rollback.pct);
        const cut = m.hits.slice(0, -1), swings = cut.map((g, i) => g - (i ? cut[i - 1] : 0)).concat(m.next - (cut.length ? cut[cut.length - 1] : 0));
        Object.assign(t, {base: a.speed, rate, len: a.frames});
        t.parts.push({label: p.sk.n, anim: a, base: a.speed, rate, frames: m.next, hits: m.hits.length, swings, arrows: m.hits, draw: m.draw});
        return t;
      }
      if (p.seq) {
        const rate = rateOf(256, sp.speed), len = p.seq.frames;
        Object.assign(t, {base: 256, rate, len});
        t.parts.push({label: "One " + p.sk.n, frames: cdiv(len * 256, rate) + 2, hits: p.seq.hits, anim: null});
        return t;
      }
      const a = p.anims[0], rate = rateOf(a.speed, sp.speed);
      Object.assign(t, {base: a.speed, rate, len: a.frames});
      t.parts.push({label: p.sk ? p.sk.n : "Attack", anim: a, base: a.speed, rate, frames: Math.max(2, cdiv(a.frames * 256, rate)) + 1,
                    hits: Math.max(1, a.hits.length)});
      return t;
    }
    // A mercenary's Strafe (traced 2026-11-27, the full audit's DA-01): the game alone paces it, from the animation's
    // frame 0 (no start frame), scheduling a swing frame by frame: its arrow when the animation reaches the arrow's
    // frame, then back by (100 - pct)% of the game frames the swing has run (as the game makes a player's Strafe:
    // serverHits); the last swing runs on to the animation's end (at least 2 frames), and the AI acts the frame after.
    // {hits: each arrow's frame, end, next: the frame of its next action, draw: the animation frame each frame shows}
    function mercRollback(n, action, frames, rate, pct) {
      const L = frames * 256, draw = [];
      const swing = (G, lo, base) => {
        let k = 0, hit = -1;
        const at = [];
        for (let pos = base + rate; pos < L; pos += rate) {
          k++; at.push(pos >> 8);
          const hi = pos >> 8;
          if (hit < 0 && lo <= action && action <= hi) hit = G + k;
          lo = Math.max(lo, hi + 1);
        }
        return {hit, end: k ? G + k + 1 : G + 2, at};
      };
      const hits = [];
      let S = 0, G = 0, sw = swing(0, 0, 0);
      while (sw.hit >= 0) {
        hits.push(sw.hit);
        if (hits.length >= n) break;
        draw.push(...sw.at.slice(0, sw.hit - G));
        const d = tdiv((sw.hit - S) * (100 - pct), 100);
        S = sw.hit - d; G = sw.hit;
        sw = swing(sw.hit, d - 1, d * 256);
      }
      draw.push(...sw.at);
      while (draw.length < sw.end + 1) draw.push(frames - 1);
      return {hits, end: sw.end, next: sw.end + 1, draw};
    }
    function evaluate(s, over) {
      const p = plan(s);
      if (p.why) return {p, why: p.why};
      const sp = speed(s, p, over), t = timing(p, sp, over);
      if (p.cd) cooled(t, p.cd, p.merc ? 0 : pingOf(s));
      return {p, sp, t};
    }
    // A skill with a cooldown, held (traced 2026-11-20): the game starts the cooldown when the skill does what it does
    // (the throw's release, the strike), d game frames after the attack starts, as it schedules a hit:
    // max(1, ceil((event - start) x 256 / rate)); it lasts cd frames, and only when it ends does the game tell your
    // client, which starts the next attack at once while the button is held (PD2's own cooldowns, one per skill). So
    // an attack lasts max(its frames, d + cd): IAS still helps under a cooldown, by bringing the release sooner. Per
    // part: cd, that cycle; release, d; a part that is over sooner keeps its own frames as `own`, stands for `wait`
    // frames and lasts the cycle. t.cd: the first part's cycle. Single player that is exact (the audit of 2026-11-26:
    // the game's word arrives before your next frame, and your request is handled before its next); online the word
    // and your next request each take half the round trip: ping, about a frame per 40 ms, adds to each cycle.
    function cooled(t, cd, ping) {
      t.parts.forEach(q => {
        const a = q.anim;
        if (!a || !q.rate) return;
        const h = a.hits.length ? a.hits[0] : a.frames - 1, d = Math.max(1, cdiv((h - a.start) * 256, q.rate));
        Object.assign(q, {cd: d + cd + (ping || 0), release: d, ping: ping || 0});
        if (q.frames < q.cd) Object.assign(q, {own: q.frames, wait: q.cd - q.frames, frames: q.cd});
      });
      t.cd = t.parts[0].cd;
    }
    // breakpoints over IAS from other gear (the weapon's IAS as set): one row per change in frames, {rows: [{gear, r}],
    // you, spare, r0}. fromNone: in human form (and for a mercenary) all IAS adds up, so the rows start from no IAS at
    // all and a row the weapon alone gets past has gear below 0; in a form the weapon's IAS also sets the base speed,
    // so the rows start at no IAS on other gear either way. spare: the IAS on other gear you could do without and keep
    // your frames (from the weapon too, where it goes below 0).
    // a row per frame count, and per count of hits that land (Fend with a javelin: 14 frames lose a hit at speed 172-174)
    const frameKey = r => r.t.parts.map(x => (x.swings ? x.swings.join("/") + (x.landed < x.hits ? "~" + x.landed : "") : x.frames)).join(",");
    function breakpoints(s, fromNone) {
      const r0 = evaluate(s);
      if (r0.why || (r0.p.seq && r0.p.fixed) || r0.p.fx) return {rows: [], you: 0, spare: 0, r0};
      const rows = [], key = frameKey;
      const own = r0.sp.weaponIAS + r0.sp.inc + (r0.sp.map || 0);  // the IAS that isn't other gear
      const all = !!fromNone && !r0.p.formBase;
      let last = null;
      for (let e = all ? Math.min(0, eias(own)) : eias(own); e < 120; e++) {  // a map can take the total below 0
        const gear = all ? needIAS(e) - own : Math.max(0, needIAS(e) - own);
        const r = evaluate(s, {gear}), k = key(r);
        if (k !== last) { rows.push({gear, r}); last = k; }
        if (r.sp.raw >= r.sp.hi) break;
      }
      let you = 0;  // the setup's own row: the last one its gear reaches
      rows.forEach((row, i) => { if (row.gear <= s.gear) you = i; });
      return {rows, you, spare: rows.length ? s.gear - rows[you].gear : 0, r0};
    }
    // in a form, breakpoints over IAS on the weapon (other gear as set): it also sets the form's base speed, so it has
    // breakpoints of its own and keeps counting once speed is at its cap. One row per change in frames, from no IAS on
    // the weapon up to the most the base can carry (its m) or the setup's own if more, then the first row past that; a
    // row above what the base can carry is `past`. {rows: [{wi, r, past}], you, spare, carry, r0}; null in human form,
    // for a mercenary or with no weapon (the weapon's IAS sets no base speed there).
    function weaponBreakpoints(s) {
      const r0 = evaluate(s), w = BASE[s.w];
      if (r0.why || !r0.p.formBase || !w) return null;
      const carry = w.m || 0, upto = Math.max(carry, s.wi), rows = [];
      let last = null;
      for (let wi = 0; wi <= upto + 300; wi++) {
        const r = evaluate(s, {wi}), k = frameKey(r);
        if (k === last) continue;
        last = k;
        rows.push({wi, r, past: wi > carry});
        if (wi > upto) break;
      }
      let you = 0;
      rows.forEach((row, i) => { if (row.wi <= s.wi) you = i; });
      return {rows, you, spare: s.wi - rows[you].wi, carry, r0};
    }
    // frames over weapon IAS (rows) and other gear's IAS (columns)
    function grid(s, ws, gs) {
      return ws.map(wi => gs.map(g => {
        const r = evaluate(s, {wi, gear: g});
        const p = r.why ? null : r.t.parts[0];
        return r.why ? null : {f: r.t.avg ? r.t.avg.frames : p.frames, sp: r.sp, capped: r.sp.raw >= r.sp.hi,
                               lost: p.landed !== undefined ? p.hits - p.landed : 0, cd: !!p.wait || (!!r.t.cd && p.frames === r.t.cd)};
      }));
    }
    // the fastest held normal attacks of a class in a form (no skill speed): every setup's own fastest frame count,
    // the two fastest of those, and what each setup needs for it (in a form the weapon's own IAS, up to what
    // wmaxOf(base) says the weapon can carry, and the rest from other gear: the least in all); keep(base), if given,
    // picks the bases to try (keep(null): no weapon)
    function fastest(cls, form, wmaxOf, keep) {
      if (MERC[cls]) return [];  // the classes' own normal attacks only
      const groups = new Map();
      const bases = D.b.filter(b => canHold(cls, b.c) && (!keep || keep(b)));
      const setups = !keep || keep(null) ? [{w: "", oh: "none"}] : [];
      bases.forEach(b => {
        setups.push({w: b.c, oh: "none"});
        if (cls === "bar" && (b.f & 2) && (b.f & 1)) setups.push({w: b.c, oh: "shield"});
      });
      if (dualClass(cls) && form === "human") {
        const firsts = bases.filter(b => canSecond(cls, b));
        const byKey = new Map();  // one second weapon per (weapon class, WSM): the pair counts its faster weapon
        firsts.forEach(b => { const k = b.wc + "|" + b.w; if (!byKey.has(k)) byKey.set(k, b); });
        firsts.forEach(b => byKey.forEach(b2 => setups.push({w: b.c, oh: "weapon", w2: b2.c})));
      }
      const empty = {cls, form, atk: 0, lvl: 1, tg: 1, wi: 0, wi2: 0, gear: 0, fana: 0, frenzy: 0, inc: 0, bos: 0, hustle: false, ww: 0, other: 0};
      setups.forEach(su => {
        const s = Object.assign({}, empty, su), p = plan(s);
        if (p.why || !p.anims) return;
        const a = p.anims[0], w = BASE[s.w], two = dual(s);
        const wsm = two ? Math.min(w.w, BASE[s.w2].w) : w ? w.w : 0;  // two weapons at no IAS: the faster one counts
        const cap = form !== "human" && w && wmaxOf ? wmaxOf(s.w) : 0;
        // a form: what decides the frames is the class's own attack with the weapon, its WSM and the weapon's most IAS
        const key = form === "human" ? [a.code, a.start, wsm].join("|") : [p.formBase.weaponTime || "-", wsm, cap].join("|");
        if (!groups.has(key)) groups.set(key, {anim: a, wsm, s, p, cap, names: new Set(), dual: two, weaponTime: p.formBase ? p.formBase.weaponTime : ""});
        const g = groups.get(key);
        g.names.add(two ? `${w.n} + ${BASE[s.w2].n}` : w ? (su.oh === "shield" ? `${w.n} with a shield` : w.n) : "No weapon");
      });
      // each group's way to each frame count it reaches: human, the least IAS; in a form the least IAS on the weapon
      // (the scarce part), then the least on other gear
      const better = (x, y) => !y || x.wi < y.wi || (x.wi === y.wi && x.other < y.other);
      groups.forEach(g => {
        const a = g.anim, ways = new Map();
        const keep = w => { if (better(w, ways.get(w.frames))) ways.set(w.frames, w); };
        if (form === "human") {
          for (let e = 0; e < 120; e++) {
            const v = Math.max(15, Math.min(175, 100 - g.wsm + e));
            keep({frames: held(a.frames, a.start, rateOf(a.speed, v)), wi: 0, other: needIAS(e), speed: v});
            if (100 - g.wsm + e >= 175) break;
          }
        } else {
          for (let wi = 0; wi <= g.cap; wi++) {
            const base = formBase(Object.assign({}, g.s, {wi}), g.p).base;
            for (let e = eias(wi); e < 120; e++) {
              const v = Math.max(15, Math.min(175, 100 - g.wsm + e));
              keep({frames: held(a.frames, 0, rateOf(base, v)), wi, other: Math.max(0, needIAS(e) - wi), speed: v});
              if (100 - g.wsm + e >= 175) break;
            }
          }
        }
        g.ways = ways;
        g.min = Math.min(...ways.keys());
      });
      // the two fastest frame counts some setup can't get past, and every setup that gets to each (or faster)
      const all = [...groups.values()].filter(g => g.ways.size);
      const counts = [...new Set(all.map(g => g.min))].sort((a, b) => a - b).slice(0, 2);
      return counts.map(f => ({frames: f, rows: all.filter(g => g.min <= f).map(g => {
        let w = null;
        g.ways.forEach(x => { if (x.frames <= f && better(x, w)) w = x; });
        return Object.assign({ias: w.wi + w.other, g}, w);
      }).sort((a, b) => a.ias - b.ias || a.wi - b.wi)}));
    }
    return {D, A, CLS, BASE, SKILL, MERC, TGT, eias, needIAS, canHold, canSecond, twoHanded, dualClass, dual, humanWC, counted, plan,
            speed, timing, evaluate, breakpoints, weaponBreakpoints, grid, fastest, rollback, rollbackSped, serverHits, serverEnd, mercRollback, held, sped, pingOf, rateOf, usable};
  })(IAS_DATA);
  /* ias-engine:end */

  if (!document.querySelector(".ias-map #ia-cls")) return;  // the self-test page loads the engine alone
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const D = IAS_DATA, E = IAS;
  const STORE = "erazure-ias-calculator";
  const KIND_NAME = Object.fromEntries(D.kinds);
  const FORM_NAME = {human: "Human", wolf: "Werewolf", bear: "Werebear"};
  const MODE_NAME = {A1: "attack 1", A2: "attack 2", S1: "special attack 1", S2: "trap / sentry", S3: "special attack 3", S4: "special attack 4",
                     TH: "throw", KK: "kick", SQ: "sequence"};
  const WC_NAME = {hth: "no weapon", "1hs": "one-handed swing", "1ht": "one-handed thrust", "2hs": "two-handed swing", "2ht": "two-handed thrust",
                   stf: "staff", bow: "bow", xbw: "crossbow", ht1: "one claw", ht2: "two claws", "1ss": "two weapons, swing + swing",
                   "1js": "two weapons, swing + thrust", "1jt": "two weapons, thrust + thrust", "1st": "two weapons, thrust + swing"};
  const fmt = n => (n === Infinity ? "never" : String(n));
  const aps = f => (f === Infinity || f <= 0 ? "0" : (25 / f).toFixed(2));
  // a list in words, with the Oxford comma from three on: "a and b", "a, b, and c" (the additions audit, SW-02)
  const listOf = (xs, word = "and") => (xs.length < 3 ? xs.join(` ${word} `) : `${xs.slice(0, -1).join(", ")}, ${word} ${xs[xs.length - 1]}`);

  // ---------------------------------------------------------------- the setup
  const DEFAULT = {tab: "calc", cls: "bar", form: "human", atk: 0, lvl: 20, tg: 5, w: "7gd", wi: 0, oh: "none", w2: "", wi2: 0, gear: 20,
                   fana: 0, frenzy: 0, fst: 5, inc: 0, bos: 0, hustle: false, ww: 1, map: 0, gw: 0, gws: 0, gg: 0, ggs: 0,
                   mon: "zombie", chill: false, decrep: 0, hfreeze: 0, cdr: "", ping: 0};
  const KEYS = {cls: "c", form: "f", atk: "a", lvl: "l", tg: "t", w: "w", wi: "wi", oh: "o", w2: "w2", wi2: "wj", gear: "g", fana: "fa",
                frenzy: "fr", fst: "fs", inc: "in", bos: "bs", hustle: "hu", ww: "ww", map: "mp", gw: "gw", gws: "gws", gg: "gg",
                ggs: "ggs", mon: "mo", chill: "ch", decrep: "dc", hfreeze: "hf", cdr: "cr", ping: "pg"};
  let S = Object.assign({}, DEFAULT);
  // a % escape a chat app cut in two (…&cr=Alma%2) is read as it stands (the full audit of 2026-11-27, CO-03: it
  // stopped the page)
  const unescape1 = t => { try { return decodeURIComponent(t); } catch (e) { return t; } };
  function fromHashText(h) {
    const out = {};
    h.split("&").forEach(kv => {
      const [k, v] = kv.split("=");
      if (k === "lk" && v !== undefined) { const lk = lkRead(v); if (lk) out.lk = lk; return; }
      const key = Object.keys(KEYS).find(x => KEYS[x] === k);
      if (!key || v === undefined) return;
      const d = DEFAULT[key];
      out[key] = typeof d === "number" ? Number(v) || 0 : typeof d === "boolean" ? v === "1" : unescape1(v);
    });
    return out;
  }
  // a setup as the page's own fields can hold it (CO-03): a form and an other hand the page has, each number in its
  // box's range, the frame grid's steps and the connection among their lists' own (f=Wolf stopped the redraw, wi=99999
  // showed until the next edit, a grid step of -5 never ended)
  function tidySetup() {
    if (!FORM_NAME[S.form]) S.form = DEFAULT.form;
    if (!["none", "shield", "weapon"].includes(S.oh)) S.oh = DEFAULT.oh;
    S.atk = Math.trunc(Number(S.atk)) || 0;
    NUMBERS.forEach(k => { S[k] = num(S[k], Number(el[k].min), Number(el[k].max)); });
    ["gw", "gws", "gg", "ggs", "ping"].forEach(k => { if (![...el[k].options].some(o => Number(o.value) === S[k])) S[k] = DEFAULT[k]; });
    ["hustle", "chill"].forEach(k => { S[k] = S[k] === true; });
    const lk = lkClean(S.lk);
    if (lk) S.lk = lk; else delete S.lk;
  }
  /* a character's gear as the preview draws it (S.lk, from the PD2 armory; the drawing's notes are at gearOf): each
     slot's {c, n, g, d, e} made safe; in a link its JSON in base64url (lk=) */
  function lkClean(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return null;
    const out = {};
    ["h", "a", "s", "w", "o"].forEach(k => {
      const it = v[k];
      if (!it || typeof it !== "object" || typeof it.c !== "string" || !/^[a-z0-9]{2,4}$/i.test(it.c)) return;
      const o = {c: it.c};
      if (typeof it.n === "string" && it.n) o.n = it.n.slice(0, 60);
      if (typeof it.g === "string" && /^[a-z0-9]{2,4}$/i.test(it.g)) o.g = it.g;
      if (+it.d > 0) o.d = Math.min(31, Math.round(+it.d));
      if (it.e) o.e = 1;
      out[k] = o;
    });
    return Object.keys(out).length ? out : null;
  }
  const lkText = v => btoa(unescape(encodeURIComponent(JSON.stringify(v)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  function lkRead(t) {
    try { return lkClean(JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g, "+").replace(/_/g, "/")))))); } catch (e) { return null; }
  }
  function hashText() {
    return Object.keys(KEYS).filter(k => S[k] !== DEFAULT[k]).map(k => `${KEYS[k]}=${typeof S[k] === "boolean" ? (S[k] ? 1 : 0) : encodeURIComponent(S[k])}`)
      .concat(S.lk ? ["lk=" + lkText(S.lk)] : []).join("&");
  }
  /* A setup that comes by link (another calculator's, or a shared one) is shown with where it came from, and the setup
     this browser kept stays there for Back to my setup until the next change, as Fastest Frames' openSetup keeps yours
     for Undo (the additions audit, CA-09, 2026-11-23: a link wrote over the kept setup, with no way back). The other
     calculators' links name themselves (from=); Ohm vs Jewel's (a weapon and its IAS) and Run Speed's (a class) bring
     part of a setup, put on the visitor's own while it is of that class (CA-05: a Suwayyah opened on a Barbarian). */
  const FROM = {dmg: "the Damage Calculator", ohm: "Ohm vs Jewel Comparison", run: "the Run Speed Visualizer"};
  const PART = {ohm: true, run: true};
  let ARRIVED = null;  // {from, got, kept} as read; then {text, before, after} while the setup is the link's, unchanged
  const keyOf = o => JSON.stringify(Object.assign({}, DEFAULT, o, {tab: ""}));
  function load() {
    const h = unescape1(location.hash.slice(1));
    const m = h.match(/^tab-(calc|fast|how|ref)(?:&(.*))?$/);
    const kept = stored();
    if (kept) delete kept.other;
    ARRIVED = null;
    if (m && m[2]) {
      const got = fromHashText(m[2]), from = (/(?:^|&)from=(\w+)/.exec(m[2]) || [])[1] || "";
      const own = PART[from] && kept && (!got.cls || got.cls === kept.cls) ? kept : {};
      S = Object.assign({}, DEFAULT, own, got);
      ARRIVED = {from: FROM[from] ? from : "", got, kept};
    } else S = Object.assign({}, DEFAULT, kept || {});
    S.tab = m ? m[1] : DEFAULT.tab;
    if (!E.CLS[S.cls] && !E.MERC[S.cls]) S.cls = DEFAULT.cls;
    if (!E.TGT[S.mon]) S.mon = DEFAULT.mon;
    delete S.other;  // the old Other speed field (until 2026-11-15): its slows are listed now
    tidySetup();
  }
  // a setup in a few words: "Frenzy Barbarian with a Phase Blade and a Colossus Blade"
  function setupWords(s) {
    const merc = E.MERC[s.cls], sk = s.atk && !merc ? E.SKILL[s.atk] : null, w = E.BASE[s.w], w2 = s.oh === "weapon" ? E.BASE[s.w2] : null;
    const matk = merc ? (merc.atk.find(a => a.id === s.atk) || null) : null;
    const who = merc ? `the ${merc.n}${matk ? "’s " + matk.n : ""}` :
      `${sk ? sk.n + " " : ""}${E.CLS[s.cls].name}${s.form === "wolf" ? " as a werewolf" : s.form === "bear" ? " as a werebear" : ""}`;
    return who + (w ? ` with ${article(w.n)}${w2 ? (w2.c === w.c ? " in each hand" : ` and ${article(w2.n)}`) : ""}` : " with no weapon");
  }
  // after load: where the setup came from, unless it is the visitor's own already
  function arrive() {
    const a = ARRIVED;
    if (!a) return;
    syncForm();  // the setup as the page reads it (a weapon the class can't hold dropped), before its key is taken
    const after = setupKey(), mine = a.kept ? keyOf(a.kept) : null;
    ARRIVED = null;
    if (mine === after || (!a.from && !mine)) return;
    let what = setupWords(S);
    if (a.from === "ohm") {
      const w = E.BASE[a.got.w];
      const ownCls = a.kept && (!a.got.cls || a.got.cls === a.kept.cls);
      what = `${w ? w.n : "the weapon"} with ${numTxt(+a.got.wi || 0)}% IAS on the weapon` +
        (ownCls ? ", in your own setup" : a.got.cls && E.CLS[S.cls] ? `, for ${article(E.CLS[S.cls].name)}` : "");
    } else if (a.from === "run") what = `setup A’s class, ${E.CLS[S.cls] ? E.CLS[S.cls].name : S.cls}`;
    ARRIVED = {text: `Opened from ${a.from ? FROM[a.from] : "a link"}: ${what}.`, before: mine ? JSON.parse(mine) : null, after};
  }
  function stored() { try { return JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { return null; } }
  function save() {
    // a setup from a link isn't kept in this browser until you change it: your own stays there (CA-09)
    if (!ARRIVED) try { const o = Object.assign({}, S); delete o.tab; localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) { /* private mode */ }
    const q = hashText();
    try { history.replaceState(null, "", "#tab-" + S.tab + (q ? "&" + q : "")); } catch (e) { /* file: */ }
  }

  // ---------------------------------------------------------------- the form
  const el = {};
  ["cls", "atk", "mon", "lvl", "tg", "kind", "base", "wi", "kind2", "base2", "wi2", "gear", "fana", "frenzy", "fst", "inc", "bos", "ww", "map", "hustle",
   "gw", "gws", "gg", "ggs", "chill", "decrep", "hfreeze", "start", "cdr", "ping"].forEach(k => { el[k] = $("ia-" + k); });
  const opt = (v, t, sel) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(t)}</option>`;
  D.cls.forEach(([k, n]) => { el.cls.insertAdjacentHTML("beforeend", opt(k, n)); });
  (D.targets || []).forEach(x => el.mon.insertAdjacentHTML("beforeend", opt(x.k, x.n)));
  if (D.mercs && D.mercs.length) {
    el.cls.insertAdjacentHTML("beforeend", `<optgroup label="Mercenaries">` + D.mercs.map(m => opt(m.k, `${m.n} (Act ${m.act})`)).join("") + "</optgroup>");
  }
  [[50, 100, 150, 200, 250, 300], [5, 10, 20, 25, 50], [50, 100, 150, 200, 300, 400], [5, 10, 20, 25, 50]].forEach((vals, i) => {
    const sel = [el.gw, el.gws, el.gg, el.ggs][i];
    sel.insertAdjacentHTML("beforeend", opt(0, "Auto"));  // up to where speed reaches its cap, about 15 steps
    vals.forEach(v => sel.insertAdjacentHTML("beforeend", opt(v, v)));
  });
  // the slows: none, or what each takes off, with the monsters that cast it at that much (as Run Speed lists them)
  const signTxt = v => (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v).toLocaleString("en-US");
  // a number as text: a minus sign (not a hyphen) when it's negative, a separator from 1,000 (the type review,
  // 2026-11-20: T7, T8)
  const numTxt = v => (v < 0 ? "\u2212" : "") + Math.abs(v).toLocaleString("en-US");
  const SLOWS = (D.slow && D.slow.list) || [];
  ["decrep", "hfreeze"].forEach(k => {
    const sl = SLOWS.find(x => x.k === k);
    $("ia-" + k + "-field").hidden = !sl;
    if (sl) el[k].innerHTML = opt(0, "None") + sl.opts.map(o => opt(o.v, `${signTxt(o.v)}%: ${o.who.join(", ")}`)).join("");
  });
  $("ia-chill-text").textContent = `Chilled (${signTxt(D.slow ? D.slow.chill : -50)}%)`;
  if (D.mapias && D.mapias.length) {
    // per tier its corruptions' ranges, tiers that roll the same joined (T3 and T4)
    const per = [];
    [...new Set(D.mapias.map(x => x[0]))].sort().forEach(tn => {
      // a range a map can only keep at one value (T3 / T4's -35 to -25 is held at -20) is that value
      const r = D.mapias.filter(x => x[0] === tn).map(([, lo, hi]) => lo === hi ? signTxt(lo) : `${signTxt(lo)} to ${signTxt(hi)}`).join(" or "), last = per[per.length - 1];
      if (last && last.r === r) last.t.push(tn); else per.push({t: [tn], r});
    });
    $("ia-map-tip").textContent = `A corrupted map's attack speed for players, by its tier: ${per.map(x => "T" + x.t.join(" and T") + " " + x.r).join("; ")}. It counts as IAS, with your gear's.`;
  }
  // the map box takes only what a map can have (the IAS audit, MATH-02): its corruptions' lowest and highest
  const MAP_LO = D.mapias && D.mapias.length ? Math.min(...D.mapias.map(x => x[1])) : -20;
  const MAP_HI = D.mapias && D.mapias.length ? Math.max(...D.mapias.map(x => x[2])) : 50;
  el.map.min = MAP_LO; el.map.max = MAP_HI;
  // Hustle armor: its Burst of Speed's speed, and where its own IAS goes (the IAS audit, MATH-05)
  $("ia-hustle-tip").textContent = `Its level 6 Burst of Speed: +${D.sp.hustle} speed (a mercenary wearing it too). Hustle's own +20% IAS goes in IAS from other gear. An Assassin's own Burst of Speed replaces it (hers gives at least as much), and Hustle's comes back only when you put the armor on again or join a new game.`;
  // builds to start from, there to be changed to the player's own (the author, 2026-11-14). Since 2026-11-20 (the
  // author: "use the pd2 builds website to inform the default pre-set builds", no source named on the page) the most
  // played Season 14 attack builds of characters level 80-99, softcore and hardcore (pd2.tools' builds data, ~100-200
  // characters a build): each build's most used weapon, its median IAS on the weapon (the item's own where the build
  // names one: Doombringer and The Grandfather 0) and on other gear, the attack skill's median level with +skills (Fury's
  // own), Increased Speed's and Burst of Speed's median hard points (their fields take hard points: until 2026-11-20
  // the presets gave their levels with +skills, 7-9 and 12 / 23), and Fanaticism where most of those characters have
  // it. Left out: Smite and Dragon Claw (Dragon Claw is almost never the main attack); Cobra Strike
  // plays as Blades of Ice (the same claws). Frenzy's sample is the smallest (59 characters).
  const PRESETS = [
    ["zeal", "Zeal Paladin · Death Cleaver", {cls: "pal", atk: 106, lvl: 27, w: "7wa", wi: 40, oh: "shield", gear: 20, fana: 25}],
    ["sacrifice", "Sacrifice Paladin · Schaefer's Hammer", {cls: "pal", atk: 96, lvl: 28, w: "7wh", wi: 55, oh: "shield", gear: 20, fana: 26}],
    ["vengeance", "Vengeance Paladin · Lightsabre", {cls: "pal", atk: 111, lvl: 27, w: "7cr", wi: 20, oh: "shield", gear: 20}],
    ["frenzy", "Frenzy Barbarian · Doombringer and The Grandfather", {cls: "bar", atk: 147, lvl: 27, w: "7b7", wi: 0, oh: "weapon", w2: "7gd", wi2: 0, gear: 20, frenzy: 27, fst: 5, inc: 1}],
    ["dthrow", "Double Throw Barbarian · two Warshrikes", {cls: "bar", atk: 140, lvl: 26, w: "7bk", wi: 30, oh: "weapon", w2: "7bk", wi2: 30, gear: 30, inc: 1}],
    ["ww", "Whirlwind Barbarian · Immortal King's Stone Crusher", {cls: "bar", atk: 151, lvl: 25, w: "7m7", wi: 45, gear: 20, inc: 1}],
    ["fury", "Fury werewolf Druid · Tomb Reaver", {cls: "dru", form: "wolf", atk: 248, lvl: 31, w: "7pa", wi: 155, gear: 10, ww: 30}],
    ["rabies", "Rabies werewolf Druid · Plague Bearer", {cls: "dru", form: "wolf", atk: 238, lvl: 32, w: "9ls", wi: 30, oh: "shield", gear: 0, ww: 14}],
    ["mshot", "Multiple Shot Amazon · Windforce", {cls: "ama", atk: 12, lvl: 24, w: "6lw", wi: 40, gear: 50}],
    ["strafe", "Strafe Amazon · Demon Machine", {cls: "ama", atk: 26, lvl: 25, tg: 5, w: "6rx", wi: 0, gear: 20}],
    ["jab", "Jab Amazon · Stoneraven", {cls: "ama", atk: 10, lvl: 30, w: "amd", wi: 115, gear: 40}],
    ["lfury", "Lightning Fury Amazon · Thunderstroke", {cls: "ama", atk: 35, lvl: 41, w: "amf", wi: 35, oh: "shield", gear: 35}],
    ["boi", "Blades of Ice Assassin · Natalya's Mark", {cls: "ass", atk: 274, lvl: 28, w: "7qr", wi: 40, oh: "weapon", w2: "7xf", wi2: 0, gear: 20, bos: 5}],
    ["dtalon", "Dragon Talon Assassin · Astreon's Iron Ward", {cls: "ass", atk: 255, lvl: 24, w: "7ws", wi: 40, oh: "shield", gear: 0, bos: 20}],
    ["merc", "Act 2 Mercenary · The Reaper's Toll", {cls: "m2", atk: 10, w: "7s8", wi: 0, gear: 20}]
  ];
  // grouped by class, each shown without its class's name: four names were cut even across the field's whole width (the
  // full audit of 2026-11-27, SE-02). The option's text keeps the whole name (the link preview's subtitle reads it), its
  // label the short one the list shows.
  const BUILD_GROUPS = new Map();
  PRESETS.forEach(pr => {
    const g = E.MERC[pr[2].cls] ? "Mercenaries" : E.CLS[pr[2].cls].name;
    if (!BUILD_GROUPS.has(g)) BUILD_GROUPS.set(g, []);
    BUILD_GROUPS.get(g).push(pr);
  });
  el.start.innerHTML = opt("", "Pick a build\u2026") + [...BUILD_GROUPS].map(([g, list]) => `<optgroup label="${esc(g)}">` +
    list.map(([k, n]) => `<option value="${esc(k)}" label="${esc(n.replace(` ${g} \u00b7`, " \u00b7"))}">${esc(n)}</option>`).join("") + "</optgroup>").join("");
  // a build replaces the whole setup; Undo brings the one before back until the next change
  let START = null;  // {k, before, after}: the build picked and the setup before it, while nothing has changed since
  const setupKey = () => JSON.stringify(Object.assign({}, S, {tab: ""}));
  // the page's own example, until anything is changed (the first-time visitor audit, 2026-11-26, ST-01: the first visit
  // showed "16 frames" for a Barbarian nobody picked, and nothing said it was an example)
  const DEFAULT_KEY = JSON.stringify(Object.assign({}, DEFAULT, {tab: ""}));
  const isExample = () => setupKey() === DEFAULT_KEY;
  el.start.addEventListener("change", () => {
    const pr = PRESETS.find(x => x[0] === el.start.value);
    if (!pr) return;
    const before = Object.assign({}, S);
    S = Object.assign({}, DEFAULT, {tab: S.tab}, pr[2]);
    syncForm();  // the setup as the form reads it, before its key is taken
    START = {k: pr[0], before, after: setupKey()};
    update();
  });
  $("ia-start-undo").addEventListener("click", () => {
    if (!START) return;
    S = Object.assign({}, START.before, {tab: S.tab});
    START = null;
    update();
    el.start.focus();
  });
  // a setup that came by link: back to the one this browser kept (CA-09)
  $("ia-arrived-back").addEventListener("click", () => {
    if (!ARRIVED || !ARRIVED.before) return;
    S = Object.assign({}, DEFAULT, ARRIVED.before, {tab: S.tab});
    ARRIVED = null;
    update();
    el.cls.focus();
  });
  /* your character, shared with the site's other tools: the .ez-char box (javascripts/erazure.js; the website ideas' #11) */
  window.ezCharPage = {fields: ["cls", "ias"],
    read: () => ({cls: D.cls.some(([k]) => k === S.cls) ? S.cls : undefined, ias: S.gear}),
    fit: (c) => Object.assign(c, c.ias !== undefined ? {ias: Math.max(0, Math.min(800, Math.round(+c.ias) || 0))} : {}),
    use(c) {
      const fire = (x) => { x.dispatchEvent(new Event("input", {bubbles: true})); x.dispatchEvent(new Event("change", {bubbles: true})); };
      if (c.cls && [...el.cls.options].some(o => o.value === c.cls) && el.cls.value !== c.cls) { el.cls.value = c.cls; fire(el.cls); }
      if (c.ias !== undefined) { const g = $("ia-gear"); g.value = Math.max(0, Math.min(800, Math.round(+c.ias) || 0)); fire(g); }
    },
    /* a character from the PD2 armory (erazure.js's box, javascripts/armory.js; the author, 2026-11-24), as a
       preset fills the setup: the class; the attack with the most points put in (ties: its level with + skills),
       else one an item gives, else the normal attack, at its level with + skills; its form (a Druid's, by his points);
       the weapon set picked: the first weapon and its IAS (what is socketed in it too), a second weapon or a shield;
       IAS on everything else (charms, set bonuses, a quiver's); the speed skills as their fields take them (Increased
       Speed and Burst of Speed points put in; Fanaticism, Frenzy and Werewolf at their level, an item's Fanaticism
       aura too); Hustle armor; an item that shortens the attack's cooldown. The target, monster, map and slows stay */
    armory(V) {
      if (!E.CLS[V.cls]) return null;
      const before = Object.assign({}, S), lvl = id => V.skill(id).total, pts = id => V.skill(id).base;
      const ranked = V.rank(D.sk.filter(s => s.id && s.c === V.cls && !s.io).map(s => s.id)).map(id => E.SKILL[id]).filter(Boolean);
      const given = D.sk.filter(s => s.id && pts(s.id) === 0 && lvl(s.id) > 0).sort((a, b) => lvl(b.id) - lvl(a.id));
      // the first the weapons can do (Dragon Claw needs two claws: the engine says why not)
      const can = s => { const w = V.weapons[0] && E.BASE[V.weapons[0].code] ? V.weapons[0].code : "", w2 = V.weapons[1] && E.BASE[V.weapons[1].code] ? V.weapons[1].code : "";
        const x = E.evaluate(Object.assign({}, DEFAULT, { cls: V.cls, atk: s.id, form: (s.fm || ["human"]).includes("human") ? "human" : s.fm[0],
          w, wi: 0, oh: w2 ? "weapon" : V.shield ? "shield" : "none", w2 })); return x && !x.why; };
      const atk = ranked.find(can) || given.find(can) || ranked[0] || given[0] || null;
      const fm = atk ? atk.fm || ["human"] : ["human"];
      const form = !fm.includes("human") ? fm[0] : V.cls === "dru" && V.form !== "human" && fm.includes(V.form) ? V.form : "human";
      const clampN = (v, hi) => Math.max(0, Math.min(hi, Math.round(v || 0)));
      const w = V.weapons[0] && E.BASE[V.weapons[0].code] ? V.weapons[0] : null, w2 = V.weapons[1] && E.BASE[V.weapons[1].code] ? V.weapons[1] : null;
      const fana = Math.max(V.cls === "pal" && pts(122) > 0 ? lvl(122) : 0, V.aura(122));
      const cdrs = atk && E.SKILL[atk.id] && E.SKILL[atk.id].cdr ? E.SKILL[atk.id].cdr : [];
      const cdr = cdrs.find(x => V.items.some(I => I.name === x[0]));
      S = Object.assign({}, DEFAULT, {tab: S.tab, tg: S.tg, mon: S.mon, map: S.map, chill: S.chill, decrep: S.decrep,
        hfreeze: S.hfreeze, gw: S.gw, gws: S.gws, gg: S.gg, ggs: S.ggs}, {
        cls: V.cls, form, atk: atk ? atk.id : 0, lvl: atk ? Math.max(1, Math.min(60, lvl(atk.id))) : S.lvl,
        w: w ? w.code : "", wi: w ? clampN(w.st[93], 400) : 0,
        oh: w2 ? "weapon" : V.shield ? "shield" : "none", w2: w2 ? w2.code : "", wi2: w2 ? clampN(w2.st[93], 400) : 0,
        gear: clampN(V.other[93], 800),
        fana: Math.min(60, fana), frenzy: atk && atk.id === 147 ? Math.min(60, lvl(147)) : 0,
        inc: V.cls === "bar" ? Math.min(20, pts(148)) : 0, bos: V.cls === "ass" ? Math.min(20, pts(258)) : 0,
        ww: Math.max(1, Math.min(60, lvl(223) || 1)),
        hustle: !!(V.armor && V.armor.rw && /^hustle$/i.test(V.armor.name)), cdr: cdr ? cdr[0] : ""});
      // what it wears, as the preview draws it (its helm, armor and shield, in their colors: 2026-11-27)
      const lk = lkClean(V.looks);
      if (lk) S.lk = lk;
      START = null; RESET = null; ARRIVED = null;
      syncForm();  // the setup as the form reads it (what the class can't hold dropped), before its key is taken
      const after = setupKey();
      update();
      const filled = [atk ? `attack (${atk.n})` : "attack (the normal attack)"]
        .concat(form !== "human" ? ["form"] : [], ["weapons", "IAS on the weapons", "IAS on other gear"],
          V.cls === "bar" ? ["Increased Speed"] : [], V.cls === "ass" ? ["Burst of Speed"] : [],
          fana ? ["Fanaticism"] : [], atk && atk.id === 147 ? ["Frenzy"] : []);
      if (V.weapons[0] && !w) filled.push(`no weapon (${V.weapons[0].name} isn't on this page)`);
      return {filled, left: ["target", "monster", "IAS from a corrupted map", "slows"],
        undoable: () => setupKey() === after,
        undo() { if (setupKey() !== after) return false; S = Object.assign({}, before, {tab: S.tab}); START = null; update(); return true; }};
    }};
  // Reset to the defaults, then Undo reset until the next change (audit CALC-09, as Run Speed's)
  let RESET = null;  // {before, after}
  $("ia-reset").addEventListener("click", () => {
    if (RESET) { S = Object.assign({}, RESET.before, {tab: S.tab}); RESET = null; update(); return; }
    const before = Object.assign({}, S);
    S = Object.assign({}, DEFAULT, {tab: S.tab});
    START = null;
    syncForm();
    RESET = {before, after: setupKey()};
    update();
  });
  // the other calculators: from the website's own root, so the page's own copy links to the site too
  // (#40, 2026-11-22: the links carry the setup) the Damage Calculator gets this setup as a build (#ias=, base64url
  // JSON of the fields its iasSetup maps back), Infinity Base Comparison the mercenary's IAS on items (#ias=)
  const SITE = typeof __md_scope !== "undefined" ? __md_scope.href : "https://filtersby-erazure.github.io/PD2-Loot-Filter/";
  const b64u = t => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const HANDOFF = ["cls", "form", "atk", "lvl", "w", "wi", "oh", "w2", "wi2", "gear", "fana", "frenzy", "fst", "inc", "bos", "ww", "cdr", "lk"];
  // cast rate, hit recovery and block are the Breakpoints page's (the first-time visitor audit, ST-05)
  $("ia-to-bp").href = new URL("resources/breakpoints/", SITE).href;
  function handoffLinks() {
    const dmg = new URL("resources/damage-calculator/", SITE).href, inf = new URL("resources/infinity-base-comparison/", SITE).href;
    const player = !!E.CLS[S.cls];
    $("ia-to-dmg").href = player ? dmg + "#ias=" + b64u(JSON.stringify(Object.fromEntries(HANDOFF.map(k => [k, S[k]])))) : dmg;
    $("ia-to-dmg").textContent = player ? "use this setup in the Damage Calculator" : "the Damage Calculator";
    $("ia-to-inf").href = inf + "#ias=" + Math.max(0, Math.min(150, (+S.wi || 0) + (+S.gear || 0)));
  }
  const basesOf = (cls, kind, second) => D.b.filter(b => b.k === kind && E.canHold(cls, b.c) && (!second || E.canSecond(cls, b)));
  const kindsOf = (cls, second) => D.kinds.filter(([k]) => basesOf(cls, k, second).length);
  const tierName = {N: "normal", X: "exceptional", E: "elite"};
  const baseLabel = b => `${b.n} (WSM ${signTxt(b.w)})`;
  function fillBases(sel, cls, kind, second, value) {
    const list = basesOf(cls, kind, second);
    let html = "";
    ["N", "X", "E"].forEach(t => {
      const of = list.filter(b => b.t === t);
      if (of.length) html += `<optgroup label="${tierName[t][0].toUpperCase() + tierName[t].slice(1)}">` + of.map(b => opt(b.c, baseLabel(b), b.c === value)).join("") + "</optgroup>";
    });
    sel.innerHTML = html;
    if (!list.some(b => b.c === value) && list.length) sel.value = list[list.length - 1].c;
    return sel.value;
  }
  /* skills by their skill tab (the data's tb), the tabs in the tree's order (ti), each tab's skills by required level
     (rl), then the tree's (the author, 2026-11-27: "Any time we have a list of skills like this ... split them into tabs
     with subheaders for each of the tab skills. then, list the skills for each tab with lowest level requirements
     first and highest level requirements last"); a tab named as items name it ("Fire Skills", "Curses": tabTitle) */
  const tabTitle = t => (/(Curses|Auras|Masteries|Warcries|Traps|Disciplines|Arts)$/.test(t) ? t : t + " Skills");
  const tabsOf = list => {
    const m = new Map();
    list.slice().sort((a, b) => (a.ti || 0) - (b.ti || 0) || (a.rl || 1) - (b.rl || 1) || a.id - b.id)
      .forEach(s => { const k = s.tb || ""; if (!m.has(k)) m.set(k, []); m.get(k).push(s); });
    return [...m];
  };
  function attackOptions() {
    const merc = E.MERC[S.cls];
    if (merc) {
      el.atk.innerHTML = opt(0, "Normal attack", S.atk === 0) + merc.atk.map(a => opt(a.id, a.n, a.id === S.atk)).join("");
      if (!el.atk.querySelector(`option[value="${S.atk}"]`)) S.atk = 0;
      el.atk.value = String(S.atk);
      $("ia-atk-note").textContent = merc.skip.length ? `${listOf(merc.skip)}: not worked out for mercenaries yet.` : "";
      return;
    }
    // a class's own skills, and those items give it: another class's (Zeal from Passion), or one of its own on none of
    // its trees (Blade Dance: Chaos), each by the items this class can use (Wolfhowl is a Barbarian's helm; the
    // author, 2026-11-19)
    const own = D.sk.filter(s => s.c === S.cls && !s.io), items = new Map(), names = new Map();
    D.os.forEach(o => {
      const [id, item, kind, lo, hi] = o, s = E.SKILL[id];
      if (!s || (s.c === S.cls && !s.io) || !usableItem(o, S.cls)) return;
      if (!items.has(id)) { items.set(id, []); names.set(id, []); }
      items.get(id).push(`${item} (${kind}, level ${lo === hi ? lo : lo + "-" + hi})`);
      names.get(id).push(item);
    });
    // an item's skill is listed by the items that give it (Multiple Shot (Widowmaker)), the first two of several
    const from = id => { const n = names.get(id); return n.length > 2 ? `${n.slice(0, 2).join(", ")}, and ${n.length - 2} more` : listOf(n); };
    // every skill in every form, those of another form marked with it: picking one switches the form (the IAS audit,
    // SET-04: a Druid in human form saw none of his skills)
    const tag = s => (s.fm.includes(S.form) ? "" : ` (${s.fm.map(formWord).join(" or ")})`);
    // the attacks on no skill tab (the normal attack, Throw: every class's) a group of their own (the author, the same
    // day: "split out the different skills, attacks, and others")
    let html = `<optgroup label="Attacks">` + opt(0, "Normal attack", S.atk === 0);
    html += D.sk.filter(s => !s.c).map(s => opt(s.id, s.n + tag(s), s.id === S.atk)).join("") + "</optgroup>";
    // the class's skills a group per skill tab, in the tree's order (the author, 2026-11-20: "sublists that are grouped
    // by the tab skill that the attack is within"; a list nests one level, and the class is in the Class list above)
    tabsOf(own).forEach(([tb, list]) => { html += `<optgroup label="${esc(tabTitle(tb))}">` + list.map(s => opt(s.id, s.n + tag(s), s.id === S.atk)).join("") + "</optgroup>"; });
    const granted = [...items.keys()].map(id => E.SKILL[id]).sort((a, b) => (a.rl || 1) - (b.rl || 1) || a.id - b.id);
    if (granted.length) html += `<optgroup label="From items">` + granted.map(s => opt(s.id, `${s.n} (${from(s.id)}${s.fm.includes(S.form) ? "" : ", " + s.fm.map(formWord).join(" or ")})`, s.id === S.atk)).join("") + "</optgroup>";
    el.atk.innerHTML = html;
    if (!el.atk.querySelector(`option[value="${S.atk}"]`)) S.atk = 0;
    el.atk.value = String(S.atk);
    const note = S.atk && items.has(S.atk) ? "From " + listOf(items.get(S.atk)) : "";
    $("ia-atk-note").textContent = note;
  }
  // an item a class can use: any class's, or only that class's (o[5]: Chaos, claws; Wolfhowl, a Barbarian helm)
  const usableItem = (o, cls) => !o[5] || o[5] === cls;
  // A skill only an item gives this class, picked: the weapon becomes the item that gives it (the author, 2026-11-19:
  // "the weapon should switch to the most relevant item automatically"): none while one of them isn't a weapon (a
  // helm: Wolfhowl, Ferocity) or the weapon held already is one; else the one that gives the most levels, as its base
  // (a runeword: the base RW_BASE names, else the fastest elite base this class can hold and the skill can use), with
  // its own IAS. An item that also shortens the skill's cooldown (Zerae's Resolve, Joust) counts as held for it.
  const RW_BASE = {Chaos: "7xf"};  // the author, 2026-11-20: Chaos in a War Fist, not the fastest claw
  function itemWeapon(sk) {
    if (sk.c === S.cls && !sk.io) return;
    const its = D.os.filter(o => o[0] === sk.id && usableItem(o, S.cls));
    if (!its.length || its.some(o => !o[6].length || o[6].includes(S.w))) return;
    const it = its.slice().sort((x, y) => y[4] - x[4])[0], ias = it[7] ? it[7][1] : 0;
    const bases = it[6].map(c => E.BASE[c]).filter(b => b && E.canHold(S.cls, b.c));
    bases.sort((x, y) => (x.t === "E" ? 0 : 1) - (y.t === "E" ? 0 : 1) || x.w - y.w);
    const named = bases.find(b => b.c === RW_BASE[it[1]]);
    if (named) bases.unshift(named);
    const b = bases.find(b => !E.evaluate(Object.assign({}, S, {w: b.c, wi: ias})).why) || bases[0];
    if (!b) return;
    S.w = b.c; S.wi = ias;
    if ((sk.cdr || []).some(x => x[0] === it[1])) S.cdr = it[1];
    notice((it[2] === "runeword" ? `${sk.n} comes from the ${it[1]} runeword: the weapon is now ${it[1]} in ${article(b.n)}` :
      `${sk.n} comes from ${it[1]}: the weapon is now ${it[1]}, ${article(b.n)}`) +
      (ias ? `, and IAS on this weapon its ${ias}.` : "."));
  }
  const formWord = f => (f === "wolf" ? "werewolf" : f === "bear" ? "werebear" : "human form");
  // What the page switched for you, said once in the answer card until the next change (the IAS audit, SET-04)
  let NOTICE = [];
  const notice = t => { if (!NOTICE.includes(t)) NOTICE.push(t); };
  // the setup's control the last change came from (a list, a box, a toggle), so its notice goes under its field; taken
  // before the control's own handler runs (capture)
  let LAST_CTRL = null;
  // not an (i) or the Your character card, and only for the change it starts: a click that changed nothing put the
  // next notice from outside the setup under that field (the full audit of 2026-11-27, CO-08)
  ["change", "input", "click"].forEach(ev => document.querySelector(".ias-map .ia-setup").addEventListener(ev, e => {
    const c = e.target.closest("select, input, button");
    if (!c || c.matches(".info") || c.closest(".ez-char")) return;
    LAST_CTRL = c;
    setTimeout(() => { if (LAST_CTRL === c) LAST_CTRL = null; });
  }, true));
  // a skill's own speed field sits beside it: Frenzy's level and charges under Attack while Frenzy is the attack, the
  // Werewolf skill under Form in werewolf form (the IAS audit, SET-02); each goes back to Attack speed otherwise
  const FRENZY = 147, HOME = new Map();
  ["ia-frenzy-field", "ia-fst-field", "ia-ww-field"].forEach(id => {
    const f = $(id), mark = document.createElement("span");
    mark.hidden = true; f.before(mark); HOME.set(f, mark);
  });
  let FORM_OPEN = "";  // the class whose forms were opened from the one line (SE-02)
  $("ia-form-open").addEventListener("click", () => {
    FORM_OPEN = S.cls;
    update();
    $("ia-form").querySelector('[data-v="wolf"]').focus();
  });
  /* fields put right after (or right before) another, in order, moved only where they aren't there yet: moving a field
     takes the focus out of it, so every redraw moved the level fields and typing 27 into Zeal level kept the 2 (the
     full audit of 2026-11-27, CO-01) */
  function placeAfter(ref, ...nodes) {
    let at = ref;
    if (nodes.every(n => { const ok = at.nextElementSibling === n; at = n; return ok; })) return;
    ref.after(...nodes);
  }
  function placeBefore(ref, ...nodes) {
    let at = ref;
    if (nodes.slice().reverse().every(n => { const ok = at.previousElementSibling === n; at = n; return ok; })) return;
    ref.before(...nodes);
  }
  function placeLast(box, ...nodes) {
    if (!nodes.length) return;
    const tail = [...box.children].slice(-nodes.length);
    if (tail.length === nodes.length && nodes.every((n, i) => tail[i] === n)) return;
    box.append(...nodes);
  }
  function placeSpeedFields(merc) {
    const fz = $("ia-frenzy-field"), fs = $("ia-fst-field"), ww = $("ia-ww-field");
    if (!merc && S.atk === FRENZY) placeAfter($("ia-atk").closest(".field"), fz, fs); else { placeAfter(HOME.get(fz), fz); placeAfter(HOME.get(fs), fs); }
    if (S.form === "wolf") placeAfter($("ia-form").closest(".field"), ww); else placeAfter(HOME.get(ww), ww);
  }
  function syncForm() {
    const merc = E.MERC[S.cls];
    if (merc) { S.form = "human"; S.oh = "none"; }  // a mercenary: its own animations, one weapon
    el.cls.value = S.cls;
    $("ia-form").closest(".field").hidden = !!merc;
    document.querySelectorAll("#ia-form button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === S.form)));
    // another class's forms (from Wolfhowl or Beast) in one line until opened; a Druid's three buttons always (the
    // first-time visitor audit, SE-02: the row and its note took a block of every class's setup)
    const compact = !merc && S.cls !== "dru" && S.form === "human" && FORM_OPEN !== S.cls;
    $("ia-form").hidden = compact;
    $("ia-form-line").hidden = !compact;
    $("ia-form-open").setAttribute("aria-expanded", String(!compact));
    $("ia-form-note").textContent = !merc && S.cls !== "dru" && !compact ? "A Druid's skills: other classes get Werewolf from Wolfhowl and Werebear from the Beast runeword." : "";
    attackOptions();
    const sk = S.atk && !merc ? E.SKILL[S.atk] : null;
    // the swings' hits, Multiple Shot's arrows, the bombs, a cooldown that depends on the level
    $("ia-lvl-field").hidden = !(sk && (sk.rb !== undefined || sk.mc || sk.bomb || cdByLevel(sk)));
    $("ia-tg-field").hidden = !(sk && sk.hmin);
    put(el.lvl, S.lvl); put(el.tg, S.tg);
    el.mon.value = S.mon;
    // the weapon
    const kinds = kindsOf(S.cls, false);
    let curKind = S.w && E.BASE[S.w] ? E.BASE[S.w].k : "";
    if (S.w && !kinds.some(([k]) => k === curKind)) {  // a mercenary gets its kind of weapon, a class none
      const was = E.BASE[S.w] ? E.BASE[S.w].n : "that weapon";
      const first = merc && kinds.length ? basesOf(S.cls, kinds[0][0], false) : [];
      S.w = first.length ? first[first.length - 1].c : "";
      curKind = S.w ? E.BASE[S.w].k : "";
      notice(`The ${merc ? merc.n : E.CLS[S.cls].name} can't hold ${article(was)}: ${S.w ? `a ${E.BASE[S.w].n} instead` : "no weapon"}.`);
    }
    el.kind.innerHTML = opt("", "No weapon", !S.w) + kinds.map(([k, n]) => opt(k, n, k === curKind)).join("");
    el.kind.value = S.w ? curKind : "";
    $("ia-base").closest(".field").hidden = !S.w;
    $("ia-wi").closest(".field").hidden = !S.w;
    if (S.w) S.w = fillBases(el.base, S.cls, curKind, false, S.w);
    put(el.wi, S.wi);
    // the other hand
    const w = E.BASE[S.w], two = E.twoHanded(S.cls, w), canDual = E.dualClass(S.cls) && (!w || E.canSecond(S.cls, w)) && !!w;
    const shieldOK = !two && !(w && (w.wc === "bow" || w.wc === "xbw"));
    if (S.oh === "weapon" && !canDual) { S.oh = "none"; notice("This weapon can't be paired with a second one: the second weapon is off."); }
    if (S.oh === "shield" && !shieldOK) { S.oh = "none"; notice(`${w && (w.wc === "bow" || w.wc === "xbw") ? "A bow or crossbow" : "A two-handed weapon"} leaves no hand for a shield: the shield is off.`); }
    const ammo = w && w.wc === "bow" ? "Arrows" : w && w.wc === "xbw" ? "Bolts" : "";
    document.querySelectorAll("#ia-oh button").forEach(b => {
      const v = b.dataset.v;
      if (v === "none") b.textContent = ammo || "Nothing";
      b.disabled = v === "shield" ? !shieldOK : v === "weapon" ? !canDual : false;
      b.hidden = v === "weapon" && !E.dualClass(S.cls);
      b.setAttribute("aria-pressed", String(v === S.oh));
    });
    $("ia-oh-note").textContent = ammo ? `A ${w.wc === "bow" ? "bow" : "crossbow"} shoots the ${ammo.toLowerCase()} in the other hand. IAS on them counts with your other gear.` :
      two ? "A two-handed weapon leaves the other hand empty." :
      w && w.f & 1 && w.f & 2 && S.cls === "bar" ? "A Barbarian can hold this two-handed sword in one hand." : "";
    const second = S.oh === "weapon";
    ["paste2", "kind2", "base2", "wi2"].forEach(k => { $("ia-" + k + "-field").hidden = !second; });
    if (second) {
      const k2 = kindsOf(S.cls, true);
      let cur2 = S.w2 && E.BASE[S.w2] ? E.BASE[S.w2].k : (k2.find(([k]) => k === curKind) || k2[0] || [""])[0];
      if (!k2.some(([k]) => k === cur2)) cur2 = (k2[0] || [""])[0];
      el.kind2.innerHTML = k2.map(([k, n]) => opt(k, n, k === cur2)).join("");
      S.w2 = fillBases(el.base2, S.cls, cur2, true, S.w2 || S.w);
      put(el.wi2, S.wi2);
    }
    // speed skills
    $("ia-frenzy-field").hidden = S.cls !== "bar";
    $("ia-fst-field").hidden = S.cls !== "bar" || !S.frenzy;  // the charges only matter with Frenzy
    $("ia-oh").closest(".field").hidden = !!merc;
    $("ia-hustle").closest(".field").hidden = false;  // a mercenary can wear Hustle armor too
    $("ia-inc-field").hidden = S.cls !== "bar";
    $("ia-bos-field").hidden = S.cls !== "ass";
    $("ia-ww-field").hidden = S.form !== "wolf";
    placeSpeedFields(merc);
    ["gear", "fana", "frenzy", "fst", "inc", "bos", "ww", "map"].forEach(k => put(el[k], S[k]));
    $("ia-map-field").hidden = !!merc;  // a map's attack speed reaches no mercenary (traced 2026-11-27, DA-01)
    el.hustle.checked = !!S.hustle;
    el.chill.checked = !!S.chill;
    SLOWS.forEach(sl => {
      const o = sl.opts.find(x => x.v === S[sl.k]);
      if (!o) S[sl.k] = 0;
      el[sl.k].value = String(S[sl.k]);
      $("ia-" + sl.k + "-who").textContent = o ? o.who.join(", ") : "";
    });
    whoLines();
    el.gw.value = S.gw; el.gws.value = S.gws; el.gg.value = S.gg; el.ggs.value = S.ggs;
    syncCooldown(sk);
    // Feral Rage's hit speeds the rest of its swing up when the game's word of it arrives: the connection counts
    S.ping = E.pingOf(S);
    // and Fury's when the game finishes its own copy, and every cooldown's end (the audit of 2026-11-26)
    $("ia-ping-field").hidden = !(sk && (sk.cd || ((sk.rh || sk.re) && S.form !== "human")));
    el.ping.value = String(S.ping);
  }
  // a cooldown that changes with the skill level (Dragon Flight, Joust): the level sits in the setup
  const cdByLevel = sk => !!(sk && sk.cd && sk.cd.some(v => v !== sk.cd[0]));
  // the items that shorten this attack's cooldown that this class can use (Joust's: Alma Negra, a Paladin's shield;
  // Leoric's Mithril Bane; Zerae's Resolve, an Amazon's pike); the one picked counts only while it is held
  const cdItems = sk => (sk && sk.cdr ? sk.cdr.filter(x => !x[2] || x[2] === S.cls) : []);
  const cdItemWords = x => `${x[0]}, ${x[1]} frames less`;
  function syncCooldown(sk) {
    const items = cdItems(sk), field = $("ia-cdr-field");
    field.hidden = !items.length;
    let it = items.find(x => x[0] === S.cdr) || null;
    if (S.cdr && !it) S.cdr = "";
    if (it && it[5] === "weapon" && S.w !== it[3]) {
      notice(`The weapon isn't ${it[0]} any more: ${sk.n}'s cooldown is its own again.`);
      S.cdr = ""; it = null;
    }
    if (it && it[5] === "shield" && S.oh !== "shield") {
      notice(`No shield in the other hand: ${it[0]} doesn't shorten ${sk.n}'s cooldown any more.`);
      S.cdr = ""; it = null;
    }
    if (!items.length) { el.cdr.innerHTML = ""; return; }
    el.cdr.innerHTML = opt("", "Nothing", !it) + items.map(x => opt(x[0], cdItemWords(x), it === x)).join("");
    el.cdr.value = S.cdr;
    const n = lvOf(sk.cd, S.lvl);
    $("ia-cdr-note").textContent = `${sk.n}'s cooldown at skill level ${Math.max(1, Math.min(60, S.lvl || 1))}: ${n} frames` +
      (it ? `, ${Math.max(0, n - it[1])} with ${it[0]}.` : ".");
  }
  const lvOf = (arr, n) => arr[Math.max(1, Math.min(arr.length, n || 1)) - 1];
  // an item picked to shorten the cooldown goes where it is worn: a weapon in the hand (with its own IAS), a shield in
  // the other hand
  function cdItemPicked() {
    const sk = S.atk && !E.MERC[S.cls] ? E.SKILL[S.atk] : null, it = cdItems(sk).find(x => x[0] === S.cdr);
    if (!it) return;
    if (it[5] === "weapon" && S.w !== it[3]) {
      const b = E.BASE[it[3]];
      S.w = it[3]; S.wi = it[4];
      notice(`${it[0]} is ${article(b ? b.n : "weapon")}: the weapon is now ${it[0]}` + (it[4] ? `, and IAS on this weapon its ${it[4]}.` : "."));
    } else if (it[5] === "shield" && S.oh !== "shield") {
      const w = E.BASE[S.w];
      if (E.twoHanded(S.cls, w) || (w && (w.wc === "bow" || w.wc === "xbw"))) {
        notice(`${it[0]} is a shield: ${w && (w.wc === "bow" || w.wc === "xbw") ? "a bow or crossbow" : "a two-handed weapon"} leaves no hand for it.`);
        S.cdr = "";
      } else { S.oh = "shield"; notice(`${it[0]} is a shield: the other hand now holds it.`); }
    }
  }
  // a slow's monsters, under its select, only where the select can't show its option whole (one monster's name was
  // printed twice: the author, 2026-11-20, layouts D and E)
  let MEASURE = null;
  function whoLines() {
    SLOWS.forEach(sl => {
      const sel = el[sl.k], who = $("ia-" + sl.k + "-who"), o = sel.selectedOptions[0];
      if (!who.textContent || !o || !sel.clientWidth) { who.hidden = !who.textContent; return; }
      if (!MEASURE) MEASURE = document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(sel);
      MEASURE.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const room = sel.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 24;  // the arrow
      who.hidden = MEASURE.measureText(o.textContent).width <= room;
    });
  }
  // a number field shows the setup's value, but not while someone types in it: a lone "-" or an emptied field isn't
  // a number yet, and writing the value back would undo the keystroke; the field is tidied when it loses the focus
  function put(e, v) { if (e !== document.activeElement) e.value = v; }
  const NUMBERS = ["lvl", "tg", "wi", "wi2", "gear", "fana", "frenzy", "fst", "inc", "bos", "ww", "map"];
  const num = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : lo; };
  // a new attack: one of another form switches the form; Frenzy starts at a typical level when it has none (the IAS
  // audit, SET-02 / SET-04)
  function attackPicked() {
    const sk = !E.MERC[S.cls] && S.atk ? E.SKILL[S.atk] : null;
    if (!sk) return;
    if (!sk.fm.includes(S.form)) {
      S.form = sk.fm[0];
      notice(`${sk.n} is used in ${formWord(S.form)}${S.form === "human" ? "" : " form"}: switched to it.`);
      if (S.form === "wolf" && S.ww <= 1) S.ww = 20;
    }
    if (sk.id === FRENZY && !S.frenzy) { S.frenzy = 20; notice("Frenzy's own speed counts: its level starts at 20 (change it under Attack)."); }
    itemWeapon(sk);
  }
  function onInput() {
    S.cls = el.cls.value;
    const was = S.atk;
    S.atk = Number(el.atk.value) || 0;
    onInputRead();
    if (S.atk !== was) attackPicked();
    update();
  }
  function onInputRead() {
    S.lvl = num(el.lvl.value, 1, 60); S.tg = num(el.tg.value, 1, 10);
    S.wi = num(el.wi.value, 0, 400); S.wi2 = num(el.wi2.value, 0, 400);
    S.gear = num(el.gear.value, 0, 800);
    S.fana = num(el.fana.value, 0, 60); S.frenzy = num(el.frenzy.value, 0, 60); S.inc = num(el.inc.value, 0, 20);
    S.bos = num(el.bos.value, 0, 20); S.ww = num(el.ww.value, 0, 60); S.map = num(el.map.value, MAP_LO, MAP_HI);
    S.fst = num(el.fst.value, 0, 5);
    S.mon = E.TGT[el.mon.value] ? el.mon.value : DEFAULT.mon;
    S.hustle = el.hustle.checked;
    S.chill = el.chill.checked;
    SLOWS.forEach(sl => { S[sl.k] = Number(el[sl.k].value) || 0; });
    S.gw = Number(el.gw.value); S.gws = Number(el.gws.value); S.gg = Number(el.gg.value); S.ggs = Number(el.ggs.value);
  }
  // (another class: the loaded character's gear goes with it)
  el.cls.addEventListener("change", () => { S.cls = el.cls.value; S.atk = 0; delete S.lk; update(); });
  el.kind.addEventListener("change", () => {
    const list = el.kind.value ? basesOf(S.cls, el.kind.value, false) : [];
    S.w = list.length ? list[list.length - 1].c : "";
    if (!S.w) S.wi = 0;  // no weapon, no IAS on it: it came back with the next weapon picked (CO-08)
    update();
  });
  el.base.addEventListener("change", () => { S.w = el.base.value; update(); });
  el.cdr.addEventListener("change", () => { S.cdr = el.cdr.value; cdItemPicked(); update(); });
  el.ping.addEventListener("change", () => { S.ping = Number(el.ping.value) || 0; update(); });
  el.kind2.addEventListener("change", () => { const l = basesOf(S.cls, el.kind2.value, true); S.w2 = l.length ? l[l.length - 1].c : ""; update(); });
  el.base2.addEventListener("change", () => { S.w2 = el.base2.value; update(); });
  ["atk", "mon", "lvl", "tg", "wi", "wi2", "gear", "fana", "frenzy", "fst", "inc", "bos", "ww", "map", "hustle", "gw", "gws", "gg", "ggs",
   "chill", "decrep", "hfreeze"].forEach(k => {
    el[k].addEventListener(el[k].tagName === "SELECT" || el[k].type === "checkbox" ? "change" : "input", onInput);
  });
  // a number out of range is kept at the nearest it can be, and the field says so for a moment (the IAS audit, MATH-02)
  function clampNote(e, kept) {
    let n = e.parentNode.querySelector(".clamp-note");
    if (!n) {
      n = document.createElement("small");
      n.className = "clamp-note"; n.setAttribute("role", "status");
      e.insertAdjacentElement("afterend", n);
    }
    n.textContent = `Kept at ${kept}: this box takes ${e.min} to ${e.max}.`;
    clearTimeout(n.t);
    n.t = setTimeout(() => n.remove(), 5000);
  }
  NUMBERS.forEach(k => el[k].addEventListener("blur", () => {
    const typed = el[k].value.trim();
    if (typed !== "" && Number.isFinite(Number(typed)) && Number(typed) !== S[k]) clampNote(el[k], S[k]);
    el[k].value = S[k];
  }));
  // a form: an attack it can't use goes back to the normal attack, and the Werewolf skill starts at a typical level
  // (the IAS audit, SET-02 / SET-04)
  document.querySelectorAll("#ia-form button").forEach(b => b.addEventListener("click", () => {
    if (S.form === b.dataset.v) return;
    S.form = b.dataset.v;
    FORM_OPEN = S.cls;  // the buttons stay: back in human form they'd fold to the one line under the focus (CO-08)
    const sk = S.atk ? E.SKILL[S.atk] : null;
    if (sk && !sk.fm.includes(S.form)) { notice(`${sk.n} can't be used in ${formWord(S.form)}${S.form === "human" ? "" : " form"}: switched to the normal attack.`); S.atk = 0; }
    if (S.form === "wolf" && S.ww <= 1) { S.ww = 20; notice("The Werewolf skill counts in werewolf form: its level starts at 20 (change it under Form)."); }
    update();
  }));
  document.querySelectorAll("#ia-oh button").forEach(b => b.addEventListener("click", () => { if (!b.disabled) { S.oh = b.dataset.v; update(); } }));
  // ---------------------------------------------------------------- a weapon pasted from the game
  // "Paste a weapon from the game" (the first-time visitor audit, 2026-11-26, ST-03: a weapon known by its name had to
  // be found by its base, its IAS typed in; as the Damage Calculator's paste box of 2026-11-23). Ctrl+C on an item in
  // game copies it as JSON: its base ("type") by the name the game shows, its stats each with its ItemStatCost number
  // (IAS: 93) and value, and what is socketed in it, a jewel with its own stats, a rune or gem by its name only (D.sock:
  // the IAS one adds in a weapon, Shael's 20). A runeword's runes are in it as socketed too.
  const BASE_BY_NAME = Object.fromEntries(D.b.map(b => [b.n.toLowerCase(), b]));
  const SOCK_IAS = D.sock || {};
  const noColor = x => String(x || "").replace(/(?:Ã¿|ÿ)c./g, "").trim();
  const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);
  function readWeapon(text) {
    let it = null;
    try { it = JSON.parse(String(text).trim()); } catch (e) { /* not an item */ }
    if (!isObj(it) || typeof it.type !== "string") return {err: "That isn’t an item copied in game: hover over the weapon in game, press Ctrl+C, then paste it here."};
    const b = BASE_BY_NAME[noColor(it.type).toLowerCase()];
    if (!b) return {err: `${noColor(it.type)} isn’t a weapon this calculator has.`};
    // its own IAS: listed once, or as its whole and a part of it, where the larger counts
    let ias = 0, inSockets = 0;
    (Array.isArray(it.stats) ? it.stats : []).filter(isObj).forEach(s => {
      const v = Math.trunc(+s.value) || 0;
      if (s.stat_id === 93 && Math.abs(v) > Math.abs(ias)) ias = v;
    });
    (Array.isArray(it.socketed) ? it.socketed : []).filter(isObj).forEach(s => {
      const st = (Array.isArray(s.stats) ? s.stats : []).filter(x => isObj(x) && x.stat_id === 93);
      inSockets += st.length ? st.reduce((sum, x) => sum + (Math.trunc(+x.value) || 0), 0) : SOCK_IAS[noColor(s.type || s.name).toLowerCase()] || 0;
    });
    const label = noColor((it.isRuneword && it.runeword) || it.name) || b.n;
    return {b, ias: Math.max(0, Math.min(400, ias + inSockets)), inSockets, label};
  }
  let PASTED = null;  // what the last paste did, under its box until the next change: {n (1 or 2), text, was, after} or {n, err, after}
  function pasteWeapon(n, text) {
    const r = readWeapon(text), input = $(n === 2 ? "ia-paste2" : "ia-paste");
    LAST_CTRL = input;
    // a weapon this class (or mercenary) can't hold there is said under the box, and the setup stays as it was (the
    // full audit of 2026-11-27, CO-04: a Phase Blade pasted as an Assassin's second weapon became a Suwayyah)
    const who = E.MERC[S.cls] ? `The ${E.MERC[S.cls].n}` : `${cap1(article(E.CLS[S.cls].name))}`;
    const head0 = r.err ? "" : r.label !== r.b.n ? `${r.label} (${article(r.b.n)})` : cap1(article(r.b.n));
    if (!r.err && !E.canHold(S.cls, r.b.c)) r.err = `${who} can’t hold ${r.label !== r.b.n ? head0 : article(r.b.n)}: the setup is as it was.`;
    else if (!r.err && n === 2 && !E.canSecond(S.cls, r.b)) {
      r.err = `${head0} can’t be ${S.cls === "ass" ? "an Assassin" : "a Barbarian"}’s second weapon` +
        `${S.cls === "ass" ? " (a claw)" : " (a one-handed weapon or a two-handed sword)"}: the setup is as it was.`;
    }
    if (r.err) { PASTED = {n, err: r.err, after: setupKey()}; update(); return; }
    // Undo brings the whole setup back: a paste can also take the shield, the second weapon or the cooldown item off
    // (CO-02: Joust with Zerae's Resolve came back without it, 62 frames instead of 24)
    const was = Object.assign({}, S);
    Object.assign(S, n === 2 ? {oh: "weapon", w2: r.b.c, wi2: r.ias} : {w: r.b.c, wi: r.ias});
    const head = r.label !== r.b.n ? `${r.label} (${article(r.b.n)})` : article(r.b.n);
    PASTED = {n, was, after: null, text: `Pasted ${head}: ` + (r.ias ? `+${numTxt(r.ias)}% IAS on it` : "no IAS on it") +
      (r.inSockets ? `, ${numTxt(r.inSockets)} of it from what’s socketed in it.` : ".")};
    update();
    PASTED.after = setupKey();
  }
  [["ia-paste", 1], ["ia-paste2", 2]].forEach(([id, n]) => {
    const i = $(id), take = v => { i.value = ""; pasteWeapon(n, v); };
    i.addEventListener("paste", e => {
      const v = e.clipboardData && e.clipboardData.getData("text");
      if (!v) return;  // the browser's own paste: read on input
      e.preventDefault();
      take(v);
    });
    // dropped or typed in: read once it's a whole item, or on Enter / leaving the box
    i.addEventListener("input", () => { if (/^\s*\{[\s\S]*\}\s*$/.test(i.value)) take(i.value); });
    i.addEventListener("change", () => { if (i.value.trim()) take(i.value); });
    $(id + "-note").addEventListener("click", e => {
      if (!e.target.closest("[data-undo]") || !PASTED || !PASTED.was) return;
      S = Object.assign({}, PASTED.was, {tab: S.tab});
      PASTED = null;
      update();
      i.focus();
    });
  });
  function renderPasted() {
    if (PASTED && PASTED.after && setupKey() !== PASTED.after) PASTED = null;
    [1, 2].forEach(n => {
      const note = $(n === 2 ? "ia-paste2-note" : "ia-paste-note"), p = PASTED && PASTED.n === n ? PASTED : null;
      note.hidden = !p;
      note.innerHTML = !p ? "" : p.err ? `&#9888; ${esc(p.err)}` :
        `${esc(p.text)} <button type="button" class="btn small" data-undo="${n}">Undo</button>`;
    });
  }

  // ---------------------------------------------------------------- the results
  let R = null, BP = null, BPW = null, DIFF = null;
  // a normal attack's attack 1 and attack 2 when they aren't as long (an Assassin's claws, a Paladin's two-handed
  // sword): {l1, l2}, their lengths; else null, and the page shows one result (the target only changes the picture)
  function lengths(r) {
    if (r.why || r.p.merc || r.p.sk) return null;
    const both = E.evaluate(Object.assign({}, S, {mon: ""}));  // no target: the game draws either
    const a = !both.why && both.p.anims;
    if (!a || a.length !== 2) return null;
    const l1 = a[0].frames - a[0].start, l2 = a[1].frames - a[1].start;
    return l1 !== l2 || a[0].speed !== a[1].speed ? {l1, l2} : null;
  }
  // this setup's attack 1 and attack 2, both drawn, take as long: one number
  const twin = r => !!(r.t.avg && r.t.parts.length === 2 && r.t.parts[0].frames === r.t.parts[1].frames && !r.t.parts[1].lost);
  function renderTarget() {
    let note = "The monster in the preview: it doesn't change this attack's speed.";
    if (E.MERC[S.cls]) note = "The monster in the preview: a mercenary's attack doesn't change with it.";
    else if (DIFF) {
      const by = Math.abs(DIFF.l2 - DIFF.l1), longer = DIFF.l2 > DIFF.l1 ? 2 : 1;
      note = `It matters here: with this weapon attack ${longer}'s animation is ${by === 1 ? "a frame" : by + " frames"} longer, and the game always draws attack 1 against small monsters (Fallen, Quill Rats, spiders\u2026), attack 2 against flying ones (birds, bats, wisps\u2026).`;
    }
    $("ia-mon-note").textContent = note;
  }
  // A Barbarian's two-handed sword held in one hand swings as a one-handed sword: the note under Other hand says what
  // that gives here (the full audit of 2026-11-27, SE-01: the page's own example, a Colossus Blade, is 16 frames with
  // nothing in the other hand and 14 with a shield, and only Fastest Frames and the Reference said so)
  function renderOhNote() {
    const w = E.BASE[S.w];
    if (R.why || E.MERC[S.cls] || S.cls !== "bar" || !w || !(w.f & 1) || !(w.f & 2)) return;
    const note = $("ia-oh-note"), f = framesOf(R);
    if (S.oh === "none") {
      const one = [{oh: "shield"}, {oh: "weapon", w2: S.w2 || S.w}].map(o => E.evaluate(Object.assign({}, S, o))).find(r => !r.why);
      if (!one) return;
      const g = framesOf(one);
      note.textContent = `A Barbarian can hold this two-handed sword in one hand: with a shield or a second weapon it swings as a one-handed sword, ` +
        (g === f ? `${f} frames here either way.` : `${g} frames here instead of ${f}.`);
    } else {
      const alone = E.evaluate(Object.assign({}, S, {oh: "none"}));
      note.textContent = `A Barbarian holds this two-handed sword in one hand here: it swings as a one-handed sword, ${f} frames` +
        (alone.why ? "." : framesOf(alone) === f ? " (as many as with nothing in the other hand)." : ` (${framesOf(alone)} with nothing in the other hand).`);
    }
  }
  // Target and Skill level sit in the setup where they change the answer (attack 1 and attack 2 aren't as long here;
  // a skill that hits several times a swing), else among the preview's settings, where they only change the picture
  // (the monster drawn; Multiple Shot's arrows)
  function placeFields() {
    // right under Attack (and Frenzy's own fields while Frenzy is the attack), the attack's level named after it; in
    // the preview's settings it says it changes only the picture (the first-time visitor audit, SE-01)
    const before = $("ia-cdr-field"), setup = before.parentNode, pv = $("ia-pv-opts");
    const mon = $("ia-mon-field"), lvl = $("ia-lvl-field"), sk = !R.why && !R.p.merc ? R.p.sk : null;
    const inSetup = (sk && (sk.rb !== undefined || cdByLevel(sk))) || lvl.hidden;
    // in the setup the level then the target, before Cooldown shortened by; in the preview's settings the target then
    // the level, last; neither moved where it already is (CO-01)
    placeBefore(before, ...[inSetup && lvl, DIFF && mon].filter(Boolean));
    placeLast(pv, ...[!DIFF && mon, !inSetup && lvl].filter(Boolean));
    const words = `${sk ? sk.n : "Skill"} level`;
    $("ia-lvl-label").textContent = words + (inSetup ? "" : " (changes only the picture)");
    // its (i) is named after it too (CO-08: "About Skill level" beside "Zeal level")
    const info = $("ia-lvl-label").parentNode.querySelector(".info");
    if (info) info.setAttribute("aria-label", `About ${words}`);
  }
  const perOf = r => (r.t.avg ? r.t.avg.frames : r.t.parts[0].frames);
  // the hits of an attack that land (a held Strafe or Fend can lose some), and what a row is worth when comparing: its
  // frames, or for an attack that loses hits the frames all of them would take at its pace (14 frames with 2 of 3
  // hits: 21), so a faster row that loses a hit doesn't count as the next breakpoint
  const landedOf = p => (p.landed !== undefined ? p.landed : p.hits);
  const lostOf = p => (p.swings ? p.hits - landedOf(p) : 0);
  const costOf = r => { const p = r.t.parts[0]; return lostOf(p) ? p.frames * p.hits / Math.max(1, landedOf(p)) : perOf(r); };
  // a setup's breakpoints, one row per frame count (the engine's, from no IAS at all where all IAS adds up), or null
  // for an attack IAS doesn't change
  function bpRows(s) {
    const r0 = E.evaluate(s);
    if (r0.why || r0.p.fixed || r0.p.fx) return null;
    return E.breakpoints(s, true);
  }
  // from a setup's row: the faster frame counts after it, each at its first row (with carry, none past what the weapon
  // can carry): the next, the one after it and the fastest (null where there is none)
  // (with within, only the rows it allows: beyond is then the first faster one past them)
  function ahead(bp, carry, within) {
    const rows = bp.rows, steps = [];
    let at = costOf(rows[bp.you].r), beyond = null;
    rows.slice(bp.you + 1).forEach(x => {
      if ((carry && x.past) || costOf(x.r) >= at || beyond) return;
      if (within && !within(x)) { beyond = x; return; }
      steps.push(x); at = costOf(x.r);
    });
    return {next: steps[0] || null, then: steps[1] || null, last: steps.length ? steps[steps.length - 1] : null, beyond};
  }
  // What gear can reach, as the breakpoints' fold has it: the most the weapon can carry and 150% IAS on other gear (other
  // gear alone in a form or without a weapon). A frame count past it is "out of reach", not a goal (the full audit of
  // 2026-11-27, AN-01: a chilled, decrepified Zeal's bases read "Fastest 5/4/7 at +2,720").
  function reachOf(s, r) {
    const gearOnly = !!r.p.formBase || !E.BASE[s.w];
    const at = (gearOnly ? 0 : (E.BASE[s.w].m || 0)) + 150;
    const need = row => (gearOnly ? row.gear : row.r.sp.ias);
    return {at, gearOnly, need, within: row => need(row) <= at};
  }
  function update() {
    syncForm();
    if (START && setupKey() !== START.after) START = null;
    el.start.value = START ? START.k : "";
    $("ia-start-undo").hidden = !START;
    if (RESET && setupKey() !== RESET.after) RESET = null;
    $("ia-reset").textContent = RESET ? "Undo reset" : "Reset to the defaults";
    $("ia-reset").disabled = !RESET && isExample();
    $("ia-example").hidden = !isExample();
    renderPasted();
    // a setup from a link: where it came from, and Back to my setup, until the next change (CA-09)
    if (ARRIVED && setupKey() !== ARRIVED.after) ARRIVED = null;
    $("ia-arrived").hidden = !ARRIVED;
    if (ARRIVED) { $("ia-arrived-text").textContent = ARRIVED.text; $("ia-arrived-back").hidden = !ARRIVED.before; }
    $("ia-to-inf-wrap").hidden = S.cls !== "m2";
    handoffLinks();
    R = E.evaluate(S);
    DIFF = lengths(R);
    renderOhNote();
    renderTarget();
    placeFields();
    BP = bpRows(S);
    BPW = BP ? E.weaponBreakpoints(S) : null;  // a form with a weapon: the weapon's IAS has breakpoints of its own
    renderTiles(); renderVerdict(); renderFacts(); renderBreakpoints(); renderBases(); renderGrid(); resetPreview();
    if (S.tab === "how") renderHow();
    $("ia-prev-sec").hidden = !!R.why;  // nothing to play (the IAS audit, RES-06)
    // the answer read out once a change settles (UX-06: the tiles and the verdict re-announced at every keystroke)
    clearTimeout(update.live);
    update.live = setTimeout(() => {
      const vb = $("ia-verdict-bar");
      $("ia-live").textContent = [vb.querySelector(".what"), vb.querySelector(".long")].filter(Boolean).map(x => x.textContent).join(" ");
    }, 900);
    // what the page switched for you (or couldn't), until the next change: under the field you changed (the author,
    // 2026-11-20: "Any kind of error message probably belongs under the field you are making the selection, and not
    // in this middle section"); at the top of the answer only when no field did it (the answer's own fix button)
    document.querySelectorAll(".ias-map .field-notice").forEach(n => n.remove());
    const field = LAST_CTRL && LAST_CTRL.isConnected ? LAST_CTRL.closest(".ia-setup .field") : null;
    if (NOTICE.length && field) {
      const n = document.createElement("small");
      n.className = "field-notice"; n.setAttribute("role", "status"); n.textContent = NOTICE.join(" ");
      field.appendChild(n);
    }
    $("ia-switched").textContent = field ? "" : NOTICE.join(" ");
    $("ia-switched").hidden = !!field || !NOTICE.length;
    NOTICE = [];
    LAST_CTRL = null;
    placeBases();
    fitSetup();
    fitSide();
    scrollBoxes();
    fitBar();
    save();
  }
  // the setup stays in view beside the results where the window is wide and tall enough for all of it
  function fitSetup() {
    const el = document.querySelector(".ias-map .ia-setup");
    if (!el.offsetParent) return;  // another tab is open: measured once the calculator is shown again (CO-06)
    // its top (under the website's header) and the strip at the bottom of the screen, which mustn't cover it
    const head = document.querySelector(".md-header"), top = (el.closest(".md-content") && head ? head.offsetHeight : 0) + 8;
    const want = innerWidth > 980 && el.offsetHeight + top + 16 + $("ia-bar").offsetHeight + 8 <= innerHeight;
    if (want === el.classList.contains("stick")) return;
    const before = el.getBoundingClientRect().top;
    el.classList.toggle("stick", want);
    const moved = el.getBoundingClientRect().top - before;  // stopping, it would jump to the top of its column (UX-04)
    if (!want && Math.abs(moved) > 1) scrollBy(0, moved);
  }
  // where the preview has a column of its own (the page 1,150 pixels wide or more), it too stays in view while you scroll
  // the breakpoints, where it fits the window (the animation's numbers opened under it can make it too tall)
  function fitSide() {
    const el = document.querySelector(".ias-map .ia-side");
    if (!el.offsetParent) return;
    const head = document.querySelector(".md-header"), top = (el.closest(".md-content") && head ? head.offsetHeight : 0) + 8;
    const want = threeCols() && el.offsetHeight + top + 16 + $("ia-bar").offsetHeight + 8 <= innerHeight;
    if (want === el.classList.contains("stick")) return;
    const before = el.getBoundingClientRect().top;
    el.classList.toggle("stick", want);
    const moved = el.getBoundingClientRect().top - before;  // stopping, it would jump back to the top of its column
    if (!want && Math.abs(moved) > 1) scrollBy(0, moved);
  }
  $("ia-det").addEventListener("toggle", fitSide);
  // A table box that scrolls sideways can be scrolled from the keyboard: focusable and named after its table while it
  // scrolls, as the event runs page's (the full audit of 2026-11-27, AC-03: a Reference table had nothing focusable)
  function scrollBoxes() {
    document.querySelectorAll(".ias-map .scroll").forEach(b => {
      if (!(b.scrollWidth > b.clientWidth + 1)) { ["tabindex", "role", "aria-label"].forEach(a => b.removeAttribute(a)); return; }
      const t = b.querySelector("table"), by = t && t.getAttribute("aria-labelledby");
      let h = by ? $(by) : null;
      for (let e = b.previousElementSibling; !h && e; e = e.previousElementSibling) if (/^(H2|H3|SUMMARY)$/.test(e.tagName)) h = e;
      if (!h) { const d = b.closest("details, .ff-form"); h = d && d.querySelector("summary, h3"); }
      b.tabIndex = 0; b.setAttribute("role", "region");
      b.setAttribute("aria-label", `${h ? h.textContent.replace(/\s+/g, " ").trim() : "Table"}, scrolls sideways`);
    });
  }
  // after anything that draws or shows a table: a change, a tab, a fold opened, the window's width
  document.querySelector(".ias-map").addEventListener("toggle", () => scrollBoxes(), true);
  // In the three columns the setup runs about three screens and the answer's column ended after the breakpoints: where
  // the setup leaves 400 px or more beside them, the bases table moves up under the breakpoints (in that column's width
  // with the phone's two-line rows), else it stays under the three columns (the full audit of 2026-11-27, LA-01). The
  // room is measured without the table, so its move can't flip it back.
  const BASES_SEC = $("ia-bases").closest("section"), BASES_HOME = document.createElement("span");
  BASES_HOME.hidden = true; BASES_SEC.before(BASES_HOME);
  function placeBases() {
    const out = document.querySelector(".ias-map .ia-out"), setup = document.querySelector(".ias-map .ia-setup");
    let up = false;
    if (threeCols() && !BASES_SEC.hidden && setup.offsetParent) {
      const used = [$("ia-answer"), $("ia-bp-sec")].reduce((h, x) => h + (x.hidden ? 0 : x.offsetHeight + 14), 0);
      up = setup.offsetHeight - used >= 400;
    }
    if (up !== (BASES_SEC.parentNode === out)) { if (up) out.append(BASES_SEC); else BASES_HOME.after(BASES_SEC); }
    BASES_SEC.classList.toggle("in-col", up);
  }
  // The strip at the bottom keeps to one line: its short form, as a phone's, wherever the long one would wrap (the full
  // audit of 2026-11-27, LA-02: at 200% zoom it took two lines, 13% of the screen)
  function fitBar() {
    const bar = $("ia-verdict-bar");
    bar.classList.remove("short-only");
    if (!bar.clientWidth) return;
    const cs = getComputedStyle(bar), line = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
    if (bar.offsetHeight > line * 1.5) bar.classList.add("short-only");
  }
  // measured again whenever either column changes size: the armory line and the Your character card arrive after the
  // first measure, and a tab shown again has its size back (CO-06: a 1,517 px setup stayed pinned in a 1,500 px window)
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => { fitSetup(); fitSide(); });
    [".ias-map .ia-setup", ".ias-map .ia-side"].forEach(q => { const x = document.querySelector(q); if (x) ro.observe(x); });
  }
  addEventListener("resize", () => {
    clearTimeout(fitSetup.t);
    fitSetup.t = setTimeout(() => {
      if (R && BP_WIDE !== null && BP_WIDE !== threeCols()) renderBreakpoints();  // across the three columns' width
      placeBases(); fitSetup(); fitSide(); whoLines(); scrollBoxes(); fitBar();
    }, 150);
  });
  const partText = p => (p.swings ? p.swings.join("/") : fmt(p.frames));
  const perSecond = p => (landedOf(p) > 1 ? (25 * landedOf(p) / p.frames).toFixed(2) : aps(p.frames));
  // an attack's frames as the page shows them (a normal attack: attack 1 / attack 2) and attacks (hits) a second, held:
  // a normal attack lasts attack 1 or attack 2, half the time each
  const framesOf = r => (r.t.avg && !twin(r) ? r.t.parts.map(p => fmt(p.frames)).join(" / ") : partText(r.t.parts[0]));
  const heldRate = r => (r.t.avg ? (25 / r.t.avg.frames).toFixed(2) : perSecond(r.t.parts[0]));
  // a skill with a cooldown counts the seconds each attack takes, not attacks a second (the full audit of 2026-11-27,
  // AN-03: Joust's 60, 59 and 58 frames all read 0.42 a second); Charge none (its rate counted the strike alone)
  const secsEach = r => (r.t.parts[0].frames / 25).toFixed(2);
  const rateTd = r => (r.p.charge !== undefined ? "" : `<td>${r.p.cd ? secsEach(r) + " s" : heldRate(r)}</td>`);
  const avgText = v => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  // IAS you could do without and keep the frames you have (in human form from the weapon or other gear)
  const spareOf = bp => bp.spare;
  // "a Phase Blade", "an Ettin Axe", "Runic Talons" (a name ending in one s reads as many: no article)
  const article = name => (/[^s]s$/i.test(name) ? "" : /^[aeiou]/i.test(name) ? "an " : "a ") + name;
  // The answer card says what the next two breakpoints cost and what you could do without (its big number already says
  // the frames); the bar says it in one line.
  // why a setup can't be, in the player's words, and a one-click fix where one works (the IAS audit, RES-06): the
  // weapons a skill takes by name, and the first change that makes the setup possible
  const TYPE_WORDS = {thro: "a throwing weapon", miss: "a bow or crossbow", spea: "a spear or javelin", jave: "a javelin",
                      knif: "a dagger", sc9: "a scythe", mele: "a melee weapon", shld: "a shield", h2h: "a claw",
                      comb: "a throwing axe, knife, or javelin"};
  const listOr = xs => listOf(xs, "or");
  let FIX = null;  // the setup change the verdict's button applies
  function whyNot() {
    const p = R.p, sk = p.sk;
    let text = R.why;
    if (sk && !p.merc) {
      if (/another kind/.test(R.why) && sk.ia.length) text = `${sk.n} needs ${listOr(sk.ia.map(t => TYPE_WORDS[t] || t))}.`;
      if (/each hand/.test(R.why) && sk.ib.length) text = `${sk.n} needs ${listOr(sk.ib.map(t => TYPE_WORDS[t] || t))} in each hand.`;
    }
    // the first fix that works: the other hand, the form, or a weapon the class can hold (the last, best of its kind)
    const tries = [];
    if (sk && !p.merc && !sk.fm.includes(S.form)) tries.push([`Switch to ${formWord(sk.fm[0])}${sk.fm[0] === "human" ? "" : " form"}`, {form: sk.fm[0]}]);
    if (/shield/.test(R.why)) tries.push(["Hold a shield", {oh: "shield"}]);
    if (/each hand/.test(R.why)) tries.push(["Hold a second weapon", {oh: "weapon", w2: S.w2 || S.w}]);
    // the kinds the skill names come first (Jab: spears before javelins)
    const named = k => (sk && sk.ia.includes(k) ? 0 : 1);
    kindsOf(S.cls, false).slice().sort((x, y) => named(x[0]) - named(y[0])).forEach(([k]) => {
      const list = basesOf(S.cls, k, false), b = list[list.length - 1];
      if (b) tries.push([`Use ${article(b.n)}`, {w: b.c, wi: 0}]);
    });
    FIX = null;
    for (const [label, patch] of tries) {
      const s = Object.assign({}, S, patch);
      if (patch.oh === "weapon" && !s.w2) continue;
      if (!E.evaluate(s).why) { FIX = {label, patch}; break; }
    }
    return text;
  }
  $("ia-verdict").addEventListener("click", e => {
    if (!e.target.closest("#ia-fix") || !FIX) return;
    Object.assign(S, FIX.patch);
    update();
    $("ia-answer").focus({preventScroll: true});
  });
  // a number of frames and what gives it: "+14% IAS gives 14 frames" (the IAS audit, RES-08: two unitless numbers read badly)
  // (a row that lands more hits in as many frames: "+3% IAS lands all 3 hits")
  const landsMore = r => r.t.parts[0].swings && framesOf(r) === framesOf(R) && landedOf(r.t.parts[0]) > landedOf(R.t.parts[0]);
  const landsTextP = p => (landedOf(p) === p.hits ? `all ${p.hits} hits` : `${landedOf(p)} of the ${p.hits} hits`);
  const landsText = r => landsTextP(r.t.parts[0]);
  const landsVerb = p => (landedOf(p) === 1 ? "lands" : "land");
  const atCooldown = r => !!r.t.cd && r.t.parts[0].frames === r.t.cd;
  // The answer's rows (design E, the author, 2026-11-20): [label, the IAS it takes (null: a row of text), what it gives,
  // an extra]; a row that lands more hits in as many frames says so, a cooldown that holds a faster row back too.
  const rowFrames = f => `<span class="nw">${f}</span> <small>frames</small>`;
  function stepRow(label, n, r, again, fastest) {
    const ias = `+${numTxt(n)}% IAS`;
    if (landsMore(r)) return [label, ias, `<span class="nw">${landsText(r)}</span> <small>land</small>`, ""];
    const extra = [];
    if (fastest) extra.push(`<span class="rx">the fastest</span>`);
    if (atCooldown(r) && !atCooldown(R)) extra.push(`<span class="rx">held back by the cooldown</span>`);
    if (lostOf(r.t.parts[0])) extra.push(`<span class="rx">${landsText(r)} ${landsVerb(r.t.parts[0])}</span>`);
    else if (lostOf(R.t.parts[0]) && !again) extra.push(`<span class="rx ok">&check; ${landsText(r)} land</span>`);
    return [label, ias, rowFrames(framesOf(r)), extra.join(" ")];
  }
  // a cooldown that holds the attack back: it runs from the release, so IAS still helps by bringing that sooner
  const cdRow = () => {
    const q = R.t.parts[0];
    return atCooldown(R) ? ["Cooldown", null, `${R.p.cd} frames from the release on frame ${q.release + 1}` +
      (q.wait ? `; you stand ${q.wait} after the attack` : "") + ". IAS still helps by bringing the release sooner"] : null;
  };
  const rowsHTML = rows => `<div class="ans-rows">` + rows.filter(Boolean).map(([l, i, r, x]) => i === null ?
    `<div class="ans-row"><span class="rl">${l}</span><span class="rt">${r}</span></div>` :
    `<div class="ans-row"><span class="rl">${l}</span><span class="ri">${i}</span><span class="rf">${r}${x ? " " + x : ""}</span></div>`).join("") + `</div>`;
  // where the IAS can come from, under the answer's rows (the first-time visitor audit, WO-01: "IAS on the weapon or
  // other gear: it all adds up." read as a riddle)
  const whereLine = where => `<p class="ans-where">${where}</p>`;
  // a faster frame count past what gear reaches (reachOf): named as out of reach, with the IAS it would take (AN-01)
  const outRow = (x, rch) => ["Out of reach", `+${numTxt(x.gear - S.gear)}% IAS`, rowFrames(framesOf(x.r)),
    `<span class="rx">${numTxt(rch.need(x))}% ${rch.gearOnly ? "on other gear" : "in all"}</span>`];
  function renderVerdict() {
    let card, bar, short;  // short: the strip's one line on a phone (LA-03)
    if (R.why) {
      const text = esc(whyNot());
      card = `<p><b>Not possible:</b> ${text}` + (FIX ? ` <button type="button" class="btn small" id="ia-fix">${esc(FIX.label)}</button>` : "") + "</p>";
      bar = `<b>Not possible:</b> ${text}`;
      short = bar;
    } else if (R.p.fixed) {
      const part = R.t.parts[0];
      card = rowsHTML([["IAS", null, R.p.merc ? "Doesn&rsquo;t change it: the spin sets the pace, a step a game frame" : "Doesn&rsquo;t change it: the skill&rsquo;s own timer sets the pace"]]);
      bar = `<b>${part.frames} frames</b> a hit${part.hits > 1 ? " with each weapon" : ""} (${perSecond(part)} hits a second), whatever the IAS.`;
      short = `<b>${part.frames} frames</b> a hit, whatever the IAS`;
    } else if (R.p.fx) {
      card = rowsHTML([["IAS", null, `Doesn&rsquo;t change it: ${esc(R.p.sk.n)} runs at a fixed speed`]]);
      bar = `<b>${partText(R.t.parts[0])} frames</b>: ${esc(R.p.sk.n)} runs at a fixed speed, whatever the IAS.`;
      short = `<b>${partText(R.t.parts[0])} frames</b>, a fixed speed`;
    } else if (BPW) {
      // a form with a weapon: IAS on the weapon has breakpoints of its own (it also sets the base speed), so both, the
      // weapon's first
      const rch = reachOf(S, R), {next, then, last, beyond} = ahead(BP, false, rch.within), f = framesOf(R), gs = spareOf(BP), ws = BPW.spare;
      const w = ahead(BPW, true), wn = w.next, wt = w.then, now = costOf(R);
      const past = wn ? null : BPW.rows.slice(BPW.you + 1).find(x => x.past && costOf(x.r) < now);
      const weapon = R.p.dual ? "the first weapon" : "the weapon";
      const rows = [];
      if (wn) {
        rows.push(stepRow(R.p.dual ? "First weapon" : "Weapon", wn.wi - S.wi, wn.r));
        if (wt) rows.push(stepRow("Then", wt.wi - S.wi, wt.r));
      } else if (past) rows.push([R.p.dual ? "First weapon" : "Weapon", null, `${framesOf(past.r)} frames takes <b>${numTxt(past.wi)}%</b> IAS, more than ${esc(article(E.BASE[S.w].n))} can carry (${BPW.carry})`]);
      if (next) {
        rows.push(stepRow("Other gear", next.gear - S.gear, next.r, false, !then && !beyond));
        if (then) rows.push(stepRow("Then", then.gear - S.gear, then.r, false, then === last && !beyond));
        else if (beyond) rows.push(outRow(beyond, rch));
      } else if (beyond) rows.push(outRow(beyond, rch));
      else rows.push(["Other gear", null, R.sp.capped ? "Speed is at its cap: more IAS changes nothing" : "More IAS changes nothing"]);
      const less = [gs > 0 ? `<b>${numTxt(gs)}% IAS</b> on other gear` : "", ws > 0 ? `<b>${numTxt(ws)}${gs > 0 ? "%" : "% IAS"}</b> on ${weapon}` : ""].filter(Boolean);
      if (less.length) rows.push(["To spare", null, `${less.join(" or ")}; you&rsquo;d still have ${f} frames`]);
      card = rowsHTML(rows.concat([cdRow()]));
      const bits = [];
      if (wn) bits.push(`<b>+${numTxt(wn.wi - S.wi)}% IAS</b> on ${weapon} ${landsMore(wn.r) ? `lands ${landsText(wn.r)}` : `gives ${framesOf(wn.r)} frames`}` + (wt ? `, <b>+${numTxt(wt.wi - S.wi)}%</b> gives ${framesOf(wt.r)}` : ""));
      if (next) bits.push(`<b>+${numTxt(next.gear - S.gear)}% IAS</b> on other gear ${landsMore(next.r) ? `lands ${landsText(next.r)}` : `gives ${framesOf(next.r)} frames`}` + (then ? `, <b>+${numTxt(then.gear - S.gear)}%</b> gives ${framesOf(then.r)}` : ""));
      else if (beyond) bits.push(`faster on other gear is out of reach`);
      else if (R.sp.capped) bits.push(`more IAS on other gear changes nothing (speed is at its cap)`);
      bar = `<b>${f} frames</b> now${bits.length ? "; " + bits.join("; ") : ""}.`;
      short = `<b>${f} frames</b> · ` + (wn ? `next ${framesOf(wn.r)} at +${numTxt(wn.wi - S.wi)}% on ${weapon}` :
        next ? `next ${framesOf(next.r)} at +${numTxt(next.gear - S.gear)}% on other gear` : beyond ? "faster is out of reach" : R.sp.capped ? "speed at its cap" : "the fastest");
    } else {
      const rows = BP.rows, now = costOf(R), f = framesOf(R), rch = reachOf(S, R);
      let {next, then, last, beyond} = ahead(BP, false, rch.within);
      // losing hits at this speed: the first row where they all land comes first (a slowed Strafe: +6% IAS lands all 5)
      const full = lostOf(R.t.parts[0]) ? rows.slice(BP.you + 1).find(x => !lostOf(x.r.t.parts[0])) : null;
      if (full && rch.within(full)) {
        const after = ahead({rows, you: rows.indexOf(full)}, false, rch.within);
        next = full; then = after.next; last = after.last || full; beyond = after.beyond;
      } else if (full) { next = then = last = null; beyond = full; }
      const best = rows.reduce((a, x) => (costOf(x.r) < costOf(a.r) ? x : a), rows[BP.you]);
      const spare = spareOf(BP);
      const keep = spare > 0 ? ["To spare", `${numTxt(spare)}% IAS`, `<span class="dim">still</span>${rowFrames(f)}`] : null;
      // where the IAS can go: in human form (and for a mercenary) all of it adds up
      const where = R.p.dual ? `IAS on other gear and on the ${R.sp.which} weapon count the same here.` :
        E.BASE[S.w] && !R.p.formBase ? "IAS on the weapon and on other gear count the same here." : "All your IAS counts the same here.";
      bar = `<b>${f} frames</b> now`;
      short = `<b>${f} frames</b> · `;
      if (next) {
        // "Fastest" and "the fastest" only for a row that is (AN-01): past what gear reaches, a row says out of reach
        card = rowsHTML([stepRow("Next", next.gear - S.gear, next.r, false, !then && !beyond && !atCooldown(next.r)),
          then ? stepRow(then === last && !beyond && !atCooldown(then.r) ? "Fastest" : "Then", then.gear - S.gear, then.r, true) :
            beyond ? outRow(beyond, rch) : null,
          keep, cdRow()]) + whereLine(where);
        short += landsMore(next.r) ? `${landsText(next.r)} land at +${numTxt(next.gear - S.gear)}%` : `next ${framesOf(next.r)} at +${numTxt(next.gear - S.gear)}% IAS`;
        bar += `${spare > 0 ? ` (${numTxt(spare)}% IAS to spare)` : ""}; <b>+${numTxt(next.gear - S.gear)}% IAS</b> ${landsMore(next.r) ? `lands ${landsText(next.r)}` : `gives ${framesOf(next.r)} frames${full ? `, ${landsText(next.r)} landing` : ""}`}` +
          (then ? `, <b>+${numTxt(then.gear - S.gear)}%</b> gives ${framesOf(then.r)}.` : beyond ? "; faster is out of reach." : ", the fastest.");
      } else if (beyond) {
        card = rowsHTML([outRow(beyond, rch), keep, cdRow()]) + whereLine(where);
        short += "faster is out of reach";
        bar += `${spare > 0 ? ` (${numTxt(spare)}% IAS to spare)` : ""}: ${framesOf(beyond.r)} frames would take <b>+${numTxt(beyond.gear - S.gear)}% IAS</b> ` +
          `(${numTxt(rch.need(beyond))}% ${rch.gearOnly ? "on other gear" : "in all"}), out of reach.`;
      } else if (costOf(best.r) < now) {  // a channel past its best (a loop under its timer)
        const i = rows.indexOf(best), upto = rows[i + 1] ? rows[i + 1].gear - 1 : best.gear;
        const text = best.gear < 0 ? `Less IAS is faster here: <b>${framesOf(best.r)} frames</b> with ${numTxt(best.r.sp.ias)}% IAS in all` :
          `Less IAS is faster here: <b>${framesOf(best.r)} frames</b> with ${numTxt(best.gear)}${upto > best.gear ? `&ndash;${numTxt(upto)}` : ""}% IAS on other gear`;
        card = rowsHTML([["Faster", null, text]]);
        bar += ": " + text.charAt(0).toLowerCase() + text.slice(1) + ".";
        short += "less IAS is faster";
      } else if (atCooldown(R)) {
        const part = R.t.parts[0], sk = R.p.sk;
        card = rowsHTML([["Cooldown", null, `${esc(sk.n)}&rsquo;s cooldown sets the pace: ${R.p.cd} frames from the release on frame ${part.release + 1}, ` +
          `so <b>${R.t.cd} frames</b> from one to the next` + (part.wait ? ` (the attack itself takes ${part.own}, then you stand ${part.wait})` : "")],
          ["Next", null, R.sp.capped ? "Speed is at its cap: more IAS changes nothing" : "More IAS changes nothing"], keep]);
        bar += `: ${esc(sk.n)}&rsquo;s cooldown sets the pace, more IAS changes nothing` + (spare > 0 ? `; ${spare}% IAS to spare.` : ".");
        short += "the cooldown sets the pace";
      } else {
        card = rowsHTML([["Next", null, R.sp.capped ? "Speed is at its cap: more IAS changes nothing" : "This is the fastest this setup gets"], keep, cdRow()]) +
          (keep ? whereLine(where) : "");
        bar += (R.sp.capped ? ": speed is at its cap, more IAS changes nothing" : ": the fastest this setup gets") +
          (spare > 0 ? `; ${spare}% IAS to spare.` : ".");
        short += R.sp.capped ? "speed at its cap" : "the fastest";
      }
    }
    $("ia-verdict").innerHTML = card;
    // the strip: the attack and, where there's room, whose (AN-01), then the answer in a line (a phone's shorter)
    const what = R.why ? "" : R.p.sk ? R.p.sk.n : "Normal attack", merc = E.MERC[S.cls], w = E.BASE[S.w];
    const who = (merc ? merc.n : E.CLS[S.cls].name) + (w ? ", " + w.n : "");
    $("ia-verdict-bar").innerHTML = (what ? `<span class="what">${esc(what)}<span class="who"> · ${esc(who)}</span></span>` : "") +
      `<span class="long">${bar}</span><span class="short">${short}</span>`;
  }
  // the top of the answer (design E): the attack's name, then its numbers in one box, each over its word (the IAS
  // audit, RES-11: each named after the attack, its unit what a second counts); a normal attack whose two animations
  // take differently long is one number for both, "17 / 18", with the average beside it
  function renderTiles() {
    const box = $("ia-tiles");
    $("ia-answer").classList.toggle("bad", !!R.why);
    if (R.why) { box.innerHTML = ""; return; }
    // where attack 1 and attack 2 take as long, one number (also when the target makes the game draw attack 2)
    const same = twin(R) || (!DIFF && R.t.parts.length === 1 && R.t.parts[0].label === "Attack 2");
    const name = (isExample() ? "Example · " : "") + (R.p.sk ? R.p.sk.n : "Normal attack");
    const part = R.t.parts[0];
    let h;
    if (R.t.parts.length > 1 && !same) {
      const lost = R.t.parts.some(p => p.lost);
      h = hero(name, R.t.parts.map(p => fmt(p.frames)).join(" / "), "frames", R.t.avg ? [[avgText(R.t.avg.frames), "on average"], [heldRate(R), "attacks/s"]] : [], [],
        "attack 1 / attack 2: the game draws either, half the time each" + (lost ? " &middot; attack 2 loses its hit" : ""));
    } else if (part.fixed) h = hero(name, part.frames, "frames a hit", [[perSecond(part), "hits/s"]], [], `whatever the IAS${part.hits > 1 ? " &middot; a hit with each weapon" : ""}`);
    else if (R.p.charge !== undefined) h = hero(name, part.frames, "frames", [], [], `from the moment it connects &middot; its hit on frame ${R.t.hitAt + 1}`);
    else if (part.swings) h = hero(`${name}, ${part.hits} hits`, part.swings.join("/"), "frames, hit by hit", [[part.frames, "frames in all"], [perSecond(part), "hits/s"]],
      lostOf(part) ? [[`${lostOf(part)} lost`, `${landedOf(part)} land${landedOf(part) === 1 ? "s" : ""}`]] : [], "");
    else if (part.channel) h = hero(name, part.frames, "frames a blade", [[aps(part.frames), "blades/s"]], [], "");
    else if (part.hits > 1) h = hero(name, part.frames, "frames", [[part.hits, "hits"], R.p.cd ? [secsEach(R), "seconds each"] : [perSecond(part), "hits/s"]], [], cdSub(part));
    else h = hero(name, part.frames, "frames", [R.p.cd ? [secsEach(R), "seconds each"] : [aps(part.frames), "attacks/s"]], [], [part.lost ? "its hit is lost" : "", cdSub(part)].filter(Boolean).join(" &middot; "));
    box.innerHTML = h;
    box.querySelector(".ans-label").insertAdjacentHTML("afterend", `<p class="ans-setup">${setupLine()}</p>`);
    fitAnswer();
  }
  // The setup the answer is for, in a line under its title, each part a button to its field (the first-time visitor
  // audit, 2026-11-26, AN-01: the box never said which setup it answered; on a phone it comes before the setup):
  // "Paladin with a Berserker Axe, +40% IAS on it · +20% IAS on other gear · Fanaticism level 25"
  function setupLine() {
    const merc = E.MERC[S.cls], w = E.BASE[S.w], w2 = S.oh === "weapon" ? E.BASE[S.w2] : null;
    const shown = k => { const f = $("ia-" + k + "-field"); return !f || !f.hidden; };
    const go = (k, t) => `<button type="button" class="go" data-go="${k}">${t}</button>`;
    const onIt = v => (v ? `+${numTxt(v)}% IAS on it` : "no IAS on it");
    let first = go("cls", merc ? `The ${esc(merc.n)}` : esc(E.CLS[S.cls].name) + (S.form !== "human" ? ` as a ${FORM_NAME[S.form].toLowerCase()}` : ""));
    if (S.form === "wolf" && shown("ww")) first += ` (${go("ww", "Werewolf level " + S.ww)})`;
    if (w) {
      first += ` with ${go("base", esc(article(w.n)))}, ${go("wi", onIt(S.wi))}`;
      if (w2) first += `, and ${go("base2", esc(article(w2.n)))}, ${go("wi2", onIt(S.wi2))}`;
      else if (S.oh === "shield") first += " and a shield";
    } else first += ` with ${go("kind", "no weapon")}`;
    const parts = [first, go("gear", S.gear ? `+${numTxt(S.gear)}% IAS on other gear` : "no IAS on other gear")];
    const lvl = $("ia-lvl-field");
    if (!lvl.hidden && lvl.closest(".ia-setup") && R.p.sk) parts.push(go("lvl", `${esc(R.p.sk.n)} level ${S.lvl}`));
    // and the other fields that change the answer while they're shown in the setup (the full audit of 2026-11-27,
    // AN-05: Joust with Zerae's Resolve read as if without it, 62 frames instead of 24)
    if (shown("tg") && R.p.sk) parts.push(go("tg", `${S.tg} target${S.tg === 1 ? "" : "s"} in range`));
    if (DIFF && E.TGT[S.mon] && $("ia-mon-field").closest(".ia-setup")) parts.push(go("mon", `against ${esc(article(E.TGT[S.mon].n))}`));
    if (S.cdr && shown("cdr")) parts.push(go("cdr", esc(S.cdr)));
    if (S.map && shown("map")) parts.push(go("map", `${signTxt(S.map)}% IAS from a map`));
    if (S.fana) parts.push(go("fana", `Fanaticism level ${S.fana}`));
    if (S.frenzy && shown("frenzy")) parts.push(go("frenzy", `Frenzy level ${S.frenzy}`) + (shown("fst") ? `, ${S.fst} charge${S.fst === 1 ? "" : "s"}` : ""));
    if (S.inc && shown("inc")) parts.push(go("inc", `Increased Speed, ${S.inc} hard point${S.inc === 1 ? "" : "s"}`));
    if (S.bos && shown("bos")) parts.push(go("bos", `Burst of Speed, ${S.bos} hard point${S.bos === 1 ? "" : "s"}`));
    if (S.hustle) parts.push(go("hustle", "Hustle armor"));
    if (S.chill) parts.push(go("chill", "chilled"));
    SLOWS.forEach(sl => { if (S[sl.k] && shown(sl.k)) parts.push(go(sl.k, `${esc(sl.name)} ${signTxt(S[sl.k])}%`)); });
    if (S.ping && shown("ping")) parts.push(go("ping", PING_WORDS[E.pingOf(S)]));
    return parts.join(" · ") + ` <span class="change">· ${go("start", "Change ↓")}</span>`;
  }
  // a part of that line, or the example's armory link: to its field, focused (the field in the middle of the screen,
  // clear of the website's header and the strip at the bottom)
  function goToField(input) {
    if (!input) return;
    (input.closest(".field") || input).scrollIntoView({block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    input.focus({preventScroll: true});
  }
  $("ia-answer").addEventListener("click", e => {
    const b = e.target.closest(".ans-setup [data-go]");
    if (b) goToField($("ia-" + b.dataset.go));
  });
  $("ia-example-arm").addEventListener("click", e => { e.preventDefault(); goToField(document.querySelector(".ias-map .ez-arm-name")); });
  // a cooldown held back: the attack's own frames and the wait (the author, 2026-11-20: "make the page respect cooldowns")
  const cdSub = part => (part.wait ? `<b>its cooldown</b>: ${part.own} frames attacking, ${part.wait} waiting` :
    part.cd ? `its cooldown would allow one every ${part.cd}` : "");
  // the top: its label, the big number and its word, the other numbers each over its word, a lost hit in orange, a note
  const hero = (label, value, unit, stats, warn, note) => `<p class="ans-label">${esc(label)}</p><div class="ans-box"><div class="ans-nums">` +
    `<div class="ans-n main"><b>${esc(fmt(value))}</b><span>${unit}</span></div>` +
    stats.map(([n, w]) => `<div class="ans-n"><b>${n}</b><span>${w}</span></div>`).join("") +
    warn.map(([n, w]) => `<div class="ans-n warn"><b>${n}</b><span>${w}</span></div>`).join("") + `</div></div>` +
    (note ? `<p class="ans-note">${note}</p>` : "");
  // the numbers on one line (the author, 2026-11-20: split across two lines "it does not look good"): the big number
  // shrinks first (to about 26 px), then everything (the words to 11 px at the least); a sequence too long even then gets
  // the first line to itself and the other numbers share the second evenly
  function fitAnswer() {
    const row = document.querySelector(".ias-map .ans-nums");
    if (!row || !row.clientWidth) return;
    const over = () => row.scrollWidth > row.clientWidth + 1;
    const set = (km, k) => { row.style.setProperty("--km", km); row.style.setProperty("--k", k); };
    const fit = () => {
      let km = 1, k = 1;
      set(km, k);
      while (over() && km > 0.66) { km = +(km - 0.04).toFixed(2); set(km, k); }
      while (over() && k > 0.86) { k = +(k - 0.04).toFixed(2); set(km, k); }
    };
    row.classList.remove("stack");
    fit();
    if (over()) { row.classList.add("stack"); fit(); }
  }
  // again when the card's width changes (the layout's columns, a phone turned) and once the page's font has loaded
  if (window.ResizeObserver) {
    let lastW = 0;
    new ResizeObserver(es => { const w = Math.round(es[0].contentRect.width); if (w !== lastW) { lastW = w; requestAnimationFrame(fitAnswer); } }).observe($("ia-answer"));
  }
  try { document.fonts.ready.then(fitAnswer); } catch (e) { /* no font loading API */ }
  // an animation in words, its code after it where shown (the IAS audit, RES-13): "Amazon attack 1, two-handed thrust"
  function animWords(code, p) {
    const tok = code.slice(0, 2), mode = code.slice(2, 4), wc = code.slice(4).toLowerCase();
    if (p && p.merc) return `the ${p.merc.n}'s ${MODE_NAME[mode] || mode}`;
    const form = tok === "40" ? "Werewolf" : tok === "TG" ? "Werebear" : "";
    const who = form || (D.cls.find(c => c[2] === tok) || [0, tok])[1];
    return `${who} ${MODE_NAME[mode] || mode}${form ? "" : ", " + (WC_NAME[wc] || wc)}`;
  }
  const cap1 = t => t.charAt(0).toUpperCase() + t.slice(1);
  function animTitle() {
    const p = R.p;
    // a mercenary always shows its own animation, whatever it holds (RES-10)
    if (p.merc) return p.seq ? `${p.sk.n}, the ${p.merc.n}'s own sequence of ${R.t.len} steps` : `${cap1(animWords(p.anims[0].code, p))}, its own animation whatever it holds`;
    if (p.seq) return `${p.sk.n}'s sequence, ${R.t.len} steps, ${WC_NAME[p.wc] || p.wc}${staffWhy(p.wc)}`;
    const words = animWords(p.anims[0].code, p) + staffWhy(p.anims[0].code.slice(4).toLowerCase());
    return p.anims.length > 1 ? words.replace(MODE_NAME[p.anims[0].mode], "attack 1 or attack 2") : words;
  }
  // a two-handed axe, hammer or polearm swings with the staff animation (AN-04: "a sequence (staff)" for an Ogre Maul)
  function staffWhy(wc) {
    const w = E.BASE[S.w];
    if (wc !== "stf" || !w || w.k === "staf" || /staves?/i.test(KIND_NAME[w.k] || "")) return "";
    return ` (the game swings two-handed axes, hammers, and polearms with the staff animation)`;
  }
  // ---------------------------------------------------------------- how the numbers give the frames
  // One account of a setup's working, step by step, with the numbers before the game rounds them and what it keeps:
  // drawn compact under The animation's numbers (a label and the working: the author, 2026-11-18, "18 × 256 / 309 =
  // 14.9, which rounds up to 15, minus 1 = 14 game frames") and in full on How It's Worked Out (a title, a lead
  // sentence, the working), so the two read alike and can't drift (the IAS audit, CODE-01 / MATH-06).
  const MINUS = "&minus;";
  const sgn = v => (v < 0 ? MINUS : "") + Math.abs(v).toLocaleString("en-US");  // a signed number, the minus sign a real one
  const term = (v, what) => `${v < 0 ? MINUS : "+"} ${Math.abs(v)}${what ? " " + what : ""}`;  // a term of a sum: − 50 Chilled
  // the weapon's speed modifier taken away, with its own sign: "− 5 WSM", "− (−30 WSM)" (the first-time visitor audit,
  // TA-04: "+ 30 WSM" for a Phase Blade's −30 took a moment to read)
  const wsmTerm = (w, what) => (w < 0 ? `${MINUS} (${sgn(w)}${what ? " " + what : ""})` : term(-w, what));
  function dec(x) {  // enough decimals that a value just off a whole number doesn't read as one
    let d = 2;
    while (d < 6 && Number.isInteger(+x.toFixed(d))) d++;
    return (x < 0 ? MINUS : "") + Math.abs(x).toFixed(d);
  }
  const fml = s => `<span class="formula">${s}</span>`;
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");  // 1st, 2nd, 11th
  const PING_WORDS = ["in single player", "online with about 40 ms ping", "online with about 80 ms ping"];
  // a division the game rounds toward zero, and what it keeps
  const downTo = (x, kept, unit) => (Number.isInteger(x) ? "= " : `= ${dec(x)}, rounded ${x < 0 ? "toward zero" : "down"}: `) +
    `<b>${sgn(kept)}${unit ? " " + unit : ""}</b>`;
  // a division the game rounds up, then what it adds (−1 held; +1 / +2 a mercenary's AI; a mercenary's animation at
  // least 2 frames)
  function upTo(x, add, frames, unit, atLeast) {
    const c = Math.ceil(x);
    const then = (atLeast && c < atLeast ? `, at least ${atLeast}` : "") + (add < 0 ? `, minus ${-add}` : add > 0 ? `, plus ${add}` : "");
    return (Number.isInteger(x) ? `= ${c}` : `= ${dec(x)}, rounded up to ${c}`) + then + `: <b>${fmt(frames)} ${unit}</b>`;
  }
  // {k, label, title, html, lead} per step: label and html for the compact list, title, lead and html for the tab
  function calcRows(s, r) {
    const p = r.p, sp = r.sp, t = r.t, rows = [], w = E.BASE[s.w];
    const add = (k, label, title, html, lead) => rows.push({k, label, title, html, lead: lead || ""});
    if (p.fixed) return rows;  // Whirlwind, Blade Dance: their timer, whatever the speed (stepsFor says so)
    if (!sp.fx) {
      const own = p.dual ? `${sp.weaponIAS} on the ${sp.which} weapon (the one that counts)` : `${sp.weaponIAS} on the weapon`;
      add("ias", "Total IAS", "Add up your IAS", `${own} + ${sp.gear} from other gear` + (sp.inc ? ` + ${sp.inc} from Increased Speed` : "") +
        (sp.map ? ` ${term(sp.map, "from the map")}` : "") + ` = <b>${sgn(sp.ias)}% IAS</b>`);
      if (sp.ias) add("eias", "EIAS", "Diminishing returns",
        `${fml(`120 &times; ${sgn(sp.ias)} &divide; (120 ${term(sp.ias)})`)} ${downTo(120 * sp.ias / (120 + sp.ias), sp.eias, "EIAS")}`);
    }
    const terms = ["100"].concat(sp.parts.map(([what, v]) => term(v, esc(what))));
    if (!sp.fx) {
      if (sp.wsm) terms.push(wsmTerm(sp.wsm, "WSM"));
      if (sp.eias) terms.push(term(sp.eias, "EIAS"));
      if (sp.sq) terms.push(term(-30, "sequence"));
      if (p.charge !== undefined) terms.push(term(p.charge, "Charge"));
    }
    add("speed", sp.fx ? "Other animation rate" : "Speed", sp.fx ? "The other animation rate" : "Work out your speed",
      `${fml(terms.join(" "))} = ${sp.raw !== sp.speed ? `${sgn(sp.raw)}, kept between 15 and ${sp.hi}: ` : ""}<b>${sp.speed}</b>`,
      sp.fx ? `${esc(p.sk.n)} isn't drawn at attack speed but at the game's other animation rate: IAS, the weapon's speed, and the skills' speed don't count.` : "");
    const fb = p.formBase;
    if (fb) {
      const h = fb.weaponTime ? E.A[fb.weaponTime] : null;
      if (h && w) {
        const ar = Math.trunc((100 - w.w + fb.own) * h[1] / 100);
        // the result named H, as the next step uses it (the full audit of 2026-11-27, TA-02: "÷ H" came unnamed)
        add("H", "Weapon time (H)", "The weapon's time, H",
          `${fml(`${h[0]} &times; 256 &divide; ((100 ${wsmTerm(w.w)} + ${fb.own}) &times; ${h[1]} &divide; 100)`)} = ${fml(`${h[0]} &times; 256 &divide; ${ar}`)} ${downTo(h[0] * 256 / ar, fb.H, "frames").replace("<b>", "<b>H = ")}`,
          `In a form the base speed comes from your weapon: your ${esc(E.CLS[s.cls].name)}'s own attack 1 with it, at 100 &minus; its speed modifier + its own ${fb.own}% IAS (not diminished):`);
      } else add("H", "Weapon time (H)", "The weapon's time, H", `<b>H = ${fb.H} frames</b>`,
        fb.weaponTime ? "In a form the base speed comes from your weapon:" : "In a form the base speed comes from your weapon; with no weapon the time is 19 frames:");
      if (fb.at === "start" && fb.H > 0 && Math.trunc(fb.len * 256 / fb.H) === t.base)
        add("base", "Base speed", "The form's base speed", `${fml(`${fb.len} &times; 256 &divide; ${fb.H}`)} ${downTo(fb.len * 256 / fb.H, t.base)}`,
          `${esc(p.sk.n)} works it out again as it starts, from its own ${fb.len} frames &times; 256 &divide; H (other attacks keep the ${fb.stand} standing frames before them):`);
      else if (fb.H > 0 && Math.trunc(fb.stand * 256 / fb.H) === t.base)
        add("base", "Base speed", "The form's base speed", `${fml(`${fb.stand} &times; 256 &divide; ${fb.H}`)} ${downTo(fb.stand * 256 / fb.H, t.base)}`,
          `Its ${fb.stand} standing frames &times; 256 &divide; H:`);
    }
    // the parts to work out: a normal attack's attack 1 and attack 2 where they aren't as long, else the first
    const parts = t.parts.length === 2 && (!twin(r) || DIFF) ? t.parts : [t.parts[0]];
    const two = parts.length === 2;
    const rateRow = (q, label) => add("rate", label, label, `${fml(`${q.base} &times; ${sp.speed} &divide; 100`)} ${downTo(q.base * sp.speed / 100, q.rate)}`,
      "The base speed &times; speed &divide; 100, where one animation frame is 256:");
    if (p.charge !== undefined) add("rate", "Rate per frame", "Rate per frame", `the speed itself, at most 256: <b>${t.rate}</b>`,
      "When the charge connects, the game plays the strike, the last 7 steps of its sequence, at a rate of its own, with no base speed:");
    else if (two && parts[0].rate !== parts[1].rate) parts.forEach(q => rateRow(q, `Rate per frame, ${q.label.toLowerCase()}`));
    else rateRow(parts[0].base !== undefined ? parts[0] : {base: t.base, rate: t.rate}, "Rate per frame");
    const part = t.parts[0];
    if (p.charge !== undefined) {
      const x = 7 * 256 / t.rate;
      add("frames", "Frames", "Count the frames", `${fml(`7 &times; 256 &divide; ${t.rate}`)} ${Number.isInteger(x) ? "=" : `= ${dec(x)}, rounded up:`} <b>${part.frames} frames</b> from the moment it connects, its hit on frame ${t.hitAt + 1}`);
    } else if (p.channel) {
      const at = p.channel.at, tm = p.channel.timer;
      add("loop", tm ? "Loop" : "Frames", tm ? "The channel's loop" : "Count the frames",
        `${fml(`${at} &times; 256 &divide; ${t.rate}`)} ${upTo(at * 256 / t.rate, 2, t.loop, "frames a loop")}`,
        `Held, the game casts ${esc(p.sk.n)} again each time it reaches step ${at}; counted in game, a loop takes the frames to get there plus 2:`);
      if (tm) add("frames", "Frames", "Count the frames", `${fml(`max(${t.loop}, ${tm} + 1)`)} = <b>${part.frames} frames</b> a blade`,
        `Its own timer allows a blade every ${tm} game frames at most; counted in game, a held ${esc(p.sk.n)} throws one about every ${tm + 1} once the loop is that short:`);
    } else if (p.merc && part.arrows) {
      // the Act 1 Rogue's Strafe (mercRollback, the full audit of 2026-11-27, DA-01)
      add("frames", "Frames", "Count the frames", `${part.swings.join(" + ")} = <b>${part.frames} frames</b>, the arrows on frames ${listOf(part.arrows.map(String))}`,
        `The game makes the ${part.hits} arrows on its own, each when the animation reaches its frame ${p.rollback.action + 1}, the swing going back to ` +
        `${100 - p.rollback.pct}% of the game frames it has run after each but the last. Each arrow ends its length, and the last length runs on to ` +
        `the animation&rsquo;s end and the frame the mercenary&rsquo;s AI starts the next:`);
    } else if (p.merc) {
      const len = p.seq ? t.len : part.anim.frames;
      add("frames", "Frames", "Count the frames", `${fml(`${len} &times; 256 &divide; ${t.rate}`)} ${upTo(len * 256 / t.rate, p.seq ? 2 : 1, part.frames, "frames", p.seq ? 0 : 2)}`,
        p.seq ? `From one ${esc(p.sk.n)} to the next: the sequence, then two frames before the mercenary's AI starts the next:` :
          "From one attack to the next: the animation (at least 2 frames), then a frame before the mercenary's AI starts the next:");
    } else if (part.swings) {
      if (part.slow !== undefined) {
        // Fury as a werewolf: the game's own, faster Fury finishes first, and your character speeds up when told
        const a = part.anim, g = E.serverHits(part.hits, p.rollback.action, a.frames, a.start, part.rate2, p.rollback.pct);
        add("rate2", "The game's rate", "The game's own " + p.sk.n,
          `${fml(`${fb.len} &times; 256 &divide; ${fb.H}`)} ${downTo(fb.len * 256 / fb.H, part.base2)}, ${fml(`${part.base2} &times; ${sp.speed} &divide; 100`)} ${downTo(part.base2 * sp.speed / 100, part.rate2)}`,
          `The game runs its own ${esc(p.sk.n)} from the attack&rsquo;s own ${fb.len} frames, faster than yours from the ${fb.stand} standing ones:`);
        const late = part.from - part.endAt;
        add("end", "The game finishes", "When the speed-up comes",
          `its hits ${g.join(", ")} frames in; its last swing runs on: <b>finished ${part.endAt} frames in</b>; your ${esc(p.sk.n)} speeds up ` +
            (late ? `${late === 1 ? "a frame" : late + " frames"} later, from its ${nth(part.from)} frame` : `from that frame`),
          `The game makes the hits on its own side at that rate, each swing going back to the start, and finishes before you; standing again ends ${esc(p.sk.n)}&rsquo;s own short-lived state, and your character works its speed out again when the game&rsquo;s message of it arrives` +
            (late ? `, about a frame later online for every 40 ms of ping:` : `, in single player on that very frame:`));
      }
      // each hit ends its length and the last length runs on to the swing's end, the hits' frames said (the full audit
      // of 2026-11-27, TA-01: "each hit on its length's last frame" isn't true of the last, and "runs to the hit again,
      // 3 times" read as four hits)
      const hf = rollbackHitFrames(p, part);
      add("frames", "Frames", "Count the frames", `${part.swings.join(" + ")} = <b>${part.frames} frames</b>` +
          (hf.length > 1 ? `, the hits on frames ${listOf(hf.map(String))}` : ""),
        `The swing runs to its hit ${part.hits} times in all, rolling back ${p.rollback.pct >= 100 ? "all the way" : p.rollback.pct + "%"} after each but the last` +
          (part.slow !== undefined ? `, moving on ${part.rate} a frame and ${part.rate2} from its ${nth(part.from)} frame on` : "") +
          `. Hit by hit: each hit ends its length, and the last length runs on to the swing&rsquo;s end:`);
      if (part.slow !== undefined) add("slow", "Without the speed-up", "Without the speed-up",
        `${part.slowSwings.join(" + ")} = ${part.slow} frames`, `At your swing&rsquo;s own rate all the way, it would take:`);
      if (part.server) {
        const made = part.server.length, box = g => g + 1;
        add("land", "Hits that land", "Count the hits that land",
          (made < part.hits ? `the game makes ${made} of the ${part.hits} (its next swing starts past the hit)` : `the game&rsquo;s hits on frames ${part.server.map(box).join(", ")}`) +
          `; your next attack starts on frame ${part.frames + 1}: <b>${landsTextP(part)} ${landsVerb(part)}</b>`,
          `The game makes ${esc(p.sk.n)}'s hits on its side: after each it goes back by the frames the swing has taken &times; ${100 - p.rollback.pct}%, not by the animation's frame. A hit it hasn't made when your next attack starts is lost; one on that very frame lands, though a change in ping can make it miss:`);
      }
    } else if (part.miss !== undefined) {
      // Feral Rage: the game works the speed out again when it hits, and the rest of the swing runs faster
      const a = part.anim, h = a.hits.length ? a.hits[0] : a.frames - 1, end = (a.frames - a.start) * 256;
      add("rate2", "Rate once it hits", "The rate once it hits",
        `${fml(`${fb.len} &times; 256 &divide; ${fb.H}`)} ${downTo(fb.len * 256 / fb.H, part.base2)}, ${fml(`${part.base2} &times; ${sp.speed} &divide; 100`)} ${downTo(part.base2 * sp.speed / 100, part.rate2)}`,
        `When ${esc(p.sk.n)} hits, the game works the speed out again, from the attack&rsquo;s own ${fb.len} frames instead of the ${fb.stand} standing ones:`);
      const late = part.from - part.hitAt;
      add("hit", "The hit", "When the speed-up comes",
        `${fml(`${h} &times; 256 &divide; ${part.rate2}`)} ${upTo(h * 256 / part.rate2, 0, part.hitAt, "frames in", 1)}` +
          (late ? `; your swing speeds up ${late === 1 ? "a frame" : late + " frames"} later, from its ${nth(part.from)} frame` : `; your swing speeds up from that frame`),
        `The game makes the hit on its own side, at that faster rate, as its animation reaches frame ${h + 1}` +
          (late ? `; online, the game&rsquo;s message of it reaches your character a frame later for every 40 ms of ping:` : `; in single player the game&rsquo;s message of it arrives on that frame:`));
      const steps = [];
      for (let j = 1, pos = 0; j <= part.frames; j++) { pos += j < part.from ? part.rate : part.rate2; steps.push(pos); }
      const last = steps[steps.length - 1], r = part.frames < part.from ? part.rate : part.rate2;
      add("frames", "Frames", "Count the frames",
        `${steps.map(numTxt).join(", ")}; ${fml(`${numTxt(last)} + ${r}`)} = ${numTxt(last + r)}, ${last + r > end ? "past" : "at"} ${numTxt(end)}: <b>${part.frames} frames</b>`,
        `Frame by frame it moves on ${part.rate} a frame, and ${part.rate2} a frame from its ${nth(part.from)} frame on; it ends on the frame where one more step would reach the end, ${a.frames} &times; 256 = ${numTxt(end)}:`);
      add("miss", "When it misses", "When it misses",
        `${fml(`${a.frames} &times; 256 &divide; ${part.rate}`)} ${upTo(a.frames * 256 / part.rate, -1, part.miss, "frames")}`,
        "A miss doesn&rsquo;t speed it up:");
    } else {
      parts.forEach(q => {
        const len = p.seq ? t.len : q.anim.frames, start = p.seq ? 0 : q.anim.start, rate = q.rate || t.rate;
        const what = start ? `(${len} &minus; ${start}) &times; 256 &divide; ${rate}` : `${len} &times; 256 &divide; ${rate}`;
        add("frames", two ? q.label : "Frames", two ? q.label : "Count the frames", `${fml(what)} ${upTo((len - start) * 256 / rate, -1, q.frames, "frames")}`,
          start ? `It starts ${start} frame${start > 1 ? "s" : ""} into its animation, so ${start === 1 ? "that one doesn't" : "those don't"} count:` : "");
      });
      if (two && t.avg && !twin(r)) add("avg", "Held, on average", "Attack 1 or attack 2",
        `${fml(`(${parts[0].frames} + ${parts[1].frames}) &divide; 2`)} = <b>${avgText(t.avg.frames)} frames</b>`,
        "The game draws attack 1 or attack 2 at random, half the time each, and a held attack lasts as long as the one drawn:");
    }
    // a cooldown: it runs from the release, and the next attack waits for it (traced 2026-11-20)
    if (part.cd && part.anim) {
      const a = part.anim, h = a.hits.length ? a.hits[0] : a.frames - 1, it = p.cdItem, n = lvOf(p.sk.cd, s.lvl);
      const what = a.start ? `(${h} &minus; ${a.start}) &times; 256 &divide; ${part.rate}` : `${h} &times; 256 &divide; ${part.rate}`;
      add("release", "Release", "When the cooldown starts", `${fml(what)} ${upTo((h - a.start) * 256 / part.rate, 0, part.release, "frames in", 1)}, so it is released on <b>frame ${part.release + 1}</b>`,
        `The cooldown starts when ${esc(p.sk.n)} does what it does, on its animation&rsquo;s frame ${h + 1}, the game frame it schedules that on:`);
      add("cd", "Cooldown", "Wait for the cooldown",
        `${fml(`max(${part.own !== undefined ? part.own : part.frames}, ${part.release} + ${p.cd}${part.ping ? ` + ${part.ping}` : ""})`)} = <b>${part.frames} frames</b>`,
        `${esc(p.sk.n)}&rsquo;s cooldown is ${n} frames at skill level ${Math.max(1, Math.min(60, s.lvl || 1))}` + (it ? `, ${it[1]} less with ${esc(it[0])}` : "") +
        `. Held, the game starts the next one only when the cooldown has run out, ${p.cd} frames after the release` +
        (part.ping ? `, and online ${part.ping === 1 ? "a frame" : part.ping + " frames"} more here for your ping (the game&rsquo;s message that it has run out has to reach you, and your next request the game)` : "") +
        `; the attack itself may be over sooner:`);
    }
    return rows;
  }
  // the game frames a rollback attack's hits come on, counted from 1, as the preview's strip marks them (timeline())
  function rollbackHitFrames(p, part) {
    const a = part.anim, act = p.rollback.action * 256, out = [];
    let left = p.rollback.hits, pos = a.start * 256;
    for (let i = 0; i < part.frames; i++) {
      const hit = left > 0 && pos >= act;
      if (hit) out.push(i + 1);
      const r = part.from !== undefined && i + 1 >= part.from ? part.rate2 : part.rate;
      pos = hit && --left > 0 ? Math.trunc(((pos >> 8) * (100 - p.rollback.pct)) / 100) * 256 + r : pos + r;
    }
    return out;
  }
  function renderMath() {
    const box = $("ia-fsteps"), rows = calcRows(S, R);
    box.hidden = !rows.length;
    box.innerHTML = !rows.length ? "" : `<h3>How these numbers give the frames</h3><ol>${rows.map(x => `<li><span>${esc(x.label)}</span><span>${x.html}</span></li>`).join("")}</ol>` +
      `<p>Length counts animation frames at the base speed, 256 to a frame; each game frame moves the animation on by the rate per frame.</p>`;
  }
  // the animation's numbers and notes, folded under the preview; the notes that change how to read the answer also go
  // in the answer card
  /* Where the breakpoint line on the character screen counts this setup otherwise, its number and why, in the answer
     (the full audit of 2026-11-27, MA-02: a port of that line's code over 113,848 setups differed only here, and players
     compare the two): a skill's own speed it leaves out (Split Throw's always; Double Swing's and Dragon Tail's with two
     weapons), a frame more for Whirlwind and Blade Dance with two weapons, Charge's strike as 8 steps, and a normal
     attack's attack 1 alone. Mercenaries have their own note. */
  function screenSays() {
    const p = R.p, sk = p.sk, line = "The breakpoint line on the character screen";
    if (R.why || p.merc) return "";
    if (sk && sk.ar && (p.dual || (sk.id !== 133 && sk.id !== 270))) {
      const r = E.evaluate(Object.assign({}, S, {other: (S.other || 0) - sk.ar})), g = r.why ? "" : framesOf(r);
      const own = sk.id === 133 || sk.id === 270;  // counted with one weapon
      return g && g !== framesOf(R) ? `${line} says ${g} frames here: it leaves out ${esc(sk.n)}&rsquo;s own ${signTxt(sk.ar)} speed${own ? " with two weapons" : ""}.` : "";
    }
    if (p.fixed && p.dual) return `${line} says ${p.fixed + 1} frames here: it counts a frame more with two weapons.`;
    if (p.charge !== undefined) {
      const g = Math.ceil(2048 / R.sp.speed) - 1;
      return g !== R.t.parts[0].frames ? `${line} says ${g} frames here: it counts Charge&rsquo;s strike as 8 steps, the game its last 7.` : "";
    }
    if (DIFF && !sk && (R.t.parts.length > 1 || R.t.parts[0].label === "Attack 2")) {
      const a1 = (R.t.parts.length > 1 ? R : E.evaluate(Object.assign({}, S, {mon: ""}))).t.parts[0];
      return `${line} shows attack 1&rsquo;s ${a1.frames} frames only.`;
    }
    return "";
  }
  function renderFacts() {
    const facts = $("ia-facts"), notes = $("ia-notes"), h = $("ia-det-h"), keyBox = $("ia-keynotes");
    $("ia-det").hidden = !!R.why;
    if (R.why) { facts.innerHTML = ""; notes.innerHTML = ""; keyBox.innerHTML = ""; $("ia-fsteps").innerHTML = ""; return; }
    renderMath();
    const p = R.p, sp = R.sp, t = R.t;
    // a sequence by its skill, no number or internal name; an animation's code as the Reference lists it (the full audit
    // of 2026-11-27, AN-04: "sequence 11", "seq_act2guardjab")
    const code = p.seq ? "" : p.anims.map(a => a.code).join(" / ");
    h.innerHTML = `The animation&rsquo;s numbers <small>${esc(animTitle())}${code ? ` <code class="nw">${esc(code)}</code>` : ""}</small>`;
    const key = [];
    if (p.merc) key.push(p.fixed ? `The breakpoint line on the character screen says ${p.sk.mw === 1 ? "1 frame" : p.sk.mw + " frames"} here (the skill&rsquo;s own hit timer); the spin sets the pace, a hit every ${t.parts[0].frames} frames.` :
      p.rollback ? `Frames here are from one Strafe to the next; the character screen has no breakpoint line for a mercenary&rsquo;s Strafe.` :
      `Frames here are attack to attack, ${p.seq ? 3 : 2} more than the breakpoint line on the character screen shows; the breakpoints are the same.`);
    const scr = screenSays();
    if (scr) key.push(scr);
    const twoDiffer = p.dual && !p.fixed && (S.w !== S.w2 || S.wi !== S.wi2);
    if (twoDiffer) key.push((sp.which === "first" ? "Two weapons: only the first one's speed modifier and IAS count." : "Two weapons: only the second one's speed modifier and IAS count.") +
      (p.formBase ? " In a form the first one also sets the base speed." : ""));
    if (t.parts.some(x => x.lost)) key.push("Attack 2 ends before attack 1's hit frame, where the game makes the hit: an attack drawn as attack 2 loses its hit.");
    if (!p.merc && p.sk && p.sk.id === FRENZY && !S.frenzy) key.push("Frenzy's own speed isn't counted: its level is 0 (under Attack).");
    if (p.form === "wolf" && !S.ww) key.push("The Werewolf skill's own speed isn't counted: its level is 0 (under Form).");
    // a speed-up during the swing: in the answer only where it changes the frames, or where online loses what single
    // player gains (the first-time visitor audit, 2026-11-26, AN-03: "but here that comes too late to save a frame"
    // changed nothing and read as a riddle)
    const fr = t.parts[0];
    const solo = (fr.miss !== undefined || fr.slow !== undefined) && E.pingOf(S) ? E.evaluate(Object.assign({}, S, {ping: 0})).t.parts[0] : null;
    const late = solo && solo.frames < fr.frames;  // online, the speed-up comes too late to save the frame it saves alone
    if (fr.miss !== undefined && (fr.miss !== fr.frames || late)) key.push(late && fr.miss === fr.frames ?
      `${esc(p.sk.n)} finishes its swing faster once it hits: ${solo.frames} frames in single player, but online the speed-up comes too late here: <b>${fr.frames} frames</b>, hit or miss.` :
      `${esc(p.sk.n)} finishes its swing faster once it hits: <b>${fr.frames} frames</b> when it hits ${PING_WORDS[E.pingOf(S)]}, ${fr.miss} when it misses.`);
    if (fr.slow !== undefined && (fr.slow !== fr.frames || late)) {
      const own = `As a ${FORM_NAME[S.form].toLowerCase()}, the game plays its own ${esc(p.sk.n)} faster than the one you see, and once it ends your swings speed up to match`;
      key.push(late && fr.slow === fr.frames ? `${own}: ${solo.frames} frames in single player, but online that comes too late here: <b>${fr.frames} frames</b>.` :
        `${own}: <b>${fr.frames} frames</b> ${PING_WORDS[E.pingOf(S)]}, ${fr.slow} without the speed-up.`);
    }
    keyBox.innerHTML = key.map(x => `<li>${x}</li>`).join("");
    keyBox.hidden = !key.length;
    const f = sp.fx ? [["Other animation rate", sp.speed], ["Base speed", t.base], ["Rate per frame", t.rate], ["Length", t.len + " frames"]] :
      [["Total IAS", numTxt(sp.ias)], ["EIAS", numTxt(sp.eias)], ["WSM counted", signTxt(sp.wsm)], ["Skill speed", signTxt(sp.skill)],
       ["Speed", sp.speed + (sp.capped ? " (cap)" : "")], ["Base speed", t.base], ["Rate per frame", t.rate],
       ["Length", t.len + " frames"]];
    if (!p.seq && p.anims[0].start) f.push(["Starts", `${p.anims[0].start} frame${p.anims[0].start > 1 ? "s" : ""} in`]);
    if (p.charge !== undefined) f.splice(f.findIndex(([k]) => k === "Base speed"), 1);  // the strike's rate is the speed itself
    if (p.formBase) f.push(["Weapon time (H)", p.formBase.H]);
    if (p.formBase && p.formBase.at !== "start") f.push(["Standing frames", p.formBase.stand]);
    if (fr.miss !== undefined) f.push(["Rate once it hits", fr.rate2], ["Faster from", `its ${nth(fr.from)} frame`], ["When it misses", `${fr.miss} frames`]);
    if (fr.slow !== undefined) f.push(["The game's rate", fr.rate2], ["The game finishes", `${fr.endAt} frames in`], ["Faster from", `its ${nth(fr.from)} frame`], ["Without the speed-up", `${fr.slow} frames`]);
    if (p.cd) f.push(["Cooldown", `${p.cd} frames`], ["Released on", `frame ${t.parts[0].release + 1}`]);
    if (p.fixed) f.splice(0, f.length, ["Frames per hit", t.parts[0].frames], p.merc ? ["First hit", `${t.first} frames into a spin`] : ["Hit timer", p.fixed + " frames"], ["Spin", "a step a frame"]);
    facts.innerHTML = f.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const n = [];
    if (p.merc) {
      if (!p.fixed) n.push(`A mercenary always shows its own ${p.merc.bw === "hth" ? "" : (WC_NAME[p.merc.bw] || p.merc.bw) + " "}animation, whatever it holds: its weapon counts only through its speed modifier and IAS. IAS from its weapon and its other gear add up; no Increased Speed, no sequence penalty.`);
      if (p.fixed) {
        // the Act 5 mercenary's Whirlwind: a spin of n hits, first hit + (n - 1) more, the spin's end a hit step + 1 later, the AI a frame after
        const per = t.parts[0].frames, first = t.first;
        n.push(`${esc(p.sk.n)}: the spin plays a step a game frame whatever the speed, and each hit puts it back to its first step: the first hit ${first} frames into a spin, then one every ${per} frames. ` +
          `A spin ends ${first} frames after its last hit and the mercenary&rsquo;s AI acts the frame after, so a spin of N hits lasts ${per} &times; N + ${2 * first - per + 1} frames to its next action; how many hits a spin makes depends on how far it travels to its target. ` +
          `Its IAS, weapon, and slows change none of it.`);
      } else if (p.rollback) {
        n.push(`From one Strafe to the next: its last swing runs on to the animation&rsquo;s end, then a frame before the mercenary&rsquo;s AI picks the next attack. Now and then its AI waits 10 frames instead.`);
        n.push(`A Rogue&rsquo;s Strafe shoots 5 arrows from its level 12, every Rogue in Hell (from level ${p.rollback.lv}); a lower level shoots fewer with fewer targets in range.`);
      } else n.push(`Frames here are attack to attack: the animation, then ${p.seq ? "two frames" : "a frame"} before its AI picks the next attack, ${p.seq ? 3 : 2} more than the breakpoint line on the character screen shows (the breakpoints are the same). Now and then its AI waits 10 frames instead.`);
      if (t.parts[0].hits > 1 && !p.seq) n.push(`This animation hits ${t.parts[0].hits} times a swing.`);
    }
    if (!p.merc && !p.sk && p.anims && p.anims.length > 1 && DIFF) {
      n.push(`A normal attack: the game draws attack 1 or attack 2, half the time each, and a held attack lasts as long as the one drawn, so the average counts. With this weapon they aren't as long (${DIFF.l1} and ${DIFF.l2} animation frames); small monsters (Fallen, Quill Rats, spiders…) always get attack 1, flying ones (birds, bats, wisps…) attack 2.`);
      if (t.parts[1].lost) n.push("Attack 2 ends before attack 1's hit frame, where the game makes the hit: an attack drawn as attack 2 loses its hit.");
    }
    if (!p.merc && !p.sk && p.anims && p.anims.length === 1 && DIFF) {
      const size = (E.TGT[S.mon] || {h: 3}).h;
      if (size === 1) n.push(`Against a small monster (the ${esc(E.TGT[S.mon].n)}, Quill Rats, spiders…) the game always draws attack 1.`);
      else if (size === 2) n.push(`Against a flying monster (the ${esc(E.TGT[S.mon].n)}, bats, wisps…) the game always draws attack 2, and a held attack lasts as long as it; the hit still comes at attack 1's hit frame${t.parts[0].lost ? ", which attack 2 ends before: it loses its hit" : ""}.`);
    }
    if (twoDiffer) n.push(sp.which === "first" ? "Two weapons: the first one counts (its speed modifier and its IAS); the second one's IAS counts nowhere." :
      `Two weapons: the second one counts (its speed modifier and its IAS); the first one's IAS counts ${p.formBase ? "only in the form's base speed, which the first weapon sets" : "nowhere"}.`);
    if (sp.sq) n.push("A sequence skill: 30 less speed.");
    if (sp.parts.some(([what]) => what === "Chilled" || SLOWS.some(sl => sl.name === what)))
      n.push(`Slowed: ${sp.parts.filter(([what]) => what === "Chilled" || SLOWS.some(sl => sl.name === what)).map(([what, v]) => `${what} ${signTxt(v)}`).join(", ")}.`);
    if (sp.capped) n.push(BPW ? `Speed is at its cap (${sp.hi}): more IAS on other gear changes nothing, but IAS on the weapon still raises the base speed.` :
      `Speed is at its cap (${sp.hi}): more IAS changes nothing.`);
    if (sp.inc) n.push(`Increased Speed adds ${sp.inc}% IAS (it counts as IAS, with the rest).`);
    if (p.formBase) {
      const fb = p.formBase, lead = `In ${p.form === "wolf" ? "werewolf" : "werebear"} form the base speed comes from the weapon: ${fb.weaponTime ? `your ${E.CLS[S.cls].name}'s normal attack with it (${fb.weaponTime})` : "no weapon"}, ${fb.H} frames`;
      const ias = " IAS on the weapon counts there too, so it is worth more than IAS on other gear.";
      if (fb.at === "start") n.push(`${lead}. Other attacks turn it into their base speed from the ${fb.stand} standing frames before them; ${esc(p.sk.n)} works the speed out again as it starts, from its own ${fb.len} frames: ${fb.len} &times; 256 &divide; ${fb.H} = ${t.base}, so it is faster than a normal attack.` + ias);
      else n.push(`${lead}, so ${fb.stand} &times; 256 &divide; ${fb.H} = ${t.base}.` + ias);
      if (fr.miss !== undefined) n.push(`When ${esc(p.sk.n)} hits, the game works the speed out again from the attack&rsquo;s own ${fb.len} frames (${fb.len} &times; 256 &divide; ${fb.H} = ${fr.base2}, a rate of ${fr.rate2}), and the rest of the swing runs at that. ` +
        `The game makes the hit ${fr.hitAt} frame${fr.hitAt > 1 ? "s" : ""} in, at that faster rate; in single player your swing speeds up on that frame, online about a frame later for every 40 ms of ping` +
        (fr.from > fr.hitAt ? ` (here from its ${nth(fr.from)} frame)` : "") + `. A miss keeps the slower speed: ${fr.miss} frames.`);
      if (fr.slow !== undefined) n.push(`The game runs its own ${esc(p.sk.n)} from the attack&rsquo;s own ${fb.len} frames (${fb.len} &times; 256 &divide; ${fb.H} = ${fr.base2}, a rate of ${fr.rate2}) and finishes it ${fr.endAt} frames in, before your swings do. ` +
        `Standing again ends ${esc(p.sk.n)}&rsquo;s own short-lived state, and once the game&rsquo;s message of that reaches your character, it works its speed out again the same way: the rest of your ${esc(p.sk.n)} runs at that rate, from its ${nth(fr.from)} frame ` +
        `(single player: the frame the game finishes; online about a frame later for every 40 ms of ping). At your own rate all the way it would take ${fr.slow} frames.`);
    }
    if (p.rollback) n.push(`${p.sk.n} rolls its swing back ${p.rollback.pct}% after each hit: the lengths are hit by hit.`);
    const rq = t.parts[0];
    if (rq.server) {
      const made = rq.server.length, late = rq.server.filter(g => g > rq.frames).length;
      if (lostOf(rq)) n.push(`At this speed only <b>${landsTextP(rq)}</b> ${landsVerb(rq)}. The game makes ${p.sk.n}'s hits on its side, going back by the frames the swing has taken rather than the animation's frame: ` +
        [made < rq.hits ? `its next swing starts past the hit, so it makes only ${made}` : "", late ? `${late === 1 ? "its last hit comes" : `its last ${late} hits come`} after your next attack starts, which cuts ${late === 1 ? "it" : "them"} off` : ""].filter(Boolean).join("; ") + ".");
      else if (rq.tie) n.push(`The last hit comes on the very frame your next attack starts: it lands on a steady connection, but a change in ping can make it miss (then ${(25 * (landedOf(rq) - 1) / rq.frames).toFixed(2)} hits/s instead of ${perSecond(rq)}).`);
    }
    if (p.channel) {
      const tm = p.channel.timer;
      n.push(`${p.sk.n} is channelled: held, the game casts it again each time it reaches step ${p.channel.at}, a loop of ${t.loop} frames at this speed. ` +
        (tm ? `Its own timer allows a blade every ${tm} frames at most. Counted in game, a held ${p.sk.n} throws one about every ${tm + 1} frames from speed 100 up (95 blades in 20 seconds at speed 156) and one a loop below that (69 in 20 seconds at speed 70): a blade every <b>${t.parts[0].frames} frames</b> here. ` : "") +
        `The first comes about ${t.first} frames in.`);
    }
    if (p.fixed && !p.merc) n.push(`${p.sk.n}'s timer lets a hit through every ${p.fixed} frames, and the game checks it every frame: a hit every <b>${t.parts[0].frames} frames</b>${p.dual ? ", one with each weapon" : ""}, whatever your IAS. Slows and Frenzy's charges change neither the hits nor the spin, which turns a step a game frame.`);
    if (p.fx && !p.fixed) n.push(`${p.sk.n} is drawn at the game's other animation rate (100, changed by slows and Frenzy's charges): IAS, the weapon's speed, and the skills' speed don't count.`);
    if (p.charge !== undefined) n.push(`Charge's run doesn't depend on IAS. When it connects the game sets the strike's speed itself: 100 &minus; WSM + skill speed + EIAS + ${p.charge}, at most 256; the strike is the last 7 steps, its hit on frame ${t.hitAt + 1}.`);
    if (!p.merc && S.cls === "bar" && S.frenzy && (S.fst === undefined ? 5 : S.fst) < 5) n.push(`Frenzy's speed comes a fifth per charge: ${S.fst} of 5.`);
    if (p.sk && p.sk.ar) n.push(`${p.sk.n} adds ${signTxt(p.sk.ar)} speed to its own attack.`);
    if (p.cd) {
      const q = t.parts[0], it = p.cdItem;
      n.push(`${p.sk.n} has a cooldown of ${it ? `${p.cd + it[1]} frames, ${it[1]} less with ${it[0]}: ` : ""}${p.cd} frames (${(p.cd / 25).toFixed(2)} seconds). It starts when the attack releases, on its frame ${q.release + 1}, and the game lets the next one start only when it has run out: ` +
        (q.wait ? `here the attack is over after ${q.own} frames and you stand ${q.wait} more, ${q.frames} in all.` : `here the attack itself takes longer (${q.frames} frames), so the cooldown doesn&rsquo;t slow it.`) +
        " IAS still counts under a cooldown: a sooner release starts it sooner." +
        (q.ping ? ` Online each wait is a frame longer for every 40 ms of ping, as the game&rsquo;s message that it has run out has to reach you and your next request the game: ${q.ping === 1 ? "a frame" : q.ping + " frames"} more here.` :
          " Online each wait is a frame longer for every 40 ms of ping, as the game&rsquo;s message that it has run out has to reach you and your next request the game (pick it under Connection)."));
    }
    notes.innerHTML = n.map(x => `<li>${x}</li>`).join("");
  }
  // breakpoints, measured from your setup: every frame count, what it still costs on other gear, and what you could
  // do without (EIAS and speed only when asked for)
  let MATH = false;
  // The slower frame counts (the rows before yours) fold away but the two nearest, where that hides three or more: a
  // slowed attack can have dozens of them, which pushed the preview far down. Opened, a table stays open for the visit.
  const FOLD_OPEN = {g: false, w: false, f: false};
  function foldLine(id, k, you) {  // the line over a table: the first row to show
    const line = $(id), b = line.firstElementChild, n = you - 2;
    line.hidden = n < 3;
    if (n < 3) return 0;
    b.setAttribute("aria-expanded", String(FOLD_OPEN[k]));
    b.textContent = FOLD_OPEN[k] ? "Hide the slower frame counts" : `Show the ${n} slower frame counts`;
    return FOLD_OPEN[k] ? 0 : n;
  }
  $("ia-bp-fold").firstElementChild.addEventListener("click", () => { FOLD_OPEN.g = !FOLD_OPEN.g; renderBreakpoints(); });
  $("ia-bpw-fold").firstElementChild.addEventListener("click", () => { FOLD_OPEN.w = !FOLD_OPEN.w; renderBreakpoints(); });
  $("ia-bp-far").firstElementChild.addEventListener("click", () => { FOLD_OPEN.f = !FOLD_OPEN.f; renderBreakpoints(); });
  // faster frame counts the breakpoints show past your row, the rest folded: 5 under the preview (layout D), 10 in the
  // three columns, where the preview has its own (the author, 2026-11-20: "with the 3 column layout, we can show more")
  const threeCols = () => getComputedStyle(document.querySelector(".ias-map .ia-side")).gridColumnStart === "2";
  let BP_WIDE = null;  // whether the breakpoints were drawn for the three columns
  // the breakpoints' explanation sits behind an (i) beside the heading (the author, 2026-11-20: layouts D and E); no
  // (i) while it says nothing
  function subInfo() {
    const info = document.querySelector('.ias-map .info[data-pop="ia-bp-sub"]');
    if (info) info.hidden = !$("ia-bp-sub").textContent.trim();
  }
  function renderBreakpoints() {
    const tbl = $("ia-bp"), sub = $("ia-bp-sub"), wbox = $("ia-bpw-box"), gh = $("ia-bpg-h"), gnote = $("ia-bpg-note"), gwrap = $("ia-bp-wrap");
    $("ia-bp-sec").hidden = !!R.why;
    $("ia-math").hidden = !BP;
    wbox.hidden = gh.hidden = !BPW;
    gnote.hidden = true; gwrap.hidden = false;
    $("ia-bp-fold").hidden = $("ia-bpw-fold").hidden = $("ia-bp-far").hidden = true;
    if (R.why) { tbl.innerHTML = ""; sub.textContent = ""; subInfo(); return; }
    if (!BP) {
      tbl.innerHTML = ""; sub.textContent = ""; subInfo();
      gwrap.hidden = true; gnote.hidden = false; gnote.textContent = "This attack hits at a fixed pace: IAS doesn't change it.";
      return;
    }
    const parts = BP.r0.t.parts, form = !!R.p.formBase;
    // one frames column when attack 1 and attack 2 agree on every row (of both tables)
    const agree = rows => rows.every(row => row.r.t.parts.every(p => partText(p) === partText(row.r.t.parts[0])));
    const same = parts.length > 1 && agree(BP.rows) && (!BPW || agree(BPW.rows));
    const cols = same ? [{label: "Frames", i: 0}] : parts.map((p, i) => ({label: parts.length > 1 ? p.label : "Frames", i}));
    // what a second counts: blades, hits (several a swing) or attacks (the IAS audit, RES-11)
    const rate = R.p.charge !== undefined ? "" : `<th>${R.p.cd ? "Seconds<br>each" : R.p.channel && R.p.channel.timer ? "Blades/s" : parts.some(p => p.hits > 1) ? "Hits/s" : "Attacks/s"}</th>`;
    const lostTag = q => (lostOf(q) ? ` <small class="lost">&#x2715; ${lostOf(q)} lost</small>` :
      q.cd && q.frames === q.cd ? ` <small>cooldown</small>` : "");
    const frameCells = r => cols.map(c => `<td class="fr">${r.t.parts[c.i] ? partText(r.t.parts[c.i]) + lostTag(r.t.parts[c.i]) : ""}</td>`).join("");
    const spare = spareOf(BP);
    const avgNote = (R.t.avg && !same ? " Attacks a second: held, attack 1 and attack 2 half the time each." : "") +
      (R.t.parts[0].miss !== undefined ? ` Frames when ${esc(R.p.sk.n)} hits, ${PING_WORDS[E.pingOf(S)]}; a miss can be slower (the answer says).` : "") +
      (R.t.parts[0].slow !== undefined ? ` Frames with the speed-up when the game finishes its own ${esc(R.p.sk.n)}, ${PING_WORDS[E.pingOf(S)]}.` : "") +
      (R.t.cd && R.t.parts[0].ping ? ` Cooldowns ${PING_WORDS[E.pingOf(S)]}.` : "") +
      (BP.rows.concat(BPW ? BPW.rows : []).some(row => lostOf(row.r.t.parts[0])) ?
        " &#x2715; lost: hits the game doesn&rsquo;t make at that speed (it makes them on its side); Hits/s counts only the ones that land." : "") +
      (R.t.cd ? ` Rows marked cooldown: ${esc(R.p.sk.n)}&rsquo;s ${R.p.cd}-frame cooldown, which runs from the release, holds the attack back there; only a sooner release makes it faster.` : "");
    // the IAS a row needs, and on your row what you have beside it (the IAS audit, RES-01: the columns read as yours)
    const need = (n, mine, isYou) => `${numTxt(n)}${isYou ? ` <small>you: ${numTxt(mine)}</small>` : ""}`;
    const mark = (i, you, more, sp) => (i === you ? `now${sp > 0 ? ` <small>${numTxt(sp)} to spare</small>` : ""}` : more > 0 ? `+${numTxt(more)}` : "&check;");
    const capCell = r => `<td class="math">${r.sp.speed}${r.sp.raw >= r.sp.hi ? " <small>cap</small>" : ""}</td>`;
    if (BPW) {
      // a form with a weapon: the weapon's IAS first, every frame count from none up to the most the weapon can carry
      const w = E.BASE[S.w], ws = BPW.spare, which = R.p.dual ? "the first weapon" : "the weapon";
      sub.innerHTML = `In ${FORM_NAME[R.p.form].toLowerCase()} form the weapon&rsquo;s IAS also sets the base speed, so it has breakpoints of its own and still counts once speed is at its cap. ` +
        `Each row is a frame count and the IAS it needs; &ldquo;More&rdquo; is how much you still need, and your row says &ldquo;now&rdquo;.` + avgNote;
      $("ia-bpw-h").innerHTML = `IAS on ${which} <small>with your ${S.gear}% on other gear</small>`;
      const wFrom = foldLine("ia-bpw-fold", "w", BPW.you);
      $("ia-bpw").innerHTML = `<thead><tr>${cols.map(c => `<th class="fr">${esc(c.label)}</th>`).join("")}${rate}` +
        `<th>More</th><th>Weapon IAS<br>needed</th><th class="math">Total<br>IAS</th><th class="math">Base<br>speed</th><th class="math">EIAS</th><th class="math">Speed</th></tr></thead><tbody>` +
        BPW.rows.map((row, i) => {
          if (i < wFrom) return "";
          const r = row.r, more = row.wi - S.wi;
          // with two weapons, IAS on the first can change which one counts (and its speed modifier with it)
          const why = [more > 0 && row.past ? "more than it can carry" : "", R.p.dual && r.sp.which !== R.sp.which ? `the ${r.sp.which} weapon counts` : ""].filter(Boolean);
          const cls = [i === BPW.you ? "you" : "", row.past ? "past" : ""].filter(Boolean).join(" ");
          return `<tr${cls ? ` class="${cls}"` : ""}>` + frameCells(r) + rateTd(r) +
            `<td>${mark(i, BPW.you, more, ws)}${why.length && i !== BPW.you ? ` <small>${why.join("; ")}</small>` : ""}</td><td>${need(row.wi, S.wi, i === BPW.you)}</td>` +
            `<td class="math">${numTxt(r.sp.ias)}</td><td class="math">${r.t.base}</td><td class="math">${numTxt(r.sp.eias)}</td>${capCell(r)}</tr>`;
        }).join("") + "</tbody>";
      $("ia-bpw-note").innerHTML = `${esc(article(w.n)).replace(/^./, c => c.toUpperCase())} can carry at most ${BPW.carry}% IAS: ${esc(w.mh || "")}.` +
        (S.wi > BPW.carry ? ` Your ${S.wi} is more than that.` : "");
      gh.innerHTML = `IAS on other gear <small>with your ${R.sp.weaponIAS}% on ${which}</small>`;
    } else if (form || !E.BASE[S.w]) {
      sub.innerHTML = "Each row is a frame count and the IAS your gear needs for it; &ldquo;More&rdquo; is how much you still need, and your row says &ldquo;now&rdquo;." + avgNote;
    } else {
      // human form and mercenaries: all IAS adds up, so what more you need can be on the weapon too
      const where = R.p.dual ? `the ${R.sp.which} weapon (the one that counts) and other gear` : "the weapon and other gear";
      const also = [R.sp.inc ? `Increased Speed&rsquo;s ${R.sp.inc}` : "", R.sp.map ? `the map&rsquo;s ${signTxt(R.sp.map)}` : ""].filter(Boolean);
      sub.innerHTML = `Each row is a frame count and the IAS it needs in all, on ${where} together${also.length ? ` (${also.join(" and ")} count in it too)` : ""}. ` +
        `&ldquo;More&rdquo; is how much you still need; your row says &ldquo;now&rdquo;.` + avgNote;
    }
    // one row: a sentence, not a table (the IAS audit, RES-12)
    if (BP.rows.length === 1) {
      gwrap.hidden = true; gnote.hidden = false;
      gnote.textContent = (BPW ? "More IAS on other gear changes nothing" : "More IAS changes nothing") +
        (atCooldown(R) ? `: ${R.p.sk.n}'s cooldown sets the pace, ${R.t.cd} frames from one to the next.` :
          R.sp.capped ? ": speed is at its cap." : R.p.channel ? ": the blades come as fast as they can." : " here.");
    }
    // other gear in a form; everything that adds up otherwise
    const gearOnly = !!BPW || form || !E.BASE[S.w];
    const head = `<thead><tr>${cols.map(c => `<th class="fr">${esc(c.label)}</th>`).join("")}${rate}` +
      `<th>More</th><th>${BPW ? "Other gear<br>IAS needed" : gearOnly ? "IAS<br>needed" : "IAS needed<br>in all"}</th>${BPW ? `<th class="math">Total<br>IAS</th>` : ""}<th class="math">EIAS</th><th class="math">Speed</th></tr></thead>`;
    const gFrom = gwrap.hidden ? 0 : foldLine("ia-bp-fold", "g", BP.you);
    // the faster frame counts no character reaches fold away too: a slowed attack listed rows up to +7,060 IAS (the
    // IAS audit, RES-05). Reach: the most the weapon can carry and 150 on other gear (gear alone in a form).
    const rch = reachOf(S, R), reach = rch.at, needOf = rch.need;  // the answer's out of reach too (AN-01)
    let farFrom = BP.rows.findIndex((row, i) => i > BP.you + 2 && needOf(row) > reach);
    if (farFrom < 0 || gwrap.hidden) farFrom = BP.rows.length;
    // and past your row at most 5 faster frame counts show, 10 in the three columns (the answer already names the next
    // two): a slowed attack listed some 24 rows, which pushed the preview far down (the author, 2026-11-20: D and E)
    const reachFrom = farFrom;
    BP_WIDE = threeCols();
    if (!gwrap.hidden) farFrom = Math.min(farFrom, BP.you + 1 + (BP_WIDE ? 10 : 5));
    const far = $("ia-bp-far");
    far.hidden = farFrom >= BP.rows.length;
    if (!far.hidden) {
      const fb = far.firstElementChild, n = BP.rows.length - farFrom;
      fb.setAttribute("aria-expanded", String(FOLD_OPEN.f));
      fb.textContent = FOLD_OPEN.f ? (farFrom < reachFrom ? "Hide the faster frame counts" : "Hide the frame counts no gear reaches") :
        farFrom < reachFrom ? `Show ${n} more faster frame count${n > 1 ? "s" : ""}` :
        `Show ${n} faster frame count${n > 1 ? "s" : ""} (they need over ${numTxt(reach)}% IAS${gearOnly ? " on gear" : " in all"})`;
    }
    const rows = BP.rows.map((row, i) => {
      if (i < gFrom || (i >= farFrom && !FOLD_OPEN.f)) return "";
      const r = row.r, more = row.gear - S.gear, isYou = i === BP.you;
      const n = BPW ? row.gear : gearOnly ? row.gear : r.sp.ias, mine = BPW || gearOnly ? S.gear : R.sp.ias;
      return `<tr${isYou ? ' class="you"' : ""}>` + frameCells(r) + rateTd(r) + `<td>${mark(i, BP.you, more, spare)}</td>` +
        `<td>${need(n, mine, isYou)}</td>${BPW ? `<td class="math">${numTxt(r.sp.ias)}</td>` : ""}<td class="math">${numTxt(r.sp.eias)}</td>${capCell(r)}</tr>`;
    }).join("");
    tbl.innerHTML = head + `<tbody>${rows}</tbody>`;
    subInfo();
    tbl.classList.toggle("show-math", MATH);
    $("ia-bpw").classList.toggle("show-math", MATH);
  }
  // Words on this page: open on a first visit, then as the visitor left it (TB-03)
  try { if (localStorage.getItem("erazure-ias-words") === "closed") $("ia-words").open = false; } catch (e) { /* private mode */ }
  $("ia-words").addEventListener("toggle", () => {
    try { localStorage.setItem("erazure-ias-words", $("ia-words").open ? "open" : "closed"); } catch (e) { /* private mode */ }
  });
  $("ia-math").addEventListener("click", () => {
    MATH = !MATH;
    $("ia-math").setAttribute("aria-pressed", String(MATH));
    $("ia-math").textContent = MATH ? "Hide EIAS and speed" : "Show EIAS and speed";
    $("ia-bp").classList.toggle("show-math", MATH);
    $("ia-bpw").classList.toggle("show-math", MATH);
  });
  // which base of this type is fastest for you: bases that behave the same (the same frames now, the same IAS for the
  // next frame count and the fastest) share a row
  const signed = v => (v > 0 ? "+" : "") + sgn(v);  // +5, &minus;10
  function renderBases() {
    const tbl = $("ia-bases"), sec = tbl.closest("section"), w = E.BASE[S.w];
    $("ia-base-fast").hidden = true;
    if (!w || R.why || R.p.fixed || R.p.fx || R.p.merc) { sec.hidden = true; return; }
    sec.hidden = false;
    // in a form the weapon's own IAS is what tells the bases apart (it sets the base speed): Next and Fastest are on
    // the weapon, within what each can carry (the IAS audit, RES-09; on other gear every base was "at the cap")
    const inForm = !!R.p.formBase, unit = R.p.channel ? "blades/s" : R.t.parts.some(p => p.hits > 1) ? "hits/s" : "attacks/s";
    const groups = new Map(), OUT = `<span class="dim">out of reach</span>`;
    let noShield = false, anyOut = false;
    basesOf(S.cls, w.k, false).forEach(b => {
      const s = Object.assign({}, S, {w: b.c});
      if (E.twoHanded(S.cls, b) || b.wc === "bow" || b.wc === "xbw" || (s.oh === "weapon" && !E.canSecond(S.cls, b))) {
        if (S.oh === "shield") noShield = true;
        s.oh = "none";
      }
      const bp = bpRows(s);
      if (!bp) return;
      const r = bp.r0;
      let next = null, last = null, beyond = null, step;
      if (inForm) {
        const bw = E.weaponBreakpoints(s);
        if (bw) ({next, last} = ahead(bw, true));
        step = x => `<b>${framesOf(x.r)}</b> at +${numTxt(x.wi - S.wi)}% IAS on it`;
      } else {
        // within what gear reaches with this base (AN-01), "% IAS" said (TB-01)
        ({next, last, beyond} = ahead(bp, false, reachOf(s, r).within));
        step = x => `<b>${framesOf(x.r)}</b> at +${numTxt(x.gear - S.gear)}% IAS`;
      }
      if (beyond) anyOut = true;
      const nextText = next ? step(next) : beyond ? OUT : `<span class="dim">&ndash;</span>`;
      const lastText = next ? step(last || next) : beyond ? OUT : `<span class="dim">${inForm ? "now, the most it can carry" : r.sp.capped ? "now, at the cap" : "now"}</span>`;
      const key = [framesOf(r), nextText, lastText].join("|");
      if (!groups.has(key)) groups.set(key, {r, next, nextText, lastText, per: costOf(r), need: next ? (inForm ? next.wi : next.gear) : Infinity, bases: []});
      groups.get(key).bases.push(b);
    });
    const rows = [...groups.values()].sort((x, y) => x.per - y.per || x.need - y.need);
    const order = {N: 0, X: 1, E: 2};
    rows.forEach(g => g.bases.sort((x, y) => order[x.t] - order[y.t] || x.w - y.w || x.n.localeCompare(y.n)));
    const kind = esc(KIND_NAME[w.k]), first = R.p.dual ? " as your first weapon" : "";
    // under Base: the fastest of the type with your setup, unless it's yours (TB-02: the table was four screens down)
    const best = rows[0], mineG = rows.find(g => g.bases.some(b => b.c === S.w));
    if (rows.length > 1 && best && best !== mineG) {
      const names = best.bases.map(b => esc(b.n)), shown = names.length > 3 ? names.slice(0, 3).concat(`${names.length - 3} more`) : names;
      const go = ` <button type="button" class="go" id="ia-base-fast-go">Compare every base &darr;</button>`;
      // a base that only ties yours isn't a faster one: it says what it gains, or nothing (the full audit of 2026-11-27,
      // AN-02: "Fastest axes with your setup: Feral Axe (5 frames)" beside a Champion Axe's 5)
      if (!mineG || best.per < mineG.per) {
        $("ia-base-fast").innerHTML = `Fastest ${kind.toLowerCase()} with your setup: ${listOf(shown)} (${esc(framesOf(best.r))} frames).` + go;
        $("ia-base-fast").hidden = false;
      } else if (best.next && mineG.next && best.need < mineG.need && framesOf(best.next.r) === framesOf(mineG.next.r)) {
        const one = best.bases.length === 1, less = mineG.need - best.need;
        $("ia-base-fast").innerHTML = `${cap1(listOf(shown))} also give${one ? "s" : ""} ${esc(framesOf(best.r))} frames and reach${one ? "es" : ""} ` +
          `${esc(framesOf(best.next.r))} with ${numTxt(less)}% less IAS${inForm ? " on the weapon" : ""}.` + go;
        $("ia-base-fast").hidden = false;
      }
    }
    const more = inForm ? "more IAS on the weapon gives each, up to what it can carry" : "more IAS on the weapon or other gear gives each";
    $("ia-bases-sub").innerHTML = (rows.length === 1 ?
      `Every base of the type <b>${kind}</b>${first} gives the same with your setup and ${S.wi}% IAS on the weapon${rows[0].r.sp.capped && !inForm ? ": speed is at its cap whatever the base" : ""}.` :
      `Every base of the type <b>${kind}</b>${first} with your setup and ${S.wi}% IAS on the weapon, fastest first; bases that come out the same share a row. &ldquo;Next&rdquo; and &ldquo;Fastest&rdquo;: the frames ${more}. Pick a base to try it.`) +
      (anyOut ? ` Next and Fastest stop at what the base can carry and 150% IAS on other gear; past that, &ldquo;out of reach&rdquo;.` : "") +
      (noShield ? " Two-handed bases are worked out without your shield." : "");
    tbl.innerHTML = `<thead><tr><th class="fr">Frames</th><th class="wsm">WSM</th><th class="left">Next</th><th class="left">Fastest</th><th class="left">Bases</th></tr></thead><tbody>` +
      rows.map(g => {
        const wsms = g.bases.map(b => b.w), lo = Math.min(...wsms), hi = Math.max(...wsms);
        const mine = g.bases.some(b => b.c === S.w);
        const per = R.p.charge !== undefined ? "" : R.p.cd ? ` <small>${secsEach(g.r)} s each</small>` : ` <small>${heldRate(g.r)} ${unit}</small>`;
        return `<tr${mine ? ' class="you"' : ""}><td class="fr">${esc(framesOf(g.r))}${per}</td>` +
          `<td class="wsm">${lo === hi ? signed(lo) : `${signed(lo)} to ${signed(hi)}`}</td><td class="ahead" data-label="next">${g.nextText}</td><td class="ahead" data-label="fastest">${g.lastText}</td><td class="names">` +
          g.bases.map(b => `<button type="button" class="base-link${b.c === S.w ? " mine" : ""}" data-base="${esc(b.c)}"${b.c === S.w ? ' aria-current="true"' : ""}>${esc(b.n)} <small>${tierName[b.t]}${lo === hi ? "" : `, ${signed(b.w)}`}</small></button>`).join(`<span class="sep" aria-hidden="true">, </span> `) +
          "</td></tr>";
      }).join("") + "</tbody>";
  }
  $("ia-base-fast").addEventListener("click", e => {
    if (!e.target.closest("#ia-base-fast-go")) return;
    const h = $("ia-bases-h");
    h.tabIndex = -1;
    h.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    h.focus({preventScroll: true});
  });
  $("ia-bases").addEventListener("click", e => {
    const a = e.target.closest("[data-base]"); if (!a) return;
    e.preventDefault(); S.w = a.dataset.base; update();
    const again = $("ia-bases").querySelector(`[data-base="${S.w}"]`);
    if (again) again.focus();
  });
  // the frame grid: sized to where speed reaches its cap, with a line where the frame count changes
  function axis(max, step, mine) {
    const v = [];
    for (let x = 0; x <= max; x += step) v.push(x);
    if (!v.includes(mine) && mine >= 0) v.push(mine);
    return v.sort((a, b) => a - b);
  }
  const STEPS = [5, 10, 20, 25, 50, 100];
  const stepFor = max => STEPS.find(st => max / st <= 15) || 100;
  function capIAS() {
    // the IAS (from either side, the other at 0) that brings speed to its cap: past it the grid is all the same
    const r = E.evaluate(Object.assign({}, S, {wi: 0, gear: 0}));
    if (r.why) return 100;
    const e = Math.min(119, Math.max(0, r.sp.hi - (r.sp.raw - r.sp.eias)));
    return Math.max(40, Math.ceil(E.needIAS(e) / 10) * 10);
  }
  let GRID = null;
  // The grid starts open in a form, where IAS on the weapon also sets the base speed and the grid tells more than the
  // breakpoints; closed in human form, where it is the breakpoints again in diagonal bands (the first-time visitor
  // audit, 2026-11-26, TB-04: open there since 2026-11-20, a 13 by 13 block that ended the page), and on a phone, where
  // it is wider than the screen. Showing or hiding it is kept for the visit.
  const PHONE = !!(window.matchMedia && matchMedia("(max-width: 640px)").matches);
  const GRID_OPEN = {user: null};
  const gridOpen = () => (GRID_OPEN.user !== null ? GRID_OPEN.user : !PHONE && !!(R && R.p && R.p.formBase));
  // each frame count its own step from slow (dark) to fast (light), whatever the gaps between them
  function cellColors(values) {
    const sorted = [...new Set(values)].sort((a, b) => b - a), n = sorted.length, out = new Map();
    sorted.forEach((f, i) => {
      const t = n === 1 ? 1 : i / (n - 1);
      const bg = t <= .5 ? `color-mix(in srgb, var(--cell-mid) ${Math.round(t * 200)}%, var(--cell-lo))` :
        `color-mix(in srgb, var(--cell-hi) ${Math.round((t - .5) * 200)}%, var(--cell-mid))`;
      // the text that reads better on it, per theme (the full audit of 2026-11-27, AC-02: the light theme put white on
      // gold from 60% of the way, 2.6-4.0:1, where dark text gives 4.2-6.2): the dark theme turns dark past 58%, the
      // light theme white past 88% (worked out from the two themes' cell colors)
      out.set(f, {bg, fg: `--cf-d:var(${t > .58 ? "--cell-fg-hi" : "--cell-fg"});--cf-l:var(${t > .88 ? "--cell-fg-hi" : "--cell-fg"})`});
    });
    return {sorted, of: f => out.get(f)};
  }
  function renderGrid() {
    const tbl = $("ia-grid"), key = $("ia-grid-key"), sub = $("ia-grid-sub");
    const sec = tbl.closest("section");
    if (R.why || R.p.fixed || R.p.fx || !E.BASE[S.w]) { sec.hidden = true; GRID = null; return; }
    sec.hidden = false;
    sub.innerHTML = (R.p.formBase ? "In a form the weapon&rsquo;s IAS also sets the base speed, so rows and columns don&rsquo;t trade one for one. " :
      "In human form both kinds of IAS go into the same total, so the grid is the breakpoints again, in diagonal bands; it tells you more in werewolf or werebear form, where IAS on the weapon also sets the base speed. ") +
      "Each box is the calculator again with another split of IAS; everything else stays as you set it above." +
      (R.t.avg && DIFF ? " A normal attack shows the average of attack 1 and attack 2." : "");
    const open = gridOpen(), btn = $("ia-grid-toggle");
    $("ia-grid-body").hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Hide the frame grid" : "Show the frame grid";
    if (!open) { GRID = null; return; }
    const cap = capIAS();
    // in a form the weapon's IAS keeps counting past the cap: Auto reaches the second frame count past yours on the
    // weapon (the first if there's only one), within what the weapon can carry
    let wAuto = cap;
    if (BPW) {
      const up = BPW.rows.slice(BPW.you + 1).filter(x => !x.past);
      if (up.length) wAuto = Math.max(cap, Math.ceil(up[Math.min(1, up.length - 1)].wi / 10) * 10);
    }
    const gw = S.gw || wAuto, gg = S.gg || cap, gws = S.gws || stepFor(gw), ggs = S.ggs || stepFor(gg);
    const wb = E.BASE[S.w], carry = wb && wb.m ? wb.m : Infinity;
    const second = R.p.dual && R.sp.which === "second";
    const ws = axis(gw, gws, S.wi).reverse(), gs = axis(gg, ggs, S.gear);
    const cells = E.grid(S, ws, gs);
    const all = cells.flat().filter(Boolean).map(c => c.f).filter(Number.isFinite);
    const col = cellColors(all);
    GRID = {ws, gs, cells};
    let html = `<thead><tr><th scope="col">Weapon &uarr; / gear &rarr;</th>${gs.map(g => `<th scope="col"${g === S.gear ? ' class="you"' : ""}>${g}</th>`).join("")}</tr></thead><tbody>`;
    ws.forEach((wi, r) => {
      const rowCls = [wi === S.wi ? "you" : "", wi > carry ? "past" : ""].filter(Boolean).join(" ");
      html += `<tr><th scope="row"${rowCls ? ` class="${rowCls}"` : ""}>${wi}${wi > carry ? "*" : ""}</th>`;
      gs.forEach((g, c) => {
        const cell = cells[r][c];
        if (!cell) { html += "<td></td>"; return; }
        const k = col.of(cell.f) || {bg: "var(--cell-lo)", fg: ""};
        const right = cells[r][c + 1], below = cells[r + 1] && cells[r + 1][c];
        const cls = [wi === S.wi && g === S.gear ? "you" : "", cell.capped || cell.cd ? "cap" : "", right && right.f !== cell.f ? "er" : "",
                     below && below.f !== cell.f ? "eb" : ""].filter(Boolean).join(" ");
        html += `<td data-r="${r}" data-c="${c}"${cls ? ` class="${cls}"` : ""} style="background-color:${k.bg};${k.fg}">${avgText(cell.f)}${cell.lost ? "&#x2715;" : ""}</td>`;
      });
      html += "</tr>";
    });
    tbl.innerHTML = html + "</tbody>";
    const fastest = col.of(col.sorted[col.sorted.length - 1]);
    key.innerHTML = `<span class="sws">${col.sorted.map(f => { const k = col.of(f); return `<span class="sw" style="background-color:${k.bg};${k.fg}">${avgText(f)}</span>`; }).join("")}</span><span>frames, slow to fast</span>` +
      `<span><span class="box"></span> your setup (weapon ${S.wi}, gear ${S.gear})</span><span><span class="line"></span> the frame count changes there</span>` +
      (all.length && cells.flat().some(c => c && c.cd) ? `<span><span class="sw cap" style="background-color:${fastest.bg};${fastest.fg}">&nbsp;</span> striped: ${esc(R.p.sk.n)}&rsquo;s cooldown holds the attack back (more IAS helps only by bringing the release sooner)</span>` :
        all.length && cells.flat().some(c => c && c.capped) ? `<span><span class="sw cap" style="background-color:${fastest.bg};${fastest.fg}">&nbsp;</span> striped: speed is at its cap, ${R.p.formBase ? "more IAS on other gear changes nothing (the weapon&rsquo;s still raises the base speed)" : "more IAS changes nothing"}</span>` : "") +
      (second ? "<span>Rows change the first weapon&rsquo;s IAS; the second weapon counts in your setup</span>" : "") +
      (ws.some(wi => wi > carry) ? `<span>* more IAS than ${esc(article(wb.n))} can carry (${carry})</span>` : "") +
      // an attack that hits several times a swing: each box is its frames in all (the IAS audit, RES-14)
      (R.t.parts[0].swings ? `<span>each box: the frames of all ${R.t.parts[0].hits} hits (the answer shows them hit by hit)</span>` : "") +
      (cells.flat().some(c => c && c.lost) ? "<span>&#x2715; the game makes fewer hits there</span>" : "");
  }
  $("ia-grid-toggle").addEventListener("click", () => { GRID_OPEN.user = !gridOpen(); renderGrid(); });
  $("ia-grid").addEventListener("mouseover", gridTip);
  $("ia-grid").addEventListener("click", gridTip);
  function gridTip(e) {
    const td = e.target.closest("td[data-r]");
    if (!td || !GRID) return;
    const r = +td.dataset.r, c = +td.dataset.c, cell = GRID.cells[r][c];
    const swings = R.t.parts[0].swings ? E.evaluate(Object.assign({}, S, {wi: GRID.ws[r], gear: GRID.gs[c]})).t.parts[0].swings : null;
    $("ia-grid-tip").textContent = `Weapon IAS ${GRID.ws[r]}, other gear IAS ${GRID.gs[c]}: ${swings ? `${swings.join("/")} (${fmt(cell.f)} in all)` : fmt(cell.f)} frames (total IAS ${cell.sp.ias}, EIAS ${cell.sp.eias}, speed ${cell.sp.speed}${cell.capped ? ", at the cap" : ""}${cell.cd ? ", held back by the cooldown" : ""})` +
      (cell.lost ? `; ${cell.lost} of the ${R.t.parts[0].hits} hits lost.` : ".");
  }
  // a link to this setup (it lives in the address)
  $("ia-copy").addEventListener("click", async () => {
    save();
    let ok = false;
    try { await navigator.clipboard.writeText(location.href); ok = true; } catch (e) { /* no clipboard: show it */ }
    $("ia-copied").textContent = ok ? "Copied." : location.href;
    clearTimeout(PV.copied);
    PV.copied = setTimeout(() => { $("ia-copied").textContent = ""; }, 4000);
  });

  // ---------------------------------------------------------------- the preview: the game's own sprites and the frame strip
  // the sprites sit beside the page: on the website its script is assets/ias-map/ias-map.js
  const SPRITES = SCRIPT_SRC ? new URL("../../resources/IAS-Calculator-Sprites/", SCRIPT_SRC).href : "IAS-Calculator-Sprites/";
  const SPR = {state: {}, img: {}, target: {}, floor: null, started: false};
  const PV = {playing: !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches), speed: 1, frame: 0, acc: 0, last: 0,
              tl: [], gh: -1, nu: 0, copied: 0, steps: 0, missiles: [], fx: [], seed: 1};
  const STAND = [112, 108], TARGET_AT = [170, 137], FLOOR_AT = [-30, -17];  // feet on the 300 x 176 stage; the floor picture's corner
  // where the two stand: in reach for a melee attack, about 5 yards apart (7.6 subtiles, the same south-east line) for
  // an attack that shoots or throws (the author, 2026-11-20: "for any attack that is not melee, the target monster
  // should be further away. For example double throw, the monster is in melee range"); place() moves them
  const SPOTS = {melee: [[112, 108], [170, 137]], ranged: [[80, 100], [202, 161]]};
  function loadScript(src, done, fail) {
    const s = document.createElement("script");
    s.src = src; s.onload = done; s.onerror = fail;
    document.head.appendChild(s);
  }
  function loadImage(src, done, fail) { const im = new Image(); im.onload = () => done(im); im.onerror = fail; im.src = src; }
  function startStage() {
    if (SPR.started) return;
    SPR.started = true;
    loadImage(SPRITES + "stage.png", im => { SPR.floor = im; $("ia-stage").hidden = false; drawSprite(); }, () => {});
  }
  // a target's pictures: its layout script, then its standing and hit atlases
  function targetSprites(k) {
    const st = SPR.target[k] || (SPR.target[k] = {state: "", img: {}});
    if (!st.state) {
      st.state = "loading";
      loadScript(SPRITES + `target-${k}.js`, () => ["NU", "GH"].forEach(m => loadImage(SPRITES + `target-${k}-${m}.png`, im => { st.img[m] = im; drawSprite(); }, () => {})),
        () => { st.state = "missing"; });
    }
    return st;
  }
  // an animation's sprites: its layout script, then its atlas
  function sprites(key) {
    if (!SPR.state[key]) {
      SPR.state[key] = "loading";
      loadScript(SPRITES + key + ".js",
        () => loadImage(SPRITES + key + ".png", im => { SPR.img[key] = im; SPR.state[key] = "ready"; drawSprite(); }, () => { SPR.state[key] = "missing"; }),
        () => { SPR.state[key] = "missing"; });
    }
    return SPR.state[key] === "ready" ? {geo: (window.IAS_SPRITES || {})[key], img: SPR.img[key]} : null;
  }
  // which weapon, shield or body part draws each layer of the animation
  function layerPart(comp, geo) {
    if (geo.p[comp]) return comp;
    const w = E.BASE[S.w], w2 = R && R.p && R.p.dual ? E.BASE[S.w2] : null;
    if (comp === "SH") return S.oh === "shield" ? Object.keys(geo.p).find(k => k.startsWith("SH:")) : null;
    if (comp === "RH" || comp === "LH") {
      const g = comp === "LH" && w2 ? w2.g : w ? w.g : "";
      return g && geo.p[`${comp}:${g}`] ? `${comp}:${g}` : null;
    }
    return null;
  }
  /* A character loaded from the PD2 armory wears its own gear (2026-11-27, as the Damage Calculator's Fight draws it):
     S.lk {h: helm, a: body armor, s: shield, w / o: the weapons}, each {c: base code, n: a set item's or unique's
     name, g: a first socketed gem, d: a dye, e: ethereal}. gear.js (window.EZ_GEAR) says what each draws (the helm's
     look; the armor's level of TR, LG, RA, LA, S1 and S2; the shield's) and holds the item color tables; look-<key>
     beside each animation's own atlas holds those pictures. The six body parts take the armor's color, a circlet
     (LIT) none; an ethereal weapon is drawn at half, an ethereal shield at three quarters. Gloves, boots and belts
     draw nothing; a magic, rare or crafted item's color comes from its affixes, which the armory doesn't give */
  const GEAR = {state: "", key: null, g: null};
  function gearData() {
    if (window.EZ_GEAR) return window.EZ_GEAR;
    if (!GEAR.state) { GEAR.state = "loading"; loadScript(SPRITES + "gear.js", () => { GEAR.state = "ready"; drawSprite(); }, () => { GEAR.state = "missing"; }); }
    return null;
  }
  // (a look the same as another animation's is that one's file: gear.js as {key: its key}, the push audit's GR-06)
  function looks(key) {
    const E = gearData();
    if (!E || !(E.k || []).includes(key)) return null;
    const f = (E.as && E.as[key]) || key, k = "look-" + f;
    if (!SPR.state[k]) {
      SPR.state[k] = "loading";
      loadScript(SPRITES + k + ".js",
        () => loadImage(SPRITES + k + ".png", im => { SPR.img[k] = im; SPR.state[k] = "ready"; drawSprite(); }, () => { SPR.state[k] = "missing"; }),
        () => { SPR.state[k] = "missing"; });
    }
    return SPR.state[k] === "ready" && window.IAS_LOOKS && window.IAS_LOOKS[f] ? {p: window.IAS_LOOKS[f].p, img: SPR.img[k], file: k} : null;
  }
  const BODY_PARTS = ["TR", "LG", "RA", "LA", "S1", "S2"];
  function gearTable(E, pal, c, dye) {
    if (!pal || c === null || c === undefined || !E.t[pal]) return null;
    E._t = E._t || {};
    const all = E._t[pal] || (E._t[pal] = Uint8Array.from(atob(E.t[pal]), ch => ch.charCodeAt(0)));
    return {k: `${pal}-${c}`, tab: all.subarray(c * 256, c * 256 + 256), dye: !!dye};
  }
  function itemTable(E, it, pal) {
    if (!it) return null;
    if (+it.d > 0) return gearTable(E, pal, +it.d - 1 <= 20 ? +it.d - 1 : 0, true);   // a dye before all else
    if (it.n && E.u[it.n] !== undefined) return gearTable(E, pal, E.u[it.n]);
    if (it.g && E.g[it.g] !== undefined) return gearTable(E, pal, E.g[it.g]);
    return null;
  }
  // {part: {HD: look, TR...: level, SH: look}, tint: {part: table}, alpha: {part}} of S.lk, or null
  // (only a figure drawn in human form wears it: a werewolf, a werebear or a mercenary none, as in the game, so gear.js
  // isn't asked for then: the push audit's GR-05)
  const gearShown = () => !!(S.lk && R && R.p && !R.p.merc && R.p.form === "human");
  function gearOf() {
    const L = S.lk, E = gearShown() ? gearData() : null;
    if (!L || !E) return null;
    const dual = R && R.p && R.p.dual, key = JSON.stringify([L, S.w, dual ? S.w2 : ""]);
    if (GEAR.key === key) return GEAR.g;
    const g = {part: {}, tint: {}, alpha: {}}, row = it => (it && it.c && E.a[it.c]) || null;
    const h = row(L.h), a = row(L.a), s = row(L.s);
    if (h && h[0] === "h") { g.part.HD = h[1]; if (h[1] !== "LIT") g.tint.HD = itemTable(E, L.h, h[2]); }
    if (a && a[0] === "a") { const t = itemTable(E, L.a, a[2]); BODY_PARTS.forEach((p, i) => { g.part[p] = E.lv[a[1][i]] || "LIT"; g.tint[p] = t; }); }
    if (s && s[0] === "s") { g.part.SH = s[1]; g.tint.SH = itemTable(E, L.s, s[2]); if (L.s.e) g.alpha.SH = 0.75; }
    [["RH", L.w, S.w], ["LH", L.o, dual ? S.w2 : ""]].forEach(([p, it, code]) => {   // (only on the base it names)
      if (!it || !it.c || it.c !== code) return;
      g.tint[p] = itemTable(E, it, E.w[it.c]);
      if (it.e) g.alpha[p] = 0.5;
    });
    // (no second weapon: the left hand draws the main one's own pieces, a bow, a crossbow's stock, a claw in the
    // Assassin's S4, so it takes its color too; the push audit's GR-01, the color only)
    if (!dual && g.tint.RH) g.tint.LH = g.tint.RH;
    // (a helm, armor or shield drawn from the animation's look atlas: only then is the atlas asked for, GR-03)
    g.worn = Object.values(g.part).some(t => t && t !== "LIT");
    GEAR.key = key; GEAR.g = g;
    return g;
  }
  // an atlas with an item's color table on it (and a chilled unit's colors after it), made once from its bytes
  const PAINT = {};
  function painted(file, tn, cold) {
    const k = file + "|" + tn.k + (cold ? "|c" : "");
    if (PAINT[k]) return typeof PAINT[k] === "string" ? null : PAINT[k];
    PAINT[k] = "loading";
    fetch(SPRITES + file + ".png").then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("no picture")))).then(buf => {
      const b = new Uint8Array(buf);
      const len = ((b[33] << 24) | (b[34] << 16) | (b[35] << 8) | b[36]) >>> 0;
      if (String.fromCharCode(b[37], b[38], b[39], b[40]) !== "PLTE") throw new Error("no palette");
      const pal = b.slice(41, 41 + len);
      for (let i = 0; i * 3 < len; i++) { let j = tn.tab[i] || 0; if (cold) j = cold[j] || 0; b.set(pal.subarray(j * 3, j * 3 + 3), 41 + i * 3); }
      const c = crc32(b, 37, 41 + len);
      b.set([c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255, c & 255], 41 + len);
      loadImage(URL.createObjectURL(new Blob([b], {type: "image/png"})), im => { PAINT[k] = im; drawSprite(); }, () => { PAINT[k] = "wash"; });
    }).catch(() => { PAINT[k] = "wash"; });
    return null;
  }
  // cold: drawn in a chilled unit's colours (chilled, or in Holy Freeze)
  function drawAnim(ctx, key, frame, x, y, cold) {
    const sp = sprites(key);
    if (!sp || !sp.geo) return false;
    const f = Math.max(0, Math.min(frame, sp.geo.f - 1));
    const img = (cold && coldImage(key)) || sp.img, wash = cold && COLD[key] === "wash";
    // opened from the disk the page can't read the picture's palette: the colour matrix closest to the game's cold
    // shift, as a filter where the browser's canvas takes one (the author, 2026-11-20: the blue wash "looks off")
    const flt = wash && typeof ctx.filter === "string" ? coldFilter() : "";
    const into = wash && !flt ? washCanvas(ctx) : ctx;
    if (flt) { ctx.save(); ctx.filter = flt; }
    // a loaded character's gear (gearOf): its helm, armor and shield from the animation's look atlas, in their colors
    const G = gearOf(), LS = G && G.worn ? looks(key) : null, fx = cold ? effects() : null, a0 = into.globalAlpha;
    (sp.geo.o[f] || []).forEach(comp => {
      if (comp === "SH" && S.oh !== "shield") return;
      let src = img, file = key, fr = null;
      const tok = G && comp !== "RH" && comp !== "LH" ? G.part[comp] : null;
      if (tok && tok !== "LIT" && LS) {
        const rows = LS.p[`${comp}:${tok}`];
        if (rows) { fr = rows[f]; file = LS.file; src = (cold && coldImage(file)) || LS.img; }
        else if (comp === "HD" || comp === "SH") return;   // (no picture of that look: a Necromancer's head in hand)
      }
      if (!fr) { const part = layerPart(comp, sp.geo); fr = part && sp.geo.p[part][f]; }
      if (!fr) return;
      const tn = G && G.tint[comp], pic = (tn && !wash && painted(file, tn, cold && fx && fx.cold)) || src;
      const a = G && G.alpha[comp];
      if (a) into.globalAlpha = a0 * a;
      into.drawImage(pic, fr[0], fr[1], fr[2], fr[3], x + fr[4], y + fr[5], fr[2], fr[3]);
      if (a) into.globalAlpha = a0;
    });
    if (flt) { ctx.restore(); return true; }
    if (wash) {  // and where it takes none: a blue wash over the figure instead
      into.globalCompositeOperation = "source-atop";
      into.fillStyle = "rgba(70, 110, 255, .5)";
      into.fillRect(0, 0, into.canvas.width, into.canvas.height);
      into.globalCompositeOperation = "source-over";
      ctx.drawImage(into.canvas, 0, 0);
    }
    return true;
  }
  // The buffs and slows as the game draws them (as Run Speed's race does): a chilled unit's colours are its own palette
  // through the game's colour shift of the cold state (Holy Freeze's is the same), IAS_EFFECTS.cold; the atlases are
  // indexed pictures, so the cold one is the same file with its palette rewritten. The overlays of the buffs' and
  // slows' states (IAS_EFFECTS.st): Fanaticism's aura under the feet, Frenzy's, Burst of Speed's, Decrepify's curse
  // over the head.
  const FX = {state: "", img: null}, COLD = {};  // COLD: key -> its picture in a chilled unit's colours, "loading" or "wash"
  function effects() {
    if (!FX.state) {
      FX.state = "loading";
      loadScript(SPRITES + "effects.js", () => loadImage(SPRITES + "effects.png", im => { FX.img = im; FX.state = "ready"; drawSprite(); }, () => { FX.state = "missing"; }),
        () => { FX.state = "missing"; });
    }
    return FX.state === "ready" ? window.IAS_EFFECTS : null;
  }
  const CRC = (() => { const tb = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; tb.push(c >>> 0); } return tb; })();
  const crc32 = (b, from, to) => { let c = 0xffffffff; for (let i = from; i < to; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function coldImage(key) {
    const fx = effects();
    if (!fx || !fx.cold) return null;
    if (COLD[key]) return typeof COLD[key] === "string" ? null : COLD[key];
    COLD[key] = "loading";
    fetch(SPRITES + key + ".png").then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("no picture")))).then(buf => {
      const b = new Uint8Array(buf);
      // the PLTE chunk follows the 8-byte signature and the 25-byte IHDR chunk: its length, its name, the colours, a CRC
      const len = ((b[33] << 24) | (b[34] << 16) | (b[35] << 8) | b[36]) >>> 0;
      if (String.fromCharCode(b[37], b[38], b[39], b[40]) !== "PLTE") throw new Error("no palette");
      const pal = b.slice(41, 41 + len);
      for (let i = 0; i * 3 < len; i++) { const j = fx.cold[i] || 0; b.set(pal.subarray(j * 3, j * 3 + 3), 41 + i * 3); }
      const c = crc32(b, 37, 41 + len);
      b.set([c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255, c & 255], 41 + len);
      loadImage(URL.createObjectURL(new Blob([b], {type: "image/png"})), im => { COLD[key] = im; drawSprite(); }, () => { COLD[key] = "wash"; drawSprite(); });
    }).catch(() => { COLD[key] = "wash"; drawSprite(); });
    return null;
  }
  // IAS_EFFECTS.coldm (tools/ias_sprites.py's cold_matrix, a least-squares fit over the palette) as an SVG filter
  function coldFilter() {
    const fx = effects();
    if (!fx || !fx.coldm) return "";
    if (!document.getElementById("ia-cold-filter")) {
      const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
      svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true");
      svg.style.position = "absolute";
      const fl = document.createElementNS(NS, "filter"), m = document.createElementNS(NS, "feColorMatrix");
      fl.id = "ia-cold-filter"; fl.setAttribute("color-interpolation-filters", "sRGB");
      m.setAttribute("type", "matrix");
      m.setAttribute("values", fx.coldm.map(r => [r[0], r[1], r[2], 0, r[3]].join(" ")).join(" ") + " 0 0 0 1 0");
      fl.appendChild(m); svg.appendChild(fl); document.body.appendChild(svg);
    }
    return "url(#ia-cold-filter)";
  }
  let WASH = null;
  function washCanvas(ctx) {
    if (!WASH) WASH = document.createElement("canvas");
    if (WASH.width !== ctx.canvas.width || WASH.height !== ctx.canvas.height) { WASH.width = ctx.canvas.width; WASH.height = ctx.canvas.height; }
    const w = WASH.getContext("2d");
    w.imageSmoothingEnabled = false;
    w.clearRect(0, 0, WASH.width, WASH.height);
    return w;
  }
  // what the attacker looks like on this setup: {cold, keys: the IAS_EFFECTS.st keys of its states}. From the setup,
  // as the game gives the unit the states whether they change this attack or not (Whirlwind's spin ignores them all):
  // Fanaticism (any class, a mercenary too), Frenzy while its charges last, an Assassin's Burst of Speed, Hustle's
  // (the same state: drawn once), Decrepify; chilled or in Holy Freeze (the author, 2026-11-19: "the character sprite
  // animations to reflect" Fanaticism, Burst of Speed and Frenzy). Until then the page went by what counted in the
  // speed, so a chilled Whirlwind kept its colours.
  function lookOf() {
    if (!R || R.why) return {cold: false, keys: []};
    const merc = !!R.p.merc, keys = [];
    if (S.fana > 0) keys.push("fana");
    if (!merc && S.cls === "bar" && S.frenzy > 0 && (S.fst === undefined ? 5 : S.fst) > 0) keys.push("frenzy");
    if (!merc && S.cls === "ass" && S.bos > 0) keys.push("bos");
    if (S.hustle) keys.push("hustle");
    // Whirlwind's and Blade Dance's state draws its swirl around the unit while it whirls (one state, one overlay)
    if (R.p.fixed) keys.push(!merc && S.atk === 380 ? "bd" : "ww");
    if (S.decrep) keys.push("decrep");
    return {cold: !!S.chill || !!S.hfreeze, keys};
  }
  // the buffs drawn on the figure, for the preview's note
  function buffNote(keys) {
    const w = [keys.includes("fana") && "Fanaticism's aura", keys.includes("frenzy") && "Frenzy",
               (keys.includes("bos") || keys.includes("hustle")) && "Burst of Speed",
               keys.includes("ww") && "Whirlwind's swirl", keys.includes("bd") && "Blade Dance's swirl"].filter(Boolean);
    if (!w.length) return "";
    const list = listOf(w);
    return `${list} ${w.length > 1 ? "show" : "shows"} on the figure as the game draws ${w.length > 1 ? "them" : "it"}. `;
  }
  // the states' overlays: Overlay.txt's offsets and the height of the unit's kind (a player's the second, whatever its
  // form; a mercenary's its MonStats2 Height), each at its own rate, as the game draws them: Trans 3 adding its light,
  // Trans 0 (Whirlwind's swirl) see-through, half of it showing (as Run Speed's race: the game blends it at a quarter,
  // half is the author's choice of 2026-11-16); behind: the ones the game draws before the unit (PreDraw: Fanaticism's
  // back half, Burst of Speed's)
  function drawOverlays(ctx, keys, behind) {
    const fx = effects();
    if (!keys.length || !fx || !fx.st) return;
    const n = R.p.merc ? R.p.merc.h || 2 : 2, done = new Set();
    keys.forEach(k => (fx.st[k] || []).forEach(name => {
      const o = fx.ov[name], frs = fx.p["ov:" + name];
      if (done.has(name) || !o || !frs || !!o.pre !== behind) return;
      done.add(name);
      const fr = frs[Math.floor(PV.steps * o.rate / 16) % o.n];
      if (!fr || !fr[2]) return;
      const see = o.trans === 0;
      ctx.globalCompositeOperation = see ? "source-over" : "lighter";
      ctx.globalAlpha = see ? 0.5 : 1;
      ctx.drawImage(FX.img, fr[0], fr[1], fr[2], fr[3], STAND[0] + o.dx + fr[4], STAND[1] + o.dy + (o.h[n - 1] || 0) + fr[5], fr[2], fr[3]);
    }));
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }
  function drawTarget(ctx) {
    const st = targetSprites(S.mon), geo = (window.IAS_TARGETS || {})[S.mon];
    if (!geo) return;
    const mode = PV.gh >= 0 && geo.GH && PV.gh < geo.GH.f ? "GH" : "NU", g = geo[mode], img = st.img[mode];
    if (!g || !img) return;
    const f = mode === "GH" ? PV.gh : PV.nu % g.f;
    (g.o[f] || []).forEach(comp => {
      const fr = g.p[comp] && g.p[comp][f];
      if (fr) ctx.drawImage(img, fr[0], fr[1], fr[2], fr[3], TARGET_AT[0] + fr[4], TARGET_AT[1] + fr[5], fr[2], fr[3]);
    });
  }
  // The shots of bows, crossbows and throws: the missile leaves on the animation's missile frame and flies at its
  // own speed to the target, moved smoothly between the game's frames as D2GL's motion prediction draws it (the
  // figures' poses change only on game frames, in the game too)
  const SHOTS = new Set(D.shots || []);
  let AIM = 0, REACH = 0;  // the shots' way and where they meet the target (place)
  function place(ranged) {
    const [s, tg] = SPOTS[ranged ? "ranged" : "melee"];
    STAND[0] = s[0]; STAND[1] = s[1]; TARGET_AT[0] = tg[0]; TARGET_AT[1] = tg[1];
    AIM = Math.atan2(TARGET_AT[1] - STAND[1], TARGET_AT[0] - STAND[0]);
    REACH = Math.hypot(TARGET_AT[0] - STAND[0], TARGET_AT[1] - STAND[1]) - 14;
  }
  place(false);
  const SUBTILE = Math.hypot(16, 8);  // a subtile along the way it flies, in pixels
  // a missile moves Vel x 3 / 64 subtiles a frame: the client takes three quarters of Missiles.txt's Vel in sixteenths
  // of a subtile (traced 2026-11-20 with the bombs' arc; until then the page flew every shot at Vel / 16, 4/3 too fast)
  const MIS_PACE = 3 / 64;
  function pickMissile(msl, kind) {  // as tools/ias_data.py's pick_missile
    const [own, a, b, c] = msl;
    if (own) return own;
    if (kind === "xbow" || kind === "tkni") return b || a;
    if (kind === "jave" || kind === "ajav") return c || a;
    return a;
  }
  // the missile this setup shoots: {name, key, vel (sixteenths of a subtile a frame), n (Multiple Shot's fan), bombs
  // ([how many, spread in subtiles]: Fire Blast, Shock Web)}, or null. A thrown bomb needs no weapon.
  const misKey = name => "MS-" + D.mis[name].c.replace(/[\\/]/g, "_");
  // hand: 1 for a shot thrown with the second weapon (Double Throw's second throw)
  function shotOf(hand) {
    if (!R || R.why) return null;
    const w = E.BASE[hand ? S.w2 : S.w] || E.BASE[S.w], sk = R.p.sk;
    let name = sk && sk.msl ? pickMissile(sk.msl, w ? w.k : "") : "";
    if (!D.mis[name]) name = w && w.ms ? w.ms : "";
    if (!D.mis[name]) return null;
    const lvl = Math.max(1, Math.min(60, S.lvl || 1));
    return {name, key: misKey(name), vel: D.mis[name].v, n: sk && sk.mc ? sk.mc[lvl - 1] : 1, bombs: sk && sk.bomb ? sk.bomb[lvl - 1] : null};
  }
  // world subtiles <-> the stage's pixels (a subtile east-south-east is 16 x 8 pixels)
  const toWorld = (sx, sy) => [(sx / 16 + sy / 8) / 2, (sy / 8 - sx / 16) / 2];
  const toScreen = (wx, wy) => [(wx - wy) * 16, (wx + wy) * 8];
  // the spots the bombs land on: random in the game, from a little generator here, so a preview plays the same each time
  function rnd() { PV.seed = (Math.imul(PV.seed, 1103515245) + 12345) & 0x7fffffff; return PV.seed / 0x80000000; }
  function launch(hand) {
    const s = shotOf(hand);
    if (!s) return;
    sprites(s.key);
    if (s.bombs) {
      // Fire Blast, Shock Web: the game throws the skill's number of bombs, each to a random spot up to its spread in
      // subtiles from the target on either axis (traced 2026-11-19)
      const [n, spread] = s.bombs, [tx, ty] = toWorld(TARGET_AT[0] - STAND[0], TARGET_AT[1] - STAND[1]);
      for (let i = 0; i < n; i++) {
        const to = [tx + Math.floor(rnd() * 2 * spread) - spread, ty + Math.floor(rnd() * 2 * spread) - spread];
        // thrown in an arc (traced 2026-11-20): it lives N = D x 64 / (3 x Vel) frames, D the distance as the game
        // counts it (the longer axis + half the shorter, in subtiles), and lands then
        const a = Math.abs(to[0]), b = Math.abs(to[1]), dist = Math.max(a, b) + Math.min(a, b) / 2;
        PV.missiles.push({name: s.name, key: s.key, t0: PV.steps, vel: s.vel, to, life: Math.max(1, Math.floor(dist * 64 / (3 * s.vel)))});
      }
      return;
    }
    for (let i = 0; i < s.n; i++) {
      const ang = (i - (s.n - 1) / 2) * 0.07;  // Multiple Shot fans its arrows out; those near the middle hit
      PV.missiles.push({name: s.name, key: s.key, t0: PV.steps, vel: s.vel, ang, aim: Math.abs(ang) < 0.06});
    }
  }
  // what a shot becomes where it lands, from where it lands (D.mis x: Fire Blast's bomb on the ground, then its
  // explosion; Shock Web's shock field; an exploding arrow's explosion), each for its own frames (D.mis r)
  function land(name, x, y, t0) {
    const nx = D.mis[name] && D.mis[name].x;
    if (!nx || !D.mis[nx]) return;
    sprites(misKey(nx));
    // by the target (2 subtiles): a bomb on the ground there meets it and goes off at once; an explosion that makes
    // monsters flinch (GetHit) hits it
    const [wx, wy] = toWorld(x - TARGET_AT[0], y - TARGET_AT[1]), near = Math.hypot(wx, wy) <= 2, mis = D.mis[nx];
    PV.fx.push({name: nx, key: misKey(nx), t0, x, y, life: mis.x && near ? 1 : Math.max(1, mis.r)});
    if (mis.g && !mis.x && near) PV.gh = 0;
  }
  // one sprite of a missile or what it became, adding its light where the game draws it see-through (Trans 1; as Run
  // Speed's race draws Blaze's fire)
  function drawMis(ctx, m, frame, x, y, ang) {
    const sp = sprites(m.key), mis = D.mis[m.name], fr = sp && sp.geo ? sp.geo.p.M[frame % sp.geo.f] : null;
    if (!fr) return;
    ctx.save();
    if (mis && mis.t === 1) ctx.globalCompositeOperation = "lighter";
    ctx.translate(Math.round(x + fr[4] + fr[2] / 2), Math.round(y + fr[5] + fr[3] / 2));
    if (ang) ctx.rotate(ang);  // a fan's side arrow is turned by its angle (the game draws it with a neighbouring direction)
    ctx.drawImage(sp.img, fr[0], fr[1], fr[2], fr[3], -Math.round(fr[2] / 2), -Math.round(fr[3] / 2), fr[2], fr[3]);
    ctx.restore();
  }
  function drawMissiles(ctx) {
    const now = PV.steps + (PV.playing ? Math.min(1, PV.acc / 40) : 0);
    PV.missiles = PV.missiles.filter(m => {
      const age = now - m.t0, frame = Math.floor(age);
      if (m.to) {
        // a bomb, thrown in an arc (traced in the client 2026-11-20): it moves along the ground to its spot at an even
        // pace over its N frames, and the game draws it z pixels straight up from there, z = 30 + k (N + 1 - 30 / N) - k²
        // after k frames (it starts 30 pixels up and gravity takes 2 pixels a frame off its climb), never below 0
        const N = m.life, f = Math.min(1, age / N), [sx, sy] = toScreen(m.to[0] * f, m.to[1] * f);
        if (age >= N) { land(m.name, STAND[0] + sx, STAND[1] + sy, m.t0 + N); return false; }
        const z = Math.max(0, 30 + age * (N + 1 - 30 / N) - age * age);
        drawMis(ctx, m, frame, STAND[0] + sx, STAND[1] + sy - z, 0);
        return true;
      }
      const d = m.vel * MIS_PACE * SUBTILE * age;
      if (m.aim && d >= REACH) {  // it meets the target: the target is hit
        PV.gh = 0;
        land(m.name, TARGET_AT[0], TARGET_AT[1], m.t0 + Math.ceil(REACH / SUBTILE / (m.vel * MIS_PACE)));
        return false;
      }
      if (d > 360) return false;
      drawMis(ctx, m, frame, STAND[0] + Math.cos(AIM + m.ang) * d, STAND[1] + Math.sin(AIM + m.ang) * d, m.ang);
      return true;
    });
  }
  // what the shots became, each for its frames (looping, or once), then what it becomes in turn (the bomb on the
  // ground's explosion); front: those lower on the screen than the target, drawn after it (the game's order)
  function drawLanded(ctx, front) {
    const now = PV.steps, ended = [];
    PV.fx = PV.fx.filter(f => {
      const mis = D.mis[f.name], age = now - f.t0;
      if (age >= f.life) { ended.push(f); return false; }
      if (age >= 0 && (f.y > TARGET_AT[1]) === front) {
        const n = Math.floor(age * mis.s / 16), sp = sprites(f.key), len = sp && sp.geo ? sp.geo.f : 1;
        drawMis(ctx, f, mis.l ? n % len : Math.min(n, len - 1), f.x, f.y, 0);
      }
      return true;
    });
    ended.forEach(f => land(f.name, f.x, f.y, f.t0 + f.life));
  }
  function shadow(ctx, x, y, rx) {
    ctx.fillStyle = "rgba(0, 0, 0, .38)";
    ctx.beginPath(); ctx.ellipse(x, y, rx, rx / 2.4, 0, 0, Math.PI * 2); ctx.fill();
  }
  // what the attacker shows on this game frame: an animation and its frame
  function shownFrame() {
    if (!R || R.why || !PV.tl.length) return null;
    const e = PV.tl[PV.frame], p = R.p;
    if (p.fixed && p.seq) {
      // Whirlwind, Blade Dance: the spin goes on by itself, a step a game frame, whatever the hits (traced 2026-11-19:
      // the game plays the sequence once, then puts it back after its first hit step each time it reaches its last, so
      // steps 4-7 over and over), counted from the start of the preview, not from each hit: until 2026-11-19 it began
      // again with every 6-frame hit and stuttered (attack-animation frames 3, 4, 5, 6, 3, 4, then 3, 4 again)
      const st = p.seq.steps, n = PV.steps, step = p.merc ? st[n <= p.fixed ? n : 1 + (n - p.fixed - 1) % p.fixed] :
        st[n < st.length ? n : 4 + (n - st.length) % (st.length - 4)];
      if (step) return {key: p.tok + step[0] + p.wc.toUpperCase(), f: step[1]};
    }
    if (e.step) return {key: p.tok + e.step[0] + p.wc.toUpperCase(), f: e.step[1]};
    return {key: e.key || p.anims[0].code, f: e.f};
  }
  function drawSprite() {
    const cv = $("ia-stage");
    if (!SPR.floor || cv.hidden) return;
    const ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(SPR.floor, FLOOR_AT[0], FLOOR_AT[1]);
    shadow(ctx, TARGET_AT[0], TARGET_AT[1], 20);
    shadow(ctx, STAND[0], STAND[1], 20);
    // in the game's order (traced 2026-11-19): the game draws the units tile by tile, back to front, each room's units
    // sorted by how low on the screen their feet are, and each unit whole: the overlays it draws first, its body and
    // weapon, its other overlays. The target stands lower on the screen, so it comes last, over the attacker's weapon
    // and overlays where they meet; a shot on its way is drawn before the target too, and what the shots leave on the
    // ground (explosions, shock fields) before or after it by how low on the screen they are.
    const s = shownFrame(), look = lookOf();
    if (s) drawOverlays(ctx, look.keys, true);
    if (s) drawAnim(ctx, s.key, s.f, STAND[0], STAND[1], look.cold);
    if (s) drawOverlays(ctx, look.keys, false);
    drawMissiles(ctx);
    drawLanded(ctx, false);
    drawTarget(ctx);
    drawLanded(ctx, true);
  }

  function timeline() {
    // one entry per game frame of one attack: the animation frame (or sequence step) drawn, and whether a hit lands.
    // Traced in the game's code 2026-11-18 (the IAS audit, PRE-01): game frame i draws the animation where it stands
    // at that frame's start, start × 256 + i × rate, so a held Amazon's thrust shows its frame 2 (the frame it starts
    // at) first; a hit lands on the first game frame that draws its hit frame, ceil((hit − start) × 256 ÷ rate) in, as
    // the server schedules it. An attack that rolls back draws its next swing a step past the frame it goes back to,
    // so each hit lands on its swing's last frame (BH's swing lengths). A hit the attack ends before drawing is marked
    // on its last frame. (Until 2026-11-18 each frame was drawn where its step ended, a step ahead, and a hit was
    // marked a frame early; Charge's strike keeps its own rule, "the hit N frames in".)
    if (R.why) return [];
    const p = R.p, t = R.t, part = t.parts[0];
    const hitAt = (h, start, rate, n) => Math.min(n - 1, Math.max(0, Math.ceil((h - start) * 256 / rate)));
    if (p.fixed) {  // a hit each time the timer allows (the spin is drawn by shownFrame, which keeps it turning across hits)
      // (the Act 5 mercenary's spin goes back to its first step at each hit: steps 1 to the hit step)
      const steps = p.seq.steps, loop = p.merc ? steps.slice(1, p.fixed + 1) : steps.slice(4, 8);
      return Array.from({length: part.frames}, (_, i) => {
        const pos = Math.trunc(i * t.rate / 256) % loop.length;
        return {f: i, hit: i === part.frames - 1, step: loop[pos] || steps[0]};
      });
    }
    const out = [];
    if (p.channel) {
      const steps = p.seq.steps.slice(0, p.channel.at + 1);
      for (let i = 0; i < part.frames; i++) {
        const pos = Math.min(steps.length - 1, Math.trunc((i % t.loop) * t.rate / 256));
        out.push({f: pos, hit: i === part.frames - 1, step: steps[pos]});
      }
      return out;
    }
    if (p.charge !== undefined) {  // the strike, its last 7 steps; the hit "N frames in" (its own trace)
      const steps = p.seq.steps.slice(8), rate = t.rate, last = steps.length - 1;
      const reach = (at, from, i) => at <= from + rate && (i === 0 || at > from);
      for (let i = 0; i < part.frames; i++) {
        const from = i * rate, pos = Math.min(last, (from + rate) >> 8);
        out.push({f: pos, hit: steps.some((x, k) => x[2] === 1 && reach(k * 256, from, i)), step: steps[pos]});
      }
      return out;
    }
    if (p.seq) {  // its steps, each step's event on the first frame that draws the step
      const steps = p.seq.steps, rate = t.rate, last = steps.length - 1, n = part.frames;
      const marks = new Set(steps.map((x, k) => (x[2] === 1 ? hitAt(k, 0, rate, n) : -1)));
      for (let i = 0; i < n; i++) {
        const pos = Math.min(last, (i * rate) >> 8);
        out.push({f: pos, hit: marks.has(i), step: steps[pos]});
      }
      return out;
    }
    if (t.avg) {
      // attack 1, then attack 2: the game draws either, half the time each, and makes the hit at attack 1's hit frame
      // (attack 2 loses it when it ends first: t.parts[1].lost)
      const a1 = t.parts[0];
      t.parts.forEach(q => {
        const marks = new Set(q === a1 || !q.lost ? a1.anim.hits.map(h => hitAt(h, a1.anim.start, a1.srate || a1.rate, q.frames)) : []);
        for (let i = 0; i < q.frames; i++) {
          out.push({f: Math.min(q.anim.frames - 1, (q.anim.start * 256 + i * q.rate) >> 8), key: q.anim.code, part: q.label, hit: marks.has(i)});
        }
      });
      return out;
    }
    const a = part.anim, rate = part.rate;
    if (p.merc && part.arrows) {  // the Rogue's Strafe: the animation frame by frame as the game schedules it (mercRollback)
      const at = new Set(part.arrows.map(g => g - 1));
      return part.draw.map((f, i) => ({f: Math.min(a.frames - 1, f), hit: at.has(i)}));
    }
    if (part.swings) {
      // runs to its hit, on the frame that draws the hit frame; the swing goes back and the next frame draws a step
      // past where it went back to. The last hit runs on to the end.
      // A hit the game doesn't make (a held Strafe or Fend can lose its last ones) is marked lost, not hit.
      const act = p.rollback.action * 256, keep = landedOf(part);
      let left = p.rollback.hits, pos = a.start * 256, made = 0;
      for (let i = 0; i < part.frames; i++) {
        const hit = left > 0 && pos >= act;
        if (hit) made++;
        out.push({f: Math.min(a.frames - 1, pos >> 8), hit: hit && made <= keep, lost: hit && made > keep});
        // Fury as a werewolf: faster from its `from`th frame, once the game has finished its own (the engine's timing)
        const r = part.from !== undefined && i + 1 >= part.from ? part.rate2 : rate;
        pos = hit && --left > 0 ? Math.trunc(((pos >> 8) * (100 - p.rollback.pct)) / 100) * 256 + r : pos + r;
      }
      return out;
    }
    // in a form the game makes the hit at its own rate (srate: from the attack's own length), sooner than your swing
    // draws it; Feral Rage's swing runs faster from its `from`th frame once the hit is known (the engine's timing)
    const own = part.wait ? part.own : part.frames, marks = new Set(a.hits.map(h => hitAt(h, a.start, part.srate || rate, own)));
    for (let i = 0, pos = a.start * 256; i < own; i++) {
      out.push({f: Math.min(a.frames - 1, pos >> 8), hit: marks.has(i)});
      pos += part.from !== undefined && i + 1 >= part.from ? part.rate2 : rate;
    }
    // a cooldown still running when the attack is over: the figure stands (the game's standing animation, at the other
    // animation rate: 100 and the slows that take it, chill and Holy Freeze) until the next one can start
    if (part.wait) {
      const key = p.tok + "NU" + p.wc.toUpperCase(), nu = E.A[key];
      let other = 100;
      if (S.chill) other += D.slow ? D.slow.chill : -50;
      SLOWS.forEach(sl => { if (sl.oa && S[sl.k]) other += S[sl.k]; });
      const nr = nu ? Math.max(1, Math.trunc(nu[1] * Math.max(0, other) / 100)) : 0;
      for (let k = 0; k < part.wait; k++) {
        out.push(nu ? {f: Math.trunc(k * nr / 256) % nu[0], key, wait: true} : {f: a.frames - 1, wait: true});
      }
    }
    return out;
  }
  function shots(tl) {  // an event of an animation that shoots (a bow, a crossbow, a throw) is a shot leaving
    // a sequence of throws (Double Throw) throws on each of its events, whatever the animation it steps through: its
    // second throw is a special-attack animation (S3) whose own event isn't a missile's (the author, 2026-11-20: "One
    // projectile is being thrown on frame 12 here, but not the second"); with two weapons, the events before the
    // sequence's step 6 throw the first weapon, the rest the other (Skills.txt weapsel 3)
    const p = R.p, sk = p.sk, seqThrow = !!(p.seq && sk && sk.msl);
    tl.forEach(e => {
      const key = e.step ? p.tok + e.step[0] + p.wc.toUpperCase() : (e.key || (p.anims ? p.anims[0].code : ""));
      if (e.hit && (SHOTS.has(key) || seqThrow)) {
        e.hit = false; e.shot = true;
        if (seqThrow && p.dual && sk.ws === 3 && e.f >= 6) e.hand = 1;
      }
    });
    return tl;
  }
  // the bombs' line in the preview's note: how many the skill level throws and where they land
  function bombNote() {
    const s = shotOf();
    if (!s || !s.bombs) return "";
    const [n, spread] = s.bombs;
    // a subtile is 2/3 of a yard (the skill descriptions' yards)
    const sk = E.SKILL[S.atk], lvl = Math.max(1, Math.min(60, S.lvl || 1));
    return `The bombs leave on the filled frame: ${n} at skill level ${lvl}, each to a random spot up to ` +
      `${Math.round(spread * 20 / 3) / 10} yards from the target either way, thrown in an arc as the game throws them` +
      (sk && sk.bh ? ` (how far they spread follows the points put into ${sk.n}, which +skills don't raise: taken as ${Math.min(lvl, 20)} here). ` : ". ");
  }
  function resetPreview() {
    PV.tl = R.why ? [] : shots(timeline()); PV.frame = 0; PV.acc = 0; PV.steps = 0; PV.missiles = []; PV.fx = []; PV.seed = 1;
    place(PV.tl.some(x => x.shot));
    renderStrip();
    startStage();
    const s = shownFrame();
    if (s) {  // load what this attack shows (a sequence: each mode it steps through)
      const keys = new Set(PV.tl.map(e => e.step ? R.p.tok + e.step[0] + R.p.wc.toUpperCase() : e.key || s.key));
      keys.forEach(k => sprites(k));
    }
    drawSprite();
    // what the figure shows besides the attack: its buffs and slows (every kind of attack, a mercenary's too)
    const look = lookOf(), looks = buffNote(look.keys) +
      (look.cold ? "Chilled or in Holy Freeze, the figure takes a chilled unit's colors, as in the game. " : "") +
      (look.keys.includes("decrep") ? "Decrepified: its curse floats over the head. " : "");
    // (a character loaded from the PD2 armory wears its own gear, gearOf: said only where the figure is drawn in it, a
    // sequence too; the push audit's GR-04 and GR-05)
    const WORN = "The figure wears your character's helm, armor, shield, and weapons, unique and set items in their colors; magic, rare, and crafted items show their base's plain colors, and so does a Sorceress orb or Paladin shield colored only by its built-in bonus, as the armory doesn't say which affixes color them.";
    $("ia-prev-note").textContent = R.why ? "" : R.p.merc ? "A mercenary always looks the same, whatever it holds. " + looks + "Each box is one game frame, from one attack to the next." :
      (R.p.seq ? ("A sequence plays the steps of its own animations; the strip shows where each hit lands. " + looks + (gearShown() ? WORN : "")).trim() :
      (R.t.avg ? (twin(R) ? "Attack 1, then attack 2: the game draws either at random, and here both take as long. " :
        "Attack 1, then attack 2: the game draws either, half the time each, and makes the hit at attack 1's hit frame both times. ") : "") +
      (PV.tl.some(x => x.wait) ? `After the attack the figure stands until ${R.p.sk.n}'s cooldown runs out, as the game shows it. ` : "") +
      (PV.tl.some(x => x.shot) ? (bombNote() || "The shot leaves on the filled frame and flies at its own speed, moved smoothly between the game's frames, as the game draws it. ") : "") +
      // the start frame: an Amazon's or Sorceress's attack begins a frame or two into its animation (the IAS audit, PRE-01)
      (!R.p.seq && R.p.anims && R.p.anims[0].start ? `Held, the attack starts ${R.p.anims[0].start} frame${R.p.anims[0].start > 1 ? "s" : ""} into its animation, so the pose jumps back each time, as in the game. ` : "") +
      looks +
      "Each box is one game frame of the attack, held as if you keep the button down. " +
      (gearShown() ? WORN + " Armor never changes attack speed."
        : "The figure holds your weapon; its light armor is only how it's drawn, as armor never changes attack speed."));
    const info = document.querySelector('.ias-map .info[data-pop="ia-prev-note"]');
    if (info) info.hidden = !$("ia-prev-note").textContent;
  }
  // the strip: one row per attack the preview plays (attack 1, then attack 2), each counted from 1; where both take as
  // long and hit on the same frames, one row stands for both. STRIP_AT: each timeline frame's box.
  let STRIP_AT = [];
  function renderStrip() {
    const box = $("ia-strips");
    if (!PV.tl.length) { box.innerHTML = ""; STRIP_AT = []; return; }
    const shooting = PV.tl.some(x => x.shot), marked = x => !!(x.hit || x.shot);
    $("ia-legend").textContent = shooting ? "the shot leaves" : "a hit";
    $("ia-legend-lost").hidden = !PV.tl.some(x => x.lost);
    $("ia-legend-wait").hidden = !PV.tl.some(x => x.wait);
    const groups = [];
    PV.tl.forEach((x, i) => { const g = groups[groups.length - 1]; if (g && g.part === x.part) g.idx.push(i); else groups.push({part: x.part, idx: [i]}); });
    const same = groups.length === 2 && groups[0].idx.length === groups[1].idx.length &&
      groups[0].idx.every((i, k) => marked(PV.tl[i]) === marked(PV.tl[groups[1].idx[k]]));
    STRIP_AT = new Array(PV.tl.length);
    let n = 0;
    box.innerHTML = (same ? [groups[0]] : groups).map(g => {
      const label = !g.part ? "" : same ? "Attack 1 or attack 2" : g.part;
      const spans = g.idx.map((i, k) => {
        STRIP_AT[i] = n;
        if (same) STRIP_AT[groups[1].idx[k]] = n;
        n++;
        return `<span${marked(PV.tl[i]) ? ' class="hit"' : PV.tl[i].lost ? ' class="lost"' : PV.tl[i].wait ? ' class="wait"' : ""}>${k + 1}</span>`;
      }).join("");
      const on = g.idx.map((i, k) => (marked(PV.tl[i]) ? k + 1 : 0)).filter(Boolean).join(", ") || "none";
      const lostOn = g.idx.map((i, k) => (PV.tl[i].lost ? k + 1 : 0)).filter(Boolean).join(", ");
      const waits = g.idx.filter(i => PV.tl[i].wait).length;
      return `<div class="strip-line">${label ? `<span class="strip-lab">${esc(label)}</span>` : ""}` +
        `<div class="strip" role="img" aria-label="${esc(label || "The attack")}: ${g.idx.length} frames, ${shooting ? "shots leave" : "hits"} on ${on}${lostOn ? `, lost on ${lostOn}` : ""}${waits ? `, the last ${waits} standing while the cooldown runs` : ""}">${spans}</div></div>`;
    }).join("");
    markNow();
  }
  function markNow() {
    const at = STRIP_AT[PV.frame];
    $("ia-strips").querySelectorAll(".strip span").forEach((s, i) => s.classList.toggle("now", i === at));
  }
  function stepPreview() {
    if (!PV.tl.length) return;
    PV.frame = (PV.frame + 1) % PV.tl.length;
    PV.steps++;
    PV.nu++;
    if (PV.gh >= 0) PV.gh++;
    const geo = (window.IAS_TARGETS || {})[S.mon];
    if (geo && geo.GH && PV.gh >= geo.GH.f) PV.gh = -1;
    if (PV.tl[PV.frame].hit) PV.gh = 0;
    if (PV.tl[PV.frame].shot) launch(PV.tl[PV.frame].hand || 0);
    markNow();
    drawSprite();
  }
  function tick(now) {
    if (PV.playing && PV.tl.length) {
      if (PV.last) PV.acc += (now - PV.last) * PV.speed;
      if (PV.acc > 400) PV.acc = 400;  // back from a hidden tab: don't race
      while (PV.acc >= 40) { PV.acc -= 40; stepPreview(); }
      if (PV.missiles.length) drawSprite();  // the shots move between the game's frames
    }
    PV.last = now;
    requestAnimationFrame(tick);
  }
  $("ia-play").textContent = PV.playing ? "Pause" : "Play";
  $("ia-play").addEventListener("click", () => { PV.playing = !PV.playing; $("ia-play").textContent = PV.playing ? "Pause" : "Play"; });
  $("ia-speed").addEventListener("change", () => { PV.speed = Number($("ia-speed").value) || 1; });
  $("ia-step").addEventListener("click", () => { PV.playing = false; $("ia-play").textContent = "Play"; stepPreview(); });
  requestAnimationFrame(tick);

  // ---------------------------------------------------------------- tabs
  const TABS = [...document.querySelectorAll(".ias-map .ia-tabs [role=tab]")];
  function showTab(tab, focus) {
    S.tab = tab;
    TABS.forEach(b => { const on = b.dataset.tab === tab; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    ["calc", "fast", "how", "ref"].forEach(t => { $("ia-" + t).hidden = t !== tab; });
    if (tab === "fast") renderFastest();
    if (tab === "how") renderHow();
    if (tab === "ref") renderRef();
    scrollBoxes();
    save();
  }
  TABS.forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
  document.querySelector(".ias-map .ia-tabs").addEventListener("keydown", e => {
    const k = TABS.indexOf(document.activeElement), to = {ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: TABS.length - 1}[e.key];
    if (k < 0 || to === undefined) return;
    e.preventDefault();
    showTab(TABS[(to + TABS.length) % TABS.length].dataset.tab, true);
  });
  $("ia-why").addEventListener("click", () => {
    showTab("how");
    const h = $("ia-how").querySelector("h2");
    h.tabIndex = -1;
    $("ia-how").scrollIntoView({block: "start"});
    h.focus({preventScroll: true});
  });
  $("ia-how-back").addEventListener("click", () => { showTab("calc"); });
  // only an address that is a setup reloads it: the site's Skip to content and the title's anchor are jumps (the full
  // audit of 2026-11-27, CO-05: they replaced a link's setup with the saved one)
  addEventListener("hashchange", () => {
    if (!/^#tab-/.test(location.hash)) return;
    const was = S.tab; load(); arrive(); update(); if (S.tab !== was) showTab(S.tab);
  });

  // ---------------------------------------------------------------- fastest frames
  // the weapon type follows the setup's until the player picks one on the tab
  let FF_DONE = false, FF_KIND = "", FF_PICKED = false;
  const setupKind = () => (E.BASE[S.w] ? E.BASE[S.w].k : "none");
  function wmaxOf(code) { const b = E.BASE[code]; return b ? (b.m || 0) : 0; }
  // the fastest setups per class, form and weapon type, worked out once each
  // Fastest Frames for an attack skill (the IAS audit, TAB-02): every setup of the class that can use it, worked out
  // with the engine itself; the two fastest frame counts and the least IAS for each (human: all of it adds up, the
  // least in all; in a form the least on the weapon, then on other gear: frames never rise with IAS for these
  // attacks, so a form's search halves its way down). No skill speed, as the normal attack's tables; skill level 20,
  // 5 targets in range.
  const FF_SKIP = sk => !sk || sk.ff || sk.fx || sk.ch || sk.chg !== undefined;  // timers, other rates, channels, Charge
  function fastestSkill(cls, form, atk, keep) {
    const sk = E.SKILL[atk];
    if (FF_SKIP(sk) || !sk.fm.includes(form) || (sk.c && (sk.c !== cls || sk.io) && !D.os.some(o => o[0] === atk && usableItem(o, cls)))) return [];
    const empty = {cls, form, atk, lvl: 20, tg: 5, wi: 0, wi2: 0, gear: 0, fana: 0, frenzy: 0, fst: 5, inc: 0, bos: 0, hustle: false,
                   ww: 0, map: 0, chill: false, decrep: 0, hfreeze: 0, mon: "zombie", oh: "none", w: "", w2: ""};
    const bases = D.b.filter(b => E.canHold(cls, b.c) && (!keep || keep(b)));
    const setups = !keep || keep(null) ? [{w: ""}] : [];
    bases.forEach(b => {
      setups.push({w: b.c});
      if (sk.ia.includes("shld") && !E.twoHanded(cls, b)) setups.push({w: b.c, oh: "shield"});
    });
    if (sk.ib.length && E.dualClass(cls) && form === "human") {  // two weapons only where the skill needs them
      const firsts = bases.filter(b => E.canSecond(cls, b)), byKey = new Map();
      firsts.forEach(b => { const k = b.wc + "|" + b.w; if (!byKey.has(k)) byKey.set(k, b); });
      firsts.forEach(b => byKey.forEach(b2 => setups.push({w: b.c, oh: "weapon", w2: b2.c})));
    }
    const groups = new Map();
    setups.forEach(su => {
      const s = Object.assign({}, empty, su), r0 = E.evaluate(s);
      if (r0.why) return;
      const p = r0.p, w = E.BASE[s.w], cap = form !== "human" && w ? wmaxOf(s.w) : 0;
      const what = p.seq ? `q${p.seq.num}|${p.wc}` : p.anims.map(a => a.code + "/" + a.start).join(",");
      const key = [what, r0.sp.wsm, form === "human" ? "" : (p.formBase && p.formBase.weaponTime) + "|" + cap].join("|");
      if (!groups.has(key)) groups.set(key, {s, cap, wsm: r0.sp.wsm, names: new Set()});
      groups.get(key).names.add(su.oh === "weapon" ? `${w.n} + ${E.BASE[su.w2].n}` : w ? (su.oh === "shield" ? `${w.n} with a shield` : w.n) : "No weapon");
    });
    const all = [...groups.values()];
    all.forEach(g => {
      const ev = (wi, e) => E.evaluate(g.s, {wi, gear: Math.max(0, E.needIAS(e) - wi)});
      // compared by what each is worth (costOf: a Fend that loses a hit at 14 frames is no faster than 15 with all 3)
      const way = (r, wi, e) => ({frames: costOf(r), text: framesOf(r), r, wi, other: Math.max(0, E.needIAS(e) - wi)});
      if (form === "human") {
        g.ways = [];
        let last = null;
        for (let e = 0; e < 120; e++) {
          const r = ev(0, e), f = costOf(r);
          if (last === null || f < last) { g.ways.push(way(r, 0, e)); last = f; }
          if (r.sp.raw >= r.sp.hi) break;
        }
        g.min = Math.min(...g.ways.map(x => x.frames));
        g.wayFor = f => g.ways.find(x => x.frames <= f) || null;
      } else {
        const fr = (wi, e) => costOf(ev(wi, e));
        g.min = fr(g.cap, 119);
        g.wayFor = f => {  // the least weapon IAS that reaches f, then the least other gear
          if (fr(g.cap, 119) > f) return null;
          let lo = 0, hi = g.cap;
          while (lo < hi) { const m = (lo + hi) >> 1; if (fr(m, 119) <= f) hi = m; else lo = m + 1; }
          const wi = lo;
          let a = E.eias(wi), b = 119;
          while (a < b) { const m = (a + b) >> 1; if (fr(wi, m) <= f) b = m; else a = m + 1; }
          return way(ev(wi, a), wi, a);
        };
      }
    });
    const counts = [...new Set(all.filter(g => Number.isFinite(g.min)).map(g => g.min))].sort((a, b) => a - b).slice(0, 2);
    return counts.map(f => ({frames: f, rows: all.filter(g => g.min <= f).map(g => {
      const w = g.wayFor(f);
      return w && {ias: w.wi + w.other, wi: w.wi, other: w.other, speed: w.r.sp.speed, text: w.text, r: w.r,
                   g: {names: g.names, wsm: g.wsm, s: g.s, cap: g.cap}};
    }).filter(Boolean).sort((a, b) => a.ias - b.ias || a.wi - b.wi)}));
  }
  const FFC = new Map();
  let FF_ATK = 0;  // the attack the tab shows: 0 the normal attack, else a skill (TAB-02)
  function fastestOf(cls, form) {
    const k = [cls, form, FF_KIND, FF_ATK].join("|"), kind = FF_KIND;
    const keep = kind ? (b => (kind === "none" ? !b : !!b && b.k === kind)) : undefined;
    if (!FFC.has(k)) FFC.set(k, FF_ATK ? fastestSkill(cls, form, FF_ATK, keep) : E.fastest(cls, form, wmaxOf, keep));
    return FFC.get(k);
  }
  function renderFastest() {
    if (FF_DONE) { if (!FF_PICKED && setupKind() !== FF_KIND) pickKind(setupKind()); return; }
    FF_DONE = true;
    if (!FF_PICKED) FF_KIND = setupKind();
    $("ia-ff-kind").innerHTML = opt("", "Every weapon type") + opt("none", "No weapon") + D.kinds.map(([k, n]) => opt(k, n)).join("");
    $("ia-ff-kind").value = FF_KIND;
    const ffSkills = D.sk.filter(sk => !FF_SKIP(sk));
    $("ia-ff-atk").innerHTML = `<optgroup label="Attacks">` + opt(0, "Normal attack") + "</optgroup>" +
      D.cls.map(([k, n]) => tabsOf(ffSkills.filter(sk => sk.c === k && !sk.io)).map(([tb, own]) =>
        `<optgroup label="${esc(n)}: ${esc(tabTitle(tb))}">` + own.map(sk => opt(sk.id, sk.n)).join("") + "</optgroup>").join("")).join("") +
      (() => { const its = ffSkills.filter(sk => sk.c && D.os.some(o => o[0] === sk.id)).sort((a, b) => (a.rl || 1) - (b.rl || 1) || a.id - b.id); return its.length ? `<optgroup label="From items">` + its.map(sk => opt(sk.id, sk.n)).join("") + "</optgroup>" : ""; })();
    $("ia-ff-atk").value = String(FF_ATK);
    $("ia-ff-assume").innerHTML = [
      "Human form: the IAS shown is your total from every source (the weapon, other gear, Increased Speed), since it all adds up.",
      "Werewolf and werebear: the weapon&rsquo;s own IAS also sets the form&rsquo;s base speed, so each row says how much IAS the weapon needs and how much other gear. The weapon&rsquo;s IAS goes up to what its base can carry: a crafted weapon with its best IAS affix, or its best unique or set item, with Shael runes in the sockets Larzuk&rsquo;s Puzzlebox gives it and the attack speed corruption (or Shael in a corruption&rsquo;s sockets instead), or its best runeword. Point at a weapon IAS for its base&rsquo;s most and how.",
      "Class-only bases (Amazon bows, spears, and javelins, Assassin claws, Sorceress orbs, the Paladin&rsquo;s two-handed Phase Blade) show only for their class. Two weapons: the Barbarian&rsquo;s and the Assassin&rsquo;s pairs, counted at their faster weapon, under Show two-weapon setups.",
      "The frames are attack 1&rsquo;s. Attack 2 takes as long, except with an Assassin&rsquo;s claws and a Paladin&rsquo;s two-handed swords, where it can take a frame longer (against small monsters the game draws only attack 1).",
      "With a weapon type picked, each table is the two fastest frame counts of that type alone.",
      "A skill: worked out at skill level 20 with 5 targets in range, two weapons only where the skill needs them; Whirlwind, Blade Dance, Blade Fury, and Charge aren&rsquo;t listed (their pace doesn&rsquo;t come from attack speed alone). Feral Rage: a swing that hits; Feral Rage, Fury, and cooldowns in single player (online they wait a frame or two more)."
    ].map(x => `<li>${x}</li>`).join("");
    const out = $("ia-ff");
    out.innerHTML = D.cls.map(([k, n]) => `<div class="ff" data-cls="${k}"><button type="button" class="ff-head" aria-expanded="false" aria-controls="ia-ff-${k}">${esc(n)} <small></small></button>` +
      `<div class="ff-body ff-forms" id="ia-ff-${k}" hidden></div></div>`).join("");
    out.querySelectorAll(".ff").forEach(d => d.querySelector(".ff-head").addEventListener("click", () => openFastest(d, d.querySelector(".ff-body").hidden)));
    const first = out.querySelector(`.ff[data-cls="${S.cls}"]`);
    if (first) openFastest(first, true);
    summaries();
  }
  $("ia-ff-kind").addEventListener("change", () => { FF_PICKED = true; pickKind($("ia-ff-kind").value); });
  $("ia-ff-atk").addEventListener("change", () => { FF_ATK = Number($("ia-ff-atk").value) || 0; pickKind(FF_KIND); });
  function pickKind(kind) {
    FF_KIND = kind;
    $("ia-ff-kind").value = kind;
    document.querySelectorAll("#ia-ff .ff").forEach(d => { d.querySelector(".ff-head small").textContent = ""; });
    redrawFastest();
    summaries();
  }
  function openFastest(d, open) {
    d.querySelector(".ff-head").setAttribute("aria-expanded", String(open));
    d.querySelector(".ff-body").hidden = !open;
    if (open) fillFastest(d);
  }
  // The class's line, closed or open: its fastest frames per form (the first-time visitor audit, TA-01: only an open
  // class said it, so classes couldn't be compared at a glance); worked out a class at a time after the tab draws
  function summaryOf(cls) {
    const s = [];
    ["human", "wolf", "bear"].forEach(form => {
      const res = fastestOf(cls, form);
      if (res.length) s.push(`${FORM_NAME[form]} ${FF_ATK && res[0].rows[0] ? res[0].rows[0].text : res[0].frames}`);
    });
    return s.length ? "fastest: " + s.join(" \u00b7 ") + " frames" : "";
  }
  let FF_SUM = 0;
  function summaries() {
    const run = ++FF_SUM, todo = [...document.querySelectorAll("#ia-ff .ff")];
    const next = () => {
      if (run !== FF_SUM || !todo.length) return;
      const d = todo.shift(), small = d.querySelector(".ff-head small");
      if (!small.textContent) small.textContent = summaryOf(d.dataset.cls);
      setTimeout(next, 0);
    };
    setTimeout(next, 0);
  }
  // With two weapons only one counts, so a pair's row says what its weapon's own row says: the pairs show on demand
  // (TA-01: the Barbarian's swords listed 42 rows and 687 more pairs), unless a table has nothing else (a skill that
  // needs two weapons). The game's speed value shows on demand too (TA-02).
  let FF_TWO = false, FF_SPEED = false;
  const isPair = name => name.includes(" + ");
  function fillFastest(d) {
    if (d.dataset.done) return;
    d.dataset.done = "1";
    const cls = d.dataset.cls, box = d.querySelector(".ff-forms");
    ["human", "wolf", "bear"].forEach(form => {
      const res = fastestOf(cls, form);
      if (!res.length) return;
      const pairsOnly = res.every(group => group.rows.every(row => [...row.g.names].every(isPair)));
      let hidden = 0;
      let html = `<div class="ff-form"><h3>${FORM_NAME[form]}</h3><div class="scroll"><table class="ia-table${FF_SPEED ? " show-math" : ""}"><thead><tr><th class="fr">Frames</th><th class="left">Weapon</th><th class="wsm">WSM</th>` +
        (form === "human" ? "<th>IAS<br>needed</th>" : "<th>Weapon<br>IAS</th><th>Other gear<br>IAS</th>") + `<th class="math">Speed</th></tr></thead><tbody>`;
      res.forEach(group => {
        let first = true;
        group.rows.forEach(row => {
          // a base with and without a shield in one row is one name (the full audit of 2026-11-27, TA-04: "Flamberge,
          // Flamberge with a shield, Zweihander, Zweihander with a shield…")
          const both = new Set([...row.g.names].filter(n => row.g.names.has(`${n} with a shield`)));
          const all = [...row.g.names].filter(n => !(/ with a shield$/.test(n) && both.has(n.replace(/ with a shield$/, ""))))
            .map(n => (both.has(n) ? `${n} (with or without a shield)` : n));
          const names = FF_TWO || pairsOnly ? all : all.filter(n => !isPair(n));
          hidden += all.length - names.length;
          if (!names.length) return;
          const link = (name, comma) => `<button type="button" class="base-link" data-open='${esc(JSON.stringify(Object.assign({cls, form, atk: FF_ATK, wi: row.wi, gear: row.other}, setupOf(name))))}'>${esc(name)}${comma ? '<span class="cm">,</span>' : ""}</button>`;
          // "A, B, C, D, E, F, and 2 more" (the Oxford comma: the additions audit, SW-02)
          const head = names.slice(0, 6), rest = names.slice(6);
          const shown = head.map((n, i) => link(n, i < head.length - 1 || rest.length)).join(" ") +
            (rest.length ? ` <span class="ff-rest" hidden>${rest.map((n, i) => link(n, i < rest.length - 1)).join(" ")}</span> <button type="button" class="ff-more">and ${rest.length} more</button>` : "");
          const capNote = form !== "human" && row.g.s.w ? ` title="${esc("The weapon carries up to " + row.g.cap + " IAS: " + (E.BASE[row.g.s.w].mh || ""))}"` : "";
          const label = FF_ATK ? `${row.text} <small>${row.r.p.cd ? secsEach(row.r) + " s each" : heldRate(row.r) + "/s"}</small>` : `${group.frames} <small>${aps(group.frames)}/s</small>`;
          html += `<tr><td class="fr">${first ? label : ""}</td><td class="left">${shown}</td>` +
            `<td class="wsm">${signTxt(row.g.wsm)}</td>` +
            (form === "human" ? `<td>${numTxt(row.ias)}</td>` : `<td${capNote}>${numTxt(row.wi)}${row.g.s.w ? ` <small>of ${row.g.cap} it can carry</small>` : ""}</td><td>${numTxt(row.other)}</td>`) + `<td class="math">${row.speed}</td></tr>`;
          first = false;
        });
      });
      html += "</tbody></table></div>" + (hidden ? `<p class="ff-pairs">With two weapons only one counts: ${numTxt(hidden)} two-weapon setup${hidden === 1 ? "" : "s"} more under Show two-weapon setups.</p>` : "");
      box.insertAdjacentHTML("beforeend", html + "</div>");
    });
    scrollBoxes();
    const summary = summaryOf(cls);
    if (!summary) box.innerHTML = `<p class="ff-none">${FF_ATK ? `No setup of this class can use ${esc(E.SKILL[FF_ATK].n)}${FF_KIND ? " with this weapon type" : ""}.` : `No ${FF_KIND === "none" ? "setup without a weapon" : "weapon of this type"} for this class.`}</p>`;
    d.querySelector(".ff-head small").textContent = summary;
  }
  function redrawFastest() {
    document.querySelectorAll("#ia-ff .ff").forEach(d => {
      delete d.dataset.done;
      d.querySelector(".ff-forms").innerHTML = "";
      if (!d.querySelector(".ff-body").hidden) fillFastest(d);
    });
  }
  $("ia-ff-two").addEventListener("click", () => {
    FF_TWO = !FF_TWO;
    $("ia-ff-two").setAttribute("aria-pressed", String(FF_TWO));
    $("ia-ff-two").textContent = FF_TWO ? "Hide two-weapon setups" : "Show two-weapon setups";
    redrawFastest();
  });
  $("ia-ff-speed").addEventListener("click", () => {
    FF_SPEED = !FF_SPEED;
    $("ia-ff-speed").setAttribute("aria-pressed", String(FF_SPEED));
    $("ia-ff-speed").textContent = FF_SPEED ? "Hide speed" : "Show speed";
    document.querySelectorAll("#ia-ff table").forEach(x => x.classList.toggle("show-math", FF_SPEED));
  });
  // a base's setup from its name in the list: "Phase Blade", "Phase Blade + Crystal Sword", "Kite Shield with a shield"
  const CODE_OF = new Map(D.b.map(b => [b.n, b.c]));
  function setupOf(name) {
    if (name === "No weapon") return {w: "", oh: "none", w2: ""};
    const pair = name.split(" + ");
    if (pair.length === 2) return {w: CODE_OF.get(pair[0]) || "", oh: "weapon", w2: CODE_OF.get(pair[1]) || ""};
    const shield = / with a shield$/.test(name);  // "… (with or without a shield)" opens without one
    return {w: CODE_OF.get(name.replace(/ (with a shield|\(with or without a shield\))$/, "")) || "", oh: shield ? "shield" : "none", w2: ""};
  }
  // open a setup from another tab, keeping yours for Undo (the IAS audit, TAB-04)
  function openSetup(o, ff) {
    const before = Object.assign({}, S);
    Object.assign(S, {wi2: 0, fana: 0, frenzy: 0, inc: 0, bos: 0, hustle: false, ww: 0, map: 0, chill: false, decrep: 0, hfreeze: 0}, o);
    syncForm();
    // a Fastest Frames row opens as the tab works it out, and says what it set where your setup had something else
    // (the full audit of 2026-11-27, CO-07: Shock Web online opened as 32 frames, the row's 30)
    if (ff) {
      const sk = S.atk && !E.MERC[S.cls] ? E.SKILL[S.atk] : null, diff = lengths(E.evaluate(S)), set = [];
      if (!$("ia-lvl-field").hidden && before.lvl !== S.lvl) set.push(`${sk ? sk.n : "Skill"} level ${S.lvl}`);
      if (!$("ia-tg-field").hidden && before.tg !== S.tg) set.push(`${S.tg} targets in range`);
      if (!$("ia-ping-field").hidden && before.ping !== S.ping) set.push("single player");
      if (diff && before.mon !== S.mon) set.push(`${article(E.TGT[S.mon].n)} as the target`);
      if (set.length) notice(`Opened as Fastest Frames works it out: ${listOf(set)}. Undo (beside Start from a common build) brings your setup back.`);
    }
    START = {k: "", before, after: setupKey()};
    showTab("calc"); update();
    $("ia-calc").scrollIntoView({block: "start"});
    $("ia-answer").focus({preventScroll: true});
  }
  $("ia-ff").addEventListener("click", e => {
    const more = e.target.closest(".ff-more");
    if (more) {
      const td = more.parentNode, rest = td.querySelector(".ff-rest");
      rest.hidden = false; more.remove();
      const first = rest.querySelector("button");  // the focus goes on to the names it showed (CO-08)
      if (first) first.focus();
      return;
    }
    const a = e.target.closest("[data-open]"); if (!a) return;
    e.preventDefault();
    // the tab's own assumptions (skill level 20, 5 targets in range, single player, a Zombie, no cooldown item: CO-07)
    openSetup(Object.assign({lvl: 20, tg: 5, ping: 0, mon: "zombie", cdr: "", fst: 5}, JSON.parse(a.dataset.open)), true);
  });
  $("ia-ff-open").addEventListener("click", () => document.querySelectorAll("#ia-ff .ff").forEach(d => openFastest(d, true)));
  $("ia-ff-close").addEventListener("click", () => document.querySelectorAll("#ia-ff .ff").forEach(d => openFastest(d, false)));

  // ---------------------------------------------------------------- how it's worked out
  // the setup's steps, in full: calcRows' working with a title and a lead sentence each, the animation looked up
  // before its rate, and what only the tab says (attack 2, a timer's hits)
  function lookup(p, t) {
    if (p.seq) return `${esc(p.sk.n)} is ${p.merc ? `the ${esc(p.merc.n)}'s own sequence` : "a sequence"} of <b>${t.len}</b> steps at a base speed of 256.`;
    const a = p.anims[0];
    // in a form, only the base speed it uses: the one worked out above (TA-02: "base speed 256 (… 177)")
    return `${esc(cap1(animWords(a.code, p)))} <code>${esc(a.code)}</code>${p.merc ? ", its own animation whatever it holds" : ""}: <b>${a.frames}</b> frames, ` +
      (p.formBase ? `at the form&rsquo;s base speed worked out above, <b>${t.base}</b>.` : `base speed ${a.speed}.`);
  }
  function stepsFor(s, r) {
    const p = r.p, t = r.t, part = t.parts[0];
    if (p.fixed && p.merc) return [["Count the frames", `The game plays ${esc(p.sk.n)}&rsquo;s spin a step a game frame, whatever the speed, and each hit ` +
      `puts it back to its first step: the first hit ${t.first} frames into a spin, then <b>${part.frames} frames</b> a hit, ${aps(part.frames)} a second, ` +
      `whatever the mercenary&rsquo;s IAS, weapon, or slows. Its own hit timer (${p.sk.mw === 1 ? "a frame" : p.sk.mw + " frames"}) never holds a hit back.`]];
    if (p.fixed) return [["Count the frames", `The game checks ${esc(p.sk.n)}'s hit timer every frame, and the timer lets a hit through ${p.fixed} frames after the last one: <b>${part.frames} frames</b> a hit${p.dual ? ", with each weapon" : ""}, ${aps(part.frames)} a second, whatever your IAS, slows, or Frenzy's charges; the spin turns a step a game frame.`]];
    const st = [];
    calcRows(s, r).forEach(x => {
      if (x.k === "rate" && p.charge === undefined && !st.some(y => y[0] === "Look up the animation")) st.push(["Look up the animation", lookup(p, t)]);
      st.push([x.title, (x.lead ? x.lead + " " : "") + x.html + "."]);
    });
    if (t.avg && twin(r)) st.push(["Attack 2", `The game draws attack 1 or attack 2 at random; here attack 2 takes as long, ${t.parts[1].frames} frames.`]);
    if (t.parts.some(x => x.lost)) st.push(["Attack 2's hit", "Attack 2 ends before attack 1's hit frame, where the game makes the hit: an attack drawn as attack 2 loses its hit."]);
    return st;
  }
  function renderHow() {
    const sub = $("ia-how-sub"), box = $("ia-how-steps");
    if (!R || R.why) {
      sub.textContent = "Pick a setup the game allows to see the steps.";
      box.innerHTML = ""; return;
    }
    sub.innerHTML = `Your setup, step by step: ${esc(R.p.cl.name)}${S.form !== "human" ? " as a " + FORM_NAME[S.form].toLowerCase() : ""}, ${R.p.sk ? esc(R.p.sk.n) : "normal attack"}${E.BASE[S.w] ? ", " + esc(E.BASE[S.w].n) : ", no weapon"}.`;
    box.innerHTML = stepsFor(S, R).map(([b, d]) => `<li><b>${b}</b><div>${d}</div></li>`).join("");
    renderExamples();
  }
  const EXAMPLES = [
    {title: "Barbarian, Phase Blade", s: {cls: "bar", form: "human", w: "7cr", wi: 20, oh: "none", gear: 20}},
    {title: "Druid as a werewolf, Crystal Sword", s: {cls: "dru", form: "wolf", w: "crs", wi: 40, oh: "none", gear: 0, ww: 1}},
    {title: "Druid as a werebear, Crystal Sword", s: {cls: "dru", form: "bear", w: "crs", wi: 40, oh: "none", gear: 60}},
    {title: "Amazon, Jab with a Matriarchal Spear", s: {cls: "ama", form: "human", atk: 10, w: "amd", wi: 0, oh: "none", gear: 40}},
    {title: "Paladin, Zeal with a Phase Blade", s: {cls: "pal", form: "human", atk: 106, lvl: 20, w: "7cr", wi: 0, oh: "shield", gear: 60}},
    {title: "Desert Mercenary, Jab with a Thresher", s: {cls: "m2", form: "human", atk: 10, w: "7s8", wi: 0, oh: "none", gear: 40}}
  ];
  let EX_DONE = false;
  function renderExamples() {
    if (EX_DONE) return;
    EX_DONE = true;
    const empty = {atk: 0, lvl: 20, tg: 5, w2: "", wi2: 0, fana: 0, frenzy: 0, inc: 0, bos: 0, hustle: false, ww: 1, map: 0, chill: false, decrep: 0, hfreeze: 0};
    $("ia-examples").innerHTML = EXAMPLES.map((ex, i) => {
      const s = Object.assign({}, empty, ex.s), r = E.evaluate(s);
      if (r.why) return "";
      const part = r.t.parts[0];
      return `<div class="panel"><h3>${esc(ex.title)}: ${part.swings ? part.swings.join("/") : part.frames} frames</h3><ol class="steps">` +
        stepsFor(s, r).map(([b, d]) => `<li><b>${b}</b><div>${d}</div></li>`).join("") +
        `</ol><p><button type="button" class="btn" data-ex="${i}">Open in the calculator</button></p></div>`;
    }).join("");
  }
  $("ia-examples").addEventListener("click", e => {
    const b = e.target.closest("button[data-ex]"); if (!b) return;
    openSetup(Object.assign({}, DEFAULT, {atk: 0, lvl: 20, tg: 5, w2: "", wi2: 0, ww: 1}, EXAMPLES[+b.dataset.ex].s, {tab: "calc"}));
  });

  // ---------------------------------------------------------------- reference
  let REF_DONE = false;
  function renderRef() {
    if (!REF_DONE) {
      REF_DONE = true;
      $("ia-ref-code").textContent = [
        "const eias = ias => Math.trunc(120 * ias / (120 + ias));",
        "function frames(anim, start, baseSpeed, wsm, ias, skillSpeed, sequence) {",
        "  let speed = 100 + skillSpeed - wsm + eias(ias) - (sequence ? 30 : 0);",
        "  speed = Math.max(15, Math.min(175, speed));",
        "  const rate = Math.trunc(baseSpeed * speed / 100);        // 256 = one animation frame",
        "  return Math.ceil((anim - start) * 256 / rate) - 1;          // held",
        "}",
        "// werewolf / werebear: baseSpeed = trunc(standing * 256 / H), where",
        "// H = trunc(attack1Frames * 256 / trunc((100 - wsm + weaponIAS) * attack1Speed / 100))",
        "// with the class's own attack 1 for the weapon (H = 19 with no weapon)",
        "// Fire Claws in a form: baseSpeed = trunc(attackFrames * 256 / H) (13 werewolf, 12 werebear)",
        "// Feral Rage that hits: rate2 = trunc(trunc(13 * 256 / H) * speed / 100); the game hits",
        "//   d = ceil(7 * 256 / rate2) frames in; from frame d (+1 per ~40 ms of ping online) the",
        "//   swing moves on by rate2; it ends on the first frame j where pos + that frame's rate >= 13 * 256",
        "// Fury as a werewolf: the game's Fury at rate2 hits every d = ceil(7 * 256 / rate2) frames and ends",
        "//   (hits - 1) * d + (the steps short of 13 * 256, at least 1) + 1 frames in; your swings run at rate2",
        "//   from that frame on (+1 per ~40 ms of ping online)",
        "// a cooldown held: max(frames, release + cooldown), + 1 per ~40 ms of ping online",
        "// a normal attack: attack 1 or attack 2, half the time each; held, it lasts (A1 + A2) / 2",
        "// Whirlwind / Blade Dance: a hit every 6 frames (their timer), whatever IAS or slows; with two weapons,",
        "//   a hit with each. Inferno, Arctic Blast, and Leap Attack aren't listed: IAS doesn't change them.",
        "// Charge's strike: ceil(1792 / min(256, speed + 65)), its speed without the base speed",
        "// a mercenary: no -30, no start frame; attack to attack max(2, ceil(F * 256 / rate)) + 1,",
        "//   a sequence ceil(N * 256 / rate) + 2"
      ].join("\n");
      $("ia-ref-cls").innerHTML = D.cls.map(([k, n]) => opt(k, n, k === S.cls)).join("") + opt("wolf", "Werewolf") + opt("bear", "Werebear") +
        (D.mercs || []).map(m => opt(m.k, `${m.n} (mercenary)`, m.k === S.cls)).join("");
      $("ia-ref-cls").addEventListener("change", refAnims);
      // every level from 1 to 40, then 45 to 60 by fives (the full audit of 2026-11-27, TA-03: Fanaticism 17 or 23 couldn't
      // be looked up)
      const lvls = Array.from({length: 40}, (_, i) => i + 1).concat([45, 50, 55, 60]);
      $("ia-ref-skills").innerHTML = `<thead><tr><th>Level</th><th>Fanaticism</th><th>Frenzy</th><th>Werewolf</th><th>Burst of Speed (hard points)</th><th>Increased Speed IAS (hard points)</th></tr></thead><tbody>` +
        lvls.map(l => `<tr><td>${l}</td><td>${D.sp.fana[l - 1]}</td><td>${D.sp.frenzy[l - 1]}</td><td>${D.sp.wolf[l - 1]}</td><td>${l <= 20 ? D.sp.bos[l - 1] : "&ndash;"}</td><td>${l <= 20 ? D.sp.inc[l - 1] : "&ndash;"}</td></tr>`).join("") +
        `</tbody>`;
      const seqUse = {};
      D.sk.filter(s => s.q).forEach(s => { (seqUse[s.q] = seqUse[s.q] || []).push(s.n); });
      // (the IAS audit, TAB-03) the weapon classes in words; hits only where the steps' events are hits (Whirlwind's and
      // Blade Dance's come from a timer, Charge's events are its run)
      const noHits = q => D.sk.some(sk => String(sk.q) === String(q) && (sk.ff || sk.chg !== undefined || sk.ch));
      const hitsOf = (q, w) => { const n = D.sq[q][w].filter(x => x[2] === 1).length; return noHits(q) ? "" : `<small> (${n} hit${n === 1 ? "" : "s"})</small>`; };
      $("ia-ref-seq").innerHTML = `<thead><tr><th class="left">Skills</th>${D.wcs.map(w => `<th>${esc(WC_NAME[w] || w)}</th>`).join("")}</tr></thead><tbody>` +
        Object.keys(D.sq).sort((a, b) => a - b).map(q => `<tr><td class="left">${esc([...new Set(seqUse[q] || [])].join(", "))}</td>${D.wcs.map(w => `<td>${D.sq[q][w] ? D.sq[q][w].length + hitsOf(q, w) : ""}</td>`).join("")}</tr>`).join("") + "</tbody>";
      // a fold per weapon type (TA-03: the one long list ran from 7,269 px to the end of the tab)
      $("ia-ref-wsm").innerHTML = D.kinds.map(([k, n]) => {
        const bs = D.b.filter(b => b.k === k);
        if (!bs.length) return "";
        const ws = bs.map(b => b.w), lo = Math.min(...ws), hi = Math.max(...ws);
        return `<details class="ref-type"><summary>${esc(n)} <small>${bs.length} base${bs.length === 1 ? "" : "s"}, WSM ${lo === hi ? signTxt(lo) : `${signTxt(lo)} to ${signTxt(hi)}`}</small></summary>` +
          `<div class="scroll"><table class="ia-table"><thead><tr><th class="left">Base</th><th>WSM</th><th>One hand</th><th>Two hands</th></tr></thead><tbody>` +
          bs.map(b => `<tr><td class="left">${esc(b.n)}</td><td>${signTxt(b.w)}</td><td>${b.f & 2 && !(b.f & 1) ? "" : esc(WC_NAME[b.wc] || b.wc)}</td><td>${b.f & 2 ? esc(WC_NAME[b.wc2] || b.wc2) : ""}</td></tr>`).join("") +
          "</tbody></table></div></details>";
      }).join("");
      $("ia-ref-ver").textContent = `Animation, weapon, and skill data as of ${new Date(D.v + "T12:00:00").toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric"})}.`;
    }
    refAnims();
  }
  $("ia-ref").addEventListener("click", e => {
    const b = e.target.closest(".ref-toc [data-to]");
    if (!b) return;
    const h = $(b.dataset.to), fold = h.closest("details");
    if (fold) fold.open = true;
    if (!h.matches("summary")) h.tabIndex = -1;  // a fold's summary keeps its place in the Tab order (CO-08)
    h.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    h.focus({preventScroll: true});
  });
  function refAnims() {
    const v = $("ia-ref-cls").value, tok = v === "wolf" ? "40" : v === "bear" ? "TG" : E.MERC[v] ? E.MERC[v].tok : E.CLS[v].tok;
    const modes = ["A1", "A2", "S1", "S2", "S3", "S4", "TH", "KK", "NU", "RN"];
    const rows = Object.keys(D.a).filter(k => k.startsWith(tok)).sort((x, y) => x.slice(4).localeCompare(y.slice(4)) || modes.indexOf(x.slice(2, 4)) - modes.indexOf(y.slice(2, 4)));
    const fb = D.fb[v] || {};
    const mode = m => (m === "S2" && tok !== "AI" ? "special attack 2" : MODE_NAME[m] || (m === "NU" ? "standing" : m === "RN" ? "running" : m));
    $("ia-ref-anims").innerHTML = `<thead><tr><th class="left">Animation</th><th class="left">Mode</th><th class="left">Weapon class</th><th>Frames</th><th>Base speed</th><th>Hits on frame</th><th>Starts</th></tr></thead><tbody>` +
      rows.map(k => { const r = D.a[k], m = k.slice(2, 4), wc = k.slice(4).toLowerCase(), st = (m === "A1" || m === "A2") && fb[wc] ? fb[wc] : 0;
        return `<tr><td class="left"><code>${k}</code></td><td class="left">${esc(mode(m))}</td><td class="left">${esc(WC_NAME[wc] || wc)}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2].map(x => x + 1).join(", ")}</td><td>${st ? `${st} in` : ""}</td></tr>`; }).join("") + "</tbody>";
    scrollBoxes();
  }

  // ---------------------------------------------------------------- (i): a field's explanation, as Ohm vs Jewel's
  // Each .tip becomes the text of an (i) button beside its field's label (or the element its data-anchor names), shown
  // on hover, keyboard focus or a tap, one at a time; Escape, a tap elsewhere or scrolling closes it.
  let INFO_N = 0, INFO_ON = null;
  function makeInfo(tip) {
    const field = tip.closest(".field");
    const anchor = tip.dataset.anchor ? $(tip.dataset.anchor) : field && field.querySelector("label, .lab");
    if (!anchor) return;
    if (!tip.id) tip.id = "ia-info-" + (++INFO_N);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "info"; btn.textContent = "i"; btn.dataset.pop = tip.id;
    btn.setAttribute("aria-label", `About ${anchor.textContent.trim()}`);
    tip.classList.remove("tip"); tip.classList.add("info-pop"); tip.setAttribute("role", "tooltip"); tip.hidden = true;
    if (anchor.tagName === "LABEL" || anchor.classList.contains("lab")) {
      const row = document.createElement("span");
      row.className = "lab-row";
      anchor.parentNode.insertBefore(row, anchor);
      row.append(anchor, btn, tip);
    } else {
      if (anchor.tagName === "LEGEND" && !anchor.querySelector(".legend-text")) {
        const words = document.createElement("span");
        words.className = "legend-text"; words.id = anchor.id + "-text"; words.textContent = anchor.textContent.trim();
        anchor.textContent = ""; anchor.append(words);
        anchor.parentNode.setAttribute("aria-labelledby", words.id);
      }
      anchor.classList.add("has-info");
      anchor.append(btn, tip);
    }
  }
  document.querySelectorAll(".ias-map .tip").forEach(makeInfo);
  // the PD2 armory line's (i) (the full audit of 2026-11-27, SE-03: "Paste the armory's text" didn't say which text): the
  // site's script draws the line, so the (i) joins it once it's there
  (function () {
    const host = document.querySelector(".ias-map .ia-arm");
    if (!host) return;
    const add = () => {
      const line = host.querySelector(".ez-arm-line");
      if (!line) return false;
      if (line.querySelector(".info")) return true;
      line.id = line.id || "ia-arm-line";
      const tip = document.createElement("small");
      tip.className = "tip"; tip.dataset.anchor = line.id;
      tip.textContent = "Fills in the setup from your character on the PD2 armory: type its name and Load, or open its armory " +
        "page, copy all of it (Ctrl+A, then Ctrl+C), and paste it in with Paste the armory's text.";
      line.append(tip);
      makeInfo(tip);
      const b = line.querySelector(".info");
      if (b) b.setAttribute("aria-label", "About the PD2 armory");
      return true;
    };
    if (!add()) {
      const mo = new MutationObserver(() => { if (add()) mo.disconnect(); });
      mo.observe(host, {childList: true, subtree: true});
    }
  })();
  function showInfo(b) {
    if (INFO_ON === b) return;
    hideInfo();
    const pop = $(b.dataset.pop);
    INFO_ON = b; b.setAttribute("aria-describedby", pop.id); pop.hidden = false;
    pop.style.left = ""; pop.style.top = ""; pop.style.bottom = "";  // kept inside the window
    const r = pop.getBoundingClientRect(), room = document.documentElement.clientWidth - 8;
    if (r.right > room) pop.style.left = `${Math.max(8 - r.left, room - r.right)}px`;
    if (r.bottom > innerHeight - 8 && b.getBoundingClientRect().top - r.height - 16 > 0) {  // no room below: above it (UX-02)
      pop.style.top = "auto"; pop.style.bottom = "calc(100% + 8px)";
    }
  }
  function hideInfo() {
    if (!INFO_ON) return;
    $(INFO_ON.dataset.pop).hidden = true;
    INFO_ON.removeAttribute("aria-describedby");
    INFO_ON = null;
  }
  const infoOf = t => (t && t.closest ? t.closest(".ias-map .info") : null);
  document.addEventListener("pointerover", e => { const b = e.pointerType === "mouse" && infoOf(e.target); if (b) showInfo(b); });
  document.addEventListener("pointerout", e => {
    if (e.pointerType === "mouse" && INFO_ON && infoOf(e.target) === INFO_ON && !INFO_ON.contains(e.relatedTarget)) hideInfo();
  });
  document.addEventListener("focusin", e => { const b = infoOf(e.target); if (b) showInfo(b); });
  document.addEventListener("focusout", e => { if (INFO_ON && e.target === INFO_ON) hideInfo(); });
  document.addEventListener("click", e => {
    const b = infoOf(e.target);
    if (b) { e.preventDefault(); showInfo(b); } else hideInfo();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hideInfo(); });
  // a scroll closes the tip only once its button has left the view (a focus scrolling it into view kept closing it)
  addEventListener("scroll", () => {
    if (!INFO_ON) return;
    const r = INFO_ON.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) hideInfo();
  }, {passive: true});

  // ---------------------------------------------------------------- the strip: the answer in one line once its card scrolls away
  (function () {
    const card = $("ia-answer"), dock = $("ia-bar");
    if (!("IntersectionObserver" in window)) return;
    let io = null, t = 0;
    const watch = () => {
      if (io) io.disconnect();
      // under the website's header counts as out of view
      const head = document.querySelector(".md-header"), top = dock.closest(".md-content") && head ? head.offsetHeight : 0;
      // out of view: the card has gone up past the top (a hidden tab's card has no size)
      io = new IntersectionObserver(([e]) => dock.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.height > 0 && e.boundingClientRect.top < top),
        {rootMargin: `${-top}px 0px 0px 0px`});
      io.observe(card);
    };
    watch();
    addEventListener("resize", () => { clearTimeout(t); t = setTimeout(watch, 200); });
  })();

  load();
  arrive();
  update();
  if (S.tab !== "calc") showTab(S.tab);
})();
