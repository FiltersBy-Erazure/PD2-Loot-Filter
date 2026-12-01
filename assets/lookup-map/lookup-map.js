
(function () {
  "use strict";
  const DATA = {"palette":["#000000","#240000","#1c1808","#2c2410","#3c3418","#5c0000","#484020","#544828","#900000","#8c4810","#bc0000","#d08420","#f4c46c","#8c7c50","#ac9c64","#0c0c08","#141010","#1c1c1c","#28241c","#2c2c2c","#3c3830","#383838","#484848","#585048","#645834","#585858","#74643c","#646464","#7c7470","#848484","#9c9894","#c4c4c4","#f4f4f4","#080404","#100400","#180804","#181008","#1c1410","#240c04","#20180c","#201814","#2c1008","#241c10","#28200c","#380804","#301c10","#302814","#40140c","#382810","#480c04","#38281c","#4c200c","#442c14","#402c20","#581008","#483420","#443428","#54281c","#5c1c14","#5c2408","#543818","#543824","#6c1810","#682c10","#5c4424","#702418","#683c24","#7c2c0c","#644c2c","#704808","#802818","#745028","#883024","#6c5040","#8c340c","#702068","#785844","#8c4040","#845c30","#9c3424","#a42818","#a44814","#8c6440","#8c7038","#8c6850","#b04434","#b44c20","#987058","#a07840","#bc601c","#9c8448","#c45454","#c86c20","#ac7c58","#b08848","#c87c54","#e07020","#b89c54","#fc2c00","#c08c70","#cc9850","#e48430","#e07070","#d09878","#f8883c","#eca038","#d8b864","#e0a484","#f0b444","#f4c04c","#f0b08c","#fcd45c","#fcb0b0","#042410","#142418","#203c18","#18480c","#004430","#186408","#245c24","#385c24","#086c44","#287c14","#407434","#587830","#349c1c","#708438","#48a034","#58904c","#44bc28","#849848","#60b84c","#18fc00","#74dc5c","#8cd07c","#a0fc88","#0c0c28","#181848","#000058","#381444","#102468","#283c64","#282878","#4c1080","#384c84","#303094","#48608c","#385ca0","#5050ac","#4c6cac","#5478bc","#2460d8","#6478d0","#6490e0","#80a0dc","#a420fc","#8484f0","#a0a0fc","#90b8fc","#588c90","#68a0a4","#84c0c4","#98d0d4","#a8ccfc","#ccf4f4","#c0a080","#c4c0a8","#e0c494","#fce874","#c4fcb0","#fce4a4","#fcfcc4","#040404","#080808","#0c0c0c","#101010","#141414","#181818","#241c18","#202020","#242424","#282828","#302820","#303030","#383028","#343434","#34383c","#443834","#3c3c3c","#4c3c30","#404040","#44403c","#444444","#50483c","#584438","#4c4c4c","#604c3c","#34585c","#505050","#545454","#5c5c5c","#685c50","#606060","#447074","#7c6450","#686868","#6c6c6c","#786c60","#707070","#747474","#7c7c7c","#948064","#908474","#ac8870","#909090","#9c9484","#8094b8","#a0a0a0","#b0ac98","#acacac","#b8b8b8","#cccccc","#d8d8d8","#ccccfc","#e4e4e4","#fc0080","#101408","#141c08","#142008","#18240c","#202c0c","#203418","#30381c","#002044","#180068","#080804","#141410","#181814","#1c1c14","#1c2010","#242018","#242814","#282820","#2c2824","#202c30","#302c24","#343028","#38342c","#303c40","#403c34","#484438","#504c44","#5c584c","#605c54","#686458","#ffffff"],"sounds":{"1":"cursor pass","2":"cursor select","3":"cursor error","4":"cursor button click","5":"cursor point drop","6":"cursor switch","7":"cursor level up","8":"cursor level up hireling","9":"cursor durability break","10":"cursor convert ready","11":"cursor convert item","12":"cursor identify ready","13":"cursor identify item","14":"cursor questdone","15":"cursor repair item","16":"cursor hostile","17":"cursor amazon select","18":"cursor amazon deselect","19":"cursor barbarian select","20":"cursor barbarian deselect","21":"cursor necromancer select","22":"cursor necromancer deselect","23":"cursor paladin select","24":"cursor paladin deselect","25":"cursor sorceress select","26":"cursor sorceress deselect","27":"quest anyasteam","28":"quest anyaicevent","29":"quest ancients cloud","30":"quest ancients statue","31":"quest hellforge flash 1","32":"quest hellforge flash 2","33":"quest hellforge flash 3","34":"quest hellforge place","35":"quest hellforge smash","36":"quest hellforge soul 1","37":"quest hellforge soul 2","38":"quest hellforge soul 3","39":"quest horadric staff spin","40":"quest horadric staff light","41":"quest nihlathakdeath","42":"quest radament holybolt 1","43":"quest radament holybolt 2","44":"quest radament holybolt 3","45":"quest raiders light shaft","46":"quest tainted sun flash 1","47":"quest tainted sun flash 2","48":"quest tainted sun flash 3","49":"quest tainted sun ball 1","50":"quest tainted sun ball 2","51":"quest tainted sun ball 3","52":"scene catacombs","53":"scene cathedral","54":"scene cave","55":"scene crypt","56":"scene desert day","57":"scene desert night","58":"scene harem","59":"scene jungle day","60":"scene jungle night","61":"scene lava","62":"scene mesa","63":"scene monastery","64":"scene rain","65":"scene sewer","66":"scene tavern interior","67":"scene tomb","68":"scene town 3 day","69":"scene town 3 night","70":"scene wilderness day","71":"scene wilderness night","72":"event arcane 1","73":"event arcane 2","74":"event arcane 3","75":"event arcane 4","76":"event arcane 5","77":"event basement 1","78":"event basement 2","79":"event basement 3","80":"event basement 4","81":"event basement 5","82":"event catacombs 1","83":"event catacombs 2","84":"event catacombs 3","85":"event catacombs 4","86":"event catacombs 5","87":"event cave 1","88":"event cave 2","89":"event cave 3","90":"event cave 4","91":"event cave 5","92":"event cave 6","93":"event cave 7","94":"event cave 8","95":"event crypt 1","96":"event crypt 2","97":"event crypt 3","98":"event crypt 4","99":"event crypt 5","100":"event desert day 1","101":"event desert day 2","102":"event desert day 3","103":"event desert day 4","104":"event desert day 5","105":"event desert night 1","106":"event desert night 2","107":"event desert night 3","108":"event desert night 4","109":"event desert night 5","110":"event harem 1","111":"event harem 2","112":"event harem 3","113":"event harem 4","114":"event harem 5","115":"event harem 6","116":"event harem 7","117":"event harem 8","118":"event jungle day 1","119":"event jungle day 2","120":"event jungle day 3","121":"event jungle day 4","122":"event jungle day 5","123":"event jungle night 1","124":"event jungle night 2","125":"event jungle night 3","126":"event jungle night 4","127":"event jungle night 5","128":"event kurast day 1","129":"event kurast day 2","130":"event kurast day 3","131":"event kurast day 4","132":"event kurast day 5","133":"event kurast night 1","134":"event kurast night 2","135":"event kurast night 3","136":"event kurast night 4","137":"event kurast night 5","138":"event lair 1","139":"event lair 2","140":"event lair 3","141":"event lair 4","142":"event lair 5","143":"event lava 1","144":"event lava 2","145":"event lava 3","146":"event lava 4","147":"event lava 5","148":"event lava 6","149":"event lava 7","150":"event lava 8","151":"event mesa 1","152":"event mesa 2","153":"event mesa 3","154":"event mesa 4","155":"event mesa 5","156":"event mesa 6","157":"event monastery 1","158":"event monastery 2","159":"event monastery 3","160":"event monastery 4","161":"event monastery 5","162":"event temple 1","163":"event temple 2","164":"event temple 3","165":"event temple 4","166":"event temple 5","167":"event tombs 1","168":"event tombs 2","169":"event tombs 3","170":"event tombs 4","171":"event tombs 5","172":"event town 2 day 1","173":"event town 2 day 2","174":"event town 2 day 3","175":"event town 2 day 4","176":"event town 2 day 5","177":"event town 2 night 1","178":"event town 2 night 2","179":"event town 2 night 3","180":"event town 2 night 4","181":"event town 2 night 5","182":"event town 3 day 1","183":"event town 3 day 2","184":"event town 3 day 3","185":"event town 3 day 4","186":"event town 3 day 5","187":"event town 3 night 1","188":"event town 3 night 2","189":"event town 3 night 3","190":"event town 3 night 4","191":"event town 3 night 5","192":"event wild day 1","193":"event wild day 2","194":"event wild day 3","195":"event wild day 4","196":"event wild day 5","197":"event wild night 1","198":"event wild night 2","199":"event wild night 3","200":"event wild night 4","201":"event wild night 5","202":"event thunder 1","203":"event thunder 2","204":"event thunder 3","205":"item amulet","206":"item belt","207":"item book","208":"item boots","209":"item bootschain","210":"item bootsmetal","211":"item bow","212":"item cap","213":"item chainarmor","214":"item charm","215":"item crossbow","216":"item flippy","217":"item gem","218":"item gloves","219":"item gloveschain","220":"item glovesmetal","221":"item gold","222":"item head","223":"item helm","224":"item herb","225":"item javelins","226":"item jewel","227":"item key","228":"item key used","229":"item largemetalweapon","230":"item lightarmor","231":"item metalshield","232":"item monsterbone","233":"item monsterguts","234":"item orb","235":"item pickup","236":"item platearmor","237":"item potion","238":"item potion drink","239":"item quiver","240":"item rare","241":"item ring","242":"item rune","243":"item scroll","244":"item smallmetalweapon","245":"item staff","246":"item sword","247":"item wand","248":"item whip","249":"item woodshield","250":"item woodweaponlarge","251":"weapon punch 1","252":"weapon punch 2","253":"weapon punch 3","254":"weapon punch 4","255":"weapon kick 1","256":"weapon kick 2","257":"weapon kick 3","258":"weapon kick 4","259":"weapon throw 1","260":"weapon throw 2","261":"weapon throw 3","262":"weapon 1hs small 1","263":"weapon 1hs small 2","264":"weapon 1hs small 3","265":"weapon 1hs small 4","266":"weapon 1hs small 5","267":"weapon 1hs small 6","268":"weapon 1hs large 1","269":"weapon 1hs large 2","270":"weapon 1hs large 3","271":"weapon 1hs large 4","272":"weapon 1hs large 5","273":"weapon 1hs large 6","274":"weapon 2hs small 1","275":"weapon 2hs small 2","276":"weapon 2hs small 3","277":"weapon 2hs small 4","278":"weapon 2hs small 5","279":"weapon 2hs small 6","280":"weapon 2hs large 1","281":"weapon 2hs large 2","282":"weapon 2hs large 3","283":"weapon 2hs large 4","284":"weapon 2hs large 5","285":"weapon 2hs large 6","286":"weapon 1ht 1","287":"weapon 1ht 2","288":"weapon 1ht 3","289":"weapon 1ht 4","290":"weapon 1ht 5","291":"weapon 1ht 6","292":"weapon 2ht 1","293":"weapon 2ht 2","294":"weapon 2ht 3","295":"weapon 2ht 4","296":"weapon 2ht 5","297":"weapon 2ht 6","298":"weapon staff 1","299":"weapon staff 2","300":"weapon staff 3","301":"weapon staff 4","302":"weapon staff 5","303":"weapon staff 6","304":"weapon giant 1","305":"weapon giant 2","306":"weapon giant 3","307":"weapon giant 4","308":"weapon giant 5","309":"weapon bow 1","310":"weapon bow 2","311":"weapon bow 3","312":"weapon bow 4","313":"weapon bow 5","314":"weapon bow draw 1","315":"weapon bow draw 2","316":"weapon bow draw 3","317":"weapon xbow 1","318":"weapon xbow 2","319":"weapon xbow 3","320":"weapon xbow 4","321":"impact punch 1","322":"impact punch 2","323":"impact punch 3","324":"impact punch 4","325":"impact claw 1","326":"impact claw 2","327":"impact claw 3","328":"impact claw 4","329":"impact blunt 1","330":"impact blunt 2","331":"impact blunt 3","332":"impact blunt 4","333":"impact blunt 5","334":"impact blunt 6","335":"impact blade thrust 1","336":"impact blade thrust 2","337":"impact blade thrust 3","338":"impact blade thrust 4","339":"impact blade thrust 5","340":"impact blade thrust 6","341":"impact blade swing 1","342":"impact blade swing 2","343":"impact blade swing 3","344":"impact blade swing 4","345":"impact blade swing 5","346":"impact blade swing 6","347":"impact arrow 1","348":"impact arrow 2","349":"impact arrow 3","350":"impact arrow 4","351":"impact arrow 5","352":"impact arrow 6","353":"impact fire 1","354":"impact fire 2","355":"impact fire 3","356":"impact fire layer 1","357":"impact fire layer 2","358":"impact fire layer 3","359":"impact cold 1","360":"impact cold 2","361":"impact cold 3","362":"impact cold layer 1","363":"impact cold layer 2","364":"impact cold layer 3","365":"impact bluemotize 1","366":"impact bluemotize 2","367":"impact bluemotize 3","368":"impact lightning 1","369":"impact lightning 2","370":"impact lightning 3","371":"impact lightning 4","372":"impact lightning layer 1","373":"impact lightning layer 2","374":"impact lightning layer 3","375":"impact lightning layer 4","376":"impact poison 1","377":"impact poison 2","378":"impact poison 3","379":"impact double 1","380":"impact double 2","381":"impact double 3","382":"impact stun 1","383":"impact stun 2","384":"impact stun 3","385":"impact shatter 1","386":"impact shatter 2","387":"impact shatter 3","388":"impact stone 1","389":"impact stone 2","390":"impact stone 3","391":"impact goo 1","392":"impact goo 2","393":"impact goo 3","394":"impact goo 4","395":"impact bash","396":"impact steal life","397":"impact steal mana","398":"block weapon 1","399":"block weapon 2","400":"block weapon 3","401":"block arrow 1","402":"block arrow 2","403":"block arrow 3","404":"explosion small 1","405":"explosion small 2","406":"explosion small 3","407":"explosion medium 1","408":"explosion medium 2","409":"explosion medium 3","410":"explosion large 1","411":"explosion large 2","412":"explosion large 3","413":"cairn stone 1","414":"cairn stone 2","415":"cairn stone 3","416":"cairn stone 4","417":"cairn stone 5","418":"cairn success","419":"monster bonespirit","420":"monster cast cold","421":"monster cast lightning","422":"monster cast fire","423":"monster chargedbolt 1","424":"monster chargedbolt 2","425":"monster chargedbolt 3","426":"monster firebolt 1","427":"monster firebolt 2","428":"monster firebolt 3","429":"monster fireball","430":"monster icebolt 1","431":"monster icebolt 2","432":"monster icebolt 3","433":"monster lightning 1","434":"monster lightning 2","435":"monster lightning 3","436":"monster meteor","437":"monster meteor impact","438":"monster poisonbolt","439":"andariel attack 1","440":"andariel attack 2","441":"andariel attack 3","442":"andariel attack 4","443":"andariel hit 1","444":"andariel hit 2","445":"andariel hit 3","446":"andariel hit 4","447":"andariel death","448":"andariel cast small","449":"andariel cast large","450":"andariel fire loop","451":"andariel fire end","452":"andariel quake loop","453":"andariel rock 1","454":"andariel rock 2","455":"andariel rock 3","456":"andariel rock 4","457":"baal attack 1","458":"baal attack 2","459":"baal attack 3","460":"baal attack 4","461":"baal coldtrail","462":"baal coldtrailcast","463":"baal death","464":"baal deathhead 1","465":"baal deathhead 2","466":"baal deathhead 3","467":"baal deathspirit","468":"baal hit 1","469":"baal hit 2","470":"baal hit 3","471":"baal hit 4","472":"baal missile 1","473":"baal missile 2","474":"baal missile 3","475":"baal missilecast","476":"baal novacast","477":"baal summon","478":"baal summonflash","479":"baal teleport","480":"baalminion attack 1","481":"baalminion attack 2","482":"baalminion attack 3","483":"baalminion attack 4","484":"baalminion death 1","485":"baalminion death 2","486":"baalminion death 3","487":"baalminion death 4","488":"baalminion hit 1","489":"baalminion hit 2","490":"baalminion hit 3","491":"baalminion hit 4","492":"baaltentacle attack 1","493":"baaltentacle attack 2","494":"baaltentacle attack 3","495":"baaltentacle attack 4","496":"baaltentacle death 1","497":"baaltentacle death 2","498":"baaltentacle death 3","499":"baaltentacle death 4","500":"baaltentacle appear 1","501":"baaltentacle appear 2","502":"baaltentacle appear 3","503":"baaltentacle appear 4","504":"baboondemon attack 1","505":"baboondemon attack 2","506":"baboondemon attack 3","507":"baboondemon attack 4","508":"baboondemon attack 5","509":"baboondemon hit 1","510":"baboondemon hit 2","511":"baboondemon hit 3","512":"baboondemon hit 4","513":"baboondemon hit 5","514":"baboondemon hit 6","515":"baboondemon death 1","516":"baboondemon death 2","517":"baboondemon death 3","518":"baboondemon death 4","519":"baboondemon death 5","520":"baboondemon neutral 1","521":"baboondemon neutral 2","522":"baboondemon neutral 3","523":"baboondemon neutral 4","524":"baboondemon neutral 5","525":"barpatron drink","526":"barpatron gesture","527":"barpatron point","528":"barpatron turn","529":"barricadedoor 1","530":"barricadedoor 2","531":"barricadedoor 3","532":"batdemon attack 1","533":"batdemon attack 2","534":"batdemon attack 3","535":"batdemon attack 4","536":"batdemon attack 5","537":"batdemon hit 1","538":"batdemon hit 2","539":"batdemon hit 3","540":"batdemon hit 4","541":"batdemon hit 5","542":"batdemon hit 6","543":"batdemon death 1","544":"batdemon death 2","545":"batdemon death 3","546":"batdemon death 4","547":"batdemon death 5","548":"batdemon death 6","549":"batdemon unhide 1","550":"batdemon unhide 2","551":"batdemon unhide 3","552":"batdemon shock 1","553":"batdemon shock 2","554":"batdemon shock 3","555":"bighead attack 1","556":"bighead attack 2","557":"bighead attack 3","558":"bighead attack 4","559":"bighead hit 1","560":"bighead hit 2","561":"bighead hit 3","562":"bighead hit 4","563":"bighead death 1","564":"bighead death 2","565":"bighead death 3","566":"bighead death 4","567":"bighead neutral 1","568":"bighead neutral 2","569":"bighead neutral 3","570":"bighead neutral 4","571":"bighead cast","572":"beetle attack 1","573":"beetle attack 2","574":"beetle attack 3","575":"beetle attack 4","576":"beetle attack 5","577":"beetle hit 1","578":"beetle hit 2","579":"beetle hit 3","580":"beetle hit 4","581":"beetle death 1","582":"beetle death 2","583":"beetle death 3","584":"beetle death 4","585":"beetle neutral 1","586":"beetle neutral 2","587":"beetle neutral 3","588":"beetle neutral 4","589":"bladecreeper emerge 1","590":"bladecreeper emerge 2","591":"bladecreeper emerge 3","592":"bladecreeper emerge 4","593":"bladecreeper death 1","594":"bladecreeper death 2","595":"bladecreeper death 3","596":"bladecreeper death 4","597":"bloodlord attack 1","598":"bloodlord attack 2","599":"bloodlord attack 3","600":"bloodlord attack 4","601":"bloodlord hit 1","602":"bloodlord hit 2","603":"bloodlord hit 3","604":"bloodlord hit 4","605":"bloodlord death 1","606":"bloodlord death 2","607":"bloodlord death 3","608":"bloodlord death 4","609":"bloodlord neutral 1","610":"bloodlord neutral 2","611":"bloodlord neutral 3","612":"bloodlord neutral 4","613":"bloodraven hit 1","614":"bloodraven hit 2","615":"bloodraven hit 3","616":"bloodraven hit 4","617":"bloodraven death","618":"bloodraven cast raise","619":"bloodraven mist begin","620":"bloodraven mist loop","621":"bloodraven mist end","622":"bonefetish attack 1","623":"bonefetish attack 2","624":"bonefetish attack 3","625":"bonefetish attack 4","626":"bonefetish hit 1","627":"bonefetish hit 2","628":"bonefetish hit 3","629":"bonefetish hit 4","630":"bonefetish hit 5","631":"bonefetish hit 6","632":"bonefetish hit 7","633":"bonefetish death 1","634":"bonefetish death 2","635":"bonefetish death 3","636":"bonefetish death 4","637":"bonefetish death 5","638":"bonefetish walk 1","639":"bonefetish walk 2","640":"bonefetish walk 3","641":"bonefetish walk 4","642":"bonefetish walk 5","643":"bonefetish walk 6","644":"bonefetish raise","645":"breakablewall hit 1","646":"breakablewall hit 2","647":"breakablewall hit 3","648":"breakablewall hit 4","649":"breakablewall hit 5","650":"breakablewall death 1","651":"breakablewall death 2","652":"breakablewall death 3","653":"breakablewall death 4","654":"breakablewall death 5","655":"catapult attack","656":"catapult hit 1","657":"catapult hit 2","658":"catapult hit 3","659":"catapult hit 4","660":"catapult hit 5","661":"catapult death 1","662":"catapult death 2","663":"catapult death 3","664":"catapult death 4","665":"catapult death 5","666":"charsi work","667":"compellingorb loop","668":"compellingorb death","669":"compellingorb mist loop","670":"corrupt attack 1","671":"corrupt attack 2","672":"corrupt attack 3","673":"corrupt attack 4","674":"corrupt attack 5","675":"corrupt attack 6","676":"corrupt hit 1","677":"corrupt hit 2","678":"corrupt hit 3","679":"corrupt hit 4","680":"corrupt hit 5","681":"corrupt hit 6","682":"corrupt death 1","683":"corrupt death 2","684":"corrupt death 3","685":"corrupt death 4","686":"corrupt death 5","687":"corrupt neutral 1","688":"corrupt neutral 2","689":"corrupt neutral 3","690":"corrupt neutral 4","691":"corrupt neutral 5","692":"corrupt neutral 6","693":"countess attack 1","694":"countess attack 2","695":"countess attack 3","696":"countess attack 4","697":"countess attack 5","698":"countess hit 1","699":"countess hit 2","700":"countess hit 3","701":"countess hit 4","702":"countess hit 5","703":"countess death","704":"countess mist loop","705":"darkwanderer death","706":"deathmauler attack 1","707":"deathmauler attack 2","708":"deathmauler attack 3","709":"deathmauler attack 4","710":"deathmauler attack 5","711":"deathmauler hit 1","712":"deathmauler hit 2","713":"deathmauler hit 3","714":"deathmauler hit 4","715":"deathmauler hit 5","716":"deathmauler death 1","717":"deathmauler death 2","718":"deathmauler death 3","719":"deathmauler death 4","720":"deathmauler neutral 1","721":"deathmauler neutral 2","722":"deathmauler neutral 3","723":"deathmauler neutral 4","724":"deathmauler neutral 5","725":"deathmauler spikes 1","726":"deathmauler spikes 2","727":"deathmauler spikes 3","728":"deathmauler spikes 4","729":"deathmauler spikes 5","730":"deathmauler spikethrow 1","731":"deathmauler spikethrow 2","732":"deathmauler spikethrow 3","733":"diablo attack 1","734":"diablo attack 2","735":"diablo attack 3","736":"diablo attack 4","737":"diablo attack 5","738":"diablo attack 6","739":"diablo hit 1","740":"diablo hit 2","741":"diablo hit 3","742":"diablo hit 4","743":"diablo hit 5","744":"diablo hit 6","745":"diablo death","746":"diablo death schwing","747":"diablo death hit","748":"diablo neutral 1","749":"diablo neutral 2","750":"diablo neutral 3","751":"diablo neutral 4","752":"diablo neutral 5","753":"diablo neutral 6","754":"diablo boneprison cast","755":"diablo boneprison rise","756":"diablo boneprison death 1","757":"diablo boneprison death 2","758":"diablo boneprison death 3","759":"diablo cold cast","760":"diablo fire cast","761":"diablo firecircle","762":"diablo firewall","763":"diablo laser cast","764":"diablo laser","765":"diablo run","766":"diablo yell","767":"drognan read scroll","768":"druidbear attack 1","769":"druidbear attack 2","770":"druidbear attack 3","771":"druidbear attack 4","772":"druidbear attack 5","773":"druidbear attack 6","774":"druidbear neutral 1","775":"druidbear neutral 2","776":"druidbear neutral 3","777":"druidbear neutral 4","778":"druidbear neutral 5","779":"druidbear hit 1","780":"druidbear hit 2","781":"druidbear hit 3","782":"druidbear hit 4","783":"druidbear hit 5","784":"druidbear emerge","785":"druidbear fade","786":"druidpod attack 1","787":"druidpod attack 2","788":"druidpod attack 3","789":"druidpod attack 4","790":"druidpod death 1","791":"druidpod death 2","792":"druidpod death 3","793":"druidpod death 4","794":"druidpod death 5","795":"druidpod neutral 1","796":"druidpod neutral 2","797":"druidpod neutral 3","798":"druidpod neutral 4","799":"druidpod walk1 1","800":"druidpod walk1 2","801":"druidpod walk1 3","802":"druidpod walk1 4","803":"druidpod walk1 5","804":"druidpod walk2 1","805":"druidpod walk2 2","806":"druidpod walk2 3","807":"druidpod walk2 4","808":"druidpod walk2 5","809":"druidpod walk2 6","810":"druidspirit death 1","811":"druidspirit death 2","812":"druidspirit death 3","813":"druidspirit hit 1","814":"druidspirit hit 2","815":"druidspirit hit 3","816":"druidraven attack 1","817":"druidraven attack 2","818":"druidraven attack 3","819":"druidraven attack 4","820":"druidraven emerge","821":"druidraven poof","822":"druidwolf attack 1","823":"druidwolf attack 2","824":"druidwolf attack 3","825":"druidwolf attack 4","826":"druidwolf attack 5","827":"druidwolf attack 6","828":"druidwolf neutral 1","829":"druidwolf neutral 2","830":"druidwolf neutral 3","831":"druidwolf neutral 4","832":"druidwolf neutral 5","833":"druidwolf hit 1","834":"druidwolf hit 2","835":"druidwolf hit 3","836":"druidwolf hit 4","837":"druidwolf hit 5","838":"druidwerebear attack 1","839":"druidwerebear attack 2","840":"druidwerebear attack 3","841":"druidwerebear attack 4","842":"druidwerebear neutral 1","843":"druidwerebear neutral 2","844":"druidwerebear neutral 3","845":"druidwerebear neutral 4","846":"druidwerebear neutral 5","847":"druidwerebear bite 1","848":"druidwerebear bite 2","849":"druidwerebear bite 3","850":"druidwerebear bite 4","851":"druidwerebear hit 1","852":"druidwerebear hit 2","853":"druidwerebear hit 3","854":"druidwerebear hit 4","855":"druidwerebear hit 5","856":"druidwerebear morph","857":"druidwerewolf attack 1","858":"druidwerewolf attack 2","859":"druidwerewolf attack 3","860":"druidwerewolf attack 4","861":"druidwerewolf neutral 1","862":"druidwerewolf neutral 2","863":"druidwerewolf neutral 3","864":"druidwerewolf neutral 4","865":"druidwerewolf neutral 5","866":"druidwerewolf bite 1","867":"druidwerewolf bite 2","868":"druidwerewolf bite 3","869":"druidwerewolf bite 4","870":"druidwerewolf hit 1","871":"druidwerewolf hit 2","872":"druidwerewolf hit 3","873":"druidwerewolf hit 4","874":"druidwerewolf hit 5","875":"druidwerewolf morph","876":"duriel attack 1","877":"duriel attack 2","878":"duriel attack 3","879":"duriel attack 4","880":"duriel attack 5","881":"duriel hit 1","882":"duriel hit 2","883":"duriel hit 3","884":"duriel hit 4","885":"duriel death","886":"duriel walk 1","887":"duriel walk 2","888":"duriel walk 3","889":"duriel walk 4","890":"fallen attack 1","891":"fallen attack 2","892":"fallen attack 3","893":"fallen attack 4","894":"fallen attack 5","895":"fallen hit 1","896":"fallen hit 2","897":"fallen hit 3","898":"fallen hit 4","899":"fallen hit 5","900":"fallen death 1","901":"fallen death 2","902":"fallen death 3","903":"fallen death 4","904":"fallen death 5","905":"fallen death 6","906":"fallen death 7","907":"fallen neutral 1","908":"fallen neutral 2","909":"fallen neutral 3","910":"fallen neutral 4","911":"fallen neutral 5","912":"fallen neutral 6","913":"fallen warcry 1","914":"fallen warcry 2","915":"fallen warcry 3","916":"fallen warcry 4","917":"fallen flee 1","918":"fallen flee 2","919":"fallen flee 3","920":"fallen flee 4","921":"fallen flee 5","922":"fallenshaman attack 1","923":"fallenshaman attack 2","924":"fallenshaman attack 3","925":"fallenshaman attack 4","926":"fallenshaman hit 1","927":"fallenshaman hit 2","928":"fallenshaman hit 3","929":"fallenshaman hit 4","930":"fallenshaman death 1","931":"fallenshaman death 2","932":"fallenshaman death 3","933":"fallenshaman death 4","934":"fallenshaman neutral 1","935":"fallenshaman neutral 2","936":"fallenshaman neutral 3","937":"fallenshaman neutral 4","938":"fallenshaman resurrect cast","939":"fallenshaman resurrect","940":"fara hammer","941":"fingermage attack 1","942":"fingermage attack 2","943":"fingermage attack 3","944":"fingermage attack 4","945":"fingermage hit 1","946":"fingermage hit 2","947":"fingermage hit 3","948":"fingermage hit 4","949":"fingermage death 1","950":"fingermage death 2","951":"fingermage death 3","952":"fingermage death 4","953":"fingermage bolt cast 1","954":"fingermage bolt cast 2","955":"fingermage bolt cast 3","956":"fingermage bolt cast 4","957":"fingermage bolt","958":"fingermage bolt impact 1","959":"fingermage bolt impact 2","960":"fingermage bolt impact 3","961":"fingermage bolt impact 4","962":"fingermage loop","963":"firespike launch 1","964":"firespike launch 2","965":"firespike launch 3","966":"firespike launch 4","967":"firespike hit 1","968":"firespike hit 2","969":"firespike hit 3","970":"firespike hit 4","971":"firespike death 1","972":"firespike death 2","973":"firespike death 3","974":"firespike death 4","975":"firespike emerge 1","976":"firespike emerge 2","977":"firespike emerge 3","978":"firespike emerge 4","979":"firespike loop","980":"frogdemon attack 1","981":"frogdemon attack 2","982":"frogdemon attack 3","983":"frogdemon attack 4","984":"frogdemon attack 5","985":"frogdemon attack 6","986":"frogdemon hit 1","987":"frogdemon hit 2","988":"frogdemon hit 3","989":"frogdemon hit 4","990":"frogdemon hit 5","991":"frogdemon death 1","992":"frogdemon death 2","993":"frogdemon death 3","994":"frogdemon death 4","995":"frogdemon death 5","996":"frogdemon neutral 1","997":"frogdemon neutral 2","998":"frogdemon neutral 3","999":"frozenhorror attack 1","1000":"frozenhorror attack 2","1001":"frozenhorror attack 3","1002":"frozenhorror attack 4","1003":"frozenhorror hit 1","1004":"frozenhorror hit 2","1005":"frozenhorror hit 3","1006":"frozenhorror hit 4","1007":"frozenhorror hit 5","1008":"frozenhorror death 1","1009":"frozenhorror death 2","1010":"frozenhorror death 3","1011":"frozenhorror death 4","1012":"frozenhorror death 5","1013":"frozenhorror neutral 1","1014":"frozenhorror neutral 2","1015":"frozenhorror neutral 3","1016":"frozenhorror neutral 4","1017":"frozenhorror neutral 5","1018":"frozenhorror frost 1","1019":"frozenhorror frost 2","1020":"frozenhorror frost 3","1021":"frozenhorror frost 4","1022":"gargoyletrap death 1","1023":"gargoyletrap death 2","1024":"gargoyletrap death 3","1025":"goatman attack 1","1026":"goatman attack 2","1027":"goatman attack 3","1028":"goatman attack 4","1029":"goatman hit 1","1030":"goatman hit 2","1031":"goatman hit 3","1032":"goatman hit 4","1033":"goatman death 1","1034":"goatman death 2","1035":"goatman death 3","1036":"goatman death 4","1037":"goatman neutral 1","1038":"goatman neutral 2","1039":"goatman neutral 3","1040":"golemblood attack 1","1041":"golemblood attack 2","1042":"golemblood attack 3","1043":"golemblood attack 4","1044":"golemblood hit 1","1045":"golemblood hit 2","1046":"golemblood hit 3","1047":"golemblood hit 4","1048":"golemblood death","1049":"golemblood spawn","1050":"golemblood walk 1","1051":"golemblood walk 2","1052":"golemblood walk 3","1053":"golemblood walk 4","1054":"golemclay attack 1","1055":"golemclay attack 2","1056":"golemclay attack 3","1057":"golemclay attack 4","1058":"golemclay hit 1","1059":"golemclay hit 2","1060":"golemclay hit 3","1061":"golemclay hit 4","1062":"golemclay death","1063":"golemclay spawn","1064":"golemclay walk 1","1065":"golemclay walk 2","1066":"golemclay walk 3","1067":"golemclay walk 4","1068":"golemfire attack 1","1069":"golemfire attack 2","1070":"golemfire attack 3","1071":"golemfire attack 4","1072":"golemfire hit 1","1073":"golemfire hit 2","1074":"golemfire hit 3","1075":"golemfire hit 4","1076":"golemfire death","1077":"golemfire spawn","1078":"golemfire walk 1","1079":"golemfire walk 2","1080":"golemfire walk 3","1081":"golemfire walk 4","1082":"golemiron attack 1","1083":"golemiron attack 2","1084":"golemiron attack 3","1085":"golemiron attack 4","1086":"golemiron hit 1","1087":"golemiron hit 2","1088":"golemiron hit 3","1089":"golemiron hit 4","1090":"golemiron death","1091":"golemiron spawn","1092":"golemiron walk 1","1093":"golemiron walk 2","1094":"golemiron walk 3","1095":"golemiron walk 4","1096":"greatermummy attack 1","1097":"greatermummy attack 2","1098":"greatermummy attack 3","1099":"greatermummy attack 4","1100":"greatermummy attack 5","1101":"greatermummy hit 1","1102":"greatermummy hit 2","1103":"greatermummy hit 3","1104":"greatermummy hit 4","1105":"greatermummy hit 5","1106":"greatermummy hit 6","1107":"greatermummy death 1","1108":"greatermummy death 2","1109":"greatermummy death 3","1110":"greatermummy death 4","1111":"greatermummy death 5","1112":"greatermummy neutral 1","1113":"greatermummy neutral 2","1114":"greatermummy neutral 3","1115":"greatermummy neutral 4","1116":"greatermummy neutral 5","1117":"greatermummy neutral 6","1118":"greatermummy unholybolt cast","1119":"greatermummy unholybolt 1","1120":"greatermummy unholybolt 2","1121":"greatermummy unholybolt 3","1122":"greatermummy bestow","1123":"greatermummy resurrect 1","1124":"greatermummy resurrect 2","1125":"greatermummy resurrect 3","1126":"greatermummy resurrect 4","1127":"greatermummy resurrect 5","1128":"greatermummy gas 1","1129":"greatermummy gas 2","1130":"greatermummy gas 3","1131":"greatermummy gas 4","1132":"guard hit 1","1133":"guard hit 2","1134":"guard hit 3","1135":"guard hit 4","1136":"guard death 1","1137":"guard death 2","1138":"guard death 3","1139":"guardtower 1","1140":"guardtower 2","1141":"guardtower 3","1142":"halbu pray","1143":"hawk attack 1","1144":"hawk attack 2","1145":"hawk attack 3","1146":"hawk attack 4","1147":"hawk hit 1","1148":"hawk hit 2","1149":"hawk hit 3","1150":"hawk hit 4","1151":"hawk death 1","1152":"hawk death 2","1153":"hawk death 3","1154":"hawk death 4","1155":"hawk wing 1","1156":"hawk wing 2","1157":"hawk wing 3","1158":"hawk wing 4","1159":"hawknest loop","1160":"hawknest spawn 1","1161":"hawknest spawn 2","1162":"hawknest spawn 3","1163":"hawknest death 1","1164":"hawknest death 2","1165":"hawknest death 3","1166":"hydra appear 1","1167":"hydra appear 2","1168":"hydra appear 3","1169":"hydra appear 4","1170":"hydra death 1","1171":"hydra death 2","1172":"hydra death 3","1173":"hydra death 4","1174":"imp attack 1","1175":"imp attack 2","1176":"imp attack 3","1177":"imp attack 4","1178":"imp cast","1179":"imp hit 1","1180":"imp hit 2","1181":"imp hit 3","1182":"imp hit 4","1183":"imp death 1","1184":"imp death 2","1185":"imp death 3","1186":"imp death 4","1187":"imp missile 1","1188":"imp missile 2","1189":"imp missile 3","1190":"imp neutral 1","1191":"imp neutral 2","1192":"imp neutral 3","1193":"imp neutral 4","1194":"ironwolf hit 1","1195":"ironwolf hit 2","1196":"ironwolf hit 3","1197":"ironwolf hit 4","1198":"ironwolf death 1","1199":"ironwolf death 2","1200":"ironwolf death 3","1201":"izual attack 1","1202":"izual attack 2","1203":"izual attack 3","1204":"izual attack 4","1205":"izual hit 1","1206":"izual hit 2","1207":"izual hit 3","1208":"izual hit 4","1209":"izual death","1210":"izual mist loop","1211":"izual spirit appear","1212":"izual spirit disappear","1213":"jamella read","1214":"jamella spell","1215":"leaper attack 1","1216":"leaper attack 2","1217":"leaper attack 3","1218":"leaper attack 4","1219":"leaper leap 1","1220":"leaper leap 2","1221":"leaper leap 3","1222":"leaper leap 4","1223":"leaper leap 5","1224":"leaper leap 6","1225":"leaper hit 1","1226":"leaper hit 2","1227":"leaper hit 3","1228":"leaper hit 4","1229":"leaper death 1","1230":"leaper death 2","1231":"leaper death 3","1232":"leaper death 4","1233":"leaper death 5","1234":"leaper neutral 1","1235":"leaper neutral 2","1236":"leaper neutral 3","1237":"leaper neutral 4","1238":"leaper neutral 5","1239":"lightninggenerator launch 1","1240":"lightninggenerator launch 2","1241":"lightninggenerator launch 3","1242":"lightninggenerator launch 4","1243":"lightninggenerator death 1","1244":"lightninggenerator death 2","1245":"lightninggenerator death 3","1246":"lightninggenerator death 4","1247":"lightninggenerator death 5","1248":"lightninggenerator emerge 1","1249":"lightninggenerator emerge 2","1250":"lightninggenerator emerge 3","1251":"lightninggenerator emerge 4","1252":"lightninggenerator loop","1253":"lightningorb attack 1","1254":"lightningorb attack 2","1255":"lightningorb attack 3","1256":"lightningorb attack 4","1257":"lightningorb death 1","1258":"lightningorb death 2","1259":"lightningorb death 3","1260":"lightningorb death 4","1261":"lightningorb death 5","1262":"megademon attack 1","1263":"megademon attack 2","1264":"megademon attack 3","1265":"megademon attack 4","1266":"megademon attack 5","1267":"megademon attack 6","1268":"megademon hit 1","1269":"megademon hit 2","1270":"megademon hit 3","1271":"megademon hit 4","1272":"megademon hit 5","1273":"megademon hit 6","1274":"megademon death 1","1275":"megademon death 2","1276":"megademon death 3","1277":"megademon death 4","1278":"megademon death 5","1279":"megademon neutral 1","1280":"megademon neutral 2","1281":"megademon neutral 3","1282":"megademon neutral 4","1283":"megademon neutral 5","1284":"mephisto attack 1","1285":"mephisto attack 2","1286":"mephisto attack 3","1287":"mephisto attack 4","1288":"mephisto hit 1","1289":"mephisto hit 2","1290":"mephisto hit 3","1291":"mephisto hit 4","1292":"mephisto death","1293":"mephisto loop","1294":"mephisto chargedbolt cast","1295":"mephisto lightning cast","1296":"mephisto orb cast","1297":"mephisto orb","1298":"minion attack 1","1299":"minion attack 2","1300":"minion attack 3","1301":"minion attack 4","1302":"minion hit 1","1303":"minion hit 2","1304":"minion hit 3","1305":"minion hit 4","1306":"minion hit 5","1307":"minion hit 6","1308":"minion death a1","1309":"minion death a2","1310":"minion death a3","1311":"minion death b1","1312":"minion death b2","1313":"minion death b3","1314":"minion death c1","1315":"minion death c2","1316":"minion death c3","1317":"minion death d1","1318":"minion death d2","1319":"minion death d3","1320":"minion morph 1","1321":"minion morph 2","1322":"minion morph 3","1323":"minion morph 4","1324":"minion neutral 1","1325":"minion neutral 2","1326":"minion neutral 3","1327":"minion neutral 4","1328":"minion neutral 5","1329":"minion neutral 6","1330":"minion neutral 7","1331":"minion neutral 8","1332":"minionsuicide neutral 1","1333":"minionsuicide neutral 2","1334":"minionsuicide neutral 3","1335":"minionsuicide neutral 4","1336":"moo attack 1","1337":"moo attack 2","1338":"moo attack 3","1339":"moo attack 4","1340":"moo attack 5","1341":"moo attack 6","1342":"moo hit 1","1343":"moo hit 2","1344":"moo hit 3","1345":"moo hit 4","1346":"moo death 1","1347":"moo death 2","1348":"moo death 3","1349":"moo death 4","1350":"moo death 5","1351":"moo neutral 1","1352":"moo neutral 2","1353":"moo neutral 3","1354":"moo neutral 4","1355":"moo neutral 5","1356":"mosquito attack 1","1357":"mosquito attack 2","1358":"mosquito attack 3","1359":"mosquito attack 4","1360":"mosquito attack 5","1361":"mosquito longattack 1","1362":"mosquito longattack 2","1363":"mosquito longattack 3","1364":"mosquito longattack 4","1365":"mosquito longattack 5","1366":"mosquito hit 1","1367":"mosquito hit 2","1368":"mosquito hit 3","1369":"mosquito hit 4","1370":"mosquito hit 5","1371":"mosquito death 1","1372":"mosquito death 2","1373":"mosquito death 3","1374":"mosquito death 4","1375":"mosquito loop","1376":"mummy attack 1","1377":"mummy attack 2","1378":"mummy attack 3","1379":"mummy attack 4","1380":"mummy attack 5","1381":"mummy attack 6","1382":"mummy hit 1","1383":"mummy hit 2","1384":"mummy hit 3","1385":"mummy hit 4","1386":"mummy hit 5","1387":"mummy death 1","1388":"mummy death 2","1389":"mummy death 3","1390":"mummy death 4","1391":"mummy neutral 1","1392":"mummy neutral 2","1393":"mummy neutral 3","1394":"mummy generator death","1395":"overseer attack 1","1396":"overseer attack 2","1397":"overseer attack 3","1398":"overseer attack 4","1399":"overseer attack 5","1400":"overseer hit 1","1401":"overseer hit 2","1402":"overseer hit 3","1403":"overseer hit 4","1404":"overseer hit 5","1405":"overseer death 1","1406":"overseer death 2","1407":"overseer death 3","1408":"overseer death 4","1409":"overseer death 5","1410":"overseer death 6","1411":"overseer neutral 1","1412":"overseer neutral 2","1413":"overseer neutral 3","1414":"overseer neutral 4","1415":"overseer neutral 5","1416":"overseer whip 1","1417":"overseer whip 2","1418":"overseer whip 3","1419":"overseer whip 4","1420":"overseer whipcrack 1","1421":"overseer whipcrack 2","1422":"overseer whipcrack 3","1423":"overseer whipcrack 4","1424":"overseer whipcrack 5","1425":"overseer healcast 1","1426":"overseer healcast 2","1427":"overseer healcast 3","1428":"overseer healmissile","1429":"overseer attract 1","1430":"overseer attract 2","1431":"overseer attract 3","1432":"overseer attract 4","1433":"pantherwoman attack 1","1434":"pantherwoman attack 2","1435":"pantherwoman attack 3","1436":"pantherwoman attack 4","1437":"pantherwoman hit 1","1438":"pantherwoman hit 2","1439":"pantherwoman hit 3","1440":"pantherwoman hit 4","1441":"pantherwoman death 1","1442":"pantherwoman death 2","1443":"pantherwoman death 3","1444":"pantherwoman death 4","1445":"pantherwoman neutral 1","1446":"pantherwoman neutral 2","1447":"pantherwoman neutral 3","1448":"pantherwoman neutral 4","1449":"pantherwoman neutral 5","1450":"pinhead attack 1","1451":"pinhead attack 2","1452":"pinhead attack 3","1453":"pinhead attack 4","1454":"pinhead attack 5","1455":"pinhead attack 6","1456":"pinhead hit 1","1457":"pinhead hit 2","1458":"pinhead hit 3","1459":"pinhead hit 4","1460":"pinhead hit 5","1461":"pinhead death 1","1462":"pinhead death 2","1463":"pinhead death 3","1464":"pinhead death 4","1465":"pinhead death 5","1466":"pinhead neutral 1","1467":"pinhead neutral 2","1468":"pinhead neutral 3","1469":"pinhead neutral 4","1470":"putriddefiler attack 1","1471":"putriddefiler attack 2","1472":"putriddefiler attack 3","1473":"putriddefiler attack 4","1474":"putriddefiler attack 5","1475":"putriddefiler death 1","1476":"putriddefiler death 2","1477":"putriddefiler death 3","1478":"putriddefiler death 4","1479":"putriddefiler hit 1","1480":"putriddefiler hit 2","1481":"putriddefiler hit 3","1482":"putriddefiler hit 4","1483":"putriddefiler hit 5","1484":"putriddefiler hit 6","1485":"putriddefiler impregnate","1486":"putriddefiler neutral 1","1487":"putriddefiler neutral 2","1488":"putriddefiler neutral 3","1489":"putriddefiler neutral 4","1490":"putriddefiler neutral 5","1491":"putriddefiler zap","1492":"pygmy attack 1","1493":"pygmy attack 2","1494":"pygmy attack 3","1495":"pygmy attack 4","1496":"pygmy attack 5","1497":"pygmy attack 6","1498":"pygmy hit 1","1499":"pygmy hit 2","1500":"pygmy hit 3","1501":"pygmy hit 4","1502":"pygmy hit 5","1503":"pygmy hit 6","1504":"pygmy death 1","1505":"pygmy death 2","1506":"pygmy death 3","1507":"pygmy death 4","1508":"pygmy death 5","1509":"pygmy death 6","1510":"pygmy neutral 1","1511":"pygmy neutral 2","1512":"pygmy neutral 3","1513":"pygmy neutral 4","1514":"pygmy neutral 5","1515":"pygmy neutral 6","1516":"pygmy blowgun 1","1517":"pygmy blowgun 2","1518":"pygmy blowgun 3","1519":"pygmy blowgun 4","1520":"pygmyshaman attack 1","1521":"pygmyshaman attack 2","1522":"pygmyshaman attack 3","1523":"pygmyshaman attack 4","1524":"pygmyshaman attack 5","1525":"pygmyshaman attack 6","1526":"pygmyshaman hit 1","1527":"pygmyshaman hit 2","1528":"pygmyshaman hit 3","1529":"pygmyshaman hit 4","1530":"pygmyshaman hit 5","1531":"pygmyshaman death 1","1532":"pygmyshaman death 2","1533":"pygmyshaman death 3","1534":"pygmyshaman death 4","1535":"pygmyshaman death 5","1536":"pygmyshaman death 6","1537":"pygmyshaman neutral 1","1538":"pygmyshaman neutral 2","1539":"pygmyshaman neutral 3","1540":"pygmyshaman neutral 4","1541":"pygmyshaman neutral 5","1542":"pygmyshaman neutral 6","1543":"pygmyshaman spell 1","1544":"pygmyshaman spell 2","1545":"pygmyshaman spell 3","1546":"pygmyshaman spell 4","1547":"pygmyshaman spell 5","1548":"pygmyshaman spell 6","1549":"reanimatedhorde attack 1","1550":"reanimatedhorde attack 2","1551":"reanimatedhorde attack 3","1552":"reanimatedhorde attack 4","1553":"reanimatedhorde attack 5","1554":"reanimatedhorde attack 6","1555":"reanimatedhorde attack 7","1556":"reanimatedhorde hit 1","1557":"reanimatedhorde hit 2","1558":"reanimatedhorde hit 3","1559":"reanimatedhorde hit 4","1560":"reanimatedhorde hit 5","1561":"reanimatedhorde hit 6","1562":"reanimatedhorde hit 7","1563":"reanimatedhorde death 1","1564":"reanimatedhorde death 2","1565":"reanimatedhorde death 3","1566":"reanimatedhorde death 4","1567":"reanimatedhorde death 5","1568":"reanimatedhorde death 6","1569":"reanimatedhorde death 7","1570":"reanimatedhorde getup 1","1571":"reanimatedhorde getup 2","1572":"reanimatedhorde getup 3","1573":"reanimatedhorde getup 4","1574":"reanimatedhorde neutral 1","1575":"reanimatedhorde neutral 2","1576":"reanimatedhorde neutral 3","1577":"reanimatedhorde neutral 4","1578":"reanimatedhorde neutral 5","1579":"reanimatedhorde neutral 6","1580":"reanimatedhorde neutral 7","1581":"reanimatedhorde neutral 8","1582":"regurgitator attack 1","1583":"regurgitator attack 2","1584":"regurgitator attack 3","1585":"regurgitator attack 4","1586":"regurgitator attack 5","1587":"regurgitator hit 1","1588":"regurgitator hit 2","1589":"regurgitator hit 3","1590":"regurgitator hit 4","1591":"regurgitator death 1","1592":"regurgitator death 2","1593":"regurgitator death 3","1594":"regurgitator death 4","1595":"regurgitator neutral 1","1596":"regurgitator neutral 2","1597":"regurgitator neutral 3","1598":"regurgitator neutral 4","1599":"regurgitator eat 1","1600":"regurgitator eat 2","1601":"regurgitator eat 3","1602":"regurgitator spit","1603":"rogue hit 1","1604":"rogue hit 2","1605":"rogue hit 3","1606":"rogue hit 4","1607":"rogue death 1","1608":"rogue death 2","1609":"sandmaggot attack 1","1610":"sandmaggot attack 2","1611":"sandmaggot attack 3","1612":"sandmaggot attack 4","1613":"sandmaggot attack 5","1614":"sandmaggot attack 6","1615":"sandmaggot hit 1","1616":"sandmaggot hit 2","1617":"sandmaggot hit 3","1618":"sandmaggot hit 4","1619":"sandmaggot hit 5","1620":"sandmaggot hit 6","1621":"sandmaggot death 1","1622":"sandmaggot death 2","1623":"sandmaggot death 3","1624":"sandmaggot death 4","1625":"sandmaggot neutral 1","1626":"sandmaggot neutral 2","1627":"sandmaggot neutral 3","1628":"sandmaggot neutral 4","1629":"sandmaggot neutral 5","1630":"sandmaggot neutral 6","1631":"sandmaggot spit 1","1632":"sandmaggot spit 2","1633":"sandmaggot spit 3","1634":"sandmaggot burrow","1635":"sandmaggot emerge","1636":"sandmaggotbaby attack 1","1637":"sandmaggotbaby attack 2","1638":"sandmaggotbaby attack 3","1639":"sandmaggotbaby attack 4","1640":"sandmaggotbaby attack 5","1641":"sandmaggotbaby attack 6","1642":"sandmaggotbaby hit 1","1643":"sandmaggotbaby hit 2","1644":"sandmaggotbaby hit 3","1645":"sandmaggotbaby hit 4","1646":"sandmaggotbaby hit 5","1647":"sandmaggotbaby hit 6","1648":"sandmaggotbaby death 1","1649":"sandmaggotbaby death 2","1650":"sandmaggotbaby death 3","1651":"sandmaggotbaby death 4","1652":"sandmaggotbaby death 5","1653":"sandmaggotbaby death 6","1654":"sandmaggotbaby neutral 1","1655":"sandmaggotbaby neutral 2","1656":"sandmaggotbaby neutral 3","1657":"sandmaggotbaby neutral 4","1658":"sandmaggotbaby neutral 5","1659":"sandmaggotbaby neutral 6","1660":"sandmaggotegg death 1","1661":"sandmaggotegg death 2","1662":"sandmaggotegg death 3","1663":"sandmaggotegg death 4","1664":"sandmaggotegg neutral 1","1665":"sandmaggotegg neutral 2","1666":"sandmaggotegg neutral 3","1667":"sandmaggotegg neutral 4","1668":"sandmaggotegg neutral 5","1669":"sandmaggotegg hatch 1","1670":"sandmaggotegg hatch 2","1671":"sandmaggotegg hatch 3","1672":"sandmaggotmama death","1673":"sandmaggotmama goo 1","1674":"sandmaggotmama goo 2","1675":"sandmaggotmama goo 3","1676":"sandmaggotmama goo 4","1677":"sandmaggotmama goo 5","1678":"sandmaggotmama goo hit 1","1679":"sandmaggotmama goo hit 2","1680":"sandmaggotmama goo hit 3","1681":"sandmaggotmama goo hit 4","1682":"sandmaggotmama goo hit 5","1683":"sandraider attack 1","1684":"sandraider attack 2","1685":"sandraider attack 3","1686":"sandraider attack 4","1687":"sandraider attack 5","1688":"sandraider attack 6","1689":"sandraider hit 1","1690":"sandraider hit 2","1691":"sandraider hit 3","1692":"sandraider hit 4","1693":"sandraider hit 5","1694":"sandraider death 1","1695":"sandraider death 2","1696":"sandraider death 3","1697":"sandraider death 4","1698":"sandraider death 5","1699":"sandraider neutral 1","1700":"sandraider neutral 2","1701":"sandraider neutral 3","1702":"sandraider neutral 4","1703":"sandraider neutral 5","1704":"sandraider neutral 6","1705":"scimitar attack 1","1706":"scimitar attack 2","1707":"scimitar attack 3","1708":"scimitar attack 4","1709":"scimitar hit 1","1710":"scimitar hit 2","1711":"scimitar hit 3","1712":"scimitar hit 4","1713":"scimitar death 1","1714":"scimitar death 2","1715":"scimitar death 3","1716":"scimitar death 4","1717":"scimitar appear 1","1718":"scimitar appear 2","1719":"scimitar appear 3","1720":"scimitar appear 4","1721":"scimitar loop","1722":"serpentdemon attack 1","1723":"serpentdemon attack 2","1724":"serpentdemon attack 3","1725":"serpentdemon attack 4","1726":"serpentdemon attack 5","1727":"serpentdemon attack 6","1728":"serpentdemon tail 1","1729":"serpentdemon tail 2","1730":"serpentdemon tail 3","1731":"serpentdemon tail 4","1732":"serpentdemon tail 5","1733":"serpentdemon tail 6","1734":"serpentdemon hit 1","1735":"serpentdemon hit 2","1736":"serpentdemon hit 3","1737":"serpentdemon hit 4","1738":"serpentdemon hit 5","1739":"serpentdemon hit 6","1740":"serpentdemon death 1","1741":"serpentdemon death 2","1742":"serpentdemon death 3","1743":"serpentdemon death 4","1744":"serpentdemon death 5","1745":"serpentdemon death 6","1746":"serpentdemon neutral 1","1747":"serpentdemon neutral 2","1748":"serpentdemon neutral 3","1749":"siegebeast attack 1","1750":"siegebeast attack 2","1751":"siegebeast attack 3","1752":"siegebeast attack 4","1753":"siegebeast attack 5","1754":"siegebeast stomp 1","1755":"siegebeast stomp 2","1756":"siegebeast stomp 3","1757":"siegebeast stomp 4","1758":"siegebeast stomp 5","1759":"siegebeast hit 1","1760":"siegebeast hit 2","1761":"siegebeast hit 3","1762":"siegebeast hit 4","1763":"siegebeast hit 5","1764":"siegebeast death 1","1765":"siegebeast death 2","1766":"siegebeast death 3","1767":"siegebeast death 4","1768":"siegebeast death 5","1769":"siegebeast neutral 1","1770":"siegebeast neutral 2","1771":"siegebeast neutral 3","1772":"siegebeast neutral 4","1773":"siegebeast neutral 5","1774":"skeleton hit 1","1775":"skeleton hit 2","1776":"skeleton hit 3","1777":"skeleton hit 4","1778":"skeleton hit 5","1779":"skeleton hit 6","1780":"skeleton hit 7","1781":"skeleton death 1","1782":"skeleton death 2","1783":"skeleton death 3","1784":"skeleton death 4","1785":"skeleton death 5","1786":"skeleton walk 1","1787":"skeleton walk 2","1788":"skeleton walk 3","1789":"skeleton walk 4","1790":"skeleton walk 5","1791":"skeleton walk 6","1792":"skeleton necro walk 1","1793":"skeleton necro walk 2","1794":"skeleton necro walk 3","1795":"skeleton necro walk 4","1796":"skeleton necro walk 5","1797":"skeleton necro walk 6","1798":"skeleton cast fire","1799":"skeleton cast cold","1800":"skeleton cast lightning","1801":"skeleton cast poison","1802":"skeleton raise 1","1803":"skeleton raise 2","1804":"skeleton raise 3","1805":"skeleton raise 4","1806":"smith attack 1","1807":"smith attack 2","1808":"smith attack 3","1809":"smith attack 4","1810":"smith attack 5","1811":"smith attack 6","1812":"smith hit 1","1813":"smith hit 2","1814":"smith hit 3","1815":"smith hit 4","1816":"smith death","1817":"smith neutral 1","1818":"smith neutral 2","1819":"spider attack 1","1820":"spider attack 2","1821":"spider attack 3","1822":"spider attack 4","1823":"spider attack 5","1824":"spider attack 6","1825":"spider swish 1","1826":"spider swish 2","1827":"spider swish 3","1828":"spider swish 4","1829":"spider swish 5","1830":"spider web 1","1831":"spider web 2","1832":"spider web 3","1833":"spider web 4","1834":"spider web 5","1835":"spider web 6","1836":"spider hit 1","1837":"spider hit 2","1838":"spider hit 3","1839":"spider hit 4","1840":"spider hit 5","1841":"spider hit 6","1842":"spider death 1","1843":"spider death 2","1844":"spider death 3","1845":"spider death 4","1846":"spider death 5","1847":"spider death 6","1848":"spider neutral 1","1849":"spider neutral 2","1850":"spider neutral 3","1851":"spider neutral 4","1852":"spider neutral 5","1853":"spider neutral 6","1854":"spikefiend attack 1","1855":"spikefiend attack 2","1856":"spikefiend attack 3","1857":"spikefiend attack 4","1858":"spikefiend hit 1","1859":"spikefiend hit 2","1860":"spikefiend hit 3","1861":"spikefiend hit 4","1862":"spikefiend death 1","1863":"spikefiend death 2","1864":"spikefiend death 3","1865":"spikefiend death 4","1866":"spikefiend shoot 1","1867":"spikefiend shoot 2","1868":"spikefiend shoot 3","1869":"spikefiend shoot 4","1870":"spikefiend neutral 1","1871":"spikefiend neutral 2","1872":"spikefiend neutral 3","1873":"spikefiend neutral 4","1874":"succubus attack 1","1875":"succubus attack 2","1876":"succubus attack 3","1877":"succubus attack 4","1878":"succubus attack 5","1879":"succubus hit 1","1880":"succubus hit 2","1881":"succubus hit 3","1882":"succubus hit 4","1883":"succubus hit 5","1884":"succubus death 1","1885":"succubus death 2","1886":"succubus death 3","1887":"succubus death 4","1888":"succubus death 5","1889":"succubus cast","1890":"succubus msissile 1","1891":"succubus msissile 2","1892":"succubus msissile 3","1893":"succubus msissile impact","1894":"succubus neutral 1","1895":"succubus neutral 2","1896":"succubus neutral 3","1897":"succubus neutral 4","1898":"succubus neutral 5","1899":"summoner hit 1","1900":"summoner hit 2","1901":"summoner hit 3","1902":"summoner hit 4","1903":"summoner death","1904":"swarm attack 1","1905":"swarm attack 2","1906":"swarm attack 3","1907":"swarm attack 4","1908":"swarm hit 1","1909":"swarm hit 2","1910":"swarm hit 3","1911":"swarm hit 4","1912":"swarm hit 5","1913":"swarm loop","1914":"tentacle attack 1","1915":"tentacle attack 2","1916":"tentacle attack 3","1917":"tentacle attack 4","1918":"tentacle attack 5","1919":"tentacle hit 1","1920":"tentacle hit 2","1921":"tentacle hit 3","1922":"tentacle hit 4","1923":"tentacle death 1","1924":"tentacle death 2","1925":"tentacle death 3","1926":"tentacle death 4","1927":"tentacle death 5","1928":"tentacle appear 1","1929":"tentacle appear 2","1930":"tentacle appear 3","1931":"tentacle appear 4","1932":"tentacle appear 5","1933":"tentaclehead attack 1","1934":"tentaclehead attack 2","1935":"tentaclehead attack 3","1936":"tentaclehead attack 4","1937":"tentaclehead attack 5","1938":"tentaclehead hit 1","1939":"tentaclehead hit 2","1940":"tentaclehead hit 3","1941":"tentaclehead hit 4","1942":"tentaclehead hit 5","1943":"tentaclehead death 1","1944":"tentaclehead death 2","1945":"tentaclehead death 3","1946":"tentaclehead death 4","1947":"tentaclehead death 5","1948":"tentaclehead neutral 1","1949":"tentaclehead neutral 2","1950":"tentaclehead neutral 3","1951":"tentaclehead neutral 4","1952":"tentaclehead neutral 5","1953":"tentaclehead missile 1","1954":"tentaclehead missile 2","1955":"tentaclehead missile 3","1956":"tentaclehead missile 4","1957":"thornhulk attack 1","1958":"thornhulk attack 2","1959":"thornhulk attack 3","1960":"thornhulk attack 4","1961":"thornhulk hit 1","1962":"thornhulk hit 2","1963":"thornhulk hit 3","1964":"thornhulk hit 4","1965":"thornhulk death 1","1966":"thornhulk death 2","1967":"thornhulk death 3","1968":"thornhulk death 4","1969":"thornhulk neutral 1","1970":"thornhulk neutral 2","1971":"thornhulk neutral 3","1972":"trappedsoul attack 1","1973":"trappedsoul attack 2","1974":"trappedsoul attack 3","1975":"trappedsoul attack 4","1976":"trappedsoul attack 5","1977":"trappedsoul hit 1","1978":"trappedsoul hit 2","1979":"trappedsoul hit 3","1980":"trappedsoul hit 4","1981":"trappedsoul down 1","1982":"trappedsoul down 2","1983":"trappedsoul down 3","1984":"trappedsoul down 4","1985":"trappedsoul down 5","1986":"trappedsoul up 1","1987":"trappedsoul up 2","1988":"trappedsoul up 3","1989":"trappedsoul up 4","1990":"trappedsoul neutral 1","1991":"trappedsoul neutral 2","1992":"trappedsoul neutral 3","1993":"trappedsoul neutral 4","1994":"turret death 1","1995":"turret death 2","1996":"turret death 3","1997":"undeadhorror attack 1","1998":"undeadhorror attack 2","1999":"undeadhorror attack 3","2000":"undeadhorror attack 4","2001":"undeadhorror hit 1","2002":"undeadhorror hit 2","2003":"undeadhorror hit 3","2004":"undeadhorror hit 4","2005":"undeadhorror death 1","2006":"undeadhorror death 2","2007":"undeadhorror death 3","2008":"undeadhorror death 4","2009":"undeadhorror neutral 1","2010":"undeadhorror neutral 2","2011":"undeadhorror neutral 3","2012":"undeadhorror neutral 4","2013":"vampire attack 1","2014":"vampire attack 2","2015":"vampire attack 3","2016":"vampire attack 4","2017":"vampire hit 1","2018":"vampire hit 2","2019":"vampire hit 3","2020":"vampire hit 4","2021":"vampire death 1","2022":"vampire death 2","2023":"vampire death 3","2024":"vampire death 4","2025":"vampire death 5","2026":"vampire neutral 1","2027":"vampire neutral 2","2028":"vampire neutral 3","2029":"vampire neutral 4","2030":"vampire cast","2031":"vilechild attack 1","2032":"vilechild attack 2","2033":"vilechild attack 3","2034":"vilechild attack 4","2035":"vilechild attack 5","2036":"vilechild hit 1","2037":"vilechild hit 2","2038":"vilechild hit 3","2039":"vilechild hit 4","2040":"vilechild hit 5","2041":"vilechild death 1","2042":"vilechild death 2","2043":"vilechild death 3","2044":"vilechild death 4","2045":"vilechild death 5","2046":"vilechild walk 1","2047":"vilechild walk 2","2048":"vilechild walk 3","2049":"vilechild walk 4","2050":"vilechild walk 5","2051":"vilemother attack 1","2052":"vilemother attack 2","2053":"vilemother attack 3","2054":"vilemother attack 4","2055":"vilemother attack 5","2056":"vilemother hit 1","2057":"vilemother hit 2","2058":"vilemother hit 3","2059":"vilemother hit 4","2060":"vilemother hit 5","2061":"vilemother death 1","2062":"vilemother death 2","2063":"vilemother death 3","2064":"vilemother death 4","2065":"vilemother neutral 1","2066":"vilemother neutral 2","2067":"vilemother neutral 3","2068":"vilemother neutral 4","2069":"vilemother neutral 5","2070":"vilemother birth 1","2071":"vilemother birth 2","2072":"vilemother birth 3","2073":"vilemother birth 4","2074":"vulturedemon attack 1","2075":"vulturedemon attack 2","2076":"vulturedemon attack 3","2077":"vulturedemon attack 4","2078":"vulturedemon attack 5","2079":"vulturedemon hit 1","2080":"vulturedemon hit 2","2081":"vulturedemon hit 3","2082":"vulturedemon hit 4","2083":"vulturedemon hit 5","2084":"vulturedemon hit 6","2085":"vulturedemon death 1","2086":"vulturedemon death 2","2087":"vulturedemon death 3","2088":"vulturedemon death 4","2089":"vulturedemon death 5","2090":"vulturedemon neutral 1","2091":"vulturedemon neutral 2","2092":"vulturedemon neutral 3","2093":"vulturedemon neutral 4","2094":"vulturedemon neutral 5","2095":"vulturedemon wing 1","2096":"vulturedemon wing 2","2097":"vulturedemon wing 3","2098":"vulturedemon wing 4","2099":"vulturedemon wing 5","2100":"vulturedemon wing 6","2101":"willowisp attack 1","2102":"willowisp attack 2","2103":"willowisp attack 3","2104":"willowisp attack 4","2105":"willowisp hit 1","2106":"willowisp hit 2","2107":"willowisp hit 3","2108":"willowisp hit 4","2109":"willowisp death 1","2110":"willowisp death 2","2111":"willowisp death 3","2112":"willowisp death 4","2113":"willowisp appear 1","2114":"willowisp appear 2","2115":"willowisp appear 3","2116":"willowisp appear 4","2117":"willowisp lightning cast 1","2118":"willowisp lightning cast 2","2119":"willowisp lightning cast 3","2120":"willowisp lightning cast 4","2121":"willowisp loop","2122":"wraith attack 1","2123":"wraith attack 2","2124":"wraith attack 3","2125":"wraith attack 4","2126":"wraith attack 5","2127":"wraith hit 1","2128":"wraith hit 2","2129":"wraith hit 3","2130":"wraith hit 4","2131":"wraith hit 5","2132":"wraith hit 6","2133":"wraith death 1","2134":"wraith death 2","2135":"wraith death 3","2136":"wraith death 4","2137":"wraith neutral 1","2138":"wraith neutral 2","2139":"wraith neutral 3","2140":"wraith neutral 4","2141":"wraith neutral 5","2142":"yeti attack 1","2143":"yeti attack 2","2144":"yeti attack 3","2145":"yeti attack 4","2146":"yeti hit 1","2147":"yeti hit 2","2148":"yeti hit 3","2149":"yeti hit 4","2150":"yeti death 1","2151":"yeti death 2","2152":"yeti death 3","2153":"yeti death 4","2154":"yeti neutral 1","2155":"yeti neutral 2","2156":"yeti neutral 3","2157":"yeti neutral 4","2158":"zakarumhigh attack 1","2159":"zakarumhigh attack 2","2160":"zakarumhigh attack 3","2161":"zakarumhigh attack 4","2162":"zakarumhigh hit 1","2163":"zakarumhigh hit 2","2164":"zakarumhigh hit 3","2165":"zakarumhigh hit 4","2166":"zakarumhigh death 1","2167":"zakarumhigh death 2","2168":"zakarumhigh death 3","2169":"zakarumhigh death 4","2170":"zakarumhigh neutral 1","2171":"zakarumhigh neutral 2","2172":"zakarumhigh neutral 3","2173":"zakarumhigh neutral 4","2174":"zakarumpriest cast 1","2175":"zakarumpriest cast 2","2176":"zakarumpriest cast 3","2177":"zakarumpriest cast 4","2178":"zakarumpriest cast 5","2179":"zakarumpriest hit 1","2180":"zakarumpriest hit 2","2181":"zakarumpriest hit 3","2182":"zakarumpriest hit 4","2183":"zakarumpriest death 1","2184":"zakarumpriest death 2","2185":"zakarumpriest death 3","2186":"zakarumpriest death 4","2187":"zakarumzealot attack 1","2188":"zakarumzealot attack 2","2189":"zakarumzealot attack 3","2190":"zakarumzealot attack 4","2191":"zakarumzealot hit 1","2192":"zakarumzealot hit 2","2193":"zakarumzealot hit 3","2194":"zakarumzealot hit 4","2195":"zakarumzealot death 1","2196":"zakarumzealot death 2","2197":"zakarumzealot death 3","2198":"zakarumzealot death 4","2199":"zakarumzealot neutral 1","2200":"zakarumzealot neutral 2","2201":"zakarumzealot neutral 3","2202":"zakarumzealot neutral 4","2203":"zombie attack 1","2204":"zombie attack 2","2205":"zombie attack 3","2206":"zombie attack 4","2207":"zombie attack 5","2208":"zombie attack 6","2209":"zombie hit 1","2210":"zombie hit 2","2211":"zombie hit 3","2212":"zombie hit 4","2213":"zombie hit 5","2214":"zombie hit 6","2215":"zombie death 1","2216":"zombie death 2","2217":"zombie death 3","2218":"zombie death 4","2219":"zombie neutral 1","2220":"zombie neutral 2","2221":"zombie neutral 3","2222":"zombie neutral 4","2223":"zombie neutral 5","2224":"zombie unique neutral 1","2225":"zombie unique neutral 2","2226":"zombie unique neutral 3","2227":"zombie raise 1","2228":"zombie raise 2","2229":"zombie raise 3","2230":"player townportal cast","2231":"player townportal enter","2232":"amazon cast poison","2233":"amazon coldarrow 1","2234":"amazon coldarrow 2","2235":"amazon coldarrow 3","2236":"amazon dodge 1","2237":"amazon dodge 2","2238":"amazon dodge 3","2239":"amazon dodge 4","2240":"amazon dodge 5","2241":"amazon eyeofzeus","2242":"amazon firearrow 1","2243":"amazon firearrow 2","2244":"amazon firearrow 3","2245":"amazon fistofares","2246":"amazon handofathena","2247":"amazon impale 1","2248":"amazon impale 2","2249":"amazon impale 3","2250":"amazon impale 4","2251":"amazon jab 1","2252":"amazon jab 2","2253":"amazon jab 3","2254":"amazon jab 4","2255":"amazon lightning 1","2256":"amazon lightning 2","2257":"amazon lightning 3","2258":"amazon magicarrow 1","2259":"amazon magicarrow 2","2260":"amazon magicarrow 3","2261":"amazon multi arrow 1","2262":"amazon multi arrow 2","2263":"amazon multi arrow 3","2264":"amazon multi arrow 4","2265":"amazon multi arrow 5","2266":"amazon valkyrie appear","2267":"amazon valkyrie attack 1","2268":"amazon valkyrie attack 2","2269":"amazon valkyrie attack 3","2270":"amazon valkyrie attack 4","2271":"amazon valkyrie hit 1","2272":"amazon valkyrie hit 2","2273":"amazon valkyrie hit 3","2274":"amazon valkyrie hit 4","2275":"amazon valkyrie cast","2276":"amazon valkyrie death","2277":"assassin bladefury hit","2278":"assassin bladefury throw 1","2279":"assassin bladefury throw 2","2280":"assassin bladefury throw 3","2281":"assassin bladeshield","2282":"assassin chargeup cobra 1","2283":"assassin chargeup cobra 2","2284":"assassin chargeup cobra 3","2285":"assassin chargeup fire 1","2286":"assassin chargeup fire 2","2287":"assassin chargeup fire 3","2288":"assassin chargeup ice 1","2289":"assassin chargeup ice 2","2290":"assassin chargeup ice 3","2291":"assassin chargeup phoenix 1","2292":"assassin chargeup phoenix 2","2293":"assassin chargeup phoenix 3","2294":"assassin chargeup thunder 1","2295":"assassin chargeup thunder 2","2296":"assassin chargeup thunder 3","2297":"assassin chargeup tiger 1","2298":"assassin chargeup tiger 2","2299":"assassin chargeup tiger 3","2300":"assassin cloakofdarkness","2301":"assassin fade","2302":"assassin kick 1","2303":"assassin kick 2","2304":"assassin kick 3","2305":"assassin kick 4","2306":"assassin kick 5","2307":"assassin psychichammer","2308":"assassin shadow death 1","2309":"assassin shadow death 2","2310":"assassin shadow death 3","2311":"assassin shadow death 4","2312":"assassin shadow hit 1","2313":"assassin shadow hit 2","2314":"assassin shadow hit 3","2315":"assassin shadow hit 4","2316":"assassin shadow hit 5","2317":"assassin shadow kick 1","2318":"assassin shadow kick 2","2319":"assassin shadow kick 3","2320":"assassin shadow kick 4","2321":"assassin shadow kick 5","2322":"assassin quickness","2323":"assassin staticfield","2324":"assassin summon","2325":"assassin venom","2326":"druid arcticblast","2327":"druid bouldereremerge","2328":"druid boulderexplode 1","2329":"druid boulderexplode 2","2330":"druid boulderexplode 3","2331":"druid boulderloop","2332":"druid cyclonearmor","2333":"druid firecast a","2334":"druid firecast b","2335":"druid hurricane","2336":"druid meteor 1","2337":"druid meteor 2","2338":"druid meteor 3","2339":"druid meteor 4","2340":"druid meteor explode 1","2341":"druid meteor explode 2","2342":"druid meteor explode 3","2343":"druid meteor explode 4","2344":"druid meteor explode 5","2345":"druid meteor explode 6","2346":"druid morph","2347":"druid shockwave","2348":"druid summon","2349":"druid tornado","2350":"druid twister","2351":"druid volcano","2352":"druid windcast","2353":"paladin aura blessedaim","2354":"paladin aura cleansing","2355":"paladin aura concentration","2356":"paladin aura defiance","2357":"paladin aura fanatacism","2358":"paladin aura holyfire","2359":"paladin aura holylight","2360":"paladin aura holywind","2361":"paladin aura meditation","2362":"paladin aura might","2363":"paladin aura prayer","2364":"paladin aura purification","2365":"paladin aura redemption","2366":"paladin aura resistcold","2367":"paladin aura resistfire","2368":"paladin aura resistlightning","2369":"paladin aura salvation","2370":"paladin aura sanctuary","2371":"paladin aura stamina","2372":"paladin aura thorns","2373":"paladin blessedhammer 1","2374":"paladin blessedhammer 2","2375":"paladin blessedhammer 3","2376":"paladin charge","2377":"paladin conversion","2378":"paladin handofgod cast","2379":"paladin handofgod bolt","2380":"paladin holybolt cast","2381":"paladin holybolt 1","2382":"paladin holybolt 2","2383":"paladin holybolt 3","2384":"paladin holybolt impact 1","2385":"paladin holybolt impact 2","2386":"paladin holybolt impact 3","2387":"paladin holyshield","2388":"paladin redeemed soul","2389":"paladin sacrifice","2390":"paladin thorns hit","2391":"paladin vengeance","2392":"paladin zeal","2393":"sorceress blizzard loop","2394":"sorceress blizzard impact 1","2395":"sorceress blizzard impact 2","2396":"sorceress blizzard impact 3","2397":"sorceress cast cold","2398":"sorceress cast lightning","2399":"sorceress cast fire","2400":"sorceress chargedbolt 1","2401":"sorceress chargedbolt 2","2402":"sorceress chargedbolt 3","2403":"sorceress enchant","2404":"sorceress energyshield","2405":"sorceress energyshield hit 1","2406":"sorceress energyshield hit 2","2407":"sorceress energyshield hit 3","2408":"sorceress energyshield hit 4","2409":"sorceress energyshield hit 5","2410":"sorceress firebolt 1","2411":"sorceress firebolt 2","2412":"sorceress firebolt 3","2413":"sorceress firebolt impact 1","2414":"sorceress firebolt impact 2","2415":"sorceress firebolt impact 3","2416":"sorceress fireball 1","2417":"sorceress fireball 2","2418":"sorceress fireball 3","2419":"sorceress fireball impact 1","2420":"sorceress fireball impact 2","2421":"sorceress fireball impact 3","2422":"sorceress frostnova","2423":"sorceress frozenarmor","2424":"sorceress glacialspike 1","2425":"sorceress glacialspike 2","2426":"sorceress glacialspike 3","2427":"sorceress icebolt 1","2428":"sorceress icebolt 2","2429":"sorceress icebolt 3","2430":"sorceress iceblast impact 1","2431":"sorceress iceblast impact 2","2432":"sorceress iceblast impact 3","2433":"sorceress inferno","2434":"sorceress lightning 1","2435":"sorceress lightning 2","2436":"sorceress lightning 3","2437":"sorceress meteor","2438":"sorceress meteor impact","2439":"sorceress nova","2440":"sorceress shiverarmor","2441":"sorceress teleport","2442":"sorceress telekinesis","2443":"sorceress thunder cast","2444":"sorceress thunder bolt","2445":"necromancer amplifydamage","2446":"necromancer attract","2447":"necromancer bone cast","2448":"necromancer bonearmor","2449":"necromancer bonespear 1","2450":"necromancer bonespear 2","2451":"necromancer bonespear 3","2452":"necromancer bonespirit 1","2453":"necromancer bonespirit 2","2454":"necromancer bonespirit 3","2455":"necromancer bonewall death","2456":"necromancer confuse","2457":"necromancer corpse cast","2458":"necromancer corpseexp 1","2459":"necromancer corpseexp 2","2460":"necromancer corpseexp 3","2461":"necromancer corpseexp 4","2462":"necromancer corpseexp 5","2463":"necromancer corpseexp 6","2464":"necromancer curse cast","2465":"necromancer curse 1","2466":"necromancer curse 2","2467":"necromancer curse 3","2468":"necromancer decrepify","2469":"necromancer dimvision","2470":"necromancer golem cast","2471":"necromancer ironmaiden","2472":"necromancer poison cast","2473":"necromancer poisonnova","2474":"necromancer reversevampire","2475":"necromancer revive cast","2476":"necromancer revive target","2477":"necromancer taint","2478":"necromancer teeth 1","2479":"necromancer teeth 2","2480":"necromancer teeth 3","2481":"necromancer unsummon","2482":"necromancer weaken","2483":"barbarian battlecry 1","2484":"barbarian battlecry 2","2485":"barbarian battlecry 3","2486":"barbarian battlecry state","2487":"barbarian battleorders 1","2488":"barbarian battleorders 2","2489":"barbarian battleorders 3","2490":"barbarian circle 1","2491":"barbarian circle 2","2492":"barbarian circle 3","2493":"barbarian command 1","2494":"barbarian command 2","2495":"barbarian command 3","2496":"barbarian findobject 1","2497":"barbarian findobject 2","2498":"barbarian findobject 3","2499":"barbarian findheart 1","2500":"barbarian findheart 2","2501":"barbarian findheart 3","2502":"barbarian grimward 1","2503":"barbarian grimward 2","2504":"barbarian grimward 3","2505":"barbarian grunt small 1","2506":"barbarian grunt small 2","2507":"barbarian grunt small 3","2508":"barbarian grunt large 1","2509":"barbarian grunt large 2","2510":"barbarian grunt large 3","2511":"barbarian howl 1","2512":"barbarian howl 2","2513":"barbarian howl 3","2514":"barbarian leap 1","2515":"barbarian leap 2","2516":"barbarian leap 3","2517":"barbarian leap land","2518":"barbarian leapattack 1","2519":"barbarian leapattack 2","2520":"barbarian leapattack 3","2521":"barbarian shout 1","2522":"barbarian shout 2","2523":"barbarian shout 3","2524":"barbarian taunt 1","2525":"barbarian taunt 2","2526":"barbarian taunt 3","2527":"barbarian warcry 1","2528":"barbarian warcry 2","2529":"barbarian warcry 3","2530":"barbarian warcry circle","2531":"barbarian whirlwind","2532":"arcanerune","2533":"armorstand","2534":"barrel explode","2535":"basket 1","2536":"basket 2","2537":"basket 3","2538":"basket 4","2539":"basket 5","2540":"bed","2541":"bloodpool","2542":"bookshelf","2543":"bridge mephisto","2544":"bubbles","2545":"casket","2546":"chest small","2547":"chest large","2548":"chest special","2549":"cocoon 1","2550":"cocoon 2","2551":"cocoon 3","2552":"corpse drop","2553":"corpse loot","2554":"corpse roll","2555":"diabloseal","2556":"door arcane open","2557":"door arcane loop","2558":"door duriel","2559":"door gate open","2560":"door gate close","2561":"door hellgate open","2562":"door hellgate loop","2563":"door metal open","2564":"door metal close","2565":"door secret","2566":"door slime","2567":"door stone","2568":"door wood open","2569":"door wood close","2570":"dungeonbasket","2571":"dungeonguy","2572":"dungeonguy loop","2573":"fountain","2574":"fire loop brazier","2575":"fire loop hellbrazier","2576":"fire loop house","2577":"fire loop magic","2578":"fire loop torch","2579":"fissure 1","2580":"fissure 2","2581":"fissure 3","2582":"fissure 4","2583":"flies loop","2584":"gibbet drop","2585":"gibbet impact","2586":"gidbinn decoy","2587":"glass break 1","2588":"glass break 2","2589":"glass break 3","2590":"goopile 1","2591":"goopile 2","2592":"goopile 3","2593":"grave","2594":"malus","2595":"poison loop","2596":"ratnest 1","2597":"ratnest 2","2598":"ratnest 3","2599":"river","2600":"rockpile","2601":"sewer lever","2602":"sewer water","2603":"shrine evaporate","2604":"shrine fire","2605":"shrine hell 1","2606":"shrine hell 2","2607":"shrine hell 3","2608":"shrine holy","2609":"shrine jail","2610":"shrine snake","2611":"shrine snake loop","2612":"skullpile 1","2613":"skullpile 2","2614":"skullpile 3","2615":"skullpile 4","2616":"skullpile 5","2617":"stairs","2618":"stash hell 1","2619":"stash hell 2","2620":"stash hell 3","2621":"stash hell 4","2622":"stash jungle 1","2623":"stash jungle 2","2624":"stash jungle 3","2625":"stash jungle 4","2626":"stash mephisto 1","2627":"stash mephisto 2","2628":"stone small","2629":"stone large","2630":"taintedsunaltar","2631":"teleportpad","2632":"tome","2633":"townportal","2634":"trap trigger","2635":"trap release","2636":"urn break 1","2637":"urn break 2","2638":"urn break 3","2639":"urn break 4","2640":"urn break 5","2641":"wanderer fissure","2642":"waypoint open","2643":"weaponrack","2644":"well","2645":"wood break 1","2646":"wood break 2","2647":"wood break 3","2648":"wood break 4","2649":"wood break 5","2650":"ancientsdoor","2651":"burialchest","2652":"pendoor","2653":"skel","2654":"summitdoor","2655":"xbarrel","2656":"xhellgate","2657":"xhiddenstash","2658":"xbody1","2659":"xbody2","2660":"xportal","2661":"xportalopen","2662":"xtowngate","2663":"xwoodchest","2664":"shrine armorboost","2665":"shrine combatboost","2666":"shrine exchange","2667":"shrine experience","2668":"shrine exploding","2669":"shrine gemupgrade","2670":"shrine poison","2671":"shrine portal","2672":"shrine recharge","2673":"shrine refill","2674":"shrine resistcold","2675":"shrine resistfire","2676":"shrine resistlightning","2677":"shrine resistpoison","2678":"shrine ofenirhs","2679":"shrine skill","2680":"shrine storm","2681":"shrine warping","2682":"creature bat 1","2683":"creature bat 2","2684":"creature bat 3","2685":"creature bat 4","2686":"creature bat 5","2687":"creature bat 6","2688":"creature bug 1","2689":"creature bug 2","2690":"creature bug 3","2691":"creature bug 4","2692":"creature chicken 1","2693":"creature chicken 2","2694":"creature chicken 3","2695":"creature chicken 4","2696":"creature chicken 5","2697":"creature chicken 6","2698":"creature cow 1","2699":"creature cow 2","2700":"creature cow 3","2701":"creature cow 4","2702":"creature cow 5","2703":"creature cow 6","2704":"creature egg 1","2705":"creature egg 2","2706":"creature egg 3","2707":"creature egg 4","2708":"creature larva 1","2709":"creature larva 2","2710":"creature larva 3","2711":"creature larva 4","2712":"creature rat 1","2713":"creature rat 2","2714":"creature rat 3","2715":"creature rat 4","2716":"creature spider 1","2717":"creature spider 2","2718":"creature spider 3","2719":"creature spider 4","2720":"light walk dirt 1","2721":"light walk dirt 2","2722":"light walk dirt 3","2723":"light walk dirt 4","2724":"light walk istone 1","2725":"light walk istone 2","2726":"light walk istone 3","2727":"light walk istone 4","2728":"light walk ostone 1","2729":"light walk ostone 2","2730":"light walk ostone 3","2731":"light walk ostone 4","2732":"light walk sand 1","2733":"light walk sand 2","2734":"light walk sand 3","2735":"light walk sand 4","2736":"light walk snow 1","2737":"light walk snow 2","2738":"light walk snow 3","2739":"light walk snow 4","2740":"light walk wood 1","2741":"light walk wood 2","2742":"light walk wood 3","2743":"light walk wood 4","2744":"light run dirt 1","2745":"light run dirt 2","2746":"light run dirt 3","2747":"light run dirt 4","2748":"light run istone 1","2749":"light run istone 2","2750":"light run istone 3","2751":"light run istone 4","2752":"light run ostone 1","2753":"light run ostone 2","2754":"light run ostone 3","2755":"light run ostone 4","2756":"light run sand 1","2757":"light run sand 2","2758":"light run sand 3","2759":"light run sand 4","2760":"light run snow 1","2761":"light run snow 2","2762":"light run snow 3","2763":"light run snow 4","2764":"light run wood 1","2765":"light run wood 2","2766":"light run wood 3","2767":"light run wood 4","2768":"medium walk dirt 1","2769":"medium walk dirt 2","2770":"medium walk dirt 3","2771":"medium walk dirt 4","2772":"medium walk istone 1","2773":"medium walk istone 2","2774":"medium walk istone 3","2775":"medium walk istone 4","2776":"medium walk ostone 1","2777":"medium walk ostone 2","2778":"medium walk ostone 3","2779":"medium walk ostone 4","2780":"medium walk sand 1","2781":"medium walk sand 2","2782":"medium walk sand 3","2783":"medium walk sand 4","2784":"medium walk snow 1","2785":"medium walk snow 2","2786":"medium walk snow 3","2787":"medium walk snow 4","2788":"medium walk wood 1","2789":"medium walk wood 2","2790":"medium walk wood 3","2791":"medium walk wood 4","2792":"medium run dirt 1","2793":"medium run dirt 2","2794":"medium run dirt 3","2795":"medium run dirt 4","2796":"medium run istone 1","2797":"medium run istone 2","2798":"medium run istone 3","2799":"medium run istone 4","2800":"medium run ostone 1","2801":"medium run ostone 2","2802":"medium run ostone 3","2803":"medium run ostone 4","2804":"medium run sand 1","2805":"medium run sand 2","2806":"medium run sand 3","2807":"medium run sand 4","2808":"medium run snow 1","2809":"medium run snow 2","2810":"medium run snow 3","2811":"medium run snow 4","2812":"medium run wood 1","2813":"medium run wood 2","2814":"medium run wood 3","2815":"medium run wood 4","2816":"heavy walk dirt 1","2817":"heavy walk dirt 2","2818":"heavy walk dirt 3","2819":"heavy walk dirt 4","2820":"heavy walk istone 1","2821":"heavy walk istone 2","2822":"heavy walk istone 3","2823":"heavy walk istone 4","2824":"heavy walk ostone 1","2825":"heavy walk ostone 2","2826":"heavy walk ostone 3","2827":"heavy walk ostone 4","2828":"heavy walk sand 1","2829":"heavy walk sand 2","2830":"heavy walk sand 3","2831":"heavy walk sand 4","2832":"heavy walk snow 1","2833":"heavy walk snow 2","2834":"heavy walk snow 3","2835":"heavy walk snow 4","2836":"heavy walk wood 1","2837":"heavy walk wood 2","2838":"heavy walk wood 3","2839":"heavy walk wood 4","2840":"heavy run dirt 1","2841":"heavy run dirt 2","2842":"heavy run dirt 3","2843":"heavy run dirt 4","2844":"heavy run istone 1","2845":"heavy run istone 2","2846":"heavy run istone 3","2847":"heavy run istone 4","2848":"heavy run ostone 1","2849":"heavy run ostone 2","2850":"heavy run ostone 3","2851":"heavy run ostone 4","2852":"heavy run sand 1","2853":"heavy run sand 2","2854":"heavy run sand 3","2855":"heavy run sand 4","2856":"heavy run snow 1","2857":"heavy run snow 2","2858":"heavy run snow 3","2859":"heavy run snow 4","2860":"heavy run wood 1","2861":"heavy run wood 2","2862":"heavy run wood 3","2863":"heavy run wood 4","2864":"walk flesh 1","2865":"walk flesh 2","2866":"walk flesh 3","2867":"walk flesh 4","2868":"walk ginormous low 1","2869":"walk ginormous low 2","2870":"walk ginormous low 3","2871":"walk ginormous high 1","2872":"walk ginormous high 2","2873":"walk ginormous high 3","2874":"walk hoof 1","2875":"walk hoof 2","2876":"walk hoof 3","2877":"walk hoof 4","2878":"amazon hit 1","2879":"amazon hit 2","2880":"amazon hit 3","2881":"amazon hit 4","2882":"amazon hit 5","2883":"amazon death 1","2884":"amazon death 2","2885":"amazon death 3","2886":"paladin hit 1","2887":"paladin hit 2","2888":"paladin hit 3","2889":"paladin hit 4","2890":"paladin hit 5","2891":"paladin death 1","2892":"paladin death 2","2893":"paladin death 3","2894":"necromancer hit 1","2895":"necromancer hit 2","2896":"necromancer hit 3","2897":"necromancer hit 4","2898":"necromancer hit 5","2899":"necromancer death 1","2900":"necromancer death 2","2901":"necromancer death 3","2902":"barbarian hit 1","2903":"barbarian hit 2","2904":"barbarian hit 3","2905":"barbarian hit 4","2906":"barbarian hit 5","2907":"barbarian death 1","2908":"barbarian death 2","2909":"barbarian death 3","2910":"sorceress hit 1","2911":"sorceress hit 2","2912":"sorceress hit 3","2913":"sorceress hit 4","2914":"sorceress hit 5","2915":"sorceress death 1","2916":"sorceress death 2","2917":"sorceress death 3","2918":"assassin hit 1","2919":"assassin hit 2","2920":"assassin hit 3","2921":"assassin hit 4","2922":"assassin hit 5","2923":"assassin death 1","2924":"assassin death 2","2925":"assassin death 3","2926":"druid hit 1","2927":"druid hit 2","2928":"druid hit 3","2929":"druid hit 4","2930":"druid hit 5","2931":"druid death 1","2932":"druid death 2","2933":"druid death 3","2934":"amazon cantcarry 1","2935":"amazon cantcarry 2","2936":"amazon cantuseyet","2937":"amazon chat a 1","2938":"amazon chat a 2","2939":"amazon chat b 1","2940":"amazon chat b 2","2941":"amazon chat c 1","2942":"amazon chat c 2","2943":"amazon chat d 1","2944":"amazon chat d 2","2945":"amazon chat e 1","2946":"amazon chat e 2","2947":"amazon chat f 1","2948":"amazon chat f 2","2949":"amazon chat g 1","2950":"amazon chat g 2","2951":"amazon chat h 1","2952":"amazon chat h 2","2953":"amazon impossible 1","2954":"amazon impossible 2","2955":"amazon needkey 1","2956":"amazon needkey 2","2957":"amazon needmana 1","2958":"amazon needmana 2","2959":"amazon not in town 1","2960":"amazon not in town 2","2961":"amazon act1 complete andariel","2962":"amazon act1 complete burial","2963":"amazon act1 complete den","2964":"amazon act1 complete tools","2965":"amazon act1 complete tower","2966":"amazon act1 find burial","2967":"amazon act1 find cairn","2968":"amazon act1 find catacombs","2969":"amazon act1 find den","2970":"amazon act1 find jail","2971":"amazon act1 find monastery","2972":"amazon act1 find tower","2973":"amazon act1 find tree","2974":"amazon act1 find tristram","2975":"amazon act1 find wilderness","2976":"amazon act1 rescue cain","2977":"amazon act2 begin tainted","2978":"amazon act2 complete radament","2979":"amazon act2 complete summoner","2980":"amazon act2 complete tainted","2981":"amazon act2 complete tightspot","2982":"amazon act2 complete tombs","2983":"amazon act2 find arcane","2984":"amazon act2 find clawviper","2985":"amazon act2 find radament","2986":"amazon act2 find summoner","2987":"amazon act2 find tomb decoy","2988":"amazon act2 find tomb true","2989":"amazon act2 near tightspot","2990":"amazon act2 trigger field","2991":"amazon act3 complete beneath","2992":"amazon act3 complete blackened","2993":"amazon act3 complete blade","2994":"amazon act3 complete guardian","2995":"amazon act3 complete lamesen","2996":"amazon act3 find beneath","2997":"amazon act3 find blackened","2998":"amazon act3 find drain","2999":"amazon act3 find guardian","3000":"amazon act3 find jade","3001":"amazon act3 find lamesen","3002":"amazon act4 free izual","3003":"amazon act4 kill diablo","3004":"amazon act5 find wilderness","3005":"amazon act5 find nihlathak","3006":"amazon act5 find mountaintop","3007":"amazon act5 find worldstone","3008":"amazon act5 defeat overseer","3009":"amazon act5 rescued wussies","3010":"amazon act5 defeat nihlathak","3011":"amazon act5 defeat baal","3012":"barbarian cantcarry 1","3013":"barbarian cantcarry 2","3014":"barbarian cantuseyet","3015":"barbarian chat a 1","3016":"barbarian chat a 2","3017":"barbarian chat b 1","3018":"barbarian chat b 2","3019":"barbarian chat c 1","3020":"barbarian chat c 2","3021":"barbarian chat d 1","3022":"barbarian chat d 2","3023":"barbarian chat e 1","3024":"barbarian chat e 2","3025":"barbarian chat f 1","3026":"barbarian chat f 2","3027":"barbarian chat g 1","3028":"barbarian chat g 2","3029":"barbarian chat h 1","3030":"barbarian chat h 2","3031":"barbarian impossible 1","3032":"barbarian impossible 2","3033":"barbarian needkey 1","3034":"barbarian needkey 2","3035":"barbarian needmana 1","3036":"barbarian needmana 2","3037":"barbarian not in town 1","3038":"barbarian not in town 2","3039":"barbarian act1 complete andariel","3040":"barbarian act1 complete burial","3041":"barbarian act1 complete den","3042":"barbarian act1 complete tools","3043":"barbarian act1 complete tower","3044":"barbarian act1 find burial","3045":"barbarian act1 find cairn","3046":"barbarian act1 find catacombs","3047":"barbarian act1 find den","3048":"barbarian act1 find jail","3049":"barbarian act1 find monastery","3050":"barbarian act1 find tower","3051":"barbarian act1 find tree","3052":"barbarian act1 find tristram","3053":"barbarian act1 find wilderness","3054":"barbarian act1 rescue cain","3055":"barbarian act2 begin tainted","3056":"barbarian act2 complete radament","3057":"barbarian act2 complete summoner","3058":"barbarian act2 complete tainted","3059":"barbarian act2 complete tightspot","3060":"barbarian act2 complete tombs","3061":"barbarian act2 find arcane","3062":"barbarian act2 find clawviper","3063":"barbarian act2 find radament","3064":"barbarian act2 find summoner","3065":"barbarian act2 find tomb decoy","3066":"barbarian act2 find tomb true","3067":"barbarian act2 near tightspot","3068":"barbarian act2 trigger field","3069":"barbarian act3 complete beneath","3070":"barbarian act3 complete blackened","3071":"barbarian act3 complete blade","3072":"barbarian act3 complete guardian","3073":"barbarian act3 complete lamesen","3074":"barbarian act3 find beneath","3075":"barbarian act3 find blackened","3076":"barbarian act3 find drain","3077":"barbarian act3 find guardian","3078":"barbarian act3 find jade","3079":"barbarian act3 find lamesen","3080":"barbarian act4 free izual","3081":"barbarian act4 kill diablo","3082":"barbarian act5 find wilderness","3083":"barbarian act5 find nihlathak","3084":"barbarian act5 find mountaintop","3085":"barbarian act5 find worldstone","3086":"barbarian act5 defeat overseer","3087":"barbarian act5 rescued wussies","3088":"barbarian act5 defeat nihlathak","3089":"barbarian act5 defeat baal","3090":"necromancer cantcarry 1","3091":"necromancer cantcarry 2","3092":"necromancer cantuseyet","3093":"necromancer chat a 1","3094":"necromancer chat a 2","3095":"necromancer chat b 1","3096":"necromancer chat b 2","3097":"necromancer chat c 1","3098":"necromancer chat c 2","3099":"necromancer chat d 1","3100":"necromancer chat d 2","3101":"necromancer chat e 1","3102":"necromancer chat e 2","3103":"necromancer chat f 1","3104":"necromancer chat f 2","3105":"necromancer chat g 1","3106":"necromancer chat g 2","3107":"necromancer chat h 1","3108":"necromancer chat h 2","3109":"necromancer impossible 1","3110":"necromancer impossible 2","3111":"necromancer needkey 1","3112":"necromancer needkey 2","3113":"necromancer needmana 1","3114":"necromancer needmana 2","3115":"necromancer not in town 1","3116":"necromancer not in town 2","3117":"necromancer act1 complete andariel","3118":"necromancer act1 complete burial","3119":"necromancer act1 complete den","3120":"necromancer act1 complete tools","3121":"necromancer act1 complete tower","3122":"necromancer act1 find burial","3123":"necromancer act1 find cairn","3124":"necromancer act1 find catacombs","3125":"necromancer act1 find den","3126":"necromancer act1 find jail","3127":"necromancer act1 find monastery","3128":"necromancer act1 find tower","3129":"necromancer act1 find tree","3130":"necromancer act1 find tristram","3131":"necromancer act1 find wilderness","3132":"necromancer act1 rescue cain","3133":"necromancer act2 begin tainted","3134":"necromancer act2 complete radament","3135":"necromancer act2 complete summoner","3136":"necromancer act2 complete tainted","3137":"necromancer act2 complete tightspot","3138":"necromancer act2 complete tombs","3139":"necromancer act2 find arcane","3140":"necromancer act2 find clawviper","3141":"necromancer act2 find radament","3142":"necromancer act2 find summoner","3143":"necromancer act2 find tomb decoy","3144":"necromancer act2 find tomb true","3145":"necromancer act2 near tightspot","3146":"necromancer act2 trigger field","3147":"necromancer act3 complete beneath","3148":"necromancer act3 complete blackened","3149":"necromancer act3 complete blade","3150":"necromancer act3 complete guardian","3151":"necromancer act3 complete lamesen","3152":"necromancer act3 find beneath","3153":"necromancer act3 find blackened","3154":"necromancer act3 find drain","3155":"necromancer act3 find guardian","3156":"necromancer act3 find jade","3157":"necromancer act3 find lamesen","3158":"necromancer act4 free izual","3159":"necromancer act4 kill diablo","3160":"necromancer act5 find wilderness","3161":"necromancer act5 find nihlathak","3162":"necromancer act5 find mountaintop","3163":"necromancer act5 find worldstone","3164":"necromancer act5 defeat overseer","3165":"necromancer act5 rescued wussies","3166":"necromancer act5 defeat nihlathak","3167":"necromancer act5 defeat baal","3168":"paladin cantcarry 1","3169":"paladin cantcarry 2","3170":"paladin cantuseyet","3171":"paladin chat a 1","3172":"paladin chat a 2","3173":"paladin chat b 1","3174":"paladin chat b 2","3175":"paladin chat c 1","3176":"paladin chat c 2","3177":"paladin chat d 1","3178":"paladin chat d 2","3179":"paladin chat e 1","3180":"paladin chat e 2","3181":"paladin chat f 1","3182":"paladin chat f 2","3183":"paladin chat g 1","3184":"paladin chat g 2","3185":"paladin chat h 1","3186":"paladin chat h 2","3187":"paladin impossible 1","3188":"paladin impossible 2","3189":"paladin needkey 1","3190":"paladin needkey 2","3191":"paladin needmana 1","3192":"paladin needmana 2","3193":"paladin not in town 1","3194":"paladin not in town 2","3195":"paladin act1 complete andariel","3196":"paladin act1 complete burial","3197":"paladin act1 complete den","3198":"paladin act1 complete tools","3199":"paladin act1 complete tower","3200":"paladin act1 find burial","3201":"paladin act1 find cairn","3202":"paladin act1 find catacombs","3203":"paladin act1 find den","3204":"paladin act1 find jail","3205":"paladin act1 find monastery","3206":"paladin act1 find tower","3207":"paladin act1 find tree","3208":"paladin act1 find tristram","3209":"paladin act1 find wilderness","3210":"paladin act1 rescue cain","3211":"paladin act2 begin tainted","3212":"paladin act2 complete radament","3213":"paladin act2 complete summoner","3214":"paladin act2 complete tainted","3215":"paladin act2 complete tightspot","3216":"paladin act2 complete tombs","3217":"paladin act2 find arcane","3218":"paladin act2 find clawviper","3219":"paladin act2 find radament","3220":"paladin act2 find summoner","3221":"paladin act2 find tomb decoy","3222":"paladin act2 find tomb true","3223":"paladin act2 near tightspot","3224":"paladin act2 trigger field","3225":"paladin act3 complete beneath","3226":"paladin act3 complete blackened","3227":"paladin act3 complete blade","3228":"paladin act3 complete guardian","3229":"paladin act3 complete lamesen","3230":"paladin act3 find beneath","3231":"paladin act3 find blackened","3232":"paladin act3 find drain","3233":"paladin act3 find guardian","3234":"paladin act3 find jade","3235":"paladin act3 find lamesen","3236":"paladin act4 free izual","3237":"paladin act4 kill diablo","3238":"paladin act5 find wilderness","3239":"paladin act5 find nihlathak","3240":"paladin act5 find mountaintop","3241":"paladin act5 find worldstone","3242":"paladin act5 defeat overseer","3243":"paladin act5 rescued wussies","3244":"paladin act5 defeat nihlathak","3245":"paladin act5 defeat baal","3246":"sorceress cantcarry 1","3247":"sorceress cantcarry 2","3248":"sorceress cantuseyet","3249":"sorceress chat a 1","3250":"sorceress chat a 2","3251":"sorceress chat b 1","3252":"sorceress chat b 2","3253":"sorceress chat c 1","3254":"sorceress chat c 2","3255":"sorceress chat d 1","3256":"sorceress chat d 2","3257":"sorceress chat e 1","3258":"sorceress chat e 2","3259":"sorceress chat f 1","3260":"sorceress chat f 2","3261":"sorceress chat g 1","3262":"sorceress chat g 2","3263":"sorceress chat h 1","3264":"sorceress chat h 2","3265":"sorceress impossible 1","3266":"sorceress impossible 2","3267":"sorceress needkey 1","3268":"sorceress needkey 2","3269":"sorceress needmana 1","3270":"sorceress needmana 2","3271":"sorceress not in town 1","3272":"sorceress not in town 2","3273":"sorceress act1 complete andariel","3274":"sorceress act1 complete burial","3275":"sorceress act1 complete den","3276":"sorceress act1 complete tools","3277":"sorceress act1 complete tower","3278":"sorceress act1 find burial","3279":"sorceress act1 find cairn","3280":"sorceress act1 find catacombs","3281":"sorceress act1 find den","3282":"sorceress act1 find jail","3283":"sorceress act1 find monastery","3284":"sorceress act1 find tower","3285":"sorceress act1 find tree","3286":"sorceress act1 find tristram","3287":"sorceress act1 find wilderness","3288":"sorceress act1 rescue cain","3289":"sorceress act2 begin tainted","3290":"sorceress act2 complete radament","3291":"sorceress act2 complete summoner","3292":"sorceress act2 complete tainted","3293":"sorceress act2 complete tightspot","3294":"sorceress act2 complete tombs","3295":"sorceress act2 find arcane","3296":"sorceress act2 find clawviper","3297":"sorceress act2 find radament","3298":"sorceress act2 find summoner","3299":"sorceress act2 find tomb decoy","3300":"sorceress act2 find tomb true","3301":"sorceress act2 near tightspot","3302":"sorceress act2 trigger field","3303":"sorceress act3 complete beneath","3304":"sorceress act3 complete blackened","3305":"sorceress act3 complete blade","3306":"sorceress act3 complete guardian","3307":"sorceress act3 complete lamesen","3308":"sorceress act3 find beneath","3309":"sorceress act3 find blackened","3310":"sorceress act3 find drain","3311":"sorceress act3 find guardian","3312":"sorceress act3 find jade","3313":"sorceress act3 find lamesen","3314":"sorceress act4 free izual","3315":"sorceress act4 kill diablo","3316":"sorceress act5 find wilderness","3317":"sorceress act5 find nihlathak","3318":"sorceress act5 find mountaintop","3319":"sorceress act5 find worldstone","3320":"sorceress act5 defeat overseer","3321":"sorceress act5 rescued wussies","3322":"sorceress act5 defeat nihlathak","3323":"sorceress act5 defeat baal","3324":"assassin cant carry","3325":"assassin cant carry2","3326":"assassin cantuseyet","3327":"assassin chat a 1","3328":"assassin chat a 2","3329":"assassin chat b 1","3330":"assassin chat b 2","3331":"assassin chat c 1","3332":"assassin chat c 2","3333":"assassin chat d 1","3334":"assassin chat d 2","3335":"assassin chat e 1","3336":"assassin chat e 2","3337":"assassin chat f 1","3338":"assassin chat f 2","3339":"assassin chat g 1","3340":"assassin chat g 2","3341":"assassin chat h 1","3342":"assassin chat h 2","3343":"assassin impossible 1","3344":"assassin impossible 2","3345":"assassin needkey 1","3346":"assassin needkey 2","3347":"assassin needmana 1","3348":"assassin needmana 2","3349":"assassin not in town 1","3350":"assassin not in town 2","3351":"assassin act1 complete andariel","3352":"assassin act1 complete burial","3353":"assassin act1 complete den","3354":"assassin act1 complete tools","3355":"assassin act1 complete tower","3356":"assassin act1 find burial","3357":"assassin act1 find cairn","3358":"assassin act1 find catacombs","3359":"assassin act1 find den","3360":"assassin act1 find jail","3361":"assassin act1 find monastery","3362":"assassin act1 find tower","3363":"assassin act1 find tree","3364":"assassin act1 find tristram","3365":"assassin act1 find wilderness","3366":"assassin act1 rescue cain","3367":"assassin act2 begin tainted","3368":"assassin act2 complete radament","3369":"assassin act2 complete summoner","3370":"assassin act2 complete tainted","3371":"assassin act2 complete tightspot","3372":"assassin act2 complete tombs","3373":"assassin act2 find arcane","3374":"assassin act2 find clawviper","3375":"assassin act2 find radament","3376":"assassin act2 find summoner","3377":"assassin act2 find tomb decoy","3378":"assassin act2 find tomb true","3379":"assassin act2 near tightspot","3380":"assassin act2 trigger field","3381":"assassin act3 complete beneath","3382":"assassin act3 complete blackened","3383":"assassin act3 complete blade","3384":"assassin act3 complete guardian","3385":"assassin act3 complete lamesen","3386":"assassin act3 find beneath","3387":"assassin act3 find blackened","3388":"assassin act3 find drain","3389":"assassin act3 find guardian","3390":"assassin act3 find jade","3391":"assassin act3 find lamesen","3392":"assassin act4 free izual","3393":"assassin act4 kill diablo","3394":"assassin act5 find wilderness","3395":"assassin act5 find nihlathak","3396":"assassin act5 find mountaintop","3397":"assassin act5 find worldstone","3398":"assassin act5 defeat overseer","3399":"assassin act5 rescued wussies","3400":"assassin act5 defeat nihlathak","3401":"assassin act5 defeat baal","3402":"druid cantcarry 1","3403":"druid cantcarry 2","3404":"druid cantuseyet","3405":"druid chat a 1","3406":"druid chat a 2","3407":"druid chat b 1","3408":"druid chat b 2","3409":"druid chat c 1","3410":"druid chat c 2","3411":"druid chat d 1","3412":"druid chat d 2","3413":"druid chat e 1","3414":"druid chat e 2","3415":"druid chat f 1","3416":"druid chat f 2","3417":"druid chat g 1","3418":"druid chat g 2","3419":"druid chat h 1","3420":"druid chat h 2","3421":"druid impossible 1","3422":"druid impossible 2","3423":"druid needkey 1","3424":"druid needkey 2","3425":"druid needmana 1","3426":"druid needmana 2","3427":"druid not in town 1","3428":"druid not in town 2","3429":"druid act1 complete andariel","3430":"druid act1 complete burial","3431":"druid act1 complete den","3432":"druid act1 complete tools","3433":"druid act1 complete tower","3434":"druid act1 find burial","3435":"druid act1 find cairn","3436":"druid act1 find catacombs","3437":"druid act1 find den","3438":"druid act1 find jail","3439":"druid act1 find monastery","3440":"druid act1 find tower","3441":"druid act1 find tree","3442":"druid act1 find tristram","3443":"druid act1 find wilderness","3444":"druid act1 rescue cain","3445":"druid act2 begin tainted","3446":"druid act2 complete radament","3447":"druid act2 complete summoner","3448":"druid act2 complete tainted","3449":"druid act2 complete tightspot","3450":"druid act2 complete tombs","3451":"druid act2 find arcane","3452":"druid act2 find clawviper","3453":"druid act2 find radament","3454":"druid act2 find summoner","3455":"druid act2 find tomb decoy","3456":"druid act2 find tomb true","3457":"druid act2 near tightspot","3458":"druid act2 trigger field","3459":"druid act3 complete beneath","3460":"druid act3 complete blackened","3461":"druid act3 complete blade","3462":"druid act3 complete guardian","3463":"druid act3 complete lamesen","3464":"druid act3 find beneath","3465":"druid act3 find blackened","3466":"druid act3 find drain","3467":"druid act3 find guardian","3468":"druid act3 find jade","3469":"druid act3 find lamesen","3470":"druid act4 free izual","3471":"druid act4 kill diablo","3472":"druid act5 find wilderness","3473":"druid act5 find nihlathak","3474":"druid act5 find mountaintop","3475":"druid act5 find worldstone","3476":"druid act5 defeat overseer","3477":"druid act5 rescued wussies","3478":"druid act5 defeat nihlathak","3479":"druid act5 defeat baal","3480":"akara greeting 1","3481":"akara greeting 2","3482":"akara greeting inactive 1","3483":"akara greeting inactive 2","3484":"akara greeting return","3485":"akara greeting time 1","3486":"akara greeting time 2","3487":"akara greeting time 3","3488":"akara act1 gossip 1","3489":"akara act1 gossip 2","3490":"akara act1 gossip 3","3491":"akara act1 gossip 4","3492":"akara act1 gossip 5","3493":"akara act1 gossip 6","3494":"akara act1 gossip 7","3495":"akara act1 gossip 8","3496":"akara act1 gossip 9","3497":"akara act1 gossip 10","3498":"akara act1 gossip sor","3499":"akara act1 intro","3500":"akara act1 intro sor","3501":"akara act1 q1 after","3502":"akara act1 q1 early","3503":"akara act1 q1 init","3504":"akara act1 q1 success","3505":"akara act1 q2 after","3506":"akara act1 q2 early","3507":"akara act1 q2 success","3508":"akara act1 q3 after","3509":"akara act1 q3 early","3510":"akara act1 q3 success","3511":"akara act1 q4 after scroll","3512":"akara act1 q4 early","3513":"akara act1 q4 early scroll","3514":"akara act1 q4 init","3515":"akara act1 q4 instructions","3516":"akara act1 q4 success","3517":"akara act1 q5 after","3518":"akara act1 q5 early","3519":"akara act1 q5 success","3520":"akara act1 q6 after","3521":"akara act1 q6 early","3522":"akara act1 q6 success","3523":"alkor greeting 1","3524":"alkor greeting 2","3525":"alkor greeting inactive 1","3526":"alkor greeting inactive 2","3527":"alkor greeting return","3528":"alkor greeting time 1","3529":"alkor greeting time 2","3530":"alkor greeting time 3","3531":"alkor act3 gossip 1","3532":"alkor act3 gossip 2","3533":"alkor act3 gossip 3","3534":"alkor act3 gossip 4","3535":"alkor act3 gossip 5","3536":"alkor act3 gossip 6","3537":"alkor act3 gossip 7","3538":"alkor act3 gossip 8","3539":"alkor act3 gossip 9","3540":"alkor act3 gossip 10","3541":"alkor act3 gossip nec","3542":"alkor act3 intro","3543":"alkor act3 intro nec","3544":"alkor act3 q1 after","3545":"alkor act3 q1 early","3546":"alkor act3 q1 init","3547":"alkor act3 q1 success","3548":"alkor act3 q2 after","3549":"alkor act3 q2 early","3550":"alkor act3 q2 success","3551":"alkor act3 q3 after","3552":"alkor act3 q3 early","3553":"alkor act3 q3 success","3554":"alkor act3 q4 after","3555":"alkor act3 q4 early","3556":"alkor act3 q4 init","3557":"alkor act3 q4 success","3558":"alkor act3 q4 success reward","3559":"alkor act3 q5 after","3560":"alkor act3 q5 after va","3561":"alkor act3 q5 early","3562":"alkor act3 q5 early va","3563":"alkor act3 q5 success","3564":"alkor act3 q6 after","3565":"alkor act3 q6 after va","3566":"alkor act3 q6 early","3567":"alkor act3 q6 early va","3568":"alkor act3 q6 success","3569":"angel act4 stone","3570":"angel act4 stone smashed","3571":"asheara greeting 1","3572":"asheara greeting 2","3573":"asheara greeting inactive 1","3574":"asheara greeting inactive 2","3575":"asheara greeting return","3576":"asheara greeting time 1","3577":"asheara greeting time 2","3578":"asheara greeting time 3","3579":"asheara act3 gossip 1","3580":"asheara act3 gossip 2","3581":"asheara act3 gossip 3","3582":"asheara act3 gossip 4","3583":"asheara act3 gossip 5","3584":"asheara act3 gossip 6","3585":"asheara act3 gossip 7","3586":"asheara act3 gossip 8","3587":"asheara act3 gossip ama","3588":"asheara act3 intro","3589":"asheara act3 intro ama","3590":"asheara act3 q1 after","3591":"asheara act3 q1 early","3592":"asheara act3 q1 success","3593":"asheara act3 q2 after","3594":"asheara act3 q2 early","3595":"asheara act3 q2 init","3596":"asheara act3 q2 success","3597":"asheara act3 q3 after","3598":"asheara act3 q3 early","3599":"asheara act3 q3 success","3600":"asheara act3 q4 after","3601":"asheara act3 q4 early","3602":"asheara act3 q4 success","3603":"asheara act3 q5 after","3604":"asheara act3 q5 after va","3605":"asheara act3 q5 early","3606":"asheara act3 q5 early va","3607":"asheara act3 q5 success","3608":"asheara act3 q6 after","3609":"asheara act3 q6 after va","3610":"asheara act3 q6 early","3611":"asheara act3 q6 early va","3612":"asheara act3 q6 success","3613":"atma greeting 1","3614":"atma greeting 2","3615":"atma greeting inactive 1","3616":"atma greeting inactive 2","3617":"atma greeting return","3618":"atma greeting time 1","3619":"atma greeting time 2","3620":"atma greeting time 3","3621":"atma act2 gossip 1","3622":"atma act2 gossip 2","3623":"atma act2 gossip 3","3624":"atma act2 gossip 4","3625":"atma act2 gossip 5","3626":"atma act2 gossip 6","3627":"atma act2 gossip 7","3628":"atma act2 gossip 8","3629":"atma act2 intro","3630":"atma act2 q1 after","3631":"atma act2 q1 early","3632":"atma act2 q1 init","3633":"atma act2 q1 success","3634":"atma act2 q3 after","3635":"atma act2 q3 early","3636":"atma act2 q3 success","3637":"atma act2 q4 after","3638":"atma act2 q4 early","3639":"atma act2 q4 success","3640":"atma act2 q5 early","3641":"atma act2 q5 success","3642":"atma act2 q6 after","3643":"atma act2 q6 success","3644":"cain greeting 1","3645":"cain greeting 2","3646":"cain greeting 3","3647":"cain greeting inactive 1","3648":"cain greeting inactive 2","3649":"cain greeting time 1","3650":"cain greeting time 2","3651":"cain greeting time 3","3652":"cain act1 gossip 1","3653":"cain act1 gossip 2","3654":"cain act1 gossip 3","3655":"cain act1 gossip 4","3656":"cain act1 gossip 5","3657":"cain act1 q3 after","3658":"cain act1 q3 early","3659":"cain act1 q3 success","3660":"cain act1 q4 rescued hero","3661":"cain act1 q4 rescued rogues","3662":"cain act1 q4 tragedy","3663":"cain act1 q4 success","3664":"cain act1 q5 after","3665":"cain act1 q5 early","3666":"cain act1 q5 success","3667":"cain act1 q6 after","3668":"cain act1 q6 early","3669":"cain act1 q6 init","3670":"cain act1 q6 success","3671":"cain act1 help","3672":"cain act2 gossip 1","3673":"cain act2 gossip 2","3674":"cain act2 gossip 3","3675":"cain act2 gossip 4","3676":"cain act2 gossip 5","3677":"cain act2 q1 after","3678":"cain act2 q1 early","3679":"cain act2 q1 success","3680":"cain act2 q2 early cap","3681":"cain act2 q2 early cube","3682":"cain act2 q2 early scroll","3683":"cain act2 q2 early stave","3684":"cain act2 q2 success","3685":"cain act2 q3 after","3686":"cain act2 q3 early","3687":"cain act2 q3 success","3688":"cain act2 q4 after","3689":"cain act2 q4 early","3690":"cain act2 q4 success","3691":"cain act2 q5 early","3692":"cain act2 q5 success","3693":"cain act2 q6 after","3694":"cain act2 q6 success","3695":"cain act3 gossip 1","3696":"cain act3 gossip 2","3697":"cain act3 gossip 3","3698":"cain act3 gossip 4","3699":"cain act3 gossip 5","3700":"cain act3 gossip 6","3701":"cain act3 intro","3702":"cain act3 q1 after","3703":"cain act3 q1 early","3704":"cain act3 q1 success","3705":"cain act3 q2 init","3706":"cain act3 q2 earlybrain","3707":"cain act3 q2 earlyeye","3708":"cain act3 q2 earlyflail","3709":"cain act3 q2 earlyheart","3710":"cain act3 q2 successful","3711":"cain act3 q3 after","3712":"cain act3 q3 early","3713":"cain act3 q3 success","3714":"cain act3 q4 after","3715":"cain act3 q4 early","3716":"cain act3 q4 success","3717":"cain act3 q5 after","3718":"cain act3 q5 after va","3719":"cain act3 q5 early","3720":"cain act3 q5 success","3721":"cain act3 q6 after","3722":"cain act3 q6 after va","3723":"cain act3 q6 early","3724":"cain act3 q6 success","3725":"cain act4 greeting","3726":"cain act4 gossip 1","3727":"cain act4 intro","3728":"cain act4 q1 after","3729":"cain act4 q1 early","3730":"cain act4 q1 success","3731":"cain act4 q2 after","3732":"cain act4 q2 success","3733":"cain act4 q2 successexp","3734":"cain act4 q3 init has stone","3735":"cain act4 q3 init no stone","3736":"cain act4 q3 success","3737":"charsi greeting 1","3738":"charsi greeting 2","3739":"charsi greeting inactive 1","3740":"charsi greeting inactive 2","3741":"charsi greeting inactive 3","3742":"charsi greeting return","3743":"charsi greeting time 1","3744":"charsi greeting time 2","3745":"charsi greeting time 3","3746":"charsi act1 gossip 1","3747":"charsi act1 gossip 2","3748":"charsi act1 gossip 3","3749":"charsi act1 gossip 4","3750":"charsi act1 gossip 5","3751":"charsi act1 gossip 6","3752":"charsi act1 gossip bar","3753":"charsi act1 intro","3754":"charsi act1 intro bar","3755":"charsi act1 q1 after","3756":"charsi act1 q1 early","3757":"charsi act1 q1 success","3758":"charsi act1 q2 after","3759":"charsi act1 q2 early","3760":"charsi act1 q2 success","3761":"charsi act1 q3 after","3762":"charsi act1 q3 early","3763":"charsi act1 q3 init","3764":"charsi act1 q3 success","3765":"charsi act1 q4 after scroll","3766":"charsi act1 q4 early","3767":"charsi act1 q4 instructions","3768":"charsi act1 q4 success","3769":"charsi act1 q4 success scroll","3770":"charsi act1 q5 after","3771":"charsi act1 q5 early","3772":"charsi act1 q5 success","3773":"charsi act1 q6 after","3774":"charsi act1 q6 early","3775":"charsi act1 q6 success","3776":"drognan greeting 1","3777":"drognan greeting 2","3778":"drognan greeting 3","3779":"drognan greeting inactive 1","3780":"drognan greeting inactive 2","3781":"drognan greeting return","3782":"drognan greeting time 1","3783":"drognan greeting time 2","3784":"drognan greeting time 3","3785":"drognan act2 gossip 1","3786":"drognan act2 gossip 2","3787":"drognan act2 gossip 3","3788":"drognan act2 gossip 4","3789":"drognan act2 gossip 5","3790":"drognan act2 gossip 6","3791":"drognan act2 gossip 7","3792":"drognan act2 gossip 8","3793":"drognan act2 gossip 9","3794":"drognan act2 gossip sor","3795":"drognan act2 intro","3796":"drognan act2 intro sor","3797":"drognan act2 q1 after","3798":"drognan act2 q1 early","3799":"drognan act2 q1 success","3800":"drognan act2 q3 after","3801":"drognan act2 q3 early","3802":"drognan act2 q3 success","3803":"drognan act2 q4 after","3804":"drognan act2 q4 early","3805":"drognan act2 q4 init","3806":"drognan act2 q4 success","3807":"drognan act2 q5 early","3808":"drognan act2 q5 success","3809":"drognan act2 q6 after","3810":"drognan act2 q6 success","3811":"elzix greeting 1","3812":"elzix greeting 2","3813":"elzix greeting 3","3814":"elzix greeting inactive 1","3815":"elzix greeting inactive 2","3816":"elzix greeting time 1","3817":"elzix greeting time 2","3818":"elzix greeting time 3","3819":"elzix act2 gossip 1","3820":"elzix act2 gossip 2","3821":"elzix act2 gossip 3","3822":"elzix act2 gossip 4","3823":"elzix act2 gossip 5","3824":"elzix act2 gossip 6","3825":"elzix act2 gossip 7","3826":"elzix act2 gossip 8","3827":"elzix act2 gossip 9","3828":"elzix act2 gossip nec","3829":"elzix act2 intro","3830":"elzix act2 intro nec","3831":"elzix act2 q1 after","3832":"elzix act2 q1 early","3833":"elzix act2 q1 success","3834":"elzix act2 q3 after","3835":"elzix act2 q3 early","3836":"elzix act2 q3 success","3837":"elzix act2 q4 after","3838":"elzix act2 q4 early","3839":"elzix act2 q4 success","3840":"elzix act2 q5 early","3841":"elzix act2 q5 success","3842":"elzix act2 q6 after","3843":"elzix act2 q6 success","3844":"fara greeting 1","3845":"fara greeting 2","3846":"fara greeting 3","3847":"fara greeting inactive 1","3848":"fara greeting inactive 2","3849":"fara greeting return","3850":"fara greeting time 1","3851":"fara greeting time 2","3852":"fara greeting time 3","3853":"fara act2 gossip 1","3854":"fara act2 gossip 2","3855":"fara act2 gossip 3","3856":"fara act2 gossip 4","3857":"fara act2 gossip 5","3858":"fara act2 gossip 6","3859":"fara act2 gossip 7","3860":"fara act2 gossip 8","3861":"fara act2 gossip pal","3862":"fara act2 intro","3863":"fara act2 intro pal","3864":"fara act2 q1 after","3865":"fara act2 q1 early","3866":"fara act2 q1 success","3867":"fara act2 q3 after","3868":"fara act2 q3 early","3869":"fara act2 q3 success","3870":"fara act2 q4 after","3871":"fara act2 q4 early","3872":"fara act2 q4 success","3873":"fara act2 q5 early","3874":"fara act2 q5 success","3875":"fara act2 q6 after","3876":"fara act2 q6 success","3877":"geglash greeting 1","3878":"geglash greeting 2","3879":"geglash greeting 3","3880":"geglash greeting inactive 1","3881":"geglash greeting inactive 2","3882":"geglash greeting return","3883":"geglash greeting time 1","3884":"geglash greeting time 2","3885":"geglash greeting time 3","3886":"geglash act2 gossip 1","3887":"geglash act2 gossip 2","3888":"geglash act2 gossip 3","3889":"geglash act2 gossip 4","3890":"geglash act2 gossip 5","3891":"geglash act2 gossip 6","3892":"geglash act2 gossip 7","3893":"geglash act2 gossip 8","3894":"geglash act2 gossip bar","3895":"geglash act2 intro","3896":"geglash act2 intro bar","3897":"geglash act2 q1 after","3898":"geglash act2 q1 early","3899":"geglash act2 q1 success","3900":"geglash act2 q3 after","3901":"geglash act2 q3 early","3902":"geglash act2 q3 success","3903":"geglash act2 q4 after","3904":"geglash act2 q4 early","3905":"geglash act2 q4 success","3906":"geglash act2 q5 early","3907":"geglash act2 q5 success","3908":"geglash act2 q6 after","3909":"geglash act2 q6 success","3910":"gheed greeting 1","3911":"gheed greeting 2","3912":"gheed greeting 3","3913":"gheed greeting inactive 1","3914":"gheed greeting inactive 2","3915":"gheed greeting inactive 3","3916":"gheed greeting return","3917":"gheed greeting time 1","3918":"gheed greeting time 2","3919":"gheed greeting time 3","3920":"gheed act1 gossip 1","3921":"gheed act1 gossip 2","3922":"gheed act1 gossip 3","3923":"gheed act1 gossip 4","3924":"gheed act1 gossip 5","3925":"gheed act1 gossip 6","3926":"gheed act1 gossip nec","3927":"gheed act1 intro","3928":"gheed act1 intro nec","3929":"gheed act1 q1 after","3930":"gheed act1 q1 early","3931":"gheed act1 q1 success","3932":"gheed act1 q2 after","3933":"gheed act1 q2 early","3934":"gheed act1 q2 success","3935":"gheed act1 q3 after","3936":"gheed act1 q3 early","3937":"gheed act1 q3 success","3938":"gheed act1 q4 after","3939":"gheed act1 q4 early","3940":"gheed act1 q4 early scroll","3941":"gheed act1 q4 success","3942":"gheed act1 q4 success scroll","3943":"gheed act1 q5 after","3944":"gheed act1 q5 early","3945":"gheed act1 q5 success","3946":"gheed act1 q6 after","3947":"gheed act1 q6 early","3948":"gheed act1 q6 success","3949":"greiz greeting 1","3950":"greiz greeting 2","3951":"greiz greeting inactive 1","3952":"greiz greeting inactive 2","3953":"greiz greeting return","3954":"greiz greeting time 1","3955":"greiz greeting time 2","3956":"greiz greeting time 3","3957":"greiz act2 gossip 1","3958":"greiz act2 gossip 2","3959":"greiz act2 gossip 3","3960":"greiz act2 gossip 4","3961":"greiz act2 gossip 5","3962":"greiz act2 gossip 6","3963":"greiz act2 gossip 7","3964":"greiz act2 gossip 8","3965":"greiz act2 gossip 9","3966":"greiz act2 gossip 10","3967":"greiz act2 gossip 11","3968":"greiz act2 gossip 12","3969":"greiz act2 intro","3970":"greiz act2 q1 after","3971":"greiz act2 q1 early","3972":"greiz act2 q1 success","3973":"greiz act2 q3 after","3974":"greiz act2 q3 early","3975":"greiz act2 q3 success","3976":"greiz act2 q4 after","3977":"greiz act2 q4 early","3978":"greiz act2 q4 success","3979":"greiz act2 q5 early","3980":"greiz act2 q5 success","3981":"greiz act2 q6 after","3982":"greiz act2 q6 success","3983":"guard halt","3984":"guard hey hero","3985":"guard stay out of trouble","3986":"guard welcome","3987":"guard you may enter","3988":"guard you may not pass","3989":"halbu greeting 1","3990":"halbu greeting 2","3991":"halbu greeting inactive 1","3992":"hratli greeting 1","3993":"hratli greeting inactive 1","3994":"hratli greeting return","3995":"hratli greeting time 1","3996":"hratli greeting time 2","3997":"hratli greeting time 3","3998":"hratli act3 gossip 1","3999":"hratli act3 gossip 2","4000":"hratli act3 gossip 3","4001":"hratli act3 gossip 4","4002":"hratli act3 gossip 5","4003":"hratli act3 gossip 6","4004":"hratli act3 gossip 7","4005":"hratli act3 gossip 8","4006":"hratli act3 gossip 9","4007":"hratli act3 gossip 10","4008":"hratli act3 gossip sor","4009":"hratli act3 intro","4010":"hratli act3 intro sor","4011":"hratli act3 q1 after","4012":"hratli act3 q1 early","4013":"hratli act3 q1 success","4014":"hratli act3 q2 after","4015":"hratli act3 q2 early","4016":"hratli act3 q2 success","4017":"hratli act3 q3 after","4018":"hratli act3 q3 early","4019":"hratli act3 q3 init","4020":"hratli act3 q3 success","4021":"hratli act3 q4 after","4022":"hratli act3 q4 early","4023":"hratli act3 q4 success","4024":"hratli act3 q5 after","4025":"hratli act3 q5 after va","4026":"hratli act3 q5 early","4027":"hratli act3 q5 early va","4028":"hratli act3 q5 success","4029":"hratli act3 q6 after","4030":"hratli act3 q6 after va","4031":"hratli act3 q6 early","4032":"hratli act3 q6 early va","4033":"hratli act3 q6 success","4034":"ironwolf command 1","4035":"ironwolf command 2","4036":"ironwolf done","4037":"ironwolf immediately","4038":"ironwolf will do 1","4039":"ironwolf will do 2","4040":"ironwolf yes 1","4041":"ironwolf yes 2","4042":"izual greeting","4043":"jamella old greeting 1","4044":"jamella old greeting 2","4045":"jamella old greeting inactive 1","4046":"jamella young greeting 1","4047":"jamella young greeting 2","4048":"jamella young greeting inactive 1","4049":"jerhyn greeting 1","4050":"jerhyn greeting 2","4051":"jerhyn greeting inactive 1","4052":"jerhyn greeting inactive 2","4053":"jerhyn greeting return","4054":"jerhyn greeting time 1","4055":"jerhyn greeting time 2","4056":"jerhyn greeting time 3","4057":"jerhyn act2 gossip 1","4058":"jerhyn act2 gossip 2","4059":"jerhyn act2 gossip 3","4060":"jerhyn act2 gossip 4","4061":"jerhyn act2 gossip 5","4062":"jerhyn act2 gossip 6","4063":"jerhyn act2 gossip 7","4064":"jerhyn act2 intro","4065":"jerhyn act2 intro more","4066":"jerhyn act2 q3 after","4067":"jerhyn act2 q3 early","4068":"jerhyn act2 q3 success","4069":"jerhyn act2 q4 after","4070":"jerhyn act2 q4 early","4071":"jerhyn act2 q4 success","4072":"jerhyn act2 q5 early","4073":"jerhyn act2 q5 success","4074":"jerhyn act2 q6 after","4075":"jerhyn act2 q6 init","4076":"jerhyn act2 q6 success","4077":"kashya greeting 1","4078":"kashya greeting 2","4079":"kashya greeting inactive 1","4080":"kashya greeting inactive 2","4081":"kashya greeting return","4082":"kashya greeting time 1","4083":"kashya greeting time 2","4084":"kashya greeting time 3","4085":"kashya act1 gossip 1","4086":"kashya act1 gossip 2","4087":"kashya act1 gossip 3","4088":"kashya act1 gossip 4","4089":"kashya act1 gossip 5","4090":"kashya act1 gossip 6","4091":"kashya act1 gossip 7","4092":"kashya act1 gossip 8","4093":"kashya act1 gossip 9","4094":"kashya act1 gossip ama","4095":"kashya act1 intro","4096":"kashya act1 intro ama","4097":"kashya act1 q1 after","4098":"kashya act1 q1 early","4099":"kashya act1 q1 success","4100":"kashya act1 q2 after","4101":"kashya act1 q2 early","4102":"kashya act1 q2 init","4103":"kashya act1 q2 success","4104":"kashya act1 q3 after","4105":"kashya act1 q3 early","4106":"kashya act1 q3 success","4107":"kashya act1 q4 after scroll","4108":"kashya act1 q4 early","4109":"kashya act1 q4 early scroll","4110":"kashya act1 q4 success","4111":"kashya act1 q4 success scroll","4112":"kashya act1 q5 after","4113":"kashya act1 q5 early","4114":"kashya act1 q5 success","4115":"kashya act1 q6 after","4116":"kashya act1 q6 early","4117":"kashya act1 q6 success","4118":"lysander greeting 1","4119":"lysander greeting 2","4120":"lysander greeting inactive 1","4121":"lysander greeting inactive 2","4122":"lysander greeting return","4123":"lysander greeting time 1","4124":"lysander greeting time 2","4125":"lysander greeting time 3","4126":"lysander act2 gossip 1","4127":"lysander act2 gossip 2","4128":"lysander act2 gossip 3","4129":"lysander act2 gossip 4","4130":"lysander act2 gossip 5","4131":"lysander act2 gossip 6","4132":"lysander act2 gossip 7","4133":"lysander act2 gossip 8","4134":"lysander act2 gossip 9","4135":"lysander act2 gossip 10","4136":"lysander act2 intro","4137":"lysander act2 q1 after","4138":"lysander act2 q1 early","4139":"lysander act2 q1 success","4140":"lysander act2 q3 after","4141":"lysander act2 q3 early","4142":"lysander act2 q3 success","4143":"lysander act2 q4 after","4144":"lysander act2 q4 early","4145":"lysander act2 q4 success","4146":"lysander act2 q5 early","4147":"lysander act2 q5 success","4148":"lysander act2 q6 after","4149":"lysander act2 q6 success","4150":"meshif greeting 1","4151":"meshif greeting 2","4152":"meshif greeting inactive 1","4153":"meshif greeting inactive 2","4154":"meshif greeting return","4155":"meshif greeting time 1","4156":"meshif greeting time 2","4157":"meshif greeting time 3","4158":"meshif act2 gossip 1","4159":"meshif act2 gossip 2","4160":"meshif act2 gossip 3","4161":"meshif act2 gossip 4","4162":"meshif act2 gossip 5","4163":"meshif act2 gossip 6","4164":"meshif act2 gossip 7","4165":"meshif act2 gossip 8","4166":"meshif act2 gossip 9","4167":"meshif act2 gossip ama","4168":"meshif act2 intro","4169":"meshif act2 intro ama","4170":"meshif act2 q1 after","4171":"meshif act2 q1 early","4172":"meshif act2 q1 success","4173":"meshif act2 q3 after","4174":"meshif act2 q3 early","4175":"meshif act2 q3 success","4176":"meshif act2 q4 after","4177":"meshif act2 q4 early","4178":"meshif act2 q4 success","4179":"meshif act2 q5 early","4180":"meshif act2 q5 success","4181":"meshif act2 q6 after","4182":"meshif act2 q6 success","4183":"meshif act3 gossip 1","4184":"meshif act3 gossip 2","4185":"meshif act3 gossip 3","4186":"meshif act3 gossip 4","4187":"meshif act3 gossip 5","4188":"meshif act3 gossip 6","4189":"meshif act3 gossip 7","4190":"meshif act3 gossip 8","4191":"meshif act3 gossip 9","4192":"meshif act3 gossip bar","4193":"meshif act3 intro","4194":"meshif act3 intro bar","4195":"meshif act3 q1 after","4196":"meshif act3 q1 early","4197":"meshif act3 q1 success","4198":"meshif act3 q2 after","4199":"meshif act3 q2 early","4200":"meshif act3 q2 success","4201":"meshif act3 q3 after","4202":"meshif act3 q3 early","4203":"meshif act3 q3 success","4204":"meshif act3 q4 after","4205":"meshif act3 q4 early","4206":"meshif act3 q5 after","4207":"meshif act3 q5 after va","4208":"meshif act3 q5 early","4209":"meshif act3 q5 early va","4210":"meshif act3 q5 success","4211":"meshif act3 q6 after","4212":"meshif act3 q6 after va","4213":"meshif act3 q6 early","4214":"meshif act3 q6 success","4215":"narrator act1 q5 tome","4216":"narrator act2 q4 journal","4217":"natalya greeting 1","4218":"natalya greeting 2","4219":"natalya greeting inactive 1","4220":"natalya greeting return","4221":"natalya greeting time 1","4222":"natalya greeting time 2","4223":"natalya greeting time 3","4224":"natalya act3 gossip 1","4225":"natalya act3 gossip 2","4226":"natalya act3 gossip 3","4227":"natalya act3 gossip 4","4228":"natalya act3 intro","4229":"natalya act3 q1 after","4230":"natalya act3 q1 early","4231":"natalya act3 q1 success","4232":"natalya act3 q2 after","4233":"natalya act3 q2 early","4234":"natalya act3 q2 success","4235":"natalya act3 q3 after","4236":"natalya act3 q3 early","4237":"natalya act3 q3 success","4238":"natalya act3 q4 after","4239":"natalya act3 q4 early","4240":"natalya act3 q4 success","4241":"natalya act3 q5 after","4242":"natalya act3 q5 after va","4243":"natalya act3 q5 early","4244":"natalya act3 q5 success","4245":"natalya act3 q6 after","4246":"natalya act3 q6 early","4247":"natalya act3 q6 success","4248":"ormus greeting 1","4249":"ormus greeting 2","4250":"ormus greeting inactive 1","4251":"ormus greeting return","4252":"ormus greeting time 1","4253":"ormus greeting time 2","4254":"ormus greeting time 3","4255":"ormus act3 gossip 1","4256":"ormus act3 gossip 2","4257":"ormus act3 gossip 3","4258":"ormus act3 gossip 4","4259":"ormus act3 gossip 5","4260":"ormus act3 gossip 6","4261":"ormus act3 gossip 7","4262":"ormus act3 gossip 8","4263":"ormus act3 gossip 9","4264":"ormus act3 gossip 10","4265":"ormus act3 gossip pal","4266":"ormus act3 intro","4267":"ormus act3 intro pal","4268":"ormus act3 q1 after","4269":"ormus act3 q1 early","4270":"ormus act3 q1 success","4271":"ormus act3 q2 after","4272":"ormus act3 q2 early","4273":"ormus act3 q2 success","4274":"ormus act3 q3 after","4275":"ormus act3 q3 early","4276":"ormus act3 q3 success","4277":"ormus act3 q3 success reward","4278":"ormus act3 q4 after","4279":"ormus act3 q4 early","4280":"ormus act3 q4 success","4281":"ormus act3 q5 after","4282":"ormus act3 q5 early","4283":"ormus act3 q5 init","4284":"ormus act3 q5 success","4285":"ormus act3 q6 after","4286":"ormus act3 q6 early","4287":"ormus act3 q6 early va","4288":"ormus act3 q6 init","4289":"ormus act3 q6 success","4290":"rogue confirm a 1","4291":"rogue confirm a 2","4292":"rogue confirm a 3","4293":"rogue confirm a 4","4294":"rogue confirm b 1","4295":"rogue confirm b 2","4296":"rogue confirm b 3","4297":"rogue confirm b 4","4298":"rogue complete akara","4299":"rogue evil strong","4300":"rogue mortal danger","4301":"rogue turn back","4302":"rogue wilderness ahead","4303":"tyrael greeting 1","4304":"tyrael greeting 2","4305":"tyrael greeting inactive 1","4306":"tyrael greeting time 1","4307":"tyrael greeting time 2","4308":"tyrael greeting time 3","4309":"tyrael act2 intro","4310":"tyrael act4 gossip 1","4311":"tyrael act4 intro","4312":"tyrael act4 q1 after","4313":"tyrael act4 q1 early","4314":"tyrael act4 q1 init","4315":"tyrael act4 q1 success","4316":"tyrael act4 q2 init","4317":"tyrael act4 q2 after","4318":"tyrael act4 q2 success","4319":"tyrael act4 q2 successexp","4320":"warriv greeting inactive 1","4321":"warriv greeting inactive 2","4322":"warriv greeting inactive 3","4323":"warriv greeting return","4324":"warriv greeting time 1","4325":"warriv greeting time 2","4326":"warriv greeting time 3","4327":"warriv act1 gossip 1","4328":"warriv act1 gossip 2","4329":"warriv act1 gossip 3","4330":"warriv act1 gossip 4","4331":"warriv act1 gossip 5","4332":"warriv act1 gossip 6","4333":"warriv act1 gossip 7","4334":"warriv act1 gossip 8","4335":"warriv act1 gossip pal","4336":"warriv act1 intro","4337":"warriv act1 intro pal","4338":"warriv act1 q1 after","4339":"warriv act1 q1 early","4340":"warriv act1 q1 success","4341":"warriv act1 q2 after","4342":"warriv act1 q2 early","4343":"warriv act1 q2 success","4344":"warriv act1 q3 after","4345":"warriv act1 q3 early","4346":"warriv act1 q3 success","4347":"warriv act1 q4 after scroll","4348":"warriv act1 q4 early","4349":"warriv act1 q4 early scroll","4350":"warriv act1 q4 success","4351":"warriv act1 q4 success scroll","4352":"warriv act1 q5 after","4353":"warriv act1 q5 early","4354":"warriv act1 q5 success","4355":"warriv act1 q6 after","4356":"warriv act1 q6 early","4357":"warriv act1 q6 success","4358":"warriv act2 gossip 1","4359":"warriv act2 gossip 2","4360":"warriv act2 gossip 3","4361":"warriv act2 gossip 4","4362":"warriv act2 gossip 5","4363":"warriv act2 gossip 6","4364":"warriv act2 intro","4365":"warriv act2 q1 after","4366":"warriv act2 q1 early","4367":"warriv act2 q1 success","4368":"warriv act2 q3 after","4369":"warriv act2 q3 early","4370":"warriv act2 q3 success","4371":"warriv act2 q4 after","4372":"warriv act2 q4 early","4373":"warriv act2 q4 success","4374":"warriv act2 q5 early","4375":"warriv act2 q5 success","4376":"warriv act2 q6 after","4377":"warriv act2 q6 success","4378":"ancient act5 intro","4379":"ancient act5 reward spiel","4380":"anya greeting 1","4381":"anya greeting 2","4382":"anya greeting inactive 1","4383":"anya greeting inactive 2","4384":"anya greeting inactive 3","4385":"anya greeting return","4386":"anya greeting time 1","4387":"anya greeting time 2","4388":"anya greeting time 3","4389":"anya act5 gossip 1","4390":"anya act5 gossip 2","4391":"anya act5 gossip 3","4392":"anya act5 gossip 4","4393":"anya act5 gossip 5","4394":"anya act5 gossip 6","4395":"anya act5 gossip 7","4396":"anya act5 gossip 8","4397":"anya act5 gossip 9","4398":"anya act5 gossip 10","4399":"anya act5 intro","4400":"anya act5 q1 early","4401":"anya act5 q1 after","4402":"anya act5 q1 success","4403":"anya act5 q2 early","4404":"anya act5 q2 after","4405":"anya act5 q2 success","4406":"anya act5 q3 found","4407":"anya act5 q3 rescue","4408":"anya act5 q3 success","4409":"anya act5 q4 init","4410":"anya act5 q4 early","4411":"anya act5 q4 after","4412":"anya act5 q4 success","4413":"anya act5 q5 early","4414":"anya act5 q5 after","4415":"anya act5 q5 success","4416":"anya act5 q6 early","4417":"anya act5 q6 success","4418":"cain act5 gossip 1","4419":"cain act5 gossip 2","4420":"cain act5 gossip 3","4421":"cain act5 gossip 4","4422":"cain act5 gossip 5","4423":"cain act5 gossip 6","4424":"cain act5 gossip 7","4425":"cain act5 gossip 8","4426":"cain act5 gossip 9","4427":"cain act5 gossip 10","4428":"cain act5 intro","4429":"cain act5 q1 early","4430":"cain act5 q1 after","4431":"cain act5 q1 success","4432":"cain act5 q2 early","4433":"cain act5 q2 after","4434":"cain act5 q2 success","4435":"cain act5 q3 early","4436":"cain act5 q3 after","4437":"cain act5 q3 found","4438":"cain act5 q3 success","4439":"cain act5 q4 early","4440":"cain act5 q4 after","4441":"cain act5 q4 successl","4442":"cain act5 q5 early","4443":"cain act5 q5 after","4444":"cain act5 q5 success","4445":"cain act5 q6 early","4446":"cain act5 q6 success","4447":"larzuk greeting 1","4448":"larzuk greeting 2","4449":"larzuk greeting inactive 1","4450":"larzuk greeting inactive 2","4451":"larzuk greeting inactive 3","4452":"larzuk greeting return","4453":"larzuk greeting time 1","4454":"larzuk greeting time 2","4455":"larzuk greeting time 3","4456":"larzuk act5 gossip 1","4457":"larzuk act5 gossip 2","4458":"larzuk act5 gossip 3","4459":"larzuk act5 gossip 4","4460":"larzuk act5 gossip 5","4461":"larzuk act5 gossip 6","4462":"larzuk act5 gossip 7","4463":"larzuk act5 gossip 8","4464":"larzuk act5 gossip amazon1","4465":"larzuk act5 gossip amazon2","4466":"larzuk act5 intro","4467":"larzuk act5 intro amazon","4468":"larzuk act5 q1 init","4469":"larzuk act5 q1 early","4470":"larzuk act5 q1 after","4471":"larzuk act5 q1 success","4472":"larzuk act5 q2 early","4473":"larzuk act5 q2 after","4474":"larzuk act5 q2 success","4475":"larzuk act5 q3 early","4476":"larzuk act5 q3 after","4477":"larzuk act5 q3 found","4478":"larzuk act5 q3 success","4479":"larzuk act5 q4 early","4480":"larzuk act5 q4 after","4481":"larzuk act5 q4 success","4482":"larzuk act5 q5 early","4483":"larzuk act5 q5 after","4484":"larzuk act5 q5 success","4485":"larzuk act5 q6 early","4486":"larzuk act5 q6 success","4487":"malah greeting 1","4488":"malah greeting 2","4489":"malah greeting inactive 1","4490":"malah greeting inactive 2","4491":"malah greeting inactive 3","4492":"malah greeting return","4493":"malah greeting time 1","4494":"malah greeting time 2","4495":"malah greeting time 3","4496":"malah act5 gossip 1","4497":"malah act5 gossip 2","4498":"malah act5 gossip 3","4499":"malah act5 gossip 4","4500":"malah act5 gossip 5","4501":"malah act5 gossip 6","4502":"malah act5 gossip 7","4503":"malah act5 gossip 8","4504":"malah act5 gossip 9","4505":"malah act5 gossip 10","4506":"malah act5 gossip 11","4507":"malah act5 gossip bar","4508":"malah act5 gossip sor","4509":"malah act5 intro","4510":"malah act5 intro bar","4511":"malah act5 intro sor","4512":"malah act5 q1 after","4513":"malah act5 q1 early","4514":"malah act5 q1 success","4515":"malah act5 q2 after","4516":"malah act5 q2 early","4517":"malah act5 q2 success","4518":"malah act5 q3 after","4519":"malah act5 q3 early","4520":"malah act5 q3 found","4521":"malah act5 q3 init","4522":"malah act5 q3 success","4523":"malah act5 q4 after","4524":"malah act5 q4 early","4525":"malah act5 q4 success","4526":"malah act5 q5 after","4527":"malah act5 q5 early","4528":"malah act5 q5 success","4529":"malah act5 q6 early","4530":"malah act5 q6 success","4531":"nihlathak greeting 1","4532":"nihlathak greeting 2","4533":"nihlathak greeting inactive 1","4534":"nihlathak greeting inactive 2","4535":"nihlathak greeting inactive 3","4536":"nihlathak greeting return","4537":"nihlathak greeting time 1","4538":"nihlathak greeting time 2","4539":"nihlathak greeting time 3","4540":"nihlathak act5 gossip 1","4541":"nihlathak act5 gossip 2","4542":"nihlathak act5 gossip 3","4543":"nihlathak act5 gossip 4","4544":"nihlathak act5 gossip 5","4545":"nihlathak act5 gossip 6","4546":"nihlathak act5 gossip 7","4547":"nihlathak act5 gossip nec","4548":"nihlathak act5 gossip ass","4549":"nihlathak act5 intro","4550":"nihlathak act5 intro ass","4551":"nihlathak act5 intro nec","4552":"nihlathak act5 q1 early","4553":"nihlathak act5 q1 after","4554":"nihlathak act5 q1 success","4555":"nihlathak act5 q2 early","4556":"nihlathak act5 q2 after","4557":"nihlathak act5 q2 success","4558":"nihlathak act5 q3 early","4559":"nihlathak act5 q3 after","4560":"nihlathak hurryup","4561":"qualkehk greeting 1","4562":"qualkehk greeting 2","4563":"qualkehk greeting inactive 1","4564":"qualkehk greeting inactive 2","4565":"qualkehk greeting inactive 3","4566":"qualkehk greeting return","4567":"qualkehk greeting time 1","4568":"qualkehk greeting time 2","4569":"qualkehk greeting time 3","4570":"qualkehk act5 gossip 1","4571":"qualkehk act5 gossip 2","4572":"qualkehk act5 gossip 3","4573":"qualkehk act5 gossip 4","4574":"qualkehk act5 gossip 5","4575":"qualkehk act5 gossip 6","4576":"qualkehk act5 gossip 7","4577":"qualkehk act5 gossip dru","4578":"qualkehk act5 gossip pal","4579":"qualkehk act5 intro","4580":"qualkehk act5 intro dru","4581":"qualkehk act5 intro pal","4582":"qualkehk act5 q1 early","4583":"qualkehk act5 q1 after","4584":"qualkehk act5 q1 success","4585":"qualkehk act5 q2 init","4586":"qualkehk act5 q2 early","4587":"qualkehk act5 q2 after","4588":"qualkehk act5 q2 nthman","4589":"qualkehk act5 q2 success","4590":"qualkehk act5 q3 early","4591":"qualkehk act5 q3 after","4592":"qualkehk act5 q3 found","4593":"qualkehk act5 q3 success","4594":"qualkehk act5 q4 early","4595":"qualkehk act5 q4 after","4596":"qualkehk act5 q4 success","4597":"qualkehk act5 q5 init","4598":"qualkehk act5 q5 early","4599":"qualkehk act5 q5 after","4600":"qualkehk act5 q5 success","4601":"qualkehk act5 q6 early","4602":"qualkehk act5 q6 success","4603":"wussie cheer 1","4604":"wussie cheer 2","4605":"wussie cheer 3","4606":"wussie cheer 4","4607":"wussie help me","4608":"wussie help me2","4609":"wussie let us out 2","4610":"wussie over here","4611":"tyrael act5 q6 success","4612":"hireable fem cant use that ever","4613":"hireable fem cant use that yet","4614":"hireable female i will use that","4615":"hireable female thank you","4616":"hire male cant use that ever 1","4617":"hire male cant use that ever 2","4618":"hire male cant use that ever 3","4619":"hire male cant use that yet 1","4620":"hire male cant use that yet 2","4621":"hire male cant use that yet 3","4622":"hireable male i will use that 1","4623":"hireable male i will use that 2","4624":"hireable male i will use that 3","4625":"hireable male thanks 1","4626":"hireable male thanks 2","4627":"hireable male thanks 3","4628":"hireable male thanks 4","4629":"monster andariel taunt 1","4630":"monster andariel taunt 2","4631":"monster baal taunt 1","4632":"monster baal taunt 2","4633":"monster baal taunt 3","4634":"monster bloodraven taunt 1","4635":"monster bloodraven taunt 2","4636":"monster countess taunt 1","4637":"monster countess taunt 2","4638":"monster diablo taunt 1","4639":"monster diablo taunt 2","4640":"monster diablo taunt ex","4641":"monster duriel taunt 1","4642":"monster duriel taunt 2","4643":"monster izual taunt 1","4644":"monster izual taunt 2","4645":"monster mephisto taunt 1","4646":"monster mephisto taunt 2","4647":"monster radament taunt 1","4648":"monster radament taunt 2","4649":"monster smith taunt 1","4650":"monster smith taunt 2","4651":"monster summoner taunt 1","4652":"monster summoner taunt 2","4653":"monster nihlathak taunt 1","4654":"monster nihlathak taunt 2","4655":"monster nihlathak taunt 3","4656":"monster nihlathak taunt 4","4657":"music caves","4658":"music crypt","4659":"music desert","4660":"music diablo","4661":"music harem","4662":"music jungle","4663":"music kurast","4664":"music kurast sewer","4665":"music lair","4666":"music mesa","4667":"music monastery","4668":"music options","4669":"music sanctuary","4670":"music sewer","4671":"music spider","4672":"music tombs","4673":"music town 1","4674":"music town 2","4675":"music town 3","4676":"music town 4","4677":"music tristram","4678":"music valley","4679":"music wilderness","4680":"music xbaal","4681":"music xicecaves","4682":"music xsiege","4683":"music xtemple","4684":"music xtown","4685":"music quest andariel","4686":"music quest bloodraven","4687":"music quest compelling","4688":"music quest den","4689":"music quest forge","4690":"music quest horadric","4691":"music quest izual","4692":"music quest mephisto","4693":"music quest radament","4694":"music quest tainted","4695":"music quest diablo","4696":"music quest baal","4697":"music quest nihlathak","4698":"music quest shenk","4699":"fallen rakanishu","4700":"butcher freshmeat","4701":"leoric taunt","4702":"leoric death","4703":"leoric swing","4704":"zhar intro1","4705":"zhar intro2","4706":"zhar intro3","4707":"zhar book","4708":"zhar taunt","4709":"zhar death","4710":"zhar attack1","4711":"zhar cast1","4712":"zhar gethit1","4713":"parry","4714":"tink01","4715":"tink02","4716":"tink03","4717":"tink04","4718":"tink05","4719":"tink06","4720":"tink07","4721":"tink08","4722":"tink09","4723":"tink10","4724":"tink11","4725":"tink12","4726":"tink13","4727":"tink14","4728":"tink15","4729":"tink16","4730":"nakrul attack 1","4731":"nakrul attack 2","4732":"nakrul death 1","4733":"nakrul death 2","4734":"nakrul taunt","4783":"d1 acidbeast attack 1","4784":"d1 acidbeast attack 2","4785":"d1 acidbeast attack 3","4786":"d1 acidbeast attack 4","4787":"d1 acidbeast attack 5","4788":"d1 acidbeast attack 6","4789":"d1 acidbeast hit 1","4790":"d1 acidbeast hit 2","4791":"d1 acidbeast hit 3","4792":"d1 acidbeast hit 4","4793":"d1 acidbeast hit 5","4794":"d1 acidbeast hit 6","4795":"d1 acidbeast death 1","4796":"d1 acidbeast death 2","4797":"d1 acidbeast death 3","4798":"d1 acidbeast death 4","4799":"d1 acidbeast death 5","5028":"d1r j6 attack 1","5029":"d1r j6 attack 2","5030":"d1r j6 hit 1","5031":"d1r j6 hit 2","5032":"d1r j6 death 1","5033":"d1r j6 death 2","5034":"d1r j6 special 1","5035":"d1r j6 special 2"},"soundCount":5036,"poeSounds":[4714,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,4725,4726,4727,4728,4729],"silentSounds":[33,76,186,332,333,334,340,424,425,459,460,462,467,495,548,592,596,609,610,611,612,645,646,647,648,649,650,651,652,653,654,658,686,710,715,748,749,750,751,752,753,785,820,831,832,844,845,846,856,861,862,863,864,865,875,912,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,1008,1009,1010,1011,1012,1018,1019,1020,1021,1188,1189,1240,1241,1242,1246,1247,1248,1249,1250,1251,1426,1427,1514,1515,1525,1673,1674,1675,1676,1677,1754,1755,1756,1757,1758,1805,1888,1889,1894,1895,1896,1897,1898,1918,1927,1937,1942,1947,2145,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2311,2336,2337,2338,2339,2401,2402,2684,2685,2686,2687,2696,2697,2702,2703,2885,2901,2909,4046,4047,4048,4642],"looks":{"sample":{"UNI_DCLONE_RATHMA":"Boneweave","FACET":"Jewel","FACET_NAME":"Jewel","UNI_HIGH_VALUE":"Ring","UNI_MEDIUM_VALUE":"Grand Charm","UNI_MINIMAL_VALUE":"Ceremonial Javelin","UNI_MINIMAL_GRAIL":"Ceremonial Javelin","UNI_LLD":"War Hat","UNI_NORMAL":"Light Plate","SET_HIGH_VALUE":"Corona","SET_MEDIUM_VALUE":"Hunter's Guise","SET_MEDIUM_GRAIL":"Hunter's Guise","SET_LLD":"Heavy Gloves","SET":"Ring","RARE_HIGH_VALUE":"Diadem","RARE_JEWEL_NAME":"Jewel","RARE_MEDIUM_VALUE":"War Belt","RARE_ETH_CRAFT":"Spiculum","MAGIC_ETH_CRAFT":"Tower Shield","LOWEST_RUNE_LOW_QTY":"El Rune","LOWEST_RUNE_HIGH_QTY":"El Rune","LOW_RUNE_LOW_QTY":"Ral Rune","LOW_RUNE_HIGH_QTY":"Ral Rune","MID_RUNE_LOW_QTY":"Lum Rune","MID_RUNE_HIGH_QTY":"Lum Rune","LEM_RUNE_LOW_QTY":"Lem Rune","PUL_RUNE_LOW_QTY":"Pul Rune","LEM_PUL_RUNE_HIGH_QTY":"Pul Rune","UM_RUNE":"Um Rune","MAL_RUNE":"Mal Rune","IST_GUL_RUNE":"Ist Rune","VEX_OHM_LO_RUNE":"Vex Rune","SUR_BER_JAH_CHAM_ZOD_BIG_GG":"Ber Rune","WORLDSTONE_LOW_QTY":"Worldstone Shard","WORLDSTONE_HIGH_QTY":"Worldstone Shards x 12","CATALYST_SHARD":"Catalyst Shard","PUZZLEPIECE":"Puzzlepiece","PUZZLEBOX":"Larzuk's Puzzlebox","DEMONIC_CUBE":"Demonic Cube","SET_NORMAL":"Sash","UNI_GRAIL":"Light Plate","SET_GRAIL":"Sash","MAGIC_RING":"Ring","MAGIC_CLASS":"Swirling Crystal","MAGIC_CHARMS":"Grand Charm","MAGIC_CHARMS_DIM":"Small Charm","MAGIC_LARGE_CHARM_90":"Large Charm","MAGIC_LARGE_CHARM":"Large Charm"},"nameColor":[["UNI_","GOLD"],["FACET","GOLD"],["SET","GREEN"],["RARE_","YELLOW"],["MAGIC_","BLUE"]]},"catalog":{"baseFields":["code","name","groups","cat","qlvl","mlvl","w","h","maxsock","sockets","flags","autoprefix","gem","rune","maptier","reqstr","reqdex","lvlreq","minac","maxac","block","dmg","speed","range","up","dur","invfile","invtrans","cost","types","cls","hand","throw"],"flags":{"eth":1,"staffmod":2,"quest":4,"map":8,"stack":16,"spawnable":32,"nodur":64,"normal":128,"magic":256,"norare":512,"uonly":1024},"cats":["Jewels","Rings","Amulets","Charms","Circlets","Amazon Weapons","Assassin Claws","Barbarian Helms","Sorceress Orbs","Druid Pelts","Necromancer Shields","Paladin Shields","Paladin Weapons","Armors","Belts","Boots","Gloves","Helms","Shields","Bows and Crossbows","Daggers","Axes","Throwing Weapons","Javelins","Maces","Polearms","Spears","Scepters","Staves","Swords","Wands","Quivers","Other"],"bases":[["0sc","Scroll of Knowledge","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrsc",0,100,"scro,misc",-1,1,0],["2ax","Double Axe","1H AXE NORM WEAPON",21,13,0,2,3,[4,5,5],5,33,308,0,0,-1,43,0,0,0,0,0,[5,13,0,0,0,0],10,2,"92a",48,"inv2ax",2,873,"axe,1han,mgen,weap,mele,gen",-1,1,0],["2hs","Two-Handed Sword","2H NORM SWORD WEAPON",29,10,0,1,4,[3,3,3],3,33,308,0,0,-1,35,27,0,0,0,0,[2,9,8,17,0,0],0,3,"92h",88,"inv2hs",2,644,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["6bs","Shillelagh","2H ELT STAFF WEAPON",28,83,1,1,4,[4,4,4],4,35,314,0,0,-1,52,27,62,0,0,0,[0,0,81,135,0,0],0,3,"",120,"invbst",8,7986,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["6cb","Great Bow","2H BOW ELT WEAPON",19,68,0,2,3,[3,4,4],4,96,0,0,0,-1,121,107,51,0,0,0,[0,0,17,76,0,0],-10,0,"",36,"invcbw",8,17743,"bow,miss,rng,weap",-1,2,0],["6cs","Elder Staff","2H ELT STAFF WEAPON",28,74,1,1,4,[4,4,4],4,35,314,0,0,-1,44,37,55,0,0,0,[0,0,100,116,0,0],0,3,"",105,"invcst",8,9048,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["6hb","Blade Bow","2H BOW ELT WEAPON",19,60,0,2,3,[3,4,4],4,96,0,0,0,-1,76,119,45,0,0,0,[0,0,30,60,0,0],-10,0,"",32,"invhbw",8,21350,"bow,miss,rng,weap",-1,2,0],["6hx","Colossus Crossbow","2H ELT WEAPON XBOW",19,75,0,2,4,[3,4,6],6,96,0,0,0,-1,163,77,56,0,0,0,[0,0,47,125,0,0],10,0,"",50,"invhxb",8,26065,"xbow,miss,rng,weap",-1,2,0],["6l7","Crusader Bow","2H BOW ELT WEAPON",19,77,0,2,4,[3,4,6],6,96,0,0,0,-1,97,121,57,0,0,0,[0,0,23,91,0,0],10,0,"",44,"invlbb",8,18105,"bow,miss,rng,weap",-1,2,0],["6lb","Shadow Bow","2H BOW ELT WEAPON",19,63,0,2,4,[3,4,6],6,96,0,0,0,-1,52,188,47,0,0,0,[0,0,22,86,0,0],0,0,"",28,"invlbw",8,25610,"bow,miss,rng,weap",-1,2,0],["6ls","Stalagmite","2H ELT STAFF WEAPON",28,66,1,1,4,[4,4,4],4,35,314,0,0,-1,63,35,49,0,0,0,[0,0,94,134,0,0],10,3,"",90,"invlst",8,5367,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["6lw","Hydra Bow","2H BOW ELT WEAPON",19,85,0,2,4,[3,4,6],6,96,0,0,0,-1,134,167,63,0,0,0,[0,0,14,100,0,0],10,0,"",55,"invlwb",8,19375,"bow,miss,rng,weap",-1,2,0],["6lx","Pellet Bow","2H ELT WEAPON XBOW",19,57,0,2,3,[3,4,4],4,96,0,0,0,-1,83,155,42,0,0,0,[0,0,40,99,0,0],-10,0,"",30,"invlxb",8,19512,"xbow,miss,rng,weap",-1,2,0],["6mx","Gorgon Crossbow","2H ELT WEAPON XBOW",19,67,0,2,3,[3,4,4],4,96,0,0,0,-1,117,105,50,0,0,0,[0,0,39,120,0,0],0,0,"",40,"invmxb",8,22305,"xbow,miss,rng,weap",-1,2,0],["6rx","Demon Crossbow","2H ELT WEAPON XBOW",19,84,0,2,3,[3,4,5],5,96,0,0,0,-1,141,98,63,0,0,0,[0,0,43,66,0,0],-60,0,"",40,"invrxb",8,25851,"xbow,miss,rng,weap",-1,2,0],["6s7","Diamond Bow","2H BOW ELT WEAPON",19,72,0,2,3,[3,4,5],5,96,0,0,0,-1,89,132,54,0,0,0,[0,0,48,58,0,0],0,0,"",40,"invsbb",8,24605,"bow,miss,rng,weap",-1,2,0],["6sb","Spider Bow","2H BOW ELT WEAPON",19,55,0,2,3,[3,4,4],4,96,0,0,0,-1,64,143,41,0,0,0,[0,0,34,73,0,0],5,0,"",20,"invsbw",8,21091,"bow,miss,rng,weap",-1,2,0],["6ss","Walking Stick","2H ELT STAFF WEAPON",28,58,1,1,3,[3,3,3],3,35,314,0,0,-1,25,0,43,0,0,0,[0,0,86,106,0,0],-10,2,"",80,"invsst",8,8154,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["6sw","Ward Bow","2H BOW ELT WEAPON",19,80,0,2,3,[3,4,5],5,96,0,0,0,-1,72,146,60,0,0,0,[0,0,29,77,0,0],0,0,"",48,"invswb",8,15042,"bow,miss,rng,weap",-1,2,0],["6ws","Archon Staff","2H ELT STAFF WEAPON",28,85,1,2,4,[5,6,6],6,35,314,0,0,-1,34,0,66,0,0,0,[0,0,104,124,0,0],10,3,"",78,"invwst",8,10001,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["72a","Ettin Axe","1H AXE ELT WEAPON",21,70,0,2,3,[4,5,5],5,33,308,0,0,-1,145,45,52,0,0,0,[41,83,0,0,0,0],10,2,"",72,"inv2ax",2,13496,"axe,1han,mgen,weap,mele,gen",-1,1,0],["72h","Legend Sword","2H ELT SWORD WEAPON",29,59,0,1,4,[3,3,3],3,33,308,0,0,-1,175,100,44,0,0,0,[28,70,63,118,0,0],-15,3,"",88,"inv2hs",2,23789,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7ar","Suwayyah","1H CLASS ELT SIN WEAPON",6,59,0,1,3,[2,3,3],3,35,308,0,0,-1,99,99,44,0,0,0,[54,71,0,0,0,0],0,2,"",96,"invktr",2,16205,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7ax","Small Crescent","1H AXE ELT WEAPON",21,61,0,2,3,[4,4,4],4,33,308,0,0,-1,115,83,45,0,0,0,[47,75,0,0,0,0],10,2,"",72,"invaxe",2,15781,"axe,1han,mgen,weap,mele,gen",-1,1,0],["7b7","Champion Sword","2H ELT SWORD WEAPON",29,77,0,1,4,[3,4,4],4,33,308,0,0,-1,163,103,57,0,0,0,[30,68,89,104,0,0],-10,3,"",80,"invbsw",2,19939,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7b8","Winged Axe","1H AXE ELT THROWING WEAPON",22,80,0,2,3,[2,3,3],3,49,308,0,0,-1,96,122,60,0,0,0,[11,56,0,0,7,60],-10,1,"",32,"invbal",2,20840,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["7ba","Silver-edged Axe","2H AXE ELT WEAPON",21,65,0,2,3,[4,5,5],5,33,308,0,0,-1,166,65,48,0,0,0,[0,0,78,138,0,0],0,3,"",105,"invbrx",2,18956,"axe,2han,mgen,weap,mele,gen",-1,2,0],["7bk","Winged Knife","1H DAGGER ELT THROWING WEAPON",22,77,0,1,2,[2,2,2],2,49,327,0,0,-1,45,142,57,0,0,0,[27,35,0,0,23,39],-20,1,"",40,"invbkf",2,20010,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["7bl","Legend Spike","1H DAGGER ELT WEAPON",20,85,0,1,3,[2,2,2],2,35,309,0,0,-1,65,67,66,0,0,0,[36,64,0,0,0,0],-10,1,"",94,"invbld",2,16076,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["7br","Mancatcher","2H ELT SPEAR WEAPON",26,74,0,2,4,[3,4,5],5,33,308,0,0,-1,132,134,55,0,0,0,[0,0,52,115,0,0],-20,4,"",84,"invbrn",8,14658,"spea,2han,mele,pas,weap",-1,2,0],["7bs","Conquest Sword","1H ELT SWORD WEAPON",29,78,0,2,3,[3,4,4],4,33,308,0,0,-1,142,112,58,0,0,0,[46,66,0,0,0,0],0,2,"",84,"invbsd",2,19044,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7bt","Decapitator","2H AXE ELT WEAPON",21,73,0,2,3,[4,5,5],5,33,308,0,0,-1,189,33,54,0,0,0,[0,0,61,171,0,0],10,3,"",100,"invbtx",2,16377,"axe,2han,mgen,weap,mele,gen",-1,2,0],["7bw","Lich Wand","1H ELT WAND WEAPON",30,75,0,1,2,[2,2,2],2,35,0,0,0,-1,25,0,56,0,0,0,[10,31,0,0,0,0],-20,0,"",34,"invbwn",2,9208,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["7cl","Truncheon","1H CLUB ELT MACE WEAPON",24,52,0,1,3,[3,3,3],3,35,308,0,0,-1,88,43,39,0,0,0,[44,54,0,0,0,0],-10,2,"",110,"invclb",2,1488,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["7cm","Highland Blade","2H ELT SWORD WEAPON",29,66,0,1,4,[3,4,4],4,33,308,0,0,-1,171,104,49,0,0,0,[28,78,84,120,0,0],-5,3,"",100,"invclm",2,14391,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7cr","Phase Blade","1H ELT SWORD WEAPON",29,73,0,2,3,[3,4,6],6,96,308,0,0,-1,25,136,54,0,0,0,[39,44,0,0,0,0],-30,2,"",0,"invcrs",8,25680,"swor,crys,mgen,1han,mele,gen,weap",-1,1,0],["7cr2","Phase Blade","CLASS DIN ELT SWORD WEAPON",12,73,0,2,4,[3,4,6],6,64,308,0,0,-1,25,136,54,0,0,0,[0,0,87,111,0,0],-30,2,"",0,"invcrs2h",8,25680,"2hcs,2han,2hsw,pala,weap,swor,clas,mgen,mele,gen",3,2,0],["7cs","Battle Cestus","1H CLASS ELT SIN WEAPON",6,73,0,1,3,[2,3,3],3,35,308,0,0,-1,110,110,54,0,0,0,[45,53,0,0,0,0],-10,2,"",144,"invaxf",2,15537,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7dg","Bone Knife","1H DAGGER ELT WEAPON",20,58,0,1,2,[2,2,2],2,35,309,0,0,-1,38,75,43,0,0,0,[28,56,0,0,0,0],-20,1,"",72,"invdgr",2,12429,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["7di","Mithril Point","1H DAGGER ELT WEAPON",20,70,0,1,2,[2,2,2],2,35,309,0,0,-1,55,98,52,0,0,0,[43,61,0,0,0,0],0,1,"",110,"invdir",2,17988,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["7fb","Colossus Sword","2H ELT SWORD WEAPON",29,80,0,2,4,[3,4,5],5,33,308,0,0,-1,182,95,60,0,0,0,[33,88,76,151,0,0],10,3,"",100,"invflb",2,24800,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7fc","Hydra Edge","1H ELT SWORD WEAPON",29,69,0,1,3,[3,3,3],3,33,308,0,0,-1,142,105,51,0,0,0,[35,85,0,0,0,0],10,2,"",84,"invflc",2,18479,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7fl","Scourge","1H ELT MACE TMACE WEAPON",24,76,0,2,3,[3,4,5],5,33,308,0,0,-1,125,77,57,0,0,0,[14,100,0,0,0,0],-10,2,"",130,"invfla",2,19532,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["7ga","Champion Axe","2H AXE ELT WEAPON",21,82,0,2,4,[4,5,6],6,33,308,0,0,-1,167,59,61,0,0,0,[0,0,74,118,0,0],-10,4,"",120,"invgax",2,19245,"axe,2han,mgen,weap,mele,gen",-1,2,0],["7gd","Colossus Blade","2H ELT SWORD WEAPON",29,85,0,2,4,[3,4,6],6,33,308,0,0,-1,189,110,63,0,0,0,[31,81,73,144,0,0],5,3,"",100,"invgsd",2,22259,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7gi","Glorious Axe","2H AXE ELT WEAPON",21,85,0,2,3,[4,5,6],6,33,308,0,0,-1,164,55,66,0,0,0,[0,0,75,155,0,0],10,3,"",120,"invgix",2,18431,"axe,2han,mgen,weap,mele,gen",-1,2,0],["7gl","Ghost Glaive","1H ELT JAV THROWING WEAPON",23,79,0,1,4,[2,3,3],3,49,308,0,0,-1,89,137,59,0,0,0,[19,60,0,0,30,78],20,3,"",32,"invglv",2,20330,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["7gm","Thunder Maul","2H ELT HAMMER MACE WEAPON",24,85,0,2,3,[3,4,6],6,33,308,0,0,-1,253,0,65,0,0,0,[0,0,41,225,0,0],20,3,"",120,"invgma",2,17821,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["7gs","Balrog Blade","2H ELT SWORD WEAPON",29,71,0,1,4,[3,4,4],4,33,308,0,0,-1,185,87,53,0,0,0,[19,94,69,149,0,0],0,3,"",100,"invgis",2,16331,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["7gw","Unearthed Wand","1H ELT WAND WEAPON",30,86,0,1,2,[2,2,2],2,35,0,0,0,-1,25,0,64,0,0,0,[22,28,0,0,0,0],0,0,"",36,"invgwn",2,7687,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["7h7","Great Poleaxe","2H ELT POLEARM WEAPON",25,84,0,2,4,[3,4,6],6,33,308,0,0,-1,179,99,63,0,0,0,[0,0,58,159,0,0],0,4,"",110,"invhal",2,21554,"pole,2han,mele,pas,weap",-1,2,0],["7ha","Tomahawk","1H AXE ELT WEAPON",21,54,0,1,3,[3,3,3],3,33,308,0,0,-1,125,67,40,0,0,0,[44,75,0,0,0,0],0,2,"",84,"invhax",2,14033,"axe,1han,mgen,weap,mele,gen",-1,1,0],["7ja","Hyperion Javelin","1H ELT JAV THROWING WEAPON",23,54,0,1,3,[2,2,2],2,49,308,0,0,-1,98,123,40,0,0,0,[21,57,0,0,28,55],-10,3,"",20,"invjav",8,13620,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["7kr","Fanged Knife","1H DAGGER ELT WEAPON",20,83,0,1,3,[2,3,3],3,35,305,0,0,-1,42,86,62,0,0,0,[19,65,0,0,0,0],-20,1,"",72,"invkrs",2,13729,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["7la","Feral Axe","2H AXE ELT WEAPON",21,57,0,2,3,[4,5,5],5,33,308,0,0,-1,196,0,42,0,0,0,[0,0,31,154,0,0],-15,3,"",90,"invlax",2,17430,"axe,2han,mgen,weap,mele,gen",-1,2,0],["7ls","Cryptic Sword","1H ELT SWORD WEAPON",29,82,0,2,3,[3,4,5],5,33,308,0,0,-1,99,109,61,0,0,0,[6,96,0,0,0,0],-10,2,"",88,"invlsd",2,14306,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7lw","Feral Claws","1H CLASS ELT SIN WEAPON",6,78,0,1,3,[2,3,3],3,35,308,0,0,-1,113,113,58,0,0,0,[30,73,0,0,0,0],-20,2,"",104,"invclw",2,16035,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7m7","Ogre Maul","2H ELT HAMMER MACE WEAPON",24,69,0,2,4,[3,4,6],6,33,308,0,0,-1,225,0,51,0,0,0,[0,0,96,132,0,0],10,4,"",120,"invmau",2,12156,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["7ma","Reinforced Mace","1H ELT MACE TMACE WEAPON",24,63,0,1,3,[3,3,3],3,33,308,0,0,-1,145,46,47,0,0,0,[56,66,0,0,0,0],0,2,"",120,"invmac",2,14765,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["7mp","War Spike","1H AXE ELT WEAPON",21,79,0,2,3,[4,5,6],6,33,308,0,0,-1,133,54,59,0,0,0,[38,60,0,0,0,0],-10,2,"",78,"invmpi",2,16108,"axe,1han,mgen,weap,mele,gen",-1,1,0],["7mt","Devil Star","1H ELT MACE TMACE WEAPON",24,70,0,1,3,[3,3,3],3,33,308,0,0,-1,153,44,52,0,0,0,[56,69,0,0,0,0],10,2,"",144,"invmst",2,15674,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["7o7","Ogre Axe","2H ELT POLEARM WEAPON",25,60,0,2,4,[3,4,4],4,33,308,0,0,-1,195,75,45,0,0,0,[0,0,35,181,0,0],0,4,"",100,"invbar",2,9871,"pole,2han,mele,pas,weap",-1,2,0],["7p7","War Pike","2H ELT SPEAR WEAPON",26,85,0,2,4,[3,4,6],6,33,308,0,0,-1,165,106,66,0,0,0,[0,0,41,223,0,0],20,4,"",75,"invpik",8,16070,"spea,2han,mele,pas,weap",-1,2,0],["7pa","Cryptic Axe","2H ELT POLEARM WEAPON",25,79,0,2,4,[3,4,5],5,33,308,0,0,-1,165,103,59,0,0,0,[0,0,41,188,0,0],10,4,"",130,"invpax",2,16509,"pole,2han,mele,pas,weap",-1,2,0],["7pi","Stygian Pilum","1H ELT JAV THROWING WEAPON",23,62,0,1,3,[2,2,2],2,49,308,0,0,-1,118,112,46,0,0,0,[14,64,0,0,21,75],0,3,"",24,"invpil",8,15700,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["7qr","Scissors Suwayyah","1H CLASS ELT SIN WEAPON",6,85,0,1,3,[2,3,3],3,35,308,0,0,-1,118,118,64,0,0,0,[55,70,0,0,0,0],0,2,"",136,"invskr",2,18002,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7qs","Seraph Rod","1H ELT SCEPTER WEAPON",27,76,0,1,3,[3,3,3],3,35,308,0,0,-1,108,69,57,0,0,0,[56,68,0,0,0,0],10,2,"",120,"invgsc",2,23501,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["7s7","Balrog Spear","1H ELT JAV THROWING WEAPON",23,71,0,1,3,[2,2,2],2,49,308,0,0,-1,127,95,53,0,0,0,[33,63,0,0,40,62],10,3,"",28,"invssp",8,18140,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["7s8","Thresher","2H ELT POLEARM WEAPON",25,71,0,2,4,[3,4,5],5,33,308,0,0,-1,152,118,53,0,0,0,[0,0,15,176,0,0],-10,4,"",130,"invscy",2,11086,"sc9,2han,pole,weap,mele,pas",-1,2,0],["7sb","Elegant Blade","1H ELT SWORD WEAPON",29,63,0,1,3,[3,3,3],3,33,308,0,0,-1,109,122,47,0,0,0,[41,56,0,0,0,0],-10,2,"",84,"invsbr",2,22785,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7sc","Mighty Scepter","1H ELT SCEPTER WEAPON",27,62,0,1,3,[3,3,3],3,35,308,0,0,-1,125,65,46,0,0,0,[50,65,0,0,0,0],0,2,"",100,"invscp",2,20199,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["7sm","Ataghan","1H ELT SWORD WEAPON",29,61,0,1,3,[3,3,3],3,33,308,0,0,-1,138,95,45,0,0,0,[33,58,0,0,0,0],-20,2,"",64,"invscm",2,16103,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7sp","Tyrant Club","1H CLUB ELT MACE WEAPON",24,57,0,1,3,[3,3,3],3,35,308,0,0,-1,133,0,42,0,0,0,[43,75,0,0,0,0],0,2,"",130,"invspc",2,6793,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["7sr","Hyperion Spear","2H ELT SPEAR WEAPON",26,58,0,2,4,[3,4,6],6,33,308,0,0,-1,155,120,43,0,0,0,[0,0,44,149,0,0],-10,4,"",90,"invspr",8,15900,"spea,2han,mele,pas,weap",-1,2,0],["7ss","Falcata","1H ELT SWORD WEAPON",29,56,0,1,3,[3,3,3],3,33,308,0,0,-1,150,88,42,0,0,0,[39,74,0,0,0,0],0,2,"",68,"invssd",2,15680,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7st","Ghost Spear","2H ELT SPEAR WEAPON",26,83,0,2,4,[3,4,6],6,33,308,0,0,-1,122,163,62,0,0,0,[0,0,23,194,0,0],0,4,"",75,"invspt",8,17248,"spea,2han,mele,pas,weap",-1,2,0],["7ta","Flying Axe","1H AXE ELT THROWING WEAPON",22,56,0,1,2,[2,2,2],2,49,308,0,0,-1,88,108,42,0,0,0,[17,65,0,0,15,66],10,1,"",30,"invtax",2,14450,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["7tk","Flying Knife","1H DAGGER ELT THROWING WEAPON",22,64,0,1,2,[2,2,2],2,49,327,0,0,-1,48,141,48,0,0,0,[23,54,0,0,23,54],0,1,"",12,"invtkn",2,16070,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["7tr","Stygian Pike","2H ELT SPEAR WEAPON",26,66,0,2,4,[3,4,4],4,33,308,0,0,-1,168,97,49,0,0,0,[0,0,36,180,0,0],0,4,"",105,"invtri",8,17347,"spea,2han,mele,pas,weap",-1,2,0],["7ts","Winged Harpoon","1H ELT JAV THROWING WEAPON",23,85,0,1,4,[2,3,3],3,49,308,0,0,-1,76,145,65,0,0,0,[27,35,0,0,11,77],-10,3,"",36,"invtsp",2,20620,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["7tw","Runic Talons","1H CLASS ELT SIN WEAPON",6,81,0,1,3,[2,3,3],3,35,308,0,0,-1,115,115,60,0,0,0,[33,60,0,0,0,0],-30,2,"",138,"invclw",2,17396,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7vo","Colossus Voulge","2H ELT POLEARM WEAPON",25,64,0,2,4,[3,4,4],4,33,308,0,0,-1,210,55,48,0,0,0,[0,0,21,206,0,0],10,4,"",100,"invvou",2,12822,"pole,2han,mele,pas,weap",-1,2,0],["7wa","Berserker Axe","1H AXE ELT WEAPON",21,85,0,2,3,[4,5,6],6,33,308,0,0,-1,138,59,64,0,0,0,[30,89,0,0,0,0],0,2,"",78,"invwax",2,15957,"axe,1han,mgen,weap,mele,gen",-1,1,0],["7wb","Wrist Sword","1H CLASS ELT SIN WEAPON",6,62,0,1,3,[2,3,3],3,35,308,0,0,-1,105,105,46,0,0,0,[46,63,0,0,0,0],-10,2,"",112,"invktr",2,16996,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7wc","Giant Thresher","2H ELT POLEARM WEAPON",25,85,0,2,4,[3,4,6],6,33,308,0,0,-1,188,140,66,0,0,0,[0,0,50,142,0,0],-10,4,"",110,"invwsc",2,17692,"sc9,2han,pole,weap,mele,pas",-1,2,0],["7wd","Mythical Sword","1H ELT SWORD WEAPON",29,85,0,1,3,[3,3,3],3,33,308,0,0,-1,147,124,66,0,0,0,[50,63,0,0,0,0],0,2,"",88,"invwsd",2,20187,"swor,1han,mgen,weap,mele,gen",-1,1,0],["7wh","Legendary Mallet","1H ELT HAMMER MACE WEAPON",24,82,0,2,3,[3,4,4],4,33,308,0,0,-1,189,0,61,0,0,0,[63,76,0,0,0,0],20,2,"",130,"invwhm",2,14388,"hamm,1han,blun,weap,mgen,mele,gen",-1,1,0],["7wn","Polished Wand","1H ELT WAND WEAPON",30,55,0,1,2,[2,2,2],2,35,0,0,0,-1,25,0,41,0,0,0,[18,33,0,0,0,0],0,0,"",44,"invwnd",8,9412,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["7ws","Caduceus","1H ELT SCEPTER WEAPON",27,85,0,2,3,[3,5,5],5,35,308,0,0,-1,97,70,66,0,0,0,[46,54,0,0,0,0],-10,2,"",140,"invwsp",2,22870,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["7xf","War Fist","1H CLASS ELT SIN WEAPON",6,68,0,1,3,[2,3,3],3,35,308,0,0,-1,108,108,51,0,0,0,[60,73,0,0,0,0],10,2,"",128,"invaxf",2,15784,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["7yw","Ghost Wand","1H ELT WAND WEAPON",30,65,0,1,2,[2,2,2],2,35,0,0,0,-1,25,0,48,0,0,0,[20,40,0,0,0,0],10,0,"",28,"invywn",8,8786,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["8bs","Gothic Staff","2H EXC STAFF WEAPON",28,42,1,1,4,[4,4,4],4,35,313,0,0,-1,25,0,25,0,0,0,[0,0,21,48,0,0],0,3,"6bs",80,"invbst",8,3969,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["8cb","Double Bow","2H BOW EXC WEAPON",19,39,0,2,3,[3,4,4],4,96,0,0,0,-1,58,73,25,0,0,0,[0,0,14,35,0,0],-10,0,"6cb",36,"invcbw",8,2481,"bow,miss,rng,weap",-1,2,0],["8cs","Cedar Staff","2H EXC STAFF WEAPON",28,38,1,1,4,[4,4,4],4,35,313,0,0,-1,25,0,25,0,0,0,[0,0,15,46,0,0],10,3,"6cs",70,"invcst",8,2598,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["8hb","Razor Bow","2H BOW EXC WEAPON",19,33,0,2,3,[3,4,4],4,96,0,0,0,-1,25,62,21,0,0,0,[0,0,11,29,0,0],-10,0,"6hb",32,"invhbw",8,1350,"bow,miss,rng,weap",-1,2,0],["8hx","Ballista","2H EXC WEAPON XBOW",19,47,0,2,4,[3,4,6],6,96,0,0,0,-1,110,80,25,0,0,0,[0,0,47,78,0,0],10,0,"6hx",50,"invhxb",8,12588,"xbow,miss,rng,weap",-1,2,0],["8l8","Large Siege Bow","2H BOW EXC WEAPON",19,46,0,2,4,[3,4,6],6,96,0,0,0,-1,80,95,25,0,0,0,[0,0,13,56,0,0],10,0,"6l7",44,"invlbb",8,4935,"bow,miss,rng,weap",-1,2,0],["8lb","Cedar Bow","2H BOW EXC WEAPON",19,35,0,2,4,[3,4,5],5,96,0,0,0,-1,53,49,23,0,0,0,[0,0,13,38,0,0],0,0,"6lb",28,"invlbw",8,1770,"bow,miss,rng,weap",-1,2,0],["8ls","Quarterstaff","2H EXC STAFF WEAPON",28,35,1,1,4,[3,3,3],3,35,313,0,0,-1,25,0,23,0,0,0,[0,0,12,38,0,0],0,3,"6ls",60,"invlst",8,1689,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["8lw","Gothic Bow","2H BOW EXC WEAPON",19,52,0,2,4,[3,4,6],6,96,0,0,0,-1,95,118,25,0,0,0,[0,0,8,63,0,0],10,0,"6lw",55,"invlwb",8,11025,"bow,miss,rng,weap",-1,2,0],["8lx","Arbalest","2H EXC WEAPON XBOW",19,34,0,2,3,[3,4,4],4,96,0,0,0,-1,52,61,22,0,0,0,[0,0,20,38,0,0],-10,0,"6lx",30,"invlxb",8,2709,"xbow,miss,rng,weap",-1,2,0],["8mx","Siege Crossbow","2H EXC WEAPON XBOW",19,40,0,2,3,[3,4,4],4,96,0,0,0,-1,80,70,25,0,0,0,[0,0,28,60,0,0],0,0,"6mx",40,"invmxb",8,7335,"xbow,miss,rng,weap",-1,2,0],["8rx","Chu-Ko-Nu","2H EXC WEAPON XBOW",19,54,0,2,3,[3,4,5],5,96,0,0,0,-1,80,95,25,0,0,0,[0,0,22,50,0,0],-60,0,"6rx",40,"invrxb",8,8517,"xbow,miss,rng,weap",-1,2,0],["8s8","Short Siege Bow","2H BOW EXC WEAPON",19,43,0,2,3,[3,4,5],5,96,0,0,0,-1,65,80,25,0,0,0,[0,0,17,40,0,0],0,0,"6s7",40,"invsbb",8,3435,"bow,miss,rng,weap",-1,2,0],["8sb","Edge Bow","2H BOW EXC WEAPON",19,30,0,2,3,[3,4,4],4,96,0,0,0,-1,25,43,18,0,0,0,[0,0,8,25,0,0],5,0,"6sb",20,"invsbw",8,600,"bow,miss,rng,weap",-1,2,0],["8ss","Jo Staff","2H EXC STAFF WEAPON",28,30,1,1,3,[3,3,3],3,35,313,0,0,-1,25,0,18,0,0,0,[0,0,9,30,0,0],-10,2,"6ss",40,"invsst",8,804,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["8sw","Rune Bow","2H BOW EXC WEAPON",19,49,0,2,3,[3,4,5],5,96,0,0,0,-1,73,103,25,0,0,0,[0,0,19,46,0,0],0,0,"6sw",48,"invswb",8,7800,"bow,miss,rng,weap",-1,2,0],["8ws","Rune Staff","2H EXC STAFF WEAPON",28,47,1,2,4,[5,6,6],6,35,313,0,0,-1,25,0,25,0,0,0,[0,0,35,84,0,0],20,3,"6ws",100,"invwst",8,6255,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["92a","Twin Axe","1H AXE EXC WEAPON",21,39,0,2,3,[4,5,5],5,33,308,0,0,-1,85,0,25,0,0,0,[18,54,0,0,0,0],10,2,"72a",48,"inv2ax",2,2919,"axe,1han,mgen,weap,mele,gen",-1,1,0],["92h","Espandon","2H EXC SWORD WEAPON",29,37,0,1,4,[3,3,3],3,33,308,0,0,-1,73,61,25,0,0,0,[12,37,32,58,0,0],0,3,"72h",88,"inv2hs",2,2232,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9ar","Quhab","1H CLASS EXC SIN WEAPON",6,28,0,1,3,[2,3,3],3,35,308,0,0,-1,57,57,21,0,0,0,[15,35,0,0,0,0],0,2,"7ar",96,"invktr",2,2334,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["9ax","Cleaver","1H AXE EXC WEAPON",21,34,0,2,3,[4,4,4],4,33,308,0,0,-1,68,0,22,0,0,0,[14,47,0,0,0,0],10,2,"7ax",48,"invaxe",2,1509,"axe,1han,mgen,weap,mele,gen",-1,1,0],["9b7","Lochaber Axe","2H EXC POLEARM WEAPON",25,33,0,2,4,[3,4,4],4,33,308,0,0,-1,80,0,21,0,0,0,[0,0,9,83,0,0],10,4,"7o7",100,"invbar",2,1206,"pole,2han,mele,pas,weap",-1,2,0],["9b8","Hurlbat","1H AXE EXC THROWING WEAPON",22,41,0,2,3,[2,3,3],3,49,308,0,0,-1,25,106,25,0,0,0,[19,34,0,0,24,34],-10,1,"7b8",32,"invbal",2,9160,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["9b9","Gothic Sword","2H EXC SWORD WEAPON",29,48,0,1,4,[3,4,4],4,33,308,0,0,-1,113,20,25,0,0,0,[22,58,58,86,0,0],10,3,"7b7",80,"invbsw",2,6213,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9ba","Bearded Axe","2H AXE EXC WEAPON",21,38,0,2,3,[4,5,5],5,33,308,0,0,-1,92,0,25,0,0,0,[0,0,30,70,0,0],0,3,"7ba",70,"invbrx",2,2718,"axe,2han,mgen,weap,mele,gen",-1,2,0],["9bk","War Dart","1H DAGGER EXC THROWING WEAPON",22,39,0,1,2,[2,2,2],2,49,327,0,0,-1,25,97,25,0,0,0,[8,30,0,0,17,34],-20,1,"7bk",40,"invbkf",2,8620,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["9bl","Stiletto","1H DAGGER EXC WEAPON",20,46,0,1,3,[2,2,2],2,35,309,0,0,-1,47,97,25,0,0,0,[28,52,0,0,0,0],-10,1,"7bl",48,"invbld",2,5592,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["9br","War Fork","2H EXC SPEAR WEAPON",26,41,0,2,4,[3,4,5],5,33,308,0,0,-1,80,95,25,0,0,0,[0,0,23,58,0,0],-20,4,"7br",56,"invbrn",8,3786,"spea,2han,mele,pas,weap",-1,2,0],["9bs","Battle Sword","1H EXC SWORD WEAPON",29,40,0,2,3,[3,4,4],4,33,308,0,0,-1,92,43,25,0,0,0,[23,48,0,0,0,0],0,2,"7bs",64,"invbsd",2,3387,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9bt","Tabar","2H AXE EXC WEAPON",21,42,0,2,3,[4,5,5],5,33,308,0,0,-1,101,0,25,0,0,0,[0,0,35,99,0,0],10,3,"7bt",80,"invbtx",2,4086,"axe,2han,mgen,weap,mele,gen",-1,2,0],["9bw","Tomb Wand","1H EXC WAND WEAPON",30,43,1,1,2,[2,2,2],2,35,0,0,0,-1,25,0,25,0,0,0,[10,22,0,0,0,0],-20,0,"7bw",30,"invbwn",2,4188,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["9cl","Cudgel","1H CLUB EXC MACE WEAPON",24,30,0,1,3,[3,3,3],3,35,308,0,0,-1,25,0,18,0,0,0,[10,30,0,0,0,0],-10,2,"7cl",48,"invclb",2,439,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["9cm","Dacian Falx","2H EXC SWORD WEAPON",29,42,0,1,4,[3,4,4],4,33,308,0,0,-1,91,20,25,0,0,0,[18,43,38,87,0,0],10,3,"7cm",100,"invclm",2,4086,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9cr","Dimensional Blade","1H EXC SWORD WEAPON",29,37,0,2,3,[3,4,6],6,33,308,0,0,-1,85,60,25,0,0,0,[18,51,0,0,0,0],0,2,"7cr",40,"invcrs",8,6681,"swor,crys,mgen,1han,mele,gen,weap",-1,1,0],["9cs","Hand Scythe","1H CLASS EXC SIN WEAPON",6,41,0,1,3,[2,3,3],3,35,308,0,0,-1,73,73,30,0,0,0,[23,46,0,0,0,0],-10,2,"7cs",144,"invaxf",2,2964,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["9dg","Poignard","1H DAGGER EXC WEAPON",20,31,0,1,2,[2,2,2],2,35,309,0,0,-1,25,0,19,0,0,0,[9,26,0,0,0,0],-20,1,"7dg",32,"invdgr",2,480,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["9di","Rondel","1H DAGGER EXC WEAPON",20,36,0,1,2,[2,2,2],2,35,309,0,0,-1,25,58,24,0,0,0,[14,38,0,0,0,0],0,1,"7di",40,"invdir",2,1896,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["9fb","Zweihander","2H EXC SWORD WEAPON",29,49,0,2,4,[3,4,5],5,33,308,0,0,-1,125,94,25,0,0,0,[28,51,41,77,0,0],-10,3,"7fb",100,"invflb",2,7500,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9fc","Tulwar","1H EXC SWORD WEAPON",29,37,0,1,3,[3,3,3],3,33,308,0,0,-1,70,42,25,0,0,0,[23,50,0,0,0,0],20,2,"7fc",64,"invflc",2,2349,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9fl","Knout","1H EXC MACE TMACE WEAPON",24,43,0,2,3,[3,4,5],5,33,308,0,0,-1,82,73,25,0,0,0,[18,50,0,0,0,0],-10,2,"7fl",60,"invfla",2,4536,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["9ga","Gothic Axe","2H AXE EXC WEAPON",21,46,0,2,4,[4,5,6],6,33,308,0,0,-1,115,79,25,0,0,0,[0,0,23,100,0,0],-10,4,"7ga",100,"invgax",2,6048,"axe,2han,mgen,weap,mele,gen",-1,2,0],["9gd","Executioner Sword","2H EXC SWORD WEAPON",29,54,0,2,4,[3,4,6],6,33,308,0,0,-1,170,110,25,0,0,0,[28,58,68,115,0,0],10,3,"7gd",100,"invgsd",2,10653,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9gi","Ancient Axe","2H AXE EXC WEAPON",21,51,0,2,3,[4,5,6],6,33,308,0,0,-1,125,0,25,0,0,0,[0,0,62,122,0,0],10,3,"7gi",100,"invgix",2,7530,"axe,2han,mgen,weap,mele,gen",-1,2,0],["9gl","Spiculum","1H EXC JAV THROWING WEAPON",23,46,0,1,4,[2,3,3],3,49,308,0,0,-1,98,73,25,0,0,0,[16,48,0,0,32,65],20,3,"7gl",32,"invglv",2,10710,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["9gm","Martel de Fer","2H EXC HAMMER MACE WEAPON",24,53,0,2,3,[3,4,6],6,33,308,0,0,-1,169,0,25,0,0,0,[0,0,76,131,0,0],20,3,"7gm",120,"invgma",2,9945,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["9gs","Tusk Sword","2H EXC SWORD WEAPON",29,45,0,1,4,[3,4,4],4,33,308,0,0,-1,104,71,25,0,0,0,[14,53,28,83,0,0],0,3,"7gs",100,"invgis",2,4677,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["9gw","Grave Wand","1H EXC WAND WEAPON",30,49,1,1,2,[2,2,2],2,35,0,0,0,-1,25,0,25,0,0,0,[13,29,0,0,0,0],0,0,"7gw",30,"invgwn",2,6594,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["9h9","Bec-de-Corbin","2H EXC POLEARM WEAPON",25,51,0,2,4,[3,4,6],6,33,308,0,0,-1,133,91,25,0,0,0,[0,0,18,122,0,0],0,4,"7h7",110,"invhal",2,8418,"pole,2han,mele,pas,weap",-1,2,0],["9ha","Hatchet","1H AXE EXC WEAPON",21,31,0,1,3,[3,3,3],3,33,308,0,0,-1,25,25,19,0,0,0,[15,30,0,0,0,0],0,2,"7ha",56,"invhax",2,810,"axe,1han,mgen,weap,mele,gen",-1,1,0],["9ja","War Javelin","1H EXC JAV THROWING WEAPON",23,30,0,1,3,[2,2,2],2,49,308,0,0,-1,25,25,18,0,0,0,[7,24,0,0,18,40],-10,3,"7ja",20,"invjav",8,7030,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["9kr","Cinquedeas","1H DAGGER EXC WEAPON",20,42,0,1,3,[2,3,3],3,35,305,0,0,-1,25,88,25,0,0,0,[17,45,0,0,0,0],-20,1,"7kr",48,"invkrs",2,3981,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["9la","Military Axe","2H AXE EXC WEAPON",21,34,0,2,3,[4,5,5],5,33,308,0,0,-1,73,0,22,0,0,0,[0,0,21,61,0,0],-10,3,"7la",60,"invlax",2,1362,"axe,2han,mgen,weap,mele,gen",-1,2,0],["9ls","Rune Sword","1H EXC SWORD WEAPON",29,44,0,2,3,[3,4,5],5,33,308,0,0,-1,103,79,25,0,0,0,[14,60,0,0,0,0],-10,2,"7ls",88,"invlsd",2,4860,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9lw","Greater Claws","1H CLASS EXC SIN WEAPON",6,45,0,1,3,[2,3,3],3,35,308,0,0,-1,76,76,33,0,0,0,[23,53,0,0,0,0],-20,2,"7lw",104,"invclw",2,5061,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["9m9","War Club","2H EXC HAMMER MACE WEAPON",24,45,0,2,4,[3,4,6],6,33,308,0,0,-1,124,0,25,0,0,0,[0,0,69,113,0,0],10,4,"7m7",120,"invmau",2,5310,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["9ma","Flanged Mace","1H EXC MACE TMACE WEAPON",24,35,0,1,3,[3,3,3],3,33,308,0,0,-1,61,0,23,0,0,0,[22,33,0,0,0,0],0,2,"7ma",120,"invmac",2,1689,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["9mp","Crowbill","1H AXE EXC WEAPON",21,43,0,2,3,[4,5,6],6,33,308,0,0,-1,94,70,25,0,0,0,[21,48,0,0,0,0],-10,2,"7mp",52,"invmpi",2,4563,"axe,1han,mgen,weap,mele,gen",-1,1,0],["9mt","Jagged Star","1H EXC MACE TMACE WEAPON",24,39,0,1,3,[3,3,3],3,33,308,0,0,-1,74,0,25,0,0,0,[29,45,0,0,0,0],10,2,"7mt",144,"invmst",2,2832,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["9p9","Lance","2H EXC SPEAR WEAPON",26,47,0,2,4,[3,4,6],6,33,308,0,0,-1,110,88,25,0,0,0,[0,0,33,163,0,0],20,4,"7p7",50,"invpik",8,6369,"spea,2han,mele,pas,weap",-1,2,0],["9pa","Partizan","2H EXC POLEARM WEAPON",25,35,0,2,4,[3,4,5],5,33,308,0,0,-1,113,67,23,0,0,0,[0,0,49,108,0,0],10,4,"7pa",130,"invpax",2,5403,"pole,2han,mele,pas,weap",-1,2,0],["9pi","Great Pilum","1H EXC JAV THROWING WEAPON",23,37,0,1,3,[2,2,2],2,49,308,0,0,-1,25,88,25,0,0,0,[13,33,0,0,17,52],0,3,"7pi",24,"invpil",8,8530,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["9qr","Scissors Quhab","1H CLASS EXC SIN WEAPON",6,54,0,1,3,[2,3,3],3,35,308,0,0,-1,82,82,40,0,0,0,[28,58,0,0,0,0],0,2,"7qr",136,"invskr",2,14223,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["9qs","Holy Water Sprinkler","1H EXC SCEPTER WEAPON",27,40,0,1,3,[3,3,3],3,35,308,0,0,-1,76,0,25,0,0,0,[20,52,0,0,0,0],10,2,"7qs",120,"invgsc",2,3627,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["9s8","Battle Scythe","2H EXC POLEARM WEAPON",25,40,0,2,4,[3,4,5],5,33,308,0,0,-1,82,82,25,0,0,0,[0,0,25,64,0,0],-10,4,"7s8",130,"invscy",2,2844,"sc9,2han,pole,weap,mele,pas",-1,2,0],["9s9","Simbilan","1H EXC JAV THROWING WEAPON",23,40,0,1,3,[2,2,2],2,49,308,0,0,-1,80,80,25,0,0,0,[10,40,0,0,34,58],10,3,"7s7",28,"invssp",8,9290,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["9sb","Shamshir","1H EXC SWORD WEAPON",29,35,0,1,3,[3,3,3],3,33,308,0,0,-1,58,58,23,0,0,0,[14,35,0,0,0,0],-10,2,"7sb",64,"invsbr",2,1698,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9sc","Rune Scepter","1H EXC SCEPTER WEAPON",27,31,0,1,3,[3,3,3],3,35,308,0,0,-1,58,0,19,0,0,0,[18,35,0,0,0,0],0,2,"7sc",100,"invscp",2,1350,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["9sm","Cutlass","1H EXC SWORD WEAPON",29,43,0,1,3,[3,3,3],3,33,308,0,0,-1,25,52,25,0,0,0,[12,30,0,0,0,0],-30,2,"7sm",44,"invscm",2,1122,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9sp","Barbed Club","1H CLUB EXC MACE WEAPON",24,32,0,1,3,[3,3,3],3,35,308,0,0,-1,30,0,20,0,0,0,[18,36,0,0,0,0],0,2,"7sp",72,"invspc",2,590,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["9sr","War Spear","2H EXC SPEAR WEAPON",26,33,0,2,4,[3,4,4],4,33,308,0,0,-1,25,25,21,0,0,0,[0,0,15,54,0,0],-10,4,"7sr",60,"invspr",8,1200,"spea,2han,mele,pas,weap",-1,2,0],["9ss","Gladius","1H EXC SWORD WEAPON",29,30,0,1,3,[3,3,3],3,33,308,0,0,-1,25,0,18,0,0,0,[12,32,0,0,0,0],0,2,"7ss",48,"invssd",2,516,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9st","Yari","2H EXC SPEAR WEAPON",26,44,0,2,4,[3,4,6],6,33,308,0,0,-1,101,0,25,0,0,0,[0,0,41,85,0,0],0,4,"7st",56,"invspt",8,5316,"spea,2han,mele,pas,weap",-1,2,0],["9ta","Francisca","1H AXE EXC THROWING WEAPON",22,34,0,1,2,[2,2,2],2,49,308,0,0,-1,25,80,22,0,0,0,[13,27,0,0,22,41],10,1,"7ta",30,"invtax",2,7510,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["9tk","Battle Dart","1H DAGGER EXC THROWING WEAPON",22,31,0,1,2,[2,2,2],2,49,327,0,0,-1,25,52,19,0,0,0,[12,20,0,0,14,30],0,1,"7tk",12,"invtkn",2,6820,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["9tr","Fuscina","2H EXC SPEAR WEAPON",26,36,0,2,4,[3,4,4],4,33,308,0,0,-1,77,25,24,0,0,0,[0,0,24,53,0,0],0,4,"7tr",70,"invtri",8,2349,"spea,2han,mele,pas,weap",-1,2,0],["9ts","Harpoon","1H EXC JAV THROWING WEAPON",23,51,0,1,4,[2,3,3],3,49,308,0,0,-1,25,118,25,0,0,0,[16,44,0,0,23,59],-10,3,"7ts",36,"invtsp",2,11870,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["9tw","Greater Talons","1H CLASS EXC SIN WEAPON",6,50,0,1,3,[2,3,3],3,35,308,0,0,-1,79,79,37,0,0,0,[25,45,0,0,0,0],-30,2,"7tw",138,"invclw",2,9291,"h2h2,1han,h2h,weap,mele,assn,clas,asm",6,1,0],["9vo","Bill","2H EXC POLEARM WEAPON",25,37,0,2,4,[3,4,4],4,33,308,0,0,-1,95,0,25,0,0,0,[0,0,20,76,0,0],0,4,"7vo",100,"invvou",2,2133,"pole,2han,mele,pas,weap",-1,2,0],["9wa","Naga","1H AXE EXC WEAPON",21,48,0,2,3,[4,5,6],6,33,308,0,0,-1,121,0,25,0,0,0,[23,64,0,0,0,0],0,2,"7wa",52,"invwax",2,6669,"axe,1han,mgen,weap,mele,gen",-1,1,0],["9wb","Wrist Spike","1H CLASS EXC SIN WEAPON",6,32,0,1,3,[2,3,3],3,35,308,0,0,-1,66,66,24,0,0,0,[20,46,0,0,0,0],-10,2,"7wb",112,"invktr",2,4203,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["9wc","Grim Scythe","2H EXC POLEARM WEAPON",25,55,0,2,4,[3,4,6],6,33,308,0,0,-1,140,140,25,0,0,0,[0,0,44,100,0,0],-10,4,"7wc",110,"invwsc",2,10464,"sc9,2han,pole,weap,mele,pas",-1,2,0],["9wd","Ancient Sword","1H EXC SWORD WEAPON",29,49,0,1,3,[3,3,3],3,33,308,0,0,-1,127,88,25,0,0,0,[25,55,0,0,0,0],0,2,"7wd",88,"invwsd",2,6291,"swor,1han,mgen,weap,mele,gen",-1,1,0],["9wh","Battle Hammer","1H EXC HAMMER MACE WEAPON",24,48,0,2,3,[3,4,4],4,33,308,0,0,-1,100,0,25,0,0,0,[39,60,0,0,0,0],20,2,"7wh",110,"invwhm",2,6543,"hamm,1han,blun,weap,mgen,mele,gen",-1,1,0],["9wn","Burnt Wand","1H EXC WAND WEAPON",30,31,1,1,2,[1,1,1],1,35,0,0,0,-1,25,0,19,0,0,0,[8,18,0,0,0,0],0,0,"7wn",30,"invwnd",8,915,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["9ws","Divine Scepter","1H EXC SCEPTER WEAPON",27,45,0,2,3,[3,5,5],5,35,308,0,0,-1,103,0,25,0,0,0,[24,46,0,0,0,0],-10,2,"7ws",140,"invwsp",2,7269,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["9xf","Fascia","1H CLASS EXC SIN WEAPON",6,36,0,1,3,[2,3,3],3,35,308,0,0,-1,69,69,27,0,0,0,[12,53,0,0,0,0],10,2,"7xf",128,"invaxf",2,4203,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["9yw","Petrified Wand","1H EXC WAND WEAPON",30,38,1,1,2,[2,2,2],2,35,0,0,0,-1,25,0,25,0,0,0,[8,24,0,0,0,0],10,0,"7yw",30,"invywn",8,2535,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["aar","Ancient Armor","ARMOR CHEST NORM",13,40,0,2,3,[3,4,4],4,33,0,0,0,-1,100,0,0,178,185,0,0,0,0,"xar",60,"invaar",8,73864,"tors,armo",-1,1,0],["am1","Stag Bow","2H BOW CLASS NORM WEAPON ZON",5,18,0,2,4,[3,4,5],5,96,300,0,0,-1,30,45,14,0,0,0,[0,0,8,14,0,0],0,0,"am6",48,"invam1",8,2500,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["am2","Reflex Bow","2H BOW CLASS NORM WEAPON ZON",5,27,0,2,4,[3,4,5],5,96,300,0,0,-1,35,60,20,0,0,0,[0,0,10,21,0,0],10,0,"am7",55,"invam2",8,3575,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["am3","Maiden Spear","2H CLASS NORM SPEAR WEAPON ZON",5,18,0,2,4,[3,4,6],6,33,302,0,0,-1,54,40,14,0,0,0,[0,0,20,26,0,0],-10,4,"am8",56,"invam3",8,1672,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["am4","Maiden Pike","2H CLASS NORM SPEAR WEAPON ZON",5,27,0,2,4,[3,4,6],6,33,302,0,0,-1,63,52,20,0,0,0,[0,0,25,60,0,0],0,4,"am9",50,"invam4",8,2023,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["am5","Maiden Javelin","1H CLASS JAV NORM THROWING WEAPON ZON",5,23,0,1,3,[2,2,2],2,49,302,0,0,-1,33,47,17,0,0,0,[8,14,0,0,6,22],-10,3,"ama",12,"invam5",2,1510,"ajav,1han,jave,amaz,weap,comb,spea,clas,mele,thro,pas,rng",0,1,1],["am6","Ashwood Bow","2H BOW CLASS EXC WEAPON ZON",5,39,0,2,4,[3,4,5],5,96,300,0,0,-1,56,77,29,0,0,0,[0,0,19,38,0,0],0,0,"amb",48,"invam1",8,7800,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["am7","Ceremonial Bow","2H BOW CLASS EXC WEAPON ZON",5,47,0,2,4,[3,4,5],5,96,300,0,0,-1,73,110,35,0,0,0,[0,0,22,53,0,0],10,0,"amc",55,"invam2",8,11025,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["am8","Ceremonial Spear","2H CLASS EXC SPEAR WEAPON ZON",5,43,0,2,4,[3,4,6],6,33,302,0,0,-1,101,80,32,0,0,0,[0,0,49,74,0,0],-10,4,"amd",56,"invam3",8,5316,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["am9","Ceremonial Pike","2H CLASS EXC SPEAR WEAPON ZON",5,51,0,2,4,[3,4,6],6,33,302,0,0,-1,115,98,38,0,0,0,[0,0,60,140,0,0],10,4,"ame",50,"invam4",8,6369,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["ama","Ceremonial Javelin","1H CLASS EXC JAV THROWING WEAPON ZON",5,35,0,1,3,[2,2,2],2,49,302,0,0,-1,25,109,26,0,0,0,[26,51,0,0,25,69],-10,3,"amf",12,"invam5",2,11830,"ajav,1han,jave,amaz,weap,comb,spea,clas,mele,thro,pas,rng",0,1,1],["amb","Matriarchal Bow","2H BOW CLASS ELT WEAPON ZON",5,53,0,2,4,[3,4,5],5,96,300,0,0,-1,87,187,39,0,0,0,[0,0,31,74,0,0],-10,0,"",48,"invam1",8,23700,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["amc","Grand Matron Bow","2H BOW CLASS ELT WEAPON ZON",5,78,0,2,4,[3,4,5],5,96,300,0,0,-1,108,152,58,0,0,0,[0,0,20,104,0,0],10,0,"",55,"invam2",8,33375,"abow,bow,amaz,miss,rng,clas,weap",0,2,0],["amd","Matriarchal Spear","2H CLASS ELT SPEAR WEAPON ZON",5,61,0,2,4,[3,4,6],6,33,302,0,0,-1,114,142,45,0,0,0,[0,0,79,116,0,0],-10,4,"",56,"invam3",8,16248,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["ame","Matriarchal Pike","2H CLASS ELT SPEAR WEAPON ZON",5,81,0,2,4,[3,4,6],6,33,302,0,0,-1,132,149,60,0,0,0,[0,0,44,185,0,0],10,4,"",50,"invam4",8,19407,"aspe,2han,spea,amaz,weap,mele,pas,clas",0,2,0],["amf","Matriarchal Javelin","1H CLASS ELT JAV THROWING WEAPON ZON",5,65,0,1,3,[2,2,3],3,49,302,0,0,-1,107,151,48,0,0,0,[38,68,0,0,44,83],-10,3,"",12,"invam5",2,18190,"ajav,1han,jave,amaz,weap,comb,spea,clas,mele,thro,pas,rng",0,1,1],["amu","Amulet","JEWELRY MISC NORM",2,1,0,1,1,[0,0,0],0,352,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invamu",0,2400,"amul,misc",-1,1,0],["aqv","Blunt Arrows","MISC NORM QUIVER",31,0,0,1,3,[1,1,1],1,112,321,0,0,-1,0,0,0,0,0,0,0,0,0,"aqv2",0,"invqvr",8,256,"bowq,misl,misc",-1,1,0],["aqv2","Sharp Arrows","EXC MISC QUIVER",31,25,0,1,3,[1,2,2],2,112,322,0,0,-1,0,0,25,0,0,0,0,0,0,"aqv3",0,"invqvr",8,256,"bowq,misl,misc",-1,1,0],["aqv3","Razor Arrows","ELT MISC QUIVER",31,45,0,1,3,[1,2,2],2,112,323,0,0,-1,0,0,45,0,0,0,0,0,0,"",0,"invqvr",8,256,"bowq,misl,misc",-1,1,0],["ass","Book of Skill","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invsbk",0,0,"ques",-1,1,0],["axe","Axe","1H AXE NORM WEAPON",21,7,0,2,3,[4,4,4],4,33,308,0,0,-1,32,0,0,0,0,0,[4,11,0,0,0,0],10,2,"9ax",48,"invaxe",2,403,"axe,1han,mgen,weap,mele,gen",-1,1,0],["axf","Hatchet Hands","1H CLASS NORM SIN WEAPON",6,12,0,1,3,[2,2,2],2,35,308,0,0,-1,37,37,0,0,0,0,[3,17,0,0,0,0],10,2,"9xf",112,"invaxf",2,158,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["ba1","Jawbone Cap","ARMOR BAR CLASS HELM NORM",7,4,0,2,2,[2,3,3],3,35,0,0,0,-1,25,0,3,10,15,0,0,0,0,"ba6",25,"invba1",8,320,"phlm,helm,barb,armo,clas",4,1,0],["ba2","Fanged Helm","ARMOR BAR CLASS HELM NORM",7,8,0,2,2,[2,3,3],3,35,0,0,0,-1,35,0,6,15,20,0,0,0,0,"ba7",35,"invba2",8,750,"phlm,helm,barb,armo,clas",4,1,0],["ba3","Horned Helm","ARMOR BAR CLASS HELM NORM",7,16,0,2,2,[2,3,3],3,35,0,0,0,-1,45,0,12,25,30,0,0,0,0,"ba8",45,"invba3",8,2750,"phlm,helm,barb,armo,clas",4,1,0],["ba4","Assault Helmet","ARMOR BAR CLASS HELM NORM",7,20,0,2,2,[2,3,3],3,35,0,0,0,-1,55,0,15,30,35,0,0,0,0,"ba9",50,"invba4",8,3420,"phlm,helm,barb,armo,clas",4,1,0],["ba5","Avenger Guard","ARMOR BAR CLASS HELM NORM",7,24,0,2,2,[2,3,3],3,35,0,0,0,-1,65,0,18,35,50,0,0,0,0,"baa",55,"invba5",8,5785,"phlm,helm,barb,armo,clas",4,1,0],["ba6","Jawbone Visor","ARMOR BAR CLASS EXC HELM",7,33,0,2,2,[2,3,3],3,35,0,0,0,-1,58,0,25,55,68,0,0,0,0,"bab",25,"invba1",0,16603,"phlm,helm,barb,armo,clas",4,1,0],["ba7","Lion Helm","ARMOR BAR CLASS EXC HELM",7,38,0,2,2,[2,3,3],3,35,0,0,0,-1,73,0,29,63,75,0,0,0,0,"bac",35,"invba2",0,21378,"phlm,helm,barb,armo,clas",4,1,0],["ba8","Rage Mask","ARMOR BAR CLASS EXC HELM",7,44,0,2,2,[2,3,3],3,35,0,0,0,-1,88,0,29,78,90,0,0,0,0,"bad",45,"invba3",0,30063,"phlm,helm,barb,armo,clas",4,1,0],["ba9","Savage Helmet","ARMOR BAR CLASS EXC HELM",7,49,0,2,2,[2,3,3],3,35,0,0,0,-1,103,0,32,85,98,0,0,0,0,"bae",50,"invba4",0,36398,"phlm,helm,barb,armo,clas",4,1,0],["baa","Slayer Guard","ARMOR BAR CLASS EXC HELM",7,54,0,2,2,[2,3,3],3,35,0,0,0,-1,118,0,40,93,120,0,0,0,0,"baf",55,"invba5",0,46633,"phlm,helm,barb,armo,clas",4,1,0],["bab","Carnage Helm","ARMOR BAR CLASS ELT HELM",7,60,0,2,2,[2,3,3],3,35,0,0,0,-1,106,0,45,102,147,0,0,0,0,"",25,"invba1",0,60650,"phlm,helm,barb,armo,clas",4,1,0],["bac","Fury Visor","ARMOR BAR CLASS ELT HELM",7,66,0,2,2,[2,3,3],3,35,0,0,0,-1,129,0,49,105,150,0,0,0,0,"",35,"invba2",0,68211,"phlm,helm,barb,armo,clas",4,1,0],["bad","Destroyer Helm","ARMOR BAR CLASS ELT HELM",7,73,0,2,2,[2,3,3],3,35,0,0,0,-1,151,0,54,111,156,0,0,0,0,"",45,"invba3",0,78881,"phlm,helm,barb,armo,clas",4,1,0],["bae","Conqueror Crown","ARMOR BAR CLASS ELT HELM",7,80,0,2,2,[2,3,3],3,35,0,0,0,-1,174,0,60,114,159,0,0,0,0,"",50,"invba4",0,88278,"phlm,helm,barb,armo,clas",4,1,0],["baf","Guardian Crown","ARMOR BAR CLASS ELT HELM",7,85,0,2,2,[2,3,3],3,35,0,0,0,-1,196,0,65,117,168,0,0,0,0,"",55,"invba5",0,97844,"phlm,helm,barb,armo,clas",4,1,0],["bal","Balanced Axe","1H AXE NORM THROWING WEAPON",22,16,0,2,3,[2,3,3],3,49,308,0,0,-1,0,57,0,0,0,0,[5,10,0,0,12,15],-10,1,"9b8",20,"invbal",2,1104,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["bar","Bardiche","2H NORM POLEARM WEAPON",25,5,0,2,4,[3,3,3],3,33,308,0,0,-1,40,0,0,0,0,0,[0,0,1,27,0,0],10,4,"9b7",100,"invbar",2,302,"pole,2han,mele,pas,weap",-1,2,0],["bax","Broad Axe","2H AXE NORM WEAPON",21,12,0,2,3,[4,5,5],5,33,308,0,0,-1,48,0,0,0,0,0,[0,0,10,18,0,0],0,3,"9ba",70,"invbrx",2,806,"axe,2han,mgen,weap,mele,gen",-1,2,0],["bbb","Lam Esen's Tome","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbbb",0,100,"ques",-1,1,0],["bet","Burning Essence of Terror","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbet",0,10000,"ubr",-1,1,0],["bey","Baal's Eye","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inveye",0,115000,"ubr,ubor",-1,1,0],["bhm","Bone Helm","ARMOR HELM NORM",17,22,0,2,2,[2,2,2],2,33,0,0,0,-1,25,0,0,33,36,0,0,0,0,"xh9",40,"invbhm",8,6323,"helm,armo",-1,1,0],["bkd","Key to the Cairn Stones","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invscb",0,12000,"ques",-1,1,0],["bkf","Balanced Knife","1H DAGGER NORM THROWING WEAPON",22,13,0,1,2,[2,2,2],2,49,327,0,0,-1,0,51,0,0,0,0,[1,8,0,0,6,11],-20,1,"9bk",16,"invbkf",2,918,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["bks","Scroll of Inifuss","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invscb",0,100,"ques",-1,1,0],["bld","Blade","1H DAGGER NORM WEAPON",20,23,0,1,3,[2,2,2],2,35,309,0,0,-1,35,51,0,0,0,0,[4,15,0,0,0,0],-10,1,"9bl",48,"invbld",2,1764,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["box","Horadric Cube","NORM",32,0,0,2,2,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbox",0,1,"box",-1,1,0],["bpl","Large Blue Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbpl",0,100,"mpot,poti,misc",-1,1,0],["bps","Small Blue Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbps",0,100,"mpot,poti,misc",-1,1,0],["brn","Brandistock","2H NORM SPEAR WEAPON",26,16,0,2,4,[3,4,5],5,33,308,0,0,-1,40,50,0,0,0,0,[0,0,7,17,0,0],-20,4,"9br",56,"invbrn",8,1162,"spea,2han,mele,pas,weap",-1,2,0],["brs","Breast Plate","ARMOR CHEST NORM",13,18,0,2,3,[3,3,3],3,33,0,0,0,-1,30,0,0,56,58,0,0,0,0,"xrs",50,"invbrs",8,10078,"tors,armo",-1,1,0],["brz","Brain","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbrnz",0,60,"body,misc",-1,1,0],["bsd","Broad Sword","1H NORM SWORD WEAPON",29,15,0,2,3,[3,4,4],4,33,308,0,0,-1,48,0,0,0,0,0,[7,14,0,0,0,0],0,2,"9bs",64,"invbsd",2,1029,"swor,1han,mgen,weap,mele,gen",-1,1,0],["bsh","Bone Shield","ARMOR NORM SHIELD",18,19,0,2,3,[2,2,2],2,33,318,0,0,-1,25,0,0,10,30,16,[5,10,0,0,0,0],0,0,"xsh",40,"invbsh",8,3175,"shie,bshi,shld,armo,seco",-1,1,0],["bst","Battle Staff","2H NORM STAFF WEAPON",28,17,1,1,4,[4,4,4],4,35,312,0,0,-1,0,0,0,0,0,0,[0,0,6,13,0,0],0,3,"8bs",80,"invbst",8,1223,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["bsw","Bastard Sword","2H NORM SWORD WEAPON",29,24,0,1,4,[3,4,4],4,33,308,0,0,-1,62,0,0,0,0,0,[7,19,20,28,0,0],10,3,"9b9",80,"invbsw",2,1971,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["btl","Blade Talons","1H CLASS NORM SIN WEAPON",6,21,0,1,3,[2,3,3],3,35,308,0,0,-1,50,50,0,0,0,0,[11,15,0,0,0,0],-20,2,"9tw",138,"invclw",2,1392,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["btx","Battle Axe","2H AXE NORM WEAPON",21,17,0,2,3,[4,5,5],5,33,308,0,0,-1,54,0,0,0,0,0,[0,0,12,32,0,0],10,3,"9bt",80,"invbtx",2,1262,"axe,2han,mgen,weap,mele,gen",-1,2,0],["buc","Buckler","ARMOR NORM SHIELD",18,1,0,2,2,[1,1,1],1,33,0,0,0,-1,12,0,0,4,6,0,[1,3,0,0,0,0],0,0,"xuc",12,"invbuc",8,68,"shie,shld,armo,seco",-1,1,0],["bwn","Bone Wand","1H NORM WAND WEAPON",30,18,1,1,2,[2,2,2],2,35,0,0,0,-1,0,0,0,0,0,0,[3,7,0,0,0,0],-20,0,"9bw",30,"invbwn",2,1296,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["cap","Cap","ARMOR HELM NORM",17,1,0,2,2,[2,2,2],2,33,0,0,0,-1,0,0,0,3,5,0,0,0,0,"xap",12,"invcap",8,64,"helm,armo",-1,1,0],["cbw","Composite Bow","2H BOW NORM WEAPON",19,12,0,2,3,[3,4,4],4,96,0,0,0,-1,25,35,0,0,0,0,[0,0,5,9,0,0],-10,0,"8cb",36,"invcbw",8,727,"bow,miss,rng,weap",-1,2,0],["ceh","Charged Essence of Hatred","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invceh",0,10000,"ubr",-1,1,0],["ces","Cestus","1H CLASS NORM SIN WEAPON",6,15,0,1,3,[2,2,2],2,35,308,0,0,-1,42,42,0,0,0,0,[8,17,0,0,0,0],0,2,"9cs",144,"invaxf",2,324,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["chn","Chain Mail","ARMOR CHEST NORM",13,15,0,2,3,[2,2,2],2,33,0,0,0,-1,48,0,0,70,71,0,0,0,0,"xhn",45,"invchn",8,9360,"tors,armo",-1,1,0],["ci0","Circlet","ARMOR CIRC NORM",4,24,3,2,2,[1,2,2],2,33,0,0,0,-1,0,0,16,20,30,0,0,0,0,"ci1",35,"invci0",2,12000,"circ,helm,armo",-1,1,0],["ci1","Coronet","ARMOR CIRC NORM",4,52,8,2,2,[1,2,2],2,33,0,0,0,-1,0,0,39,30,40,0,0,0,0,"ci2",30,"invci1",2,23000,"circ,helm,armo",-1,1,0],["ci2","Tiara","ARMOR CIRC EXC",4,70,13,2,2,[1,2,3],3,33,0,0,0,-1,0,0,52,40,50,0,0,0,0,"ci3",25,"invci2",2,35000,"circ,helm,armo",-1,1,0],["ci3","Diadem","ARMOR CIRC ELT",4,85,18,2,2,[1,2,3],3,33,0,0,0,-1,0,0,64,50,60,0,0,0,0,"",20,"invci3",2,58000,"circ,helm,armo",-1,1,0],["clb","Club","1H CLUB MACE NORM WEAPON",24,1,0,1,3,[2,2,2],2,35,308,0,0,-1,0,0,0,0,0,0,[1,6,0,0,0,0],-10,2,"9cl",48,"invclb",2,53,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["clm","Claymore","2H NORM SWORD WEAPON",29,17,0,1,4,[3,4,4],4,33,308,0,0,-1,47,0,0,0,0,0,[5,12,13,30,0,0],10,3,"9cm",100,"invclm",2,1262,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["clw","Claws","1H CLASS NORM SIN WEAPON",6,18,0,1,3,[2,3,3],3,35,308,0,0,-1,46,46,0,0,0,0,[9,16,0,0,0,0],-10,2,"9lw",128,"invclw",2,671,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["cm1","Small Charm","CHARM MISC NORM",3,28,0,1,1,[0,0,0],0,864,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invchm",8,2000,"scha,char,misc",-1,1,0],["cm1p","Dueling Small Charm","CHARM MISC NORM",3,28,0,1,1,[0,0,0],0,832,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invchm",8,1,"schp,chap,char,misc",-1,1,0],["cm2","Large Charm","CHARM MISC NORM",3,14,0,1,2,[0,0,0],0,864,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invwnd",0,1000,"mcha,char,misc",-1,1,0],["cm2f","ÿc8Hellfire Ashes","NORM",32,99,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcm2f",0,200,"cm2f",-1,1,0],["cm2p","Dueling Large Charm","CHARM MISC NORM",3,14,0,1,2,[0,0,0],0,832,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invwnd",0,1,"mchp,chap,char,misc",-1,1,0],["cm3","Grand Charm","CHARM MISC NORM",3,1,0,1,3,[0,0,0],0,864,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invsst",0,600,"lcha,char,misc",-1,1,0],["cm3p","Dueling Grand Charm","CHARM MISC NORM",3,1,0,1,3,[0,0,0],0,832,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invsst",0,1,"lchp,chap,char,misc",-1,1,0],["cqv","Light Bolts","MISC NORM QUIVER",31,0,0,1,3,[1,1,1],1,112,324,0,0,-1,0,0,0,0,0,0,0,0,0,"cqv2",0,"invcqv",8,256,"xboq,misl,misc",-1,1,0],["cqv2","Heavy Bolts","EXC MISC QUIVER",31,25,0,1,3,[1,2,2],2,112,325,0,0,-1,0,0,25,0,0,0,0,0,0,"cqv3",0,"invcqv",8,256,"xboq,misl,misc",-1,1,0],["cqv3","War Bolts","ELT MISC QUIVER",31,45,0,1,3,[1,2,2],2,112,326,0,0,-1,0,0,45,0,0,0,0,0,0,"",0,"invcqv",8,256,"xboq,misl,misc",-1,1,0],["crfb","ÿc4Blood Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfb",0,150000,"crft",-1,1,0],["crfc","ÿc4Caster Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfc",0,150000,"crft",-1,1,0],["crfh","ÿc4Hitpower Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfh",0,150000,"crft",-1,1,0],["crfp","ÿc4Brilliant Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfx",0,150000,"crft",-1,1,0],["crfs","ÿc4Safety Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfs",0,150000,"crft",-1,1,0],["crfu","ÿc4Bountiful Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfu",0,150000,"crft",-1,1,0],["crfv","ÿc4Vampiric Craft Infusion","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcrfv",0,150000,"crft",-1,1,0],["crn","Crown","ARMOR HELM NORM",17,29,0,2,2,[2,2,3],3,33,0,0,0,-1,55,0,0,25,45,0,0,0,0,"xrn",50,"invcrn",8,8345,"helm,armo",-1,1,0],["crs","Crystal Sword","1H NORM SWORD WEAPON",29,11,0,2,3,[3,4,6],6,33,308,0,0,-1,43,0,0,0,0,0,[5,15,0,0,0,0],0,2,"9cr",40,"invcrs",8,2127,"swor,crys,mgen,1han,mele,gen,weap",-1,1,0],["cst","Gnarled Staff","2H NORM STAFF WEAPON",28,12,1,1,4,[4,4,4],4,35,312,0,0,-1,0,0,0,0,0,0,[0,0,4,12,0,0],10,3,"8cs",70,"invcst",8,766,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["cwss","ÿc;Tainted Worldstone Shardÿc/","NORM",32,60,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcwss",0,50,"corr",-1,1,0],["d33","Decoy Gidbinn","1H DAGGER NORM WEAPON",20,0,0,1,2,[0,0,0],0,3,0,0,0,-1,15,20,0,0,0,0,[1,2,0,0,0,0],-20,0,"",10,"invd33",2,666,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["dcbl","ÿc8Pure Demonic Essence","NORM",32,75,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invdiabblood",0,10,"ubr",-1,1,0],["dcho","ÿc8Black Soulstone","NORM",32,75,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invdiabhorn",0,10,"ubr",-1,1,0],["dcma","ÿc8Vision of Terror","NORM",32,99,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invdiabegg",0,115000,"ubr,ubmp",-1,1,0],["dcso","ÿc8Prime Evil Soul","NORM",32,75,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invdiabsoul",0,10,"ubr",-1,1,0],["dgr","Dagger","1H DAGGER NORM WEAPON",20,3,0,1,2,[1,1,1],1,35,309,0,0,-1,0,0,0,0,0,0,[1,4,0,0,0,0],-20,1,"9dg",32,"invdgr",2,60,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["dhn","Diablo's Horn","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invfang",0,115000,"ubr,ubor",-1,1,0],["dir","Dirk","1H DAGGER NORM WEAPON",20,9,0,1,2,[1,1,1],1,35,309,0,0,-1,0,25,0,0,0,0,[3,9,0,0,0,0],0,1,"9di",40,"invdir",2,532,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["dr1","Wolf Head","ARMOR CLASS DRU HELM NORM",9,4,0,2,2,[2,3,3],3,35,0,0,0,-1,16,0,3,8,11,0,0,0,0,"dr6",20,"invdr1",8,364,"pelt,helm,drui,armo,clas",5,1,0],["dr2","Hawk Helm","ARMOR CLASS DRU HELM NORM",9,8,0,2,2,[2,3,3],3,35,0,0,0,-1,20,0,6,4,15,0,0,0,0,"dr7",20,"invdr2",8,664,"pelt,helm,drui,armo,clas",5,1,0],["dr3","Antlers","ARMOR CLASS DRU HELM NORM",9,16,0,2,2,[2,3,3],3,35,0,0,0,-1,24,0,12,18,24,0,0,0,0,"dr8",20,"invdr3",8,2832,"pelt,helm,drui,armo,clas",5,1,0],["dr4","Falcon Mask","ARMOR CLASS DRU HELM NORM",9,20,0,2,2,[2,3,3],3,35,0,0,0,-1,28,0,15,12,28,0,0,0,0,"dr9",20,"invdr4",8,3332,"pelt,helm,drui,armo,clas",5,1,0],["dr5","Spirit Mask","ARMOR CLASS DRU HELM NORM",9,24,0,2,2,[2,3,3],3,35,0,0,0,-1,30,0,18,22,35,0,0,0,0,"dra",20,"invdr5",8,5670,"pelt,helm,drui,armo,clas",5,1,0],["dr6","Alpha Helm","ARMOR CLASS DRU EXC HELM",9,35,0,2,2,[2,3,3],3,35,0,0,0,-1,44,0,26,52,62,0,0,0,0,"drb",20,"invdr1",8,16300,"pelt,helm,drui,armo,clas",5,1,0],["dr7","Griffon Headdress","ARMOR CLASS DRU EXC HELM",9,40,0,2,2,[2,3,3],3,35,0,0,0,-1,50,0,30,46,68,0,0,0,0,"drc",20,"invdr2",8,18564,"pelt,helm,drui,armo,clas",5,1,0],["dr8","Hunter's Guise","ARMOR CLASS DRU EXC HELM",9,46,0,2,2,[2,3,3],3,35,0,0,0,-1,56,0,29,67,81,0,0,0,0,"drd",20,"invdr3",8,27768,"pelt,helm,drui,armo,clas",5,1,0],["dr9","Sacred Feathers","ARMOR CLASS DRU EXC HELM",9,50,0,2,2,[2,3,3],3,35,0,0,0,-1,62,0,32,58,87,0,0,0,0,"dre",20,"invdr4",8,29518,"pelt,helm,drui,armo,clas",5,1,0],["dra","Totemic Mask","ARMOR CLASS DRU EXC HELM",9,55,0,2,2,[2,3,3],3,35,0,0,0,-1,65,0,41,73,98,0,0,0,0,"drf",20,"invdr5",8,38127,"pelt,helm,drui,armo,clas",5,1,0],["drb","Blood Spirit","ARMOR CLASS DRU ELT HELM",9,62,0,2,2,[2,3,3],3,35,0,0,0,-1,86,0,46,101,145,0,0,0,0,"",20,"invdr1",8,61755,"pelt,helm,drui,armo,clas",5,1,0],["drc","Sun Spirit","ARMOR CLASS DRU ELT HELM",9,69,0,2,2,[2,3,3],3,35,0,0,0,-1,95,0,51,98,147,0,0,0,0,"",20,"invdr2",8,68617,"pelt,helm,drui,armo,clas",5,1,0],["drd","Earth Spirit","ARMOR CLASS DRU ELT HELM",9,76,0,2,2,[2,3,3],3,35,0,0,0,-1,104,0,57,107,152,0,0,0,0,"",20,"invdr3",8,79730,"pelt,helm,drui,armo,clas",5,1,0],["dre","Sky Spirit","ARMOR CLASS DRU ELT HELM",9,83,0,2,2,[2,3,3],3,35,0,0,0,-1,113,0,62,103,155,0,0,0,0,"",20,"invdr4",8,86575,"pelt,helm,drui,armo,clas",5,1,0],["drf","Dream Spirit","ARMOR CLASS DRU ELT HELM",9,85,0,2,2,[2,3,3],3,35,0,0,0,-1,118,0,66,109,159,0,0,0,0,"",20,"invdr5",8,92143,"pelt,helm,drui,armo,clas",5,1,0],["ear","Ear","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invear",0,0,"play,misc",-1,1,0],["elx","Elixir","MISC NORM",32,21,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invpot",0,20,"elix,misc",-1,1,0],["eyz","Eye","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inveye",0,45,"body,misc",-1,1,0],["fed","Festering Essence of Destruction","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invfed",0,10000,"ubr",-1,1,0],["fhl","Full Helm","ARMOR HELM NORM",17,15,0,2,2,[2,2,2],2,33,0,0,0,-1,41,0,0,23,26,0,0,0,0,"xhl",30,"invfhl",8,3095,"helm,armo",-1,1,0],["fla","Flail","1H MACE NORM TMACE WEAPON",24,19,0,2,3,[3,4,5],5,33,308,0,0,-1,41,35,0,0,0,0,[1,24,0,0,0,0],-10,2,"9fl",60,"invfla",2,1412,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["flb","Flamberge","2H NORM SWORD WEAPON",29,27,0,2,4,[3,4,5],5,33,308,0,0,-1,70,49,0,0,0,0,[9,15,13,26,0,0],-10,3,"9fb",100,"invflb",2,2400,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["flc","Falchion","1H NORM SWORD WEAPON",29,11,0,1,3,[2,2,2],2,33,308,0,0,-1,33,0,0,0,0,0,[9,17,0,0,0,0],20,2,"9fc",64,"invflc",2,683,"swor,1han,mgen,weap,mele,gen",-1,1,0],["fld","Field Plate","ARMOR CHEST NORM",13,28,0,2,3,[3,3,3],3,33,0,0,0,-1,55,0,0,100,102,0,0,0,0,"xld",48,"invfld",8,23841,"tors,armo",-1,1,0],["flg","Flag","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invflag",0,98,"body,misc",-1,1,0],["fng","Fang","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invfang",0,80,"body,misc",-1,1,0],["fort","ÿc4Orb of Fortification","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"fortify",0,15000,"fort",-1,1,0],["ful","Full Plate Mail","ARMOR CHEST NORM",13,37,0,2,3,[3,4,4],4,33,0,0,0,-1,80,0,0,145,150,0,0,0,0,"xul",70,"invful",8,47192,"tors,armo",-1,1,0],["g33","The Gidbinn","1H DAGGER NORM WEAPON",20,0,0,1,2,[2,2,2],2,3,0,0,0,-1,15,25,0,0,0,0,[3,7,0,0,0,0],-20,1,"9dg",30,"invg33",2,666,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["g34","The Golden Bird","NORM",32,0,0,1,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invgbi",0,100,"ques",-1,1,0],["gax","Great Axe","2H AXE NORM WEAPON",21,23,0,2,4,[4,5,6],6,33,308,0,0,-1,63,39,0,0,0,0,[0,0,9,30,0,0],-10,4,"9ga",100,"invgax",2,1916,"axe,2han,mgen,weap,mele,gen",-1,2,0],["gcb","Chipped Sapphire","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,5],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgsba",0,500,"gems,gem0,gem,ggms,sock,ggm,misc",-1,1,0],["gcg","Chipped Emerald","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,3],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgsga",0,500,"geme,gem0,gem,ggme,sock,ggm,misc",-1,1,0],["gcr","Chipped Ruby","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,4],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgsra",0,500,"gemr,gem0,gem,ggmr,sock,ggm,misc",-1,1,0],["gcv","Chipped Amethyst","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,1],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgsva",0,500,"gema,gem0,gem,ggma,sock,ggm,misc",-1,1,0],["gcw","Chipped Diamond","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,2],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgswa",0,500,"gemd,gem0,gem,ggmd,sock,ggm,misc",-1,1,0],["gcy","Chipped Topaz","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,6],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invgsya",0,500,"gemt,gem0,gem,ggmt,sock,ggm,misc",-1,1,0],["gfb","Flawed Sapphire","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,5],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgsbb",0,1500,"gems,gem1,gem,ggms,sock,ggm,misc",-1,1,0],["gfg","Flawed Emerald","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,3],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgsgb",0,1500,"geme,gem1,gem,ggme,sock,ggm,misc",-1,1,0],["gfr","Flawed Ruby","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,4],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgsrb",0,1500,"gemr,gem1,gem,ggmr,sock,ggm,misc",-1,1,0],["gfv","Flawed Amethyst","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,1],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgsvb",0,1500,"gema,gem1,gem,ggma,sock,ggm,misc",-1,1,0],["gfw","Flawed Diamond","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,2],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgswb",0,1500,"gemd,gem1,gem,ggmd,sock,ggm,misc",-1,1,0],["gfy","Flawed Topaz","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,6],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invgsyb",0,1500,"gemt,gem1,gem,ggmt,sock,ggm,misc",-1,1,0],["ghm","Great Helm","ARMOR HELM NORM",17,23,0,2,2,[2,2,3],3,33,0,0,0,-1,63,0,0,30,35,0,0,0,0,"xhm",40,"invghm",8,6177,"helm,armo",-1,1,0],["gis","Giant Sword","2H NORM SWORD WEAPON",29,21,0,1,4,[3,4,4],4,33,308,0,0,-1,56,34,0,0,0,0,[3,16,9,28,0,0],0,3,"9gs",100,"invgis",2,1459,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["gix","Giant Axe","2H AXE NORM WEAPON",21,27,0,2,3,[4,5,6],6,33,308,0,0,-1,70,0,0,0,0,0,[0,0,22,45,0,0],10,3,"9gi",100,"invgix",2,2410,"axe,2han,mgen,weap,mele,gen",-1,2,0],["glb","Flawless Sapphire","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,5],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsbd",0,15000,"gems,gg3s,gem,ggms,ggm3,sock,ggm,misc",-1,1,0],["glbs","Flawless Sapphire (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,5],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsbds",0,10,"gg3s,gsm3,ggms,ggm3,gsm,ggm",-1,1,0],["gld","Gold","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invgld",0,0,"gold,misc",-1,1,0],["glg","Flawless Emerald","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,3],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsgd",0,15000,"geme,gg3e,gem,ggme,ggm3,sock,ggm,misc",-1,1,0],["glgs","Flawless Emerald (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,3],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsgds",0,10,"gg3e,gsm3,ggme,ggm3,gsm,ggm",-1,1,0],["glr","Flawless Ruby","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,4],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsrd",0,15000,"gemr,gg3r,gem,ggmr,ggm3,sock,ggm,misc",-1,1,0],["glrs","Flawless Ruby (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,4],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsrds",0,10,"gg3r,gsm3,ggmr,ggm3,gsm,ggm",-1,1,0],["glv","Glaive","1H JAV NORM THROWING WEAPON",23,23,0,1,4,[2,3,3],3,49,308,0,0,-1,52,35,0,0,0,0,[5,17,0,0,16,22],20,3,"9gl",10,"invglv",2,1482,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["glw","Flawless Diamond","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,2],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgswd",0,15000,"gemd,gg3d,gem,ggmd,ggm3,sock,ggm,misc",-1,1,0],["glws","Flawless Diamond (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,2],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgswds",0,10,"gg3d,gsm3,ggmd,ggm3,gsm,ggm",-1,1,0],["gly","Flawless Topaz","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,6],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsyd",0,15000,"gemt,gg3t,gem,ggmt,ggm3,sock,ggm,misc",-1,1,0],["glys","Flawless Topaz (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,6],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsyds",0,10,"gg3t,gsm3,ggmt,ggm3,gsm,ggm",-1,1,0],["gma","Great Maul","2H HAMMER MACE NORM WEAPON",24,32,0,2,3,[3,4,6],6,33,308,0,0,-1,99,0,0,0,0,0,[0,0,38,58,0,0],20,3,"9gm",120,"invgma",2,3215,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["gpb","Perfect Sapphire","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,5],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsbe",0,30000,"gems,gg4s,gem,ggms,ggm4,sock,ggm,misc",-1,1,0],["gpbs","Perfect Sapphire (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,5],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsbes",0,10,"gg4s,gsm4,ggms,ggm4,gsm,ggm",-1,1,0],["gpg","Perfect Emerald","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,3],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsge",0,30000,"geme,gg4e,gem,ggme,ggm4,sock,ggm,misc",-1,1,0],["gpgs","Perfect Emerald (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,3],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsges",0,10,"gg4e,gsm4,ggme,ggm4,gsm,ggm",-1,1,0],["gpl","Strangling Gas Potion","1H NORM THROWING WEAPON",32,8,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,6,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgps",0,40,"tpot,thro,weap,rng",-1,1,1],["gpm","Choking Gas Potion","1H NORM THROWING WEAPON",32,20,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,16,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgpm",0,120,"tpot,thro,weap,rng",-1,1,1],["gpr","Perfect Ruby","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,4],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsre",0,30000,"gemr,gg4r,gem,ggmr,ggm4,sock,ggm,misc",-1,1,0],["gprs","Perfect Ruby (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,4],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsres",0,10,"gg4r,gsm4,ggmr,ggm4,gsm,ggm",-1,1,0],["gps","Rancid Gas Potion","1H NORM THROWING WEAPON",32,32,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,24,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgpl",0,200,"tpot,thro,weap,rng",-1,1,1],["gpv","Perfect Amethyst","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,1],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsve",0,30000,"gema,gg4a,gem,ggma,ggm4,sock,ggm,misc",-1,1,0],["gpvs","Perfect Amethyst (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,1],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsves",0,10,"gg4a,gsm4,ggma,ggm4,gsm,ggm",-1,1,0],["gpw","Perfect Diamond","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,2],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgswe",0,30000,"gemd,gg4d,gem,ggmd,ggm4,sock,ggm,misc",-1,1,0],["gpws","Perfect Diamond (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,2],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgswes",0,10,"gg4d,gsm4,ggmd,ggm4,gsm,ggm",-1,1,0],["gpy","Perfect Topaz","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,6],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsye",0,30000,"gemt,gg4t,gem,ggmt,ggm4,sock,ggm,misc",-1,1,0],["gpys","Perfect Topaz (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,6],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invgsyes",0,10,"gg4t,gsm4,ggmt,ggm4,gsm,ggm",-1,1,0],["gsb","Sapphire","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,5],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgsbc",0,5000,"gems,gem2,gem,ggms,sock,ggm,misc",-1,1,0],["gsc","Grand Scepter","1H NORM SCEPTER WEAPON",27,15,0,1,3,[3,3,3],3,35,308,0,0,-1,37,0,0,0,0,0,[8,18,0,0,0,0],10,2,"9qs",120,"invgsc",2,1109,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["gsd","Great Sword","2H NORM SWORD WEAPON",29,33,0,2,4,[3,4,6],6,33,308,0,0,-1,100,60,0,0,0,0,[12,20,25,42,0,0],10,3,"9gd",100,"invgsd",2,3451,"swor,2hsw,mgen,2han,mele,gen,weap",-1,2,0],["gsg","Emerald","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,3],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgsgc",0,5000,"geme,gem2,gem,ggme,sock,ggm,misc",-1,1,0],["gsr","Ruby","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,4],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgsrc",0,5000,"gemr,gem2,gem,ggmr,sock,ggm,misc",-1,1,0],["gsv","Amethyst","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,1],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgsvc",0,5000,"gema,gem2,gem,ggma,sock,ggm,misc",-1,1,0],["gsw","Diamond","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,2],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgswc",0,5000,"gemd,gem2,gem,ggmd,sock,ggm,misc",-1,1,0],["gsy","Topaz","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,6],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invgsyc",0,5000,"gemt,gem2,gem,ggmt,sock,ggm,misc",-1,1,0],["gth","Gothic Plate","ARMOR CHEST NORM",13,32,0,2,3,[3,4,4],4,33,0,0,0,-1,70,0,0,124,128,0,0,0,0,"xth",55,"invgth",8,34646,"tors,armo",-1,1,0],["gts","Gothic Shield","ARMOR NORM SHIELD",18,30,0,2,4,[3,3,3],3,33,0,0,0,-1,60,0,0,30,35,20,[7,20,0,0,0,0],0,0,"xts",40,"invgts",2,8000,"shie,shld,armo,seco",-1,1,0],["gwn","Grim Wand","1H NORM WAND WEAPON",30,26,1,1,2,[2,2,2],2,35,0,0,0,-1,0,0,0,0,0,0,[5,11,0,0,0,0],0,0,"9gw",30,"invgwn",2,2098,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["gzv","Flawless Amethyst","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,1],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsvd",0,15000,"gema,gg3a,gem,ggma,ggm3,sock,ggm,misc",-1,1,0],["gzvs","Flawless Amethyst (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,1],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invgsvds",0,10,"gg3a,gsm3,ggma,ggm3,gsm,ggm",-1,1,0],["hal","Halberd","2H NORM POLEARM WEAPON",25,29,0,2,4,[3,4,6],6,33,308,0,0,-1,75,47,0,0,0,0,[0,0,12,45,0,0],0,4,"9h9",110,"invhal",2,2706,"pole,2han,mele,pas,weap",-1,2,0],["hax","Hand Axe","1H AXE NORM WEAPON",21,3,0,1,3,[2,2,2],2,33,308,0,0,-1,0,0,0,0,0,0,[3,6,0,0,0,0],0,2,"9ha",56,"invhax",2,170,"axe,1han,mgen,weap,mele,gen",-1,1,0],["hbl","Plated Belt","ARMOR BELT NORM",14,27,0,2,1,[0,0,0],0,33,0,0,0,-1,60,0,0,8,11,0,0,0,0,"zhb",24,"invhbl",8,2068,"belt,armo",-1,1,0],["hbt","Greaves","ARMOR BOOTS NORM",15,27,0,2,2,[0,0,0],0,33,0,0,0,-1,70,0,0,12,15,0,[10,20,0,0,0,0],0,0,"xhb",24,"invhbt",8,2954,"boot,armo",-1,1,0],["hbw","Hunter's Bow","2H BOW NORM WEAPON",19,5,0,2,3,[3,4,4],4,96,0,0,0,-1,0,28,0,0,0,0,[0,0,2,6,0,0],-10,0,"8hb",32,"invhbw",8,350,"bow,miss,rng,weap",-1,2,0],["hdm","Horadric Malus","1H HAMMER MACE NORM WEAPON",24,0,0,1,2,[2,2,2],2,1,0,0,0,-1,15,15,0,0,0,0,[6,15,0,0,0,0],20,2,"9wh",55,"invhmr",2,600,"hamm,1han,blun,weap,mgen,mele,gen",-1,1,0],["hfh","Hell Forge Hammer","1H HAMMER MACE NORM WEAPON",24,0,0,2,3,[3,4,5],5,1029,0,0,0,-1,0,0,0,0,0,0,[6,15,0,0,0,0],0,2,"9wh",55,"invhfh",2,600,"hamm,1han,blun,weap,mgen,mele,gen",-1,1,0],["hgl","Gauntlets","ARMOR GLOVES NORM",16,27,0,2,2,[0,0,0],0,33,0,0,0,-1,60,0,0,12,15,0,0,0,0,"xhg",24,"invhgl",8,2964,"glov,armo",-1,1,0],["hla","Hard Leather Armor","ARMOR CHEST NORM",13,5,0,2,3,[2,2,2],2,33,0,0,0,-1,20,0,0,23,25,0,0,0,0,"xla",28,"invhla",8,1060,"tors,armo",-1,1,0],["hlm","Helm","ARMOR HELM NORM",17,11,0,2,2,[2,2,2],2,33,0,0,0,-1,26,0,0,15,18,0,0,0,0,"xlm",24,"invhlm",8,1558,"helm,armo",-1,1,0],["hp1","Minor Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhp1",0,30,"hpot,poti,misc",-1,1,0],["hp2","Light Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhp2",0,75,"hpot,poti,misc",-1,1,0],["hp3","Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhp3",0,125,"hpot,poti,misc",-1,1,0],["hp4","Greater Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhp4",0,250,"hpot,poti,misc",-1,1,0],["hp5","Super Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhp5",0,500,"hpot,poti,misc",-1,1,0],["hpf","Full Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrpl",0,150,"hpot,poti,misc",-1,1,0],["hpo","Healing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrps",0,30,"hpot,poti,misc",-1,1,0],["hrb","Herb","MISC NORM",32,3,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhrb",0,75,"herb,misc",-1,1,0],["hrn","Horn","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhorn",0,48,"body,misc",-1,1,0],["hrt","Heart","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhrt",0,60,"body,misc",-1,1,0],["hst","Horadric Staff","2H NORM STAFF WEAPON",28,0,0,1,4,[4,4,4],4,1031,0,0,0,-1,30,0,0,0,0,0,[0,0,12,20,0,0],0,3,"8bs",50,"invhst",8,1223,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["hxb","Heavy Crossbow","2H NORM WEAPON XBOW",19,24,0,2,4,[3,4,6],6,96,0,0,0,-1,60,40,0,0,0,0,[0,0,20,33,0,0],10,0,"8hx",50,"invhxb",8,4096,"xbow,miss,rng,weap",-1,2,0],["ibk","Tome of Identify","MISC NORM",32,0,0,1,2,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrbk",0,200,"book,misc",-1,1,0],["ice","Malah's Potion","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invxyz",0,10000,"ques",-1,1,0],["imma","ÿc4Arcane Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimma",0,50000,"imma",-1,1,0],["imra","ÿc4Zakarum Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimra",0,200000,"imra",-1,1,0],["imrn","ÿc4Demonic Cube","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimrn",0,100000,"imrn",-1,1,0],["irma","ÿc4Infused Arcane Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimma_ready",0,50000,"irma",-1,1,0],["irra","ÿc4Infused Zakarum Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimra_ready",0,200000,"irra",-1,1,0],["irrn","ÿc4Infused Demonic Cube","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invimrn_ready",0,100000,"irrn",-1,1,0],["isc","Scroll of Identify","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrsc",0,80,"scro,misc",-1,1,0],["ivea","ÿc4Corrupted Assassin's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_assassin",0,10,"ubr",-1,1,0],["iveb","ÿc4Corrupted Barbarian's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_barbarian",0,10,"ubr",-1,1,0],["ived","ÿc4Corrupted Druid's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_druid",0,10,"ubr",-1,1,0],["iven","ÿc4Corrupted Necromancer's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_necromancer",0,10,"ubr",-1,1,0],["ivep","ÿc4Corrupted Paladin's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_paladin",0,10,"ubr",-1,1,0],["ives","ÿc4Corrupted Sorceress's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_sorceress",0,10,"ubr",-1,1,0],["ivez","ÿc4Corrupted Amazon's Ear","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inv_ear_amazon",0,10,"ubr",-1,1,0],["iwss","ÿc;Catalyst Shardÿc/","NORM",32,60,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invforcemap",0,50,"corr",-1,1,0],["j34","A Jade Figurine","NORM",32,0,0,1,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invjbi",0,100,"ques",-1,1,0],["jav","Javelin","1H JAV NORM THROWING WEAPON",23,1,0,1,3,[1,1,1],1,49,308,0,0,-1,0,0,0,0,0,0,[1,5,0,0,6,10],-10,3,"9ja",4,"invjav",8,300,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["jaw","Jawbone","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invjaw",0,75,"body,misc",-1,1,0],["jew","Jewel","MISC NORM",0,1,0,1,1,[0,0,0],0,352,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invgswe",0,1000,"jewl,jewg,sock,misc",-1,1,0],["jewf","Jewel Fragments","NORM",32,99,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invjewf",0,200,"jewf,jewg",-1,1,0],["key","Key","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invkey",0,45,"key,misc",-1,1,0],["kit","Kite Shield","ARMOR NORM SHIELD",18,15,0,2,3,[3,3,3],3,33,0,0,0,-1,47,0,0,16,18,8,[4,11,0,0,0,0],0,0,"xit",30,"invkit",2,2129,"shie,shld,armo,seco",-1,1,0],["kri","Kris","1H DAGGER NORM WEAPON",20,17,0,1,3,[2,3,3],3,35,309,0,0,-1,0,45,0,0,0,0,[2,11,0,0,0,0],-20,1,"9kr",48,"invkrs",2,1227,"knif,1han,mgen,asm,weap,mele,gen",-1,1,0],["ktr","Katar","1H CLASS NORM SIN WEAPON",6,1,0,1,3,[2,2,2],2,35,308,0,0,-1,20,20,0,0,0,0,[5,8,0,0,0,0],-10,2,"9ar",96,"invktr",2,82,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["lax","Large Axe","2H AXE NORM WEAPON",21,6,0,2,3,[4,4,4],4,33,308,0,0,-1,35,0,0,0,0,0,[0,0,6,13,0,0],-10,3,"9la",60,"invlax",2,354,"axe,2han,mgen,weap,mele,gen",-1,2,0],["lbb","Long Battle Bow","2H BOW NORM WEAPON",19,23,0,2,4,[3,4,6],6,96,0,0,0,-1,40,50,0,0,0,0,[0,0,7,18,0,0],10,0,"8l8",44,"invlbb",8,1545,"bow,miss,rng,weap",-1,2,0],["lbl","Sash","ARMOR BELT NORM",14,3,0,2,1,[0,0,0],0,33,0,0,0,-1,0,0,0,2,2,0,0,0,0,"zlb",12,"invlbl",8,64,"belt,armo",-1,1,0],["lbox","ÿc4Larzuk's Puzzlebox","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invlbox",0,1112065,"lbox",-1,1,0],["lbt","Boots","ARMOR BOOTS NORM",15,3,0,2,2,[0,0,0],0,33,0,0,0,-1,0,0,0,2,3,0,[3,8,0,0,0,0],0,0,"xlb",12,"invlbt",8,80,"boot,armo",-1,1,0],["lbw","Long Bow","2H BOW NORM WEAPON",19,8,0,2,4,[3,4,5],5,96,0,0,0,-1,22,19,0,0,0,0,[0,0,5,10,0,0],0,0,"8lb",28,"invlbw",8,490,"bow,miss,rng,weap",-1,2,0],["lea","Leather Armor","ARMOR CHEST NORM",13,3,0,2,3,[2,2,2],2,33,0,0,0,-1,15,0,0,15,17,0,0,0,0,"xea",24,"invlea",8,481,"tors,armo",-1,1,0],["leg","Wirt's Leg","1H CLUB MACE NORM WEAPON",24,0,0,1,3,[3,3,3],3,3,308,0,0,-1,0,0,0,0,0,0,[2,8,0,0,0,0],-10,2,"9cl",66,"invleg",8,20,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["lgl","Leather Gloves","ARMOR GLOVES NORM",16,3,0,2,2,[0,0,0],0,33,0,0,0,-1,0,0,0,2,3,0,0,0,0,"xlg",12,"invlgl",8,80,"glov,armo",-1,1,0],["llmr","ÿc;Lilith's Mirror","NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"lilithmirror",0,99999,"ubru",-1,1,0],["lmal","Larzuk's Malus","NORM",32,80,0,1,2,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhmr",0,654500,"lmal",-1,1,0],["lpp","ÿc4Larzuk's Puzzlepiece","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invlpp",0,1112065,"lpp",-1,1,0],["lrg","Large Shield","ARMOR NORM SHIELD",18,11,0,2,3,[3,3,3],3,33,0,0,0,-1,34,0,0,12,14,12,[3,6,0,0,0,0],0,0,"xrg",24,"invlrg",2,1214,"shie,shld,armo,seco",-1,1,0],["lsd","Long Sword","1H NORM SWORD WEAPON",29,20,0,2,3,[3,4,4],4,33,308,0,0,-1,55,39,0,0,0,0,[3,19,0,0,0,0],-10,2,"9ls",88,"invlsd",2,1520,"swor,1han,mgen,weap,mele,gen",-1,1,0],["lst","Long Staff","2H NORM STAFF WEAPON",28,8,1,1,4,[3,3,3],3,35,312,0,0,-1,0,0,0,0,0,0,[0,0,2,8,0,0],0,3,"8ls",60,"invlst",8,463,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["lsvl","ÿc;Vial of Lightsong","NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"lightsong",0,99999,"ubru",-1,1,0],["ltp","Light Plate","ARMOR CHEST NORM",13,35,0,2,3,[3,3,3],3,33,0,0,0,-1,41,0,0,93,99,0,0,0,0,"xtp",60,"invltp",8,28327,"tors,armo",-1,1,0],["luca","ÿc8Shadow of Hatred","NORM",32,99,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invluca",0,115000,"ubr,ubmp",-1,1,0],["lucb","ÿc8Demonic Insignia","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invlucb",0,10,"ubr",-1,1,0],["lucc","ÿc8Talisman of Transgression","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invlucc",0,10,"ubr",-1,1,0],["lucd","ÿc8Flesh of Malic","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invlucd",0,10,"ubr",-1,1,0],["luv","The Black Tower Key","MISC NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmph",0,99999,"key,misc",-1,1,0],["lwb","Long War Bow","2H BOW NORM WEAPON",19,31,0,2,4,[3,4,6],6,96,0,0,0,-1,50,65,0,0,0,0,[0,0,3,23,0,0],10,0,"8lw",55,"invlwb",8,3575,"bow,miss,rng,weap",-1,2,0],["lxb","Light Crossbow","2H NORM WEAPON XBOW",19,6,0,2,3,[3,3,3],3,96,0,0,0,-1,21,27,0,0,0,0,[0,0,8,11,0,0],-10,0,"8lx",30,"invlxb",8,803,"xbow,miss,rng,weap",-1,2,0],["mac","Mace","1H MACE NORM TMACE WEAPON",24,8,0,1,3,[2,2,2],2,33,308,0,0,-1,27,0,0,0,0,0,[3,10,0,0,0,0],0,2,"9ma",120,"invmac",2,463,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["mau","Maul","2H HAMMER MACE NORM WEAPON",24,21,0,2,4,[3,4,6],6,33,308,0,0,-1,69,0,0,0,0,0,[0,0,30,43,0,0],10,4,"9m9",120,"invmau",2,1670,"hamm,2han,blun,weap,mgen,mele,gen",-1,2,0],["mbl","Belt","ARMOR BELT NORM",14,12,0,2,1,[0,0,0],0,33,0,0,0,-1,25,0,0,5,5,0,0,0,0,"zmb",16,"invmbl",8,495,"belt,armo",-1,1,0],["mbr","Mephisto's Brain","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbrnz",0,115000,"ubr,ubor",-1,1,0],["mbt","Chain Boots","ARMOR BOOTS NORM",15,12,0,2,2,[0,0,0],0,33,0,0,0,-1,30,0,0,8,9,0,[6,14,0,0,0,0],0,0,"xmb",16,"invmbt",8,854,"boot,armo",-1,1,0],["mgl","Chain Gloves","ARMOR GLOVES NORM",16,12,0,2,2,[0,0,0],0,33,0,0,0,-1,25,0,0,8,9,0,0,0,0,"xmg",16,"invmgl",8,859,"glov,armo",-1,1,0],["mp1","Minor Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmp1",0,60,"mpot,poti,misc",-1,1,0],["mp2","Light Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmp2",0,150,"mpot,poti,misc",-1,1,0],["mp3","Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmp3",0,300,"mpot,poti,misc",-1,1,0],["mp4","Greater Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmp4",0,500,"mpot,poti,misc",-1,1,0],["mp5","Super Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmp5",0,1000,"mpot,poti,misc",-1,1,0],["mpf","Full Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbpl",0,150,"mpot,poti,misc",-1,1,0],["mpi","Military Pick","1H AXE NORM WEAPON",21,19,0,2,3,[4,5,6],6,33,308,0,0,-1,49,33,0,0,0,0,[7,11,0,0,0,0],-10,2,"9mp",52,"invmpi",2,1421,"axe,1han,mgen,weap,mele,gen",-1,1,0],["mpo","Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbps",0,30,"mpot,poti,misc",-1,1,0],["msf","Shaft of the Horadric Staff","2H NORM STAFF WEAPON",28,0,0,1,3,[3,3,3],3,1031,0,0,0,-1,25,0,0,0,0,0,[0,0,10,15,0,0],0,3,"8bs",45,"invmsf",8,1223,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["msk","Mask","ARMOR HELM NORM",17,19,0,2,2,[2,2,3],3,33,0,0,0,-1,23,0,0,9,27,0,0,0,0,"xsk",20,"invmsk",2,2857,"helm,armo",-1,1,0],["mss","Mephisto's Soulstone","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmss",0,0,"ques",-1,1,0],["mst","Morning Star","1H MACE NORM TMACE WEAPON",24,13,0,1,3,[3,3,3],3,33,308,0,0,-1,36,0,0,0,0,0,[7,16,0,0,0,0],10,2,"9mt",144,"invmst",2,844,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["mxb","Crossbow","2H NORM WEAPON XBOW",19,15,0,2,3,[3,4,4],4,96,0,0,0,-1,40,33,0,0,0,0,[0,0,11,19,0,0],0,0,"8mx",40,"invmxb",8,2345,"xbow,miss,rng,weap",-1,2,0],["ne1","Preserved Head","ARMOR CLASS NEC NORM SHIELD",10,4,0,2,2,[2,2,2],2,35,305,0,0,-1,12,0,3,2,5,3,0,0,0,"ne6",20,"invne1",2,128,"head,shld,necr,armo,seco,clas",2,1,0],["ne2","Zombie Head","ARMOR CLASS NEC NORM SHIELD",10,8,0,2,2,[2,2,2],2,35,305,0,0,-1,14,0,6,4,8,5,0,0,0,"ne7",20,"invne2",2,418,"head,shld,necr,armo,seco,clas",2,1,0],["ne3","Unraveller Head","ARMOR CLASS NEC NORM SHIELD",10,16,0,2,2,[2,2,2],2,35,305,0,0,-1,18,0,12,6,10,8,0,0,0,"ne8",20,"invne3",2,1070,"head,shld,necr,armo,seco,clas",2,1,0],["ne4","Gargoyle Head","ARMOR CLASS NEC NORM SHIELD",10,20,0,2,2,[2,2,2],2,35,305,0,0,-1,20,0,15,10,16,10,0,0,0,"ne9",20,"invne4",2,2164,"head,shld,necr,armo,seco,clas",2,1,0],["ne5","Demon Head","ARMOR CLASS NEC NORM SHIELD",10,24,0,2,2,[2,2,2],2,35,305,0,0,-1,25,0,18,15,20,12,0,0,0,"nea",20,"invne5",2,3475,"head,shld,necr,armo,seco,clas",2,1,0],["ne6","Mummified Trophy","ARMOR CLASS EXC NEC SHIELD",10,33,0,2,2,[2,3,3],3,35,305,0,0,-1,38,0,24,38,48,3,0,0,0,"neb",20,"invne1",2,11590,"head,shld,necr,armo,seco,clas",2,1,0],["ne7","Fetish Trophy","ARMOR CLASS EXC NEC SHIELD",10,39,0,2,2,[2,3,3],3,35,305,0,0,-1,41,0,29,41,52,5,0,0,0,"neg",20,"invne2",2,14839,"head,shld,necr,armo,seco,clas",2,1,0],["ne8","Sexton Trophy","ARMOR CLASS EXC NEC SHIELD",10,45,0,2,2,[2,3,3],3,35,305,0,0,-1,47,0,33,44,55,8,0,0,0,"ned",20,"invne3",2,18169,"head,shld,necr,armo,seco,clas",2,1,0],["ne9","Cantor Trophy","ARMOR CLASS EXC NEC SHIELD",10,49,0,2,2,[2,3,3],3,35,305,0,0,-1,50,0,36,50,64,10,0,0,0,"nee",20,"invne4",2,22750,"head,shld,necr,armo,seco,clas",2,1,0],["nea","Hierophant Trophy","ARMOR CLASS EXC NEC SHIELD",10,54,0,2,2,[2,3,3],3,35,305,0,0,-1,58,0,40,58,70,12,0,0,0,"nef",20,"invne5",2,27993,"head,shld,necr,armo,seco,clas",2,1,0],["neb","Minion Skull","ARMOR CLASS ELT NEC SHIELD",10,59,0,2,2,[2,3,3],3,35,305,0,0,-1,77,0,44,95,139,3,0,0,0,"",20,"invne1",2,56131,"head,shld,necr,armo,seco,clas",2,1,0],["ned","Overseer Skull","ARMOR CLASS ELT NEC SHIELD",10,66,0,2,2,[2,3,3],3,35,305,0,0,-1,91,0,49,98,142,8,0,0,0,"",20,"invne3",2,64122,"head,shld,necr,armo,seco,clas",2,1,0],["nee","Succubus Skull","ARMOR CLASS ELT NEC SHIELD",10,81,0,2,2,[2,3,3],3,35,305,0,0,-1,95,0,60,100,146,10,0,0,0,"",20,"invne4",2,80462,"head,shld,necr,armo,seco,clas",2,1,0],["nef","Bloodlord Skull","ARMOR CLASS ELT NEC SHIELD",10,85,0,2,2,[2,3,3],3,35,305,0,0,-1,106,0,65,103,148,12,0,0,0,"",20,"invne5",2,86238,"head,shld,necr,armo,seco,clas",2,1,0],["neg","Hellspawn Skull","ARMOR CLASS ELT NEC SHIELD",10,67,0,2,2,[2,3,3],3,35,305,0,0,-1,82,0,50,96,141,5,0,0,0,"",20,"invne2",2,64437,"head,shld,necr,armo,seco,clas",2,1,0],["ob1","Eagle Orb","1H CLASS NORM SOR WEAPON",8,1,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,0,0,0,0,[2,5,0,0,0,0],-10,0,"ob6",40,"invob1",8,168,"orb,weap,sorc,clas",1,1,0],["ob2","Sacred Globe","1H CLASS NORM SOR WEAPON",8,8,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,0,0,0,0,[3,8,0,0,0,0],-10,0,"ob7",60,"invob2",8,463,"orb,weap,sorc,clas",1,1,0],["ob3","Smoked Sphere","1H CLASS NORM SOR WEAPON",8,12,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,8,0,0,0,[4,10,0,0,0,0],0,0,"ob8",70,"invob3",8,766,"orb,weap,sorc,clas",1,1,0],["ob4","Clasped Orb","1H CLASS NORM SOR WEAPON",8,17,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,13,0,0,0,[5,12,0,0,0,0],0,0,"ob9",80,"invob4",8,1223,"orb,weap,sorc,clas",1,1,0],["ob5","Jared's Stone","1H CLASS NORM SOR WEAPON",8,24,1,1,3,[2,3,3],4,35,303,0,0,-1,0,0,18,0,0,0,[8,18,0,0,0,0],10,0,"oba",100,"invob5",8,1985,"orb,weap,sorc,clas",1,1,0],["ob6","Glowing Orb","1H CLASS EXC SOR WEAPON",8,32,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,24,0,0,0,[8,21,0,0,0,0],-10,0,"obb",40,"invob1",8,804,"orb,weap,sorc,clas",1,1,0],["ob7","Crystalline Globe","1H CLASS EXC SOR WEAPON",8,37,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,27,0,0,0,[10,26,0,0,0,0],-10,0,"obc",60,"invob2",8,1689,"orb,weap,sorc,clas",1,1,0],["ob8","Cloudy Sphere","1H CLASS EXC SOR WEAPON",8,41,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,30,0,0,0,[11,29,0,0,0,0],0,0,"obd",70,"invob3",8,2598,"orb,weap,sorc,clas",1,1,0],["ob9","Sparkling Ball","1H CLASS EXC SOR WEAPON",8,46,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,34,0,0,0,[13,32,0,0,0,0],0,0,"obe",80,"invob4",8,3969,"orb,weap,sorc,clas",1,1,0],["oba","Swirling Crystal","1H CLASS EXC SOR WEAPON",8,50,1,1,3,[2,3,3],4,35,303,0,0,-1,0,0,37,0,0,0,[18,42,0,0,0,0],10,0,"obf",100,"invob5",8,6255,"orb,weap,sorc,clas",1,1,0],["obb","Heavenly Stone","1H CLASS ELT SOR WEAPON",8,59,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,44,0,0,0,[21,46,0,0,0,0],-10,0,"",40,"invob1",8,21051,"orb,weap,sorc,clas",1,1,0],["obc","Eldritch Orb","1H CLASS ELT SOR WEAPON",8,67,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,50,0,0,0,[18,50,0,0,0,0],-10,0,"",60,"invob2",8,19367,"orb,weap,sorc,clas",1,1,0],["obd","Demon Heart","1H CLASS ELT SOR WEAPON",8,75,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,56,0,0,0,[23,55,0,0,0,0],0,0,"",70,"invob3",8,22094,"orb,weap,sorc,clas",1,1,0],["obe","Vortex Orb","1H CLASS ELT SOR WEAPON",8,84,1,1,2,[2,2,2],4,35,303,0,0,-1,0,0,63,0,0,0,[12,66,0,0,0,0],0,0,"",80,"invob4",8,25207,"orb,weap,sorc,clas",1,1,0],["obf","Dimensional Shard","1H CLASS ELT SOR WEAPON",8,85,1,1,3,[2,3,3],4,35,303,0,0,-1,0,0,66,0,0,0,[30,53,0,0,0,0],10,0,"",100,"invob5",8,20065,"orb,weap,sorc,clas",1,1,0],["opl","Fulminating Potion","1H NORM THROWING WEAPON",32,4,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,0,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invops",0,24,"tpot,thro,weap,rng",-1,1,1],["opm","Exploding Potion","1H NORM THROWING WEAPON",32,16,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,12,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invopm",0,80,"tpot,thro,weap,rng",-1,1,1],["ops","Oil Potion","1H NORM THROWING WEAPON",32,28,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,20,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invopl",0,150,"tpot,thro,weap,rng",-1,1,1],["pa1","Targe","ARMOR CLASS DIN NORM SHIELD",11,4,0,2,2,[3,4,4],4,33,304,0,0,-1,16,0,3,8,12,10,[2,6,0,0,0,0],0,0,"pa6",20,"invpa1",0,384,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa2","Rondache","ARMOR CLASS DIN NORM SHIELD",11,8,0,2,2,[3,4,4],4,33,304,0,0,-1,26,0,6,10,18,15,[3,9,0,0,0,0],0,0,"pa7",30,"invpa2",0,982,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa3","Heraldic Shield","ARMOR CLASS DIN NORM SHIELD",11,16,0,2,4,[3,4,4],4,33,304,0,0,-1,40,0,12,16,26,20,[4,12,0,0,0,0],0,0,"pa8",40,"invpa3",0,2816,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa4","Aerin Shield","ARMOR CLASS DIN NORM SHIELD",11,20,0,2,4,[3,4,4],4,33,304,0,0,-1,50,0,15,26,36,22,[7,16,0,0,0,0],0,0,"pa9",50,"invpa4",0,5158,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa5","Crown Shield","ARMOR CLASS DIN NORM SHIELD",11,24,0,2,2,[3,4,4],4,33,304,0,0,-1,65,0,18,30,40,25,[7,20,0,0,0,0],0,0,"paa",60,"invpa5",0,6935,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa6","Akaran Targe","ARMOR CLASS DIN EXC SHIELD",11,35,0,2,2,[3,4,4],4,33,304,0,0,-1,44,0,26,101,125,10,[13,17,0,0,0,0],0,0,"pab",20,"invpa1",0,32500,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa7","Akaran Rondache","ARMOR CLASS DIN EXC SHIELD",11,40,0,2,2,[3,4,4],4,33,304,0,0,-1,59,0,30,113,137,15,[17,22,0,0,0,0],0,0,"pac",30,"invpa2",0,40941,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa8","Protector Shield","ARMOR CLASS DIN EXC SHIELD",11,46,0,2,4,[3,4,4],4,33,304,0,0,-1,69,0,34,129,153,20,[20,26,0,0,0,0],0,0,"pad",40,"invpa3",0,52947,"ashd,shld,pala,armo,seco,clas",3,1,0],["pa9","Gilded Shield","ARMOR CLASS DIN EXC SHIELD",11,51,0,2,4,[3,4,4],4,33,304,0,0,-1,89,0,38,144,168,22,[21,30,0,0,0,0],0,0,"pae",50,"invpa4",0,64807,"ashd,shld,pala,armo,seco,clas",3,1,0],["paa","Royal Shield","ARMOR CLASS DIN EXC SHIELD",11,55,0,2,2,[3,4,4],4,33,304,0,0,-1,114,0,41,156,181,23,[25,34,0,0,0,0],0,0,"paf",60,"invpa5",0,75374,"ashd,shld,pala,armo,seco,clas",3,1,0],["pab","Sacred Targe","ARMOR CLASS DIN ELT SHIELD",11,63,0,2,2,[3,4,4],4,33,304,0,0,-1,86,0,47,109,136,25,[22,70,0,0,0,0],0,0,"",45,"invpa1",0,72618,"ashd,shld,pala,armo,seco,clas",3,1,0],["pac","Sacred Rondache","ARMOR CLASS DIN ELT SHIELD",11,70,0,2,2,[3,4,4],4,33,304,0,0,-1,109,0,52,130,155,27,[35,58,0,0,0,0],0,0,"",68,"invpa2",0,85659,"ashd,shld,pala,armo,seco,clas",3,1,0],["pad","Kurast Shield","ARMOR CLASS DIN ELT SHIELD",11,74,0,2,4,[3,4,4],4,33,304,0,0,-1,124,0,55,166,185,29,[10,82,0,0,0,0],0,0,"",55,"invpa3",0,97676,"ashd,shld,pala,armo,seco,clas",3,1,0],["pae","Zakarum Shield","ARMOR CLASS DIN ELT SHIELD",11,82,0,2,4,[3,4,4],4,33,304,0,0,-1,142,0,61,185,214,31,[46,46,0,0,0,0],0,0,"",65,"invpa4",0,120042,"ashd,shld,pala,armo,seco,clas",3,1,0],["paf","Vortex Shield","ARMOR CLASS DIN ELT SHIELD",11,85,0,2,2,[3,4,4],4,33,304,0,0,-1,148,0,66,205,243,32,[5,87,0,0,0,0],0,0,"",90,"invpa5",0,139860,"ashd,shld,pala,armo,seco,clas",3,1,0],["pax","Poleaxe","2H NORM POLEARM WEAPON",25,21,0,2,4,[3,4,5],5,33,308,0,0,-1,62,0,0,0,0,0,[0,0,18,39,0,0],10,4,"9pa",130,"invpax",2,1701,"pole,2han,mele,pas,weap",-1,2,0],["pik","Pike","2H NORM SPEAR WEAPON",26,24,0,2,4,[3,4,6],6,33,308,0,0,-1,60,45,0,0,0,0,[0,0,14,63,0,0],20,4,"9p9",50,"invpik",8,2023,"spea,2han,mele,pas,weap",-1,2,0],["pil","Pilum","1H JAV NORM THROWING WEAPON",23,10,0,1,3,[2,2,2],2,49,308,0,0,-1,0,45,0,0,0,0,[4,9,0,0,7,20],0,3,"9pi",6,"invpil",8,768,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["pk1","Key of Terror","NORM",32,0,0,1,2,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"terkey",0,115000,"ubr",-1,1,0],["pk2","Key of Hate","NORM",32,0,0,1,2,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"hatkey",0,115000,"ubr",-1,1,0],["pk3","Key of Destruction","NORM",32,0,0,1,2,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmph",0,115000,"ubr",-1,1,0],["plt","Plate Mail","ARMOR CHEST NORM",13,24,0,2,3,[3,3,3],3,33,0,0,0,-1,65,0,0,103,108,0,0,0,0,"xlt",60,"invplt",8,22335,"tors,armo",-1,1,0],["pvpp","Dueling Mana Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmppvp",0,1,"mpot,poti,misc",-1,1,0],["qbr","Khalim's Brain","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbrnz",0,60,"ques",-1,1,0],["qey","Khalim's Eye","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"inveye",0,45,"ques",-1,1,0],["qf1","Khalim's Flail","1H MACE NORM TMACE WEAPON",24,0,0,2,3,[3,3,3],3,1029,0,0,0,-1,41,35,0,0,0,0,[1,15,0,0,0,0],-10,2,"9fl",30,"invqf1",2,1412,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["qf2","Khalim's Will","1H MACE NORM TMACE WEAPON",24,0,0,2,3,[3,3,3],3,1029,0,0,0,-1,0,0,0,0,0,0,[1,15,0,0,0,0],-10,2,"9fl",30,"invqf2",2,1412,"mace,1han,blun,weap,mgen,mele,gen",-1,1,0],["qhr","Khalim's Heart","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhrt",0,60,"ques",-1,1,0],["qll","Quill","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invquil",0,32,"body,misc",-1,1,0],["qui","Quilted Armor","ARMOR CHEST NORM",13,1,0,2,3,[2,2,2],2,33,0,0,0,-1,12,0,0,9,11,0,0,0,0,"xui",20,"invqlt",8,140,"tors,armo",-1,1,0],["r01","ÿc8El Rune","MISC NORM",32,11,0,1,1,[0,0,0],0,112,0,0,1,-1,0,0,11,0,0,0,0,0,0,"",0,"invrEl",0,560,"rune,r01g,sock,rung,misc",-1,1,0],["r01s","ÿc8El Rune (old)","NORM",32,11,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,11,0,0,0,0,0,0,"",0,"invrsEl",0,560,"runs,r01g,rung",-1,1,0],["r02","ÿc8Eld Rune","MISC NORM",32,11,0,1,1,[0,0,0],0,112,0,0,2,-1,0,0,11,0,0,0,0,0,0,"",0,"invrEld",0,560,"rune,r02g,sock,rung,misc",-1,1,0],["r02s","ÿc8Eld Rune (old)","NORM",32,11,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,11,0,0,0,0,0,0,"",0,"invrsEld",0,560,"runs,r02g,rung",-1,1,0],["r03","ÿc8Tir Rune","MISC NORM",32,13,0,1,1,[0,0,0],0,112,0,0,3,-1,0,0,13,0,0,0,0,0,0,"",0,"invrTir",0,1260,"rune,r03g,sock,rung,misc",-1,1,0],["r03s","ÿc8Tir Rune (old)","NORM",32,13,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,13,0,0,0,0,0,0,"",0,"invrsTir",0,1260,"runs,r03g,rung",-1,1,0],["r04","ÿc8Nef Rune","MISC NORM",32,13,0,1,1,[0,0,0],0,112,0,0,4,-1,0,0,13,0,0,0,0,0,0,"",0,"invrNef",0,1260,"rune,r04g,sock,rung,misc",-1,1,0],["r04s","ÿc8Nef Rune (old)","NORM",32,13,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,13,0,0,0,0,0,0,"",0,"invrsNef",0,1260,"runs,r04g,rung",-1,1,0],["r05","ÿc8Eth Rune","MISC NORM",32,15,0,1,1,[0,0,0],0,112,0,0,5,-1,0,0,15,0,0,0,0,0,0,"",0,"invrEth",0,2240,"rune,r05g,sock,rung,misc",-1,1,0],["r05s","ÿc8Eth Rune (old)","NORM",32,15,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,15,0,0,0,0,0,0,"",0,"invrsEth",0,2240,"runs,r05g,rung",-1,1,0],["r06","ÿc8Ith Rune","MISC NORM",32,15,0,1,1,[0,0,0],0,112,0,0,6,-1,0,0,15,0,0,0,0,0,0,"",0,"invrIth",0,2240,"rune,r06g,sock,rung,misc",-1,1,0],["r06s","ÿc8Ith Rune (old)","NORM",32,15,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,15,0,0,0,0,0,0,"",0,"invrsIth",0,2240,"runs,r06g,rung",-1,1,0],["r07","ÿc8Tal Rune","MISC NORM",32,17,0,1,1,[0,0,0],0,112,0,0,7,-1,0,0,17,0,0,0,0,0,0,"",0,"invrTal",0,3500,"rune,r07g,sock,rung,misc",-1,1,0],["r07s","ÿc8Tal Rune (old)","NORM",32,17,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,17,0,0,0,0,0,0,"",0,"invrsTal",0,3500,"runs,r07g,rung",-1,1,0],["r08","ÿc8Ral Rune","MISC NORM",32,19,0,1,1,[0,0,0],0,112,0,0,8,-1,0,0,19,0,0,0,0,0,0,"",0,"invrRal",0,5040,"rune,r08g,sock,rung,misc",-1,1,0],["r08s","ÿc8Ral Rune (old)","NORM",32,19,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,19,0,0,0,0,0,0,"",0,"invrsRal",0,5040,"runs,r08g,rung",-1,1,0],["r09","ÿc8Ort Rune","MISC NORM",32,21,0,1,1,[0,0,0],0,112,0,0,9,-1,0,0,21,0,0,0,0,0,0,"",0,"invrOrt",0,6860,"rune,r09g,sock,rung,misc",-1,1,0],["r09s","ÿc8Ort Rune (old)","NORM",32,21,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,21,0,0,0,0,0,0,"",0,"invrsOrt",0,6860,"runs,r09g,rung",-1,1,0],["r10","ÿc8Thul Rune","MISC NORM",32,23,0,1,1,[0,0,0],0,112,0,0,10,-1,0,0,23,0,0,0,0,0,0,"",0,"invrThul",0,8960,"rune,r10g,sock,rung,r1pg,misc",-1,1,0],["r10s","ÿc8Thul Rune (old)","NORM",32,23,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,23,0,0,0,0,0,0,"",0,"invrsThul",0,8960,"runs,r10g,rung,r1pg",-1,1,0],["r11","ÿc8Amn Rune","MISC NORM",32,25,0,1,1,[0,0,0],0,112,0,0,11,-1,0,0,25,0,0,0,0,0,0,"",0,"invrAmn",0,11340,"rune,r11g,sock,rung,r1pg,misc",-1,1,0],["r11s","ÿc8Amn Rune (old)","NORM",32,25,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,25,0,0,0,0,0,0,"",0,"invrsAmn",0,11340,"runs,r11g,rung,r1pg",-1,1,0],["r12","ÿc8Sol Rune","MISC NORM",32,27,0,1,1,[0,0,0],0,112,0,0,12,-1,0,0,27,0,0,0,0,0,0,"",0,"invrSol",0,14000,"rune,r12g,sock,rung,r1pg,misc",-1,1,0],["r12s","ÿc8Sol Rune (old)","NORM",32,27,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,27,0,0,0,0,0,0,"",0,"invrsSol",0,14000,"runs,r12g,rung,r1pg",-1,1,0],["r13","ÿc8Shael Rune","MISC NORM",32,29,0,1,1,[0,0,0],0,112,0,0,13,-1,0,0,29,0,0,0,0,0,0,"",0,"invrShae",0,16940,"rune,r13g,sock,rung,r1pg,misc",-1,1,0],["r13s","ÿc8Shael Rune (old)","NORM",32,29,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,29,0,0,0,0,0,0,"",0,"invrsShael",0,16940,"runs,r13g,rung,r1pg",-1,1,0],["r14","ÿc8Dol Rune","MISC NORM",32,31,0,1,1,[0,0,0],0,112,0,0,14,-1,0,0,31,0,0,0,0,0,0,"",0,"invrDol",0,20160,"rune,r14g,sock,rung,r1pg,misc",-1,1,0],["r14s","ÿc8Dol Rune (old)","NORM",32,31,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,31,0,0,0,0,0,0,"",0,"invrsDol",0,20160,"runs,r14g,rung,r1pg",-1,1,0],["r15","ÿc8Hel Rune","MISC NORM",32,33,0,1,1,[0,0,0],0,112,0,0,15,-1,0,0,0,0,0,0,0,0,0,"",0,"invrHel",0,1715,"rune,r15g,sock,rung,r1pg,misc",-1,1,0],["r15s","ÿc8Hel Rune (old)","NORM",32,33,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrsHel",0,1715,"runs,r15g,rung,r1pg",-1,1,0],["r16","ÿc8Io Rune","MISC NORM",32,35,0,1,1,[0,0,0],0,112,0,0,16,-1,0,0,35,0,0,0,0,0,0,"",0,"invrIo",0,27440,"rune,r16g,sock,rung,r1pg,misc",-1,1,0],["r16s","ÿc8Io Rune (old)","NORM",32,35,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,35,0,0,0,0,0,0,"",0,"invrsIo",0,27440,"runs,r16g,rung,r1pg",-1,1,0],["r17","ÿc8Lum Rune","MISC NORM",32,37,0,1,1,[0,0,0],0,112,0,0,17,-1,0,0,37,0,0,0,0,0,0,"",0,"invrLum",0,31500,"rune,r17g,sock,rung,r1pg,misc",-1,1,0],["r17s","ÿc8Lum Rune (old)","NORM",32,37,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,37,0,0,0,0,0,0,"",0,"invrsLum",0,31500,"runs,r17g,rung,r1pg",-1,1,0],["r18","ÿc8Ko Rune","MISC NORM",32,39,0,1,1,[0,0,0],0,112,0,0,18,-1,0,0,39,0,0,0,0,0,0,"",0,"invrKo",0,35840,"rune,r18g,sock,rung,r1pg,misc",-1,1,0],["r18s","ÿc8Ko Rune (old)","NORM",32,39,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,39,0,0,0,0,0,0,"",0,"invrsKo",0,35840,"runs,r18g,rung,r1pg",-1,1,0],["r19","ÿc8Fal Rune","MISC NORM",32,41,0,1,1,[0,0,0],0,112,0,0,19,-1,0,0,41,0,0,0,0,0,0,"",0,"invrFal",0,40460,"rune,r19g,sock,rung,r1pg,misc",-1,1,0],["r19s","ÿc8Fal Rune (old)","NORM",32,41,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,41,0,0,0,0,0,0,"",0,"invrsFal",0,40460,"runs,r19g,rung,r1pg",-1,1,0],["r20","ÿc8Lem Rune","MISC NORM",32,43,0,1,1,[0,0,0],0,112,0,0,20,-1,0,0,43,0,0,0,0,0,0,"",0,"invrLem",0,45360,"rune,r20g,sock,rung,r1pg,misc",-1,1,0],["r20s","ÿc8Lem Rune (old)","NORM",32,43,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,43,0,0,0,0,0,0,"",0,"invrsLem",0,45360,"runs,r20g,rung,r1pg",-1,1,0],["r21","ÿc8Pul Rune","MISC NORM",32,45,0,1,1,[0,0,0],0,112,0,0,21,-1,0,0,45,0,0,0,0,0,0,"",0,"invrPul",0,50540,"rune,r21g,sock,rung,r1pg,misc",-1,1,0],["r21s","ÿc8Pul Rune (old)","NORM",32,45,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,45,0,0,0,0,0,0,"",0,"invrsPul",0,50540,"runs,r21g,rung,r1pg",-1,1,0],["r22","ÿc8Um Rune","MISC NORM",32,47,0,1,1,[0,0,0],0,112,0,0,22,-1,0,0,47,0,0,0,0,0,0,"",0,"invrUm",0,56000,"rune,r22g,sock,rung,r1pg,misc",-1,1,0],["r22s","ÿc8Um Rune (old)","NORM",32,47,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,47,0,0,0,0,0,0,"",0,"invrsUm",0,56000,"runs,r22g,rung,r1pg",-1,1,0],["r23","ÿc8Mal Rune","MISC NORM",32,49,0,1,1,[0,0,0],0,112,0,0,23,-1,0,0,49,0,0,0,0,0,0,"",0,"invrMal",0,61740,"rune,r23g,sock,rung,r1pg,misc",-1,1,0],["r23s","ÿc8Mal Rune (old)","NORM",32,49,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,49,0,0,0,0,0,0,"",0,"invrsMal",0,61740,"runs,r23g,rung,r1pg",-1,1,0],["r24","ÿc8Ist Rune","MISC NORM",32,51,0,1,1,[0,0,0],0,112,0,0,24,-1,0,0,51,0,0,0,0,0,0,"",0,"invrIst",0,67760,"rune,r24g,sock,rung,r1pg,misc",-1,1,0],["r24s","ÿc8Ist Rune (old)","NORM",32,51,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,51,0,0,0,0,0,0,"",0,"invrsIst",0,67760,"runs,r24g,rung,r1pg",-1,1,0],["r25","ÿc8Gul Rune","MISC NORM",32,53,0,1,1,[0,0,0],0,112,0,0,25,-1,0,0,53,0,0,0,0,0,0,"",0,"invrGul",0,74060,"rune,r25g,sock,rung,r1pg,misc",-1,1,0],["r25s","ÿc8Gul Rune (old)","NORM",32,53,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,53,0,0,0,0,0,0,"",0,"invrsGul",0,74060,"runs,r25g,rung,r1pg",-1,1,0],["r26","ÿc8Vex Rune","MISC NORM",32,55,0,1,1,[0,0,0],0,112,0,0,26,-1,0,0,55,0,0,0,0,0,0,"",0,"invrVex",0,80640,"rune,r26g,sock,rung,r1pg,misc",-1,1,0],["r26s","ÿc8Vex Rune (old)","NORM",32,55,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,55,0,0,0,0,0,0,"",0,"invrsVex",0,80640,"runs,r26g,rung,r1pg",-1,1,0],["r27","ÿc8Ohm Rune","MISC NORM",32,57,0,1,1,[0,0,0],0,112,0,0,27,-1,0,0,57,0,0,0,0,0,0,"",0,"invrOhm",0,87500,"rune,r27g,sock,rung,r1pg,misc",-1,1,0],["r27s","ÿc8Ohm Rune (old)","NORM",32,57,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,57,0,0,0,0,0,0,"",0,"invrsOhm",0,87500,"runs,r27g,rung,r1pg",-1,1,0],["r28","ÿc8Lo Rune","MISC NORM",32,59,0,1,1,[0,0,0],0,112,0,0,28,-1,0,0,59,0,0,0,0,0,0,"",0,"invrLo",0,94640,"rune,r28g,sock,rung,r1pg,misc",-1,1,0],["r28s","ÿc8Lo Rune (old)","NORM",32,59,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,59,0,0,0,0,0,0,"",0,"invrsLo",0,94640,"runs,r28g,rung,r1pg",-1,1,0],["r29","ÿc8Sur Rune","MISC NORM",32,61,0,1,1,[0,0,0],0,112,0,0,29,-1,0,0,61,0,0,0,0,0,0,"",0,"invrSur",0,102060,"rune,r29g,sock,rung,r1pg,misc",-1,1,0],["r29s","ÿc8Sur Rune (old)","NORM",32,61,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,61,0,0,0,0,0,0,"",0,"invrsSur",0,102060,"runs,r29g,rung,r1pg",-1,1,0],["r30","ÿc8Ber Rune","MISC NORM",32,63,0,1,1,[0,0,0],0,112,0,0,30,-1,0,0,63,0,0,0,0,0,0,"",0,"invrBer",0,109760,"rune,r30g,sock,rung,r1pg,misc",-1,1,0],["r30s","ÿc8Ber Rune (old)","NORM",32,63,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,63,0,0,0,0,0,0,"",0,"invrsBer",0,109760,"runs,r30g,rung,r1pg",-1,1,0],["r31","ÿc8Jah Rune","MISC NORM",32,65,0,1,1,[0,0,0],0,112,0,0,31,-1,0,0,65,0,0,0,0,0,0,"",0,"invrJo",0,117740,"rune,r31g,sock,rung,r1pg,misc",-1,1,0],["r31s","ÿc8Jah Rune (old)","NORM",32,65,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,65,0,0,0,0,0,0,"",0,"invrsJah",0,117740,"runs,r31g,rung,r1pg",-1,1,0],["r32","ÿc8Cham Rune","MISC NORM",32,67,0,1,1,[0,0,0],0,112,0,0,32,-1,0,0,67,0,0,0,0,0,0,"",0,"invrCham",0,126000,"rune,r32g,sock,rung,r1pg,misc",-1,1,0],["r32s","ÿc8Cham Rune (old)","NORM",32,67,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,67,0,0,0,0,0,0,"",0,"invrsCham",0,126000,"runs,r32g,rung,r1pg",-1,1,0],["r33","ÿc8Zod Rune","MISC NORM",32,69,0,1,1,[0,0,0],0,112,0,0,33,-1,0,0,69,0,0,0,0,0,0,"",0,"invrZod",0,134540,"rune,r33g,sock,rung,r1pg,misc",-1,1,0],["r33s","ÿc8Zod Rune (old)","NORM",32,69,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,69,0,0,0,0,0,0,"",0,"invrsZod",0,134540,"runs,r33g,rung,r1pg",-1,1,0],["ram","Amulet","JEWELRY MISC NORM",2,131,0,1,1,[1,1,1],1,1600,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invamu",0,2400,"amus,amul,misc",-1,1,0],["rar","Boneweave","ARMOR CHEST ELT",13,62,0,2,3,[3,4,6],6,1,0,0,0,-1,158,0,47,399,505,0,0,0,0,"",45,"invchn",8,227700,"tors,armo",-1,1,0],["rbe","Troll Belt","ARMOR BELT ELT",14,82,0,2,1,[1,1,1],1,1537,0,0,0,-1,151,0,62,59,66,0,0,0,0,"",18,"invtbl",8,41183,"bels,belt,armo",-1,1,0],["rera","ÿc4Horadrim Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrera",0,150000,"rera",-1,1,0],["rid","ÿc4Horadric Almanac","NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invRathmaIdBk",0,250,"ubru",-1,1,0],["rin","Ring","JEWELRY MISC NORM",1,1,0,1,1,[0,0,0],0,352,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrin",0,1800,"ring,misc",-1,1,0],["rkey","ÿc4Skeleton Key","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invskelkey",0,250,"ubru,key,misc",-1,1,0],["rng","Ring Mail","ARMOR CHEST NORM",13,11,0,2,3,[3,3,3],3,33,0,0,0,-1,36,0,0,49,51,0,0,0,0,"xng",26,"invrng",8,4428,"tors,armo",-1,1,0],["rpl","Large Red Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrpl",0,100,"hpot,poti,misc",-1,1,0],["rps","Small Red Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrps",0,100,"hpot,poti,misc",-1,1,0],["rrra","ÿc4Infused Horadrim Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invrera_ready",0,150000,"rrra",-1,1,0],["rtma","ÿc8Voidstone","NORM",32,99,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invvoidstone",0,115000,"ubr,ubmp",-1,1,0],["rtmf","ÿc8Ancient Bone Fragments","NORM",32,75,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"bonechips",0,10,"ubr",-1,1,0],["rtmo","ÿc8Trang-Oul's Jawbone","NORM",32,75,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invjaw",0,10,"ubr",-1,1,0],["rtmv","ÿc8Splinter of the Void","NORM",32,75,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invvoidsplinter",0,10,"ubr",-1,1,0],["rtp","ÿc4Horadric Navigator","NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invRathmaTpBk",0,250,"ubru",-1,1,0],["rvl","Full Rejuvenation Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invvpl",0,1500,"rpot,hpot,mpot,poti,misc",-1,1,0],["rvs","Rejuvenation Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invvps",0,400,"rpot,hpot,mpot,poti,misc",-1,1,0],["rxb","Repeating Crossbow","2H NORM WEAPON XBOW",19,33,0,2,3,[3,4,5],5,96,0,0,0,-1,40,50,0,0,0,0,[0,0,9,18,0,0],-40,0,"8rx",40,"invrxb",8,2739,"xbow,miss,rng,weap",-1,2,0],["sbb","Short Battle Bow","2H BOW NORM WEAPON",19,18,0,2,3,[3,4,5],5,96,0,0,0,-1,30,40,0,0,0,0,[0,0,6,12,0,0],0,0,"8s8",40,"invsbb",8,1045,"bow,miss,rng,weap",-1,2,0],["sbr","Sabre","1H NORM SWORD WEAPON",29,8,0,1,3,[2,2,2],2,33,308,0,0,-1,25,25,0,0,0,0,[3,8,0,0,0,0],-10,2,"9sb",64,"invsbr",2,466,"swor,1han,mgen,weap,mele,gen",-1,1,0],["sbw","Short Bow","2H BOW NORM WEAPON",19,1,0,2,3,[3,3,3],3,96,0,0,0,-1,0,15,0,0,0,0,[0,0,1,4,0,0],5,0,"8sb",20,"invsbw",8,100,"bow,miss,rng,weap",-1,2,0],["scl","Scale Mail","ARMOR CHEST NORM",13,13,0,2,3,[2,2,2],2,33,0,0,0,-1,44,0,0,61,63,0,0,0,0,"xcl",36,"invscl",8,6508,"tors,armo",-1,1,0],["scm","Scimitar","1H NORM SWORD WEAPON",29,5,0,1,3,[2,2,2],2,33,308,0,0,-1,0,21,0,0,0,0,[2,6,0,0,0,0],-20,2,"9sm",44,"invscm",2,274,"swor,1han,mgen,weap,mele,gen",-1,1,0],["scou","ÿc4Orb of Destruction","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invscou",0,50000,"scou",-1,1,0],["scp","Scepter","1H NORM SCEPTER WEAPON",27,3,0,1,3,[2,2,2],2,35,308,0,0,-1,25,0,0,0,0,0,[6,11,0,0,0,0],0,2,"9sc",100,"invscp",2,350,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["scrb","ÿc4Horadrim Scarab","NORM",32,87,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"scarab",0,250000,"scrb",-1,1,0],["scy","Scythe","2H NORM POLEARM WEAPON",25,15,0,2,4,[3,4,5],5,33,308,0,0,-1,41,41,0,0,0,0,[0,0,8,20,0,0],-10,4,"9s8",130,"invscy",2,848,"sc9,2han,pole,weap,mele,pas",-1,2,0],["scz","Scalp","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invscp",0,40,"body,misc",-1,1,0],["skc","Chipped Skull","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[1,7],0,-1,0,0,1,0,0,0,0,0,0,"",0,"invskc",0,1000,"gemz,gem0,gem,ggmz,sock,ggm,misc",-1,1,0],["skf","Flawed Skull","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[2,7],0,-1,0,0,5,0,0,0,0,0,0,"",0,"invskf",0,3000,"gemz,gem1,gem,ggmz,sock,ggm,misc",-1,1,0],["skl","Flawless Skull","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,7],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invskl",0,30000,"gemz,gg3z,gem,ggmz,ggm3,sock,ggm,misc",-1,1,0],["skls","Flawless Skull (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[4,7],0,-1,0,0,15,0,0,0,0,0,0,"",0,"invskls",0,10,"gg3z,gsm3,ggmz,ggm3,gsm,ggm",-1,1,0],["skp","Skull Cap","ARMOR HELM NORM",17,5,0,2,2,[2,2,2],2,33,0,0,0,-1,15,0,0,8,11,0,0,0,0,"xkp",18,"invskp",8,441,"helm,armo",-1,1,0],["skr","Scissors Katar","1H CLASS NORM SIN WEAPON",6,24,0,1,3,[2,3,3],3,35,308,0,0,-1,55,55,0,0,0,0,[10,19,0,0,0,0],-10,2,"9qr",136,"invskr",2,1535,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["sku","Skull","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[3,7],0,-1,0,0,12,0,0,0,0,0,0,"",0,"invsku",0,10000,"gemz,gem2,gem,ggmz,sock,ggm,misc",-1,1,0],["skz","Perfect Skull","MISC NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,7],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invskz",0,100000,"gemz,gg4z,gem,ggmz,ggm4,sock,ggm,misc",-1,1,0],["skzs","Perfect Skull (old)","NORM",32,0,0,1,1,[0,0,0],0,112,0,[5,7],0,-1,0,0,18,0,0,0,0,0,0,"",0,"invskzs",0,10,"gg4z,gsm4,ggmz,ggm4,gsm,ggm",-1,1,0],["sml","Small Shield","ARMOR NORM SHIELD",18,5,0,2,2,[2,2,2],2,33,0,0,0,-1,22,0,0,8,10,5,[2,3,0,0,0,0],0,0,"xml",16,"invsml",5,410,"shie,shld,armo,seco",-1,1,0],["sol","Soul","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invsple",0,100,"body,misc",-1,1,0],["spc","Spiked Club","1H CLUB MACE NORM WEAPON",24,4,0,1,3,[2,2,2],2,35,308,0,0,-1,0,0,0,0,0,0,[5,8,0,0,0,0],0,2,"9sp",72,"invspc",2,64,"club,1han,blun,weap,mgen,mele,gen",-1,1,0],["spe","Spleen","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invsple",0,85,"body,misc",-1,1,0],["spk","Spiked Shield","ARMOR NORM SHIELD",18,11,0,2,3,[3,3,3],3,33,315,0,0,-1,30,0,0,15,25,8,[9,16,0,0,0,0],0,0,"xpk",40,"invspk",8,1890,"shie,sshi,shld,armo,seco",-1,1,0],["spl","Splint Mail","ARMOR CHEST NORM",13,20,0,2,3,[3,3,3],3,33,0,0,0,-1,51,0,0,81,84,0,0,0,0,"xpl",30,"invspl",8,15489,"tors,armo",-1,1,0],["spr","Spear","2H NORM SPEAR WEAPON",26,5,0,2,4,[3,3,3],3,33,308,0,0,-1,0,20,0,0,0,0,[0,0,3,15,0,0],-10,4,"9sr",60,"invspr",8,300,"spea,2han,mele,pas,weap",-1,2,0],["spt","Spetum","2H NORM SPEAR WEAPON",26,20,0,2,4,[3,4,6],6,33,308,0,0,-1,54,35,0,0,0,0,[0,0,15,23,0,0],0,4,"9st",56,"invspt",8,1672,"spea,2han,mele,pas,weap",-1,2,0],["ssd","Short Sword","1H NORM SWORD WEAPON",29,1,0,1,3,[2,2,2],2,33,308,0,0,-1,0,0,0,0,0,0,[2,7,0,0,0,0],0,2,"9ss",48,"invssd",2,72,"swor,1han,mgen,weap,mele,gen",-1,1,0],["ssp","Short Spear","1H JAV NORM THROWING WEAPON",23,15,0,1,3,[2,2,2],2,49,308,0,0,-1,40,40,0,0,0,0,[2,13,0,0,10,22],10,3,"9s9",8,"invssp",8,1036,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["sst","Short Staff","2H NORM STAFF WEAPON",28,1,1,1,3,[2,2,2],2,35,312,0,0,-1,0,0,0,0,0,0,[0,0,1,5,0,0],-10,2,"8ss",40,"invsst",8,168,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["std","ÿc4Standard of Heroes","NORM",32,90,0,1,1,[0,0,0],0,116,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invflag",0,2000,"ques",-1,1,0],["stu","Studded Leather","ARMOR CHEST NORM",13,8,0,2,3,[2,2,2],2,33,0,0,0,-1,27,0,0,35,37,0,0,0,0,"xtu",32,"invstu",8,2385,"tors,armo",-1,1,0],["swb","Short War Bow","2H BOW NORM WEAPON",19,27,0,2,3,[3,4,5],5,96,0,0,0,-1,35,55,0,0,0,0,[0,0,6,14,0,0],0,0,"8sw",48,"invswb",8,2500,"bow,miss,rng,weap",-1,2,0],["t11","Ruins of Viz-Jun Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"invmpgr",0,10,"t1m,t1me,map",-1,1,0],["t12","Horazon's Memory Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"arcanemap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t13","Bastion Keep Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"bastionmap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t14","Sanatorium Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"librarymap",0,10,"t1m,t1me,map",-1,1,0],["t15","Royal Crypts Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"cryptsmap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t16","Ruined Cistern Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"a2sewersmap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t17","Halls of Torture Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"invmap_torturehalls",0,10,"t2m,t2me,t1m,map",-1,1,0],["t18","Poisoned Well Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"invmap_poisonedwell",0,10,"t1m,t1me,map",-1,1,0],["t21","Phlegethon Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"lavamap",0,10,"t1m,t1me,map",-1,1,0],["t22","Torajan Jungle Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"junglemap",0,10,"t1m,t1me,map",-1,1,0],["t23","Arreat Battlefield Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"siegemap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t24","Tomb of Zoltun Kulle Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"invmplb",0,10,"t1m,t1me,map",-1,1,0],["t25","Sewers of Harrogath Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"sewermap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t26","Shadows of Westmarch Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"westmarchmap",0,10,"t1m,t1me,map",-1,1,0],["t27","Demon Road Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"invmap_demonroad",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t28","Skovos Stronghold Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"invmap_skovoshold",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t29","Fortress of Aranoch Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"invmap_darktemple",0,10,"t2m,t2me,t1m,map",-1,1,0],["t2a","Descent from Mount Arreat Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"invmap_descent",0,10,"t2m,t2me,t1m,map",-1,1,0],["t31","River of Blood Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"invmpbd",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t32","Throne of Insanity Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"thronemap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t33","Lost Temple Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"spidermap",0,10,"t1m,t1me,map",-1,1,0],["t34","Ancestral Trial Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"icemap",0,10,"t1m,t1me,map",-1,1,0],["t35","Blood Moon Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"gravemap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t36","Fall of Caldeum Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,1,0,0,80,0,0,0,0,0,0,"",0,"caldeummap",0,10,"t1m,t1me,map",-1,1,0],["t37","Pandemonium Citadel Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"pandemmap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t38","Canyon of Sescheron Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"secheronmap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t39","Kehjistan Marketplace Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"marketmap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t3a","Ashen Plains Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,2,0,0,80,0,0,0,0,0,0,"",0,"ashesmap",0,10,"t2m,t2me,t1m,map",-1,1,0],["t3b","Kyovashad Map","NORM",32,60,0,1,1,[0,0,0],0,120,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"invmap_kyovashad",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t41","Cathedral of Light Map","NORM",32,80,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,80,0,0,0,0,0,0,"",0,"mausmap",0,10,"ubr",-1,1,0],["t42","Plains of Torment Map","NORM",32,80,0,1,1,[0,0,0],0,120,0,0,0,4,0,0,80,0,0,0,0,0,0,"",0,"hellholemap",0,10,"t4m,t4me,map",-1,1,0],["t43","Sanctuary of Sin Map","NORM",32,80,0,1,1,[0,0,0],0,120,0,0,0,4,0,0,80,0,0,0,0,0,0,"",0,"sanctuaryofsinmap",0,10,"t4m,t4me,map",-1,1,0],["t44","Steppes of Daken-Shar Map","NORM",32,80,0,1,1,[0,0,0],0,120,0,0,0,4,0,0,80,0,0,0,0,0,0,"",0,"invmap_dakenshar",0,10,"t4m,t4me,map",-1,1,0],["t51","Map","NORM",32,80,0,1,1,[0,0,0],0,1096,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t52","Map","NORM",32,80,0,1,1,[0,0,0],0,1096,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t53","Map","NORM",32,80,0,1,1,[0,0,0],0,1096,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t54","Map","NORM",32,80,0,1,1,[0,0,0],0,1096,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t55","Map","NORM",32,80,0,1,1,[0,0,0],0,1096,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t56","Map","NORM",32,80,0,1,1,[0,0,0],0,1128,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t57","Map","NORM",32,80,0,1,1,[0,0,0],0,1128,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t58","Map","NORM",32,80,0,1,1,[0,0,0],0,1128,0,0,0,5,0,0,80,0,0,0,0,0,0,"",0,"invmprd",0,10,"t5m,t5me,map",-1,1,0],["t61","Desert Duel Arena","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmappvpdesert",0,10,"pvpd",-1,1,0],["t62","Moor Duel Arena","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invmappvpmoor",0,10,"pvpm",-1,1,0],["t69","Ruined Cistern Map","NORM",32,80,0,1,1,[0,0,0],0,88,0,0,0,3,0,0,80,0,0,0,0,0,0,"",0,"a2sewersmap",0,10,"t3m,t3me,t2m,map,t1m",-1,1,0],["t99","Mesa Map","NORM",32,80,0,1,1,[0,0,0],0,88,0,0,0,4,0,0,80,0,0,0,0,0,0,"",0,"hellholemap",0,10,"t4m,t4me,map",-1,1,0],["tal","Tail","MISC NORM",32,0,0,1,1,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invtail",0,63,"body,misc",-1,1,0],["tax","Throwing Axe","1H AXE NORM THROWING WEAPON",22,7,0,1,2,[1,1,1],1,49,308,0,0,-1,0,40,0,0,0,0,[4,7,0,0,7,8],10,1,"9ta",12,"invtax",2,606,"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen",-1,1,1],["tbk","Tome of Town Portal","MISC NORM",32,0,0,1,2,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbbk",0,250,"book,misc",-1,1,0],["tbl","Heavy Belt","ARMOR BELT NORM",14,20,0,2,1,[0,0,0],0,33,0,0,0,-1,45,0,0,6,6,0,0,0,0,"ztb",18,"invtbl",8,963,"belt,armo",-1,1,0],["tbt","Light Plated Boots","ARMOR BOOTS NORM",15,20,0,2,2,[0,0,0],0,33,0,0,0,-1,50,0,0,9,11,0,[8,18,0,0,0,0],0,0,"xtb",18,"invtbt",8,1630,"boot,armo",-1,1,0],["tch","Torch","MISC NORM",32,0,0,1,2,[0,0,0],0,64,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invtrch",0,50,"torc,misc",-1,1,0],["tes","Twisted Essence of Suffering","NORM",32,0,0,1,1,[0,0,0],0,80,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invtes",0,10000,"ubr",-1,1,0],["tgl","Light Gauntlets","ARMOR GLOVES NORM",16,20,0,2,2,[0,0,0],0,33,0,0,0,-1,45,0,0,9,11,0,0,0,0,"xtg",18,"invtgl",8,1635,"glov,armo",-1,1,0],["tkf","Throwing Knife","1H DAGGER NORM THROWING WEAPON",22,2,0,1,2,[1,1,1],1,49,327,0,0,-1,0,21,0,0,0,0,[2,3,0,0,4,5],0,1,"9tk",8,"invtkn",2,352,"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen",-1,1,1],["toa","Token of Absolution","NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invtoa",0,500000,"toa",-1,1,0],["tow","Tower Shield","ARMOR NORM SHIELD",18,22,0,2,3,[3,3,3],3,33,0,0,0,-1,75,0,0,22,25,24,[5,23,0,0,0,0],0,0,"xow",60,"invtow",2,4249,"shie,shld,armo,seco",-1,1,0],["tpcl","Freezing Potion","1H NORM THROWING WEAPON",32,28,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,20,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invcpl",0,150,"tpot,thro,weap,rng",-1,1,1],["tpcm","Frost Potion","1H NORM THROWING WEAPON",32,16,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,12,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invcpm",0,80,"tpot,thro,weap,rng",-1,1,1],["tpcs","Chilling Potion","1H NORM THROWING WEAPON",32,4,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,0,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invcps",0,24,"tpot,thro,weap,rng",-1,1,1],["tpfl","Oil Potion","1H NORM THROWING WEAPON",32,28,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,20,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invopl",0,150,"tpot,thro,weap,rng",-1,1,1],["tpfm","Exploding Potion","1H NORM THROWING WEAPON",32,16,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,12,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invopm",0,80,"tpot,thro,weap,rng",-1,1,1],["tpfs","Fulminating Potion","1H NORM THROWING WEAPON",32,4,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,0,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invops",0,24,"tpot,thro,weap,rng",-1,1,1],["tpgl","Rancid Gas Potion","1H NORM THROWING WEAPON",32,32,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,24,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgpl",0,200,"tpot,thro,weap,rng",-1,1,1],["tpgm","Choking Gas Potion","1H NORM THROWING WEAPON",32,20,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,16,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgpm",0,120,"tpot,thro,weap,rng",-1,1,1],["tpgs","Strangling Gas Potion","1H NORM THROWING WEAPON",32,8,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,6,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invgps",0,40,"tpot,thro,weap,rng",-1,1,1],["tpll","Shock Potion","1H NORM THROWING WEAPON",32,32,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,24,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invlpl",0,200,"tpot,thro,weap,rng",-1,1,1],["tplm","Static Potion","1H NORM THROWING WEAPON",32,20,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,16,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invlpm",0,120,"tpot,thro,weap,rng",-1,1,1],["tpls","Charged Potion","1H NORM THROWING WEAPON",32,8,0,1,1,[0,0,0],0,752,0,0,0,-1,0,0,6,0,0,0,[0,1,0,0,0,0],0,0,"",2,"invlps",0,40,"tpot,thro,weap,rng",-1,1,1],["tr1","Horadric Scroll","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invhscr",0,0,"ques",-1,1,0],["tr2","Scroll of Resistance","NORM",32,0,0,2,2,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invscb",0,0,"ques",-1,1,0],["tri","Trident","2H NORM SPEAR WEAPON",26,9,0,2,4,[3,4,4],4,33,308,0,0,-1,38,24,0,0,0,0,[0,0,9,15,0,0],0,4,"9tr",70,"invtri",8,683,"spea,2han,mele,pas,weap",-1,2,0],["tsc","Scroll of Town Portal","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invbsc",0,100,"scro,misc",-1,1,0],["tsp","Throwing Spear","1H JAV NORM THROWING WEAPON",23,29,0,1,4,[2,3,3],3,49,308,0,0,-1,0,65,0,0,0,0,[5,15,0,0,12,30],-10,3,"9ts",12,"invtsp",2,1836,"jave,1han,comb,spea,weap,mele,thro,pas,rng",-1,1,1],["uap","Shako","ARMOR ELT HELM",17,58,0,2,2,[2,2,2],2,33,0,0,0,-1,50,0,43,98,141,0,0,0,0,"",12,"invcap",8,56307,"helm,armo",-1,1,0],["uar","Sacred Armor","ARMOR CHEST ELT",13,85,0,2,3,[3,4,4],4,33,0,0,0,-1,232,0,66,633,730,0,0,0,0,"",60,"invaar",8,373558,"tors,armo",-1,1,0],["uba","ÿc8Relic of the Ancients","NORM",32,80,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invuba",0,10,"ubr",-1,1,0],["ubaa","ÿc8Sigil of Madawc","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invubaa",0,10,"ubr",-1,1,0],["ubab","ÿc8Sigil of Talic","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invubab",0,10,"ubr",-1,1,0],["ubac","ÿc8Sigil of Korlic","NORM",32,80,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invubac",0,10,"ubr",-1,1,0],["ubtm","ÿc8Pandemonium Talisman","NORM",32,99,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"uberammy",0,10,"ubr",-1,1,0],["ucl","Loricated Mail","ARMOR CHEST ELT",13,73,0,2,3,[3,4,4],4,33,0,0,0,-1,149,0,55,428,495,0,0,0,0,"",36,"invscl",8,262166,"tors,armo",-1,1,0],["uea","Wyrmhide","ARMOR CHEST ELT",13,67,0,2,3,[3,4,4],4,33,0,0,0,-1,84,0,50,287,322,0,0,0,0,"",24,"invlea",8,226927,"tors,armo",-1,1,0],["uh9","Bone Visage","ARMOR ELT HELM",17,84,0,2,2,[2,2,3],3,33,0,0,0,-1,106,0,63,100,157,0,0,0,0,"",40,"invbhm",8,87274,"helm,armo",-1,1,0],["uhb","Myrmidon Greaves","ARMOR BOOTS ELT",15,85,0,2,2,[0,0,0],0,33,0,0,0,-1,208,0,65,62,71,0,[83,155,0,0,0,0],0,0,"",24,"invhbt",8,45459,"boot,armo",-1,1,0],["uhc","Colossus Girdle","ARMOR BELT ELT",14,85,0,2,1,[0,0,0],0,33,0,0,0,-1,185,0,67,61,71,0,0,0,0,"",24,"invhbl",8,45051,"belt,armo",-1,1,0],["uhg","Ogre Gauntlets","ARMOR ELT GLOVES",16,85,0,2,2,[0,0,0],0,33,0,0,0,-1,185,0,64,62,71,0,0,0,0,"",24,"invhgl",8,45481,"glov,armo",-1,1,0],["uhl","Giant Conch","ARMOR ELT HELM",17,54,0,2,2,[2,2,3],3,33,0,0,0,-1,142,0,40,110,154,0,0,0,0,"",30,"invfhl",8,57806,"helm,armo",-1,1,0],["uhm","Spired Helm","ARMOR ELT HELM",17,79,0,2,2,[2,2,3],3,33,0,0,0,-1,192,0,59,114,159,0,0,0,0,"",40,"invghm",8,87168,"helm,armo",-1,1,0],["uhn","Boneweave","ARMOR CHEST ELT",13,62,0,2,3,[3,4,4],4,33,0,0,0,-1,158,0,47,419,489,0,0,0,0,"",45,"invchn",8,227700,"tors,armo",-1,1,0],["uit","Monarch","ARMOR ELT SHIELD",18,72,0,2,3,[3,3,4],4,33,0,0,0,-1,156,0,54,133,148,22,[22,63,0,0,0,0],0,0,"",86,"invkit",2,81896,"shie,shld,armo,seco",-1,1,0],["ukp","Hydraskull","ARMOR ELT HELM",17,63,0,2,2,[2,2,2],2,33,0,0,0,-1,84,0,47,101,145,0,0,0,0,"",18,"invskp",8,62739,"helm,armo",-1,1,0],["ula","Scarab Husk","ARMOR CHEST ELT",13,68,0,2,3,[3,4,4],4,33,0,0,0,-1,95,0,51,309,349,0,0,0,0,"",28,"invhla",8,232573,"tors,armo",-1,1,0],["ulb","Wyrmhide Boots","ARMOR BOOTS ELT",15,60,0,2,2,[0,0,0],0,33,0,0,0,-1,50,0,45,54,62,0,[75,100,0,0,0,0],0,0,"",12,"invlbt",8,28315,"boot,armo",-1,1,0],["ulc","Spiderweb Sash","ARMOR BELT ELT",14,61,0,2,1,[0,0,0],0,33,0,0,0,-1,50,0,46,55,62,0,0,0,0,"",12,"invlbl",8,28842,"belt,armo",-1,1,0],["uld","Kraken Shell","ARMOR CHEST ELT",13,81,0,2,3,[3,4,4],4,33,0,0,0,-1,174,0,61,501,576,0,0,0,0,"",48,"invfld",8,308015,"tors,armo",-1,1,0],["ulg","Bramble Mitts","ARMOR ELT GLOVES",16,57,0,2,2,[0,0,0],0,33,0,0,0,-1,50,0,42,54,62,0,0,0,0,"",12,"invlgl",8,26920,"glov,armo",-1,1,0],["ulm","Armet","ARMOR ELT HELM",17,68,0,2,2,[2,2,3],3,33,0,0,0,-1,109,0,51,105,149,0,0,0,0,"",24,"invhlm",8,69940,"helm,armo",-1,1,0],["ult","Hellforge Plate","ARMOR CHEST ELT",13,78,0,2,3,[3,4,4],4,33,0,0,0,-1,196,0,59,536,625,0,0,0,0,"",60,"invplt",8,300130,"tors,armo",-1,1,0],["umb","Boneweave Boots","ARMOR BOOTS ELT",15,72,0,2,2,[0,0,0],0,33,0,0,0,-1,118,0,54,59,67,0,[80,125,0,0,0,0],0,0,"",16,"invmbt",8,36456,"boot,armo",-1,1,0],["umc","Mithril Coil","ARMOR BELT ELT",14,75,0,2,1,[0,0,0],0,33,0,0,0,-1,106,0,56,58,65,0,0,0,0,"",16,"invmbl",8,37134,"belt,armo",-1,1,0],["umg","Vambraces","ARMOR ELT GLOVES",16,69,0,2,2,[0,0,0],0,33,0,0,0,-1,106,0,51,59,67,0,0,0,0,"",16,"invmgl",8,34964,"glov,armo",-1,1,0],["uml","Luna","ARMOR ELT SHIELD",18,61,0,2,2,[2,2,2],2,33,0,0,0,-1,100,0,45,108,123,20,[31,53,0,0,0,0],0,0,"",84,"invsml",5,57189,"shie,shld,armo,seco",-1,1,0],["ung","Diamond Mail","ARMOR CHEST ELT",13,72,0,2,3,[3,4,4],4,33,0,0,0,-1,131,0,54,388,445,0,0,0,0,"",26,"invrng",8,254435,"tors,armo",-1,1,0],["uow","Aegis","ARMOR ELT SHIELD",18,79,0,2,3,[3,3,4],4,33,0,0,0,-1,219,0,59,215,241,46,[37,57,0,0,0,0],0,0,"",92,"invtow",2,97701,"shie,shld,armo,seco",-1,1,0],["upk","Blade Barrier","ARMOR ELT SHIELD",18,68,0,2,3,[3,3,3],3,33,317,0,0,-1,118,0,51,147,163,18,[40,60,0,0,0,0],0,0,"",83,"invspk",8,85443,"shie,sshi,shld,armo,seco",-1,1,0],["upl","Balrog Skin","ARMOR CHEST ELT",13,76,0,2,3,[3,4,4],4,33,0,0,0,-1,165,0,57,469,541,0,0,0,0,"",30,"invspl",8,285351,"tors,armo",-1,1,0],["upma","ÿc4Angelic Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invupma",0,125000,"upma",-1,1,0],["upmp","ÿc4Cartographer's Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invcar",0,200000,"upmp",-1,1,0],["urg","Hyperion","ARMOR ELT SHIELD",18,64,0,2,3,[3,3,3],3,33,0,0,0,-1,127,0,48,119,135,24,[26,59,0,0,0,0],0,0,"",82,"invlrg",2,65914,"shie,shld,armo,seco",-1,1,0],["urma","ÿc4Infused Angelic Orb","NORM",32,0,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invupma_ready",0,100000,"urma",-1,1,0],["urn","Corona","ARMOR ELT HELM",17,85,0,2,2,[2,2,3],3,33,0,0,0,-1,174,0,66,111,165,0,0,0,0,"",50,"invcrn",8,94770,"helm,armo",-1,1,0],["urs","Great Hauberk","ARMOR CHEST ELT",13,75,0,2,3,[3,4,4],4,33,0,0,0,-1,118,0,56,371,420,0,0,0,0,"",50,"invbrs",8,272206,"tors,armo",-1,1,0],["ush","Troll Nest","ARMOR ELT SHIELD",18,76,0,2,3,[3,3,3],3,33,320,0,0,-1,106,0,57,158,173,17,[35,55,0,0,0,0],0,0,"",74,"invbsh",8,101842,"shie,bshi,shld,armo,seco",-1,1,0],["usk","Demonhead","ARMOR ELT HELM",17,74,0,2,2,[2,2,3],3,33,0,0,0,-1,102,0,55,101,154,0,0,0,0,"",20,"invmsk",2,76578,"helm,armo",-1,1,0],["utb","Mirrored Boots","ARMOR BOOTS ELT",15,81,0,2,2,[0,0,0],0,33,0,0,0,-1,163,0,60,59,68,0,[69,147,0,0,0,0],0,0,"",18,"invtbt",8,41658,"boot,armo",-1,1,0],["utc","Troll Belt","ARMOR BELT ELT",14,82,0,2,1,[0,0,0],0,33,0,0,0,-1,151,0,62,59,66,0,0,0,0,"",18,"invtbl",8,41183,"belt,armo",-1,1,0],["utg","Crusader Gauntlets","ARMOR ELT GLOVES",16,76,0,2,2,[0,0,0],0,33,0,0,0,-1,151,0,57,59,68,0,0,0,0,"",18,"invtgl",8,39119,"glov,armo",-1,1,0],["uth","Lacquered Plate","ARMOR CHEST ELT",13,82,0,2,3,[3,4,4],4,33,0,0,0,-1,208,0,62,573,664,0,0,0,0,"",55,"invgth",8,323094,"tors,armo",-1,1,0],["utp","Archon Plate","ARMOR CHEST ELT",13,84,0,2,3,[3,4,4],4,33,0,0,0,-1,103,0,63,364,407,0,0,0,0,"",60,"invltp",8,317526,"tors,armo",-1,1,0],["uts","Ward","ARMOR ELT SHIELD",18,84,0,2,4,[3,3,4],4,33,0,0,0,-1,185,0,63,183,207,32,[21,68,0,0,0,0],0,0,"",100,"invgts",2,109635,"shie,shld,armo,seco",-1,1,0],["utu","Wire Fleece","ARMOR CHEST ELT",13,70,0,2,3,[3,4,4],4,33,0,0,0,-1,111,0,53,343,391,0,0,0,0,"",32,"invstu",8,243050,"tors,armo",-1,1,0],["uuc","Heater","ARMOR ELT SHIELD",18,58,0,2,2,[2,2,2],2,33,0,0,0,-1,77,0,43,95,110,22,[29,54,0,0,0,0],0,0,"",88,"invbuc",8,48303,"shie,shld,armo,seco",-1,1,0],["uui","Dusk Shroud","ARMOR CHEST ELT",13,65,0,2,3,[3,4,4],4,33,0,0,0,-1,77,0,49,270,302,0,0,0,0,"",20,"invqlt",8,218357,"tors,armo",-1,1,0],["uul","Shadow Plate","ARMOR CHEST ELT",13,83,0,2,3,[3,4,4],4,33,0,0,0,-1,220,0,64,599,696,0,0,0,0,"",70,"invful",8,336644,"tors,armo",-1,1,0],["uvb","Scarabshell Boots","ARMOR BOOTS ELT",15,66,0,2,2,[0,0,0],0,33,0,0,0,-1,91,0,49,56,65,0,[70,110,0,0,0,0],0,0,"",14,"invvbt",8,32271,"boot,armo",-1,1,0],["uvc","Vampirefang Belt","ARMOR BELT ELT",14,68,0,2,1,[0,0,0],0,33,0,0,0,-1,50,0,51,56,63,0,0,0,0,"",14,"invvbl",8,32656,"belt,armo",-1,1,0],["uvg","Vampirebone Gloves","ARMOR ELT GLOVES",16,63,0,2,2,[0,0,0],0,33,0,0,0,-1,50,0,47,56,65,0,0,0,0,"",14,"invvgl",8,30862,"glov,armo",-1,1,0],["vbl","Light Belt","ARMOR BELT NORM",14,7,0,2,1,[0,0,0],0,33,0,0,0,-1,0,0,0,3,3,0,0,0,0,"zvb",14,"invvbl",8,192,"belt,armo",-1,1,0],["vbt","Heavy Boots","ARMOR BOOTS NORM",15,7,0,2,2,[0,0,0],0,33,0,0,0,-1,18,0,0,5,6,0,[4,12,0,0,0,0],0,0,"xvb",14,"invvbt",8,334,"boot,armo",-1,1,0],["vgl","Heavy Gloves","ARMOR GLOVES NORM",16,7,0,2,2,[0,0,0],0,33,0,0,0,-1,0,0,0,5,6,0,0,0,0,"xvg",14,"invvgl",8,352,"glov,armo",-1,1,0],["vip","Top of the Horadric Staff","JEWELRY MISC NORM",2,15,0,1,1,[0,0,0],0,1348,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invvip",0,400,"amul,misc",-1,1,0],["vou","Voulge","2H NORM POLEARM WEAPON",25,11,0,2,4,[3,4,4],4,33,308,0,0,-1,50,0,0,0,0,0,[0,0,6,21,0,0],0,4,"9vo",100,"invvou",2,611,"pole,2han,mele,pas,weap",-1,2,0],["vps","Stamina Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invwps",0,25,"spot,poti,misc",-1,1,0],["wax","War Axe","1H AXE NORM WEAPON",21,25,0,2,3,[4,5,6],6,33,308,0,0,-1,67,0,0,0,0,0,[12,20,0,0,0,0],0,2,"9wa",52,"invwax",2,2123,"axe,1han,mgen,weap,mele,gen",-1,1,0],["whm","War Hammer","1H HAMMER MACE NORM WEAPON",24,25,0,2,3,[3,4,4],4,33,308,0,0,-1,53,0,0,0,0,0,[22,32,0,0,0,0],20,2,"9wh",110,"invwhm",2,2081,"hamm,1han,blun,weap,mgen,mele,gen",-1,1,0],["wms","Thawing Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invyps",0,25,"wpot,poti,misc",-1,1,0],["wnd","Wand","1H NORM WAND WEAPON",30,2,1,1,2,[1,1,1],1,35,0,0,0,-1,0,0,0,0,0,0,[2,4,0,0,0,0],0,0,"9wn",30,"invwnd",8,205,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["wrb","Wrist Blade","1H CLASS NORM SIN WEAPON",6,9,0,1,3,[2,2,2],2,35,308,0,0,-1,33,33,0,0,0,0,[6,10,0,0,0,0],0,2,"9wb",104,"invktr",2,94,"h2h,1han,mele,assn,weap,clas,asm",6,1,0],["wsc","War Scythe","2H NORM POLEARM WEAPON",25,34,0,2,4,[3,4,6],6,33,308,0,0,-1,80,80,0,0,0,0,[0,0,15,36,0,0],-10,4,"9wc",110,"invwsc",2,3388,"sc9,2han,pole,weap,mele,pas",-1,2,0],["wsd","War Sword","1H NORM SWORD WEAPON",29,27,0,1,3,[3,3,3],3,33,308,0,0,-1,71,45,0,0,0,0,[8,20,0,0,0,0],0,2,"9wd",88,"invwsd",2,1997,"swor,1han,mgen,weap,mele,gen",-1,1,0],["wsp","War Scepter","1H NORM SCEPTER WEAPON",27,21,0,2,3,[3,5,5],5,35,308,0,0,-1,55,0,0,0,0,0,[12,19,0,0,0,0],-10,2,"9ws",140,"invwsp",2,2323,"scep,1han,rod,gen,weap,blun,mgen,mele",-1,1,0],["wss","ÿc1Worldstone Shard","NORM",32,60,0,1,1,[0,0,0],0,112,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invwss",0,50,"corr",-1,1,0],["wst","War Staff","2H NORM STAFF WEAPON",28,24,1,2,4,[5,6,6],6,35,312,0,0,-1,0,0,0,0,0,0,[0,0,12,28,0,0],20,3,"8ws",100,"invwst",8,1985,"staf,2han,rod,weap,blun,mgen,mele,gen",-1,2,0],["xap","War Hat","ARMOR EXC HELM",17,34,0,2,2,[2,2,2],2,33,0,0,0,-1,20,0,22,45,53,0,0,0,0,"uap",12,"invcap",8,13560,"helm,armo",-1,1,0],["xar","Ornate Plate","ARMOR CHEST EXC",13,64,0,2,3,[3,4,4],4,33,0,0,0,-1,170,0,25,393,414,0,0,0,0,"uar",60,"invaar",8,225120,"tors,armo",-1,1,0],["xcl","Tigulated Mail","ARMOR CHEST EXC",13,43,0,2,3,[3,3,3],3,33,0,0,0,-1,86,0,25,193,202,0,0,0,0,"ucl",36,"invscl",8,64242,"tors,armo",-1,1,0],["xea","Serpentskin Armor","ARMOR CHEST EXC",13,36,0,2,3,[3,3,3],3,33,0,0,0,-1,43,0,24,116,122,0,0,0,0,"uea",24,"invlea",8,34960,"tors,armo",-1,1,0],["xh9","Grim Helm","ARMOR EXC HELM",17,50,0,2,2,[2,2,2],2,33,0,0,0,-1,58,0,25,60,125,0,0,0,0,"uh9",40,"invbhm",8,37683,"helm,armo",-1,1,0],["xhb","War Boots","ARMOR BOOTS EXC",15,54,0,2,2,[0,0,0],0,33,0,0,0,-1,125,0,25,43,53,0,[45,90,0,0,0,0],0,0,"uhb",24,"invhbt",8,20885,"boot,armo",-1,1,0],["xhg","War Gauntlets","ARMOR EXC GLOVES",16,54,0,2,2,[0,0,0],0,33,0,0,0,-1,110,0,25,43,53,0,0,0,0,"uhg",24,"invhgl",8,20900,"glov,armo",-1,1,0],["xhl","Basinet","ARMOR EXC HELM",17,45,0,2,2,[2,2,2],2,33,0,0,0,-1,82,0,25,75,84,0,0,0,0,"uhl",30,"invfhl",8,29083,"helm,armo",-1,1,0],["xhm","Winged Helm","ARMOR EXC HELM",17,51,0,2,2,[2,2,3],3,33,0,0,0,-1,115,0,25,85,98,0,0,0,0,"uhm",40,"invghm",8,37846,"helm,armo",-1,1,0],["xhn","Mesh Armor","ARMOR CHEST EXC",13,45,0,2,3,[3,3,3],3,33,0,0,0,-1,92,0,25,207,216,0,0,0,0,"uhn",45,"invchn",8,75440,"tors,armo",-1,1,0],["xit","Dragon Shield","ARMOR EXC SHIELD",18,45,0,2,3,[3,3,3],3,33,0,0,0,-1,91,0,25,59,67,18,[17,28,0,0,0,0],0,0,"uit",76,"invkit",2,23094,"shie,shld,armo,seco",-1,1,0],["xkp","Sallet","ARMOR EXC HELM",17,37,0,2,2,[2,2,2],2,33,0,0,0,-1,43,0,25,52,62,0,0,0,0,"ukp",18,"invskp",8,17210,"helm,armo",-1,1,0],["xla","Demonhide Armor","ARMOR CHEST EXC",13,37,0,2,3,[3,3,3],3,33,0,0,0,-1,50,0,25,128,134,0,0,0,0,"ula",28,"invhla",8,39090,"tors,armo",-1,1,0],["xlb","Demonhide Boots","ARMOR BOOTS EXC",15,36,0,2,2,[0,0,0],0,33,0,0,0,-1,20,0,24,28,35,0,[30,64,0,0,0,0],0,0,"ulb",12,"invlbt",8,9230,"boot,armo",-1,1,0],["xld","Sharktooth Armor","ARMOR CHEST EXC",13,55,0,2,3,[3,3,3],3,33,0,0,0,-1,103,0,25,246,255,0,0,0,0,"uld",48,"invfld",8,111674,"tors,armo",-1,1,0],["xlg","Demonhide Gloves","ARMOR EXC GLOVES",16,33,0,2,2,[0,0,0],0,33,0,0,0,-1,20,0,21,28,35,0,0,0,0,"ulg",12,"invlgl",8,8480,"glov,armo",-1,1,0],["xlm","Casque","ARMOR EXC HELM",17,42,0,2,2,[2,2,2],2,33,0,0,0,-1,59,0,25,63,72,0,0,0,0,"ulm",24,"invhlm",8,23075,"helm,armo",-1,1,0],["xlt","Templar Coat","ARMOR CHEST EXC",13,52,0,2,3,[3,3,3],3,33,0,0,0,-1,118,0,25,264,278,0,0,0,0,"ult",60,"invplt",8,111395,"tors,armo",-1,1,0],["xmb","Mesh Boots","ARMOR BOOTS EXC",15,43,0,2,2,[0,0,0],0,33,0,0,0,-1,65,0,25,37,44,0,[35,78,0,0,0,0],0,0,"umb",16,"invmbt",8,14103,"boot,armo",-1,1,0],["xmg","Heavy Bracers","ARMOR EXC GLOVES",16,43,0,2,2,[0,0,0],0,33,0,0,0,-1,58,0,25,37,44,0,0,0,0,"umg",16,"invmgl",8,14111,"glov,armo",-1,1,0],["xml","Round Shield","ARMOR EXC SHIELD",18,37,0,2,2,[2,2,2],2,33,0,0,0,-1,53,0,25,47,55,12,[11,23,0,0,0,0],0,0,"uml",64,"invsml",5,15451,"shie,shld,armo,seco",-1,1,0],["xng","Linked Mail","ARMOR CHEST EXC",13,42,0,2,3,[3,3,3],3,33,0,0,0,-1,74,0,25,172,180,0,0,0,0,"ung",26,"invrng",8,56600,"tors,armo",-1,1,0],["xow","Pavise","ARMOR EXC SHIELD",18,50,0,2,3,[3,3,3],3,33,0,0,0,-1,133,0,25,68,78,24,[24,32,0,0,0,0],0,0,"uow",72,"invtow",2,29550,"shie,shld,armo,seco",-1,1,0],["xpk","Barbed Shield","ARMOR EXC SHIELD",18,42,0,2,3,[3,3,3],3,33,316,0,0,-1,65,0,25,58,78,15,[18,35,0,0,0,0],0,0,"upk",55,"invspk",8,23155,"shie,sshi,shld,armo,seco",-1,1,0],["xpl","Russet Armor","ARMOR CHEST EXC",13,49,0,2,3,[3,3,3],3,33,0,0,0,-1,97,0,25,223,233,0,0,0,0,"upl",30,"invspl",8,93404,"tors,armo",-1,1,0],["xrg","Scutum","ARMOR EXC SHIELD",18,42,0,2,3,[3,3,3],3,33,0,0,0,-1,71,0,25,53,61,14,[16,22,0,0,0,0],0,0,"urg",62,"invlrg",2,19537,"shie,shld,armo,seco",-1,1,0],["xrn","Grand Crown","ARMOR EXC HELM",17,55,0,2,2,[2,2,3],3,33,0,0,0,-1,103,0,25,78,113,0,0,0,0,"urn",50,"invcrn",8,42458,"helm,armo",-1,1,0],["xrs","Cuirass","ARMOR CHEST EXC",13,47,0,2,3,[3,3,3],3,33,0,0,0,-1,65,0,25,170,176,0,0,0,0,"urs",50,"invbrs",8,74719,"tors,armo",-1,1,0],["xsh","Grim Shield","ARMOR EXC SHIELD",18,48,0,2,3,[3,3,3],3,33,319,0,0,-1,58,0,25,50,150,16,[19,28,0,0,0,0],0,0,"ush",70,"invbsh",8,39143,"shie,bshi,shld,armo,seco",-1,1,0],["xsk","Death Mask","ARMOR EXC HELM",17,48,0,2,2,[2,2,3],3,33,0,0,0,-1,55,0,25,54,86,0,0,0,0,"usk",20,"invmsk",2,27190,"helm,armo",-1,1,0],["xtb","Battle Boots","ARMOR BOOTS EXC",15,49,0,2,2,[0,0,0],0,33,0,0,0,-1,95,0,25,39,47,0,[42,84,0,0,0,0],0,0,"utb",18,"invtbt",8,16905,"boot,armo",-1,1,0],["xtg","Battle Gauntlets","ARMOR EXC GLOVES",16,49,0,2,2,[0,0,0],0,33,0,0,0,-1,88,0,25,39,47,0,0,0,0,"utg",18,"invtgl",8,16913,"glov,armo",-1,1,0],["xth","Embossed Plate","ARMOR CHEST EXC",13,58,0,2,3,[3,4,4],4,33,0,0,0,-1,125,0,25,291,304,0,0,0,0,"uth",55,"invgth",8,137817,"tors,armo",-1,1,0],["xtp","Mage Plate","ARMOR CHEST EXC",13,60,0,2,3,[3,3,3],3,33,0,0,0,-1,55,0,25,178,187,0,0,0,0,"utp",60,"invltp",8,118407,"tors,armo",-1,1,0],["xts","Ancient Shield","ARMOR EXC SHIELD",18,56,0,2,4,[3,3,3],3,33,0,0,0,-1,110,0,25,80,93,20,[18,30,0,0,0,0],0,0,"uts",80,"invgts",2,39220,"shie,shld,armo,seco",-1,1,0],["xtu","Trellised Armor","ARMOR CHEST EXC",13,40,0,2,3,[3,3,3],3,33,0,0,0,-1,61,0,25,148,156,0,0,0,0,"utu",32,"invstu",8,47582,"tors,armo",-1,1,0],["xuc","Defender","ARMOR EXC SHIELD",18,34,0,2,2,[1,1,1],1,33,0,0,0,-1,38,0,22,41,49,10,[10,15,0,0,0,0],0,0,"uuc",68,"invbuc",8,12562,"shie,shld,armo,seco",-1,1,0],["xui","Ghost Armor","ARMOR CHEST EXC",13,34,0,2,3,[3,3,3],3,33,0,0,0,-1,38,0,22,106,112,0,0,0,0,"uui",20,"invqlt",8,30552,"tors,armo",-1,1,0],["xul","Chaos Armor","ARMOR CHEST EXC",13,61,0,2,3,[3,4,4],4,33,0,0,0,-1,140,0,25,323,340,0,0,0,0,"uul",70,"invful",8,162672,"tors,armo",-1,1,0],["xvb","Sharkskin Boots","ARMOR BOOTS EXC",15,39,0,2,2,[0,0,0],0,33,0,0,0,-1,47,0,25,33,39,0,[32,72,0,0,0,0],0,0,"uvb",14,"invvbt",8,11393,"boot,armo",-1,1,0],["xvg","Sharkskin Gloves","ARMOR EXC GLOVES",16,39,0,2,2,[0,0,0],0,33,0,0,0,-1,20,0,25,33,39,0,0,0,0,"uvg",14,"invvgl",8,11420,"glov,armo",-1,1,0],["xyz","Potion of Life","NORM",32,0,0,1,1,[0,0,0],0,68,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invxyz",0,10000,"ques",-1,1,0],["yps","Antidote Potion","MISC NORM",32,0,0,1,1,[0,0,0],0,96,0,0,0,-1,0,0,0,0,0,0,0,0,0,"",0,"invnps",0,40,"apot,poti,misc",-1,1,0],["ywn","Yew Wand","1H NORM WAND WEAPON",30,12,1,1,2,[1,1,1],1,35,0,0,0,-1,0,0,0,0,0,0,[2,8,0,0,0,0],10,0,"9yw",30,"invywn",8,745,"wand,1han,rod,weap,blun,mgen,mele,gen",-1,1,0],["zhb","War Belt","ARMOR BELT EXC",14,54,0,2,1,[0,0,0],0,33,0,0,0,-1,110,0,25,41,52,0,0,0,0,"uhc",24,"invhbl",8,20350,"belt,armo",-1,1,0],["zlb","Demonhide Sash","ARMOR BELT EXC",14,36,0,2,1,[0,0,0],0,33,0,0,0,-1,20,0,24,29,34,0,0,0,0,"ulc",12,"invlbl",8,9304,"belt,armo",-1,1,0],["zmb","Mesh Belt","ARMOR BELT EXC",14,43,0,2,1,[0,0,0],0,33,0,0,0,-1,58,0,25,35,40,0,0,0,0,"umc",16,"invmbl",8,13143,"belt,armo",-1,1,0],["ztb","Battle Belt","ARMOR BELT EXC",14,49,0,2,1,[0,0,0],0,33,0,0,0,-1,88,0,25,37,42,0,0,0,0,"utc",18,"invtbl",8,15713,"belt,armo",-1,1,0],["zvb","Sharkskin Belt","ARMOR BELT EXC",14,39,0,2,1,[0,0,0],0,33,0,0,0,-1,20,0,25,31,36,0,0,0,0,"uvc",14,"invvbl",8,10700,"belt,armo",-1,1,0]],"uniques":[[0,"The Gnasher","hax",5,0,[[0,0,8,8],[135,0,50,50],[136,0,20,20],[17,0,40,50],[18,0,40,50],[501,0,2,2]],""],[0,"Deathspade","axe",9,0,[[113,0,1,1],[21,0,8,8],[23,0,8,8],[159,0,8,8],[119,0,15,15],[138,0,4,4],[17,0,60,70],[18,0,60,70],[141,0,10,10]],""],[0,"Bladebone","2ax",15,0,[[122,0,100,100],[124,0,40,40],[93,0,20,20],[31,0,20,60],[198,4296,1,1],[17,0,30,50],[18,0,30,50]],""],[0,"Skull Splitter","mpi",21,0,[[113,0,2,2],[27,0,20,20],[50,0,1,1],[51,0,60,60],[19,0,50,100],[17,0,60,80],[18,0,60,80],[135,0,15,15],[501,0,12,16]],""],[0,"Rakescar","wax",27,0,[[57,0,389,389],[58,0,389,389],[59,0,50,50],[19,0,50,100],[45,0,50,50],[17,0,75,150],[18,0,75,150],[93,0,30,30]],""],[0,"Axe of Fechmar","lax",8,0,[[17,0,70,90],[18,0,70,90],[134,0,3,3],[43,0,50,50],[89,0,2,2],[93,0,40,40]],""],[0,"Goreshovel","bax",14,0,[[93,0,30,30],[0,0,25,25],[135,0,60,60],[17,0,30,50],[18,0,30,50],[22,0,9,9],[24,0,9,9],[160,0,9,9],[501,0,8,12]],""],[0,"The Chieftain","btx",19,0,[[17,0,150,180],[18,0,150,180],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[138,0,6,6],[93,0,40,40],[51,0,40,40],[50,0,1,1]],""],[0,"Brainhew","gax",25,0,[[21,0,14,14],[23,0,14,14],[159,0,14,14],[9,0,6400,6400],[89,0,4,4],[62,0,10,13],[17,0,170,200],[18,0,170,200],[49,0,35,35],[48,0,15,15],[93,0,40,40]],""],[0,"Humongous","gix",29,0,[[0,0,20,30],[21,0,8,8],[23,0,8,8],[159,0,8,8],[22,0,15,25],[24,0,15,25],[160,0,15,25],[136,0,33,33],[91,0,20,20],[17,0,180,240],[18,0,180,240],[93,0,20,20],[478,0,20,20]],""],[0,"Torch of Iro","wnd",5,0,[[83,2,1,1],[60,0,6,6],[49,0,9,9],[48,0,5,5],[89,0,3,3],[1,0,10,10],[27,0,5,5],[105,0,10,10]],""],[0,"Maelstrom","ywn",14,0,[[41,0,40,40],[9,0,3328,3328],[105,0,30,30],[107,74,1,3],[107,77,1,3],[107,66,1,3],[107,76,1,3],[138,0,2,3]],""],[0,"Gravenspine","bwn",20,0,[[0,0,10,10],[2,0,10,10],[54,0,4,4],[55,0,8,8],[56,0,75,75],[62,0,5,5],[83,2,2,2],[9,0,6400,12800],[107,70,1,2],[107,80,1,2]],""],[0,"Ume's Lament","gwn",28,0,[[83,2,2,2],[9,0,10240,10240],[105,0,20,20],[112,0,64,64],[107,77,3,3],[107,87,2,2]],""],[0,"Felloak","clb",3,0,[[41,0,30,50],[39,0,15,30],[81,0,1,1],[48,0,6,6],[49,0,8,8],[17,0,70,80],[18,0,70,80],[107,225,2,3]],""],[0,"Knell Striker","scp",5,0,[[136,0,25,25],[39,0,20,20],[45,0,20,20],[9,0,3840,3840],[19,0,35,35],[17,0,70,80],[18,0,70,80]],""],[0,"Rusthandle","gsc",17,0,[[83,3,1,1],[22,0,7,7],[24,0,7,7],[160,0,7,7],[21,0,3,3],[23,0,3,3],[159,0,3,3],[35,0,1,1],[60,0,8,8],[17,0,50,60],[18,0,50,60],[122,0,50,60],[107,111,1,3],[107,103,3,3]],""],[0,"Stormeye","wsp",23,0,[[50,0,1,1],[51,0,30,30],[55,0,25,25],[54,0,17,17],[74,0,10,10],[17,0,80,120],[18,0,80,120],[107,110,3,5],[107,118,3,3],[107,121,2,3]],""],[0,"Stoutnail","spc",5,0,[[78,0,3,10],[17,0,100,100],[18,0,100,100],[3,0,7,14],[35,0,2,4],[107,224,3,4]],""],[0,"Crushflange","mac",9,0,[[0,0,15,15],[89,0,2,2],[39,0,40,50],[17,0,80,100],[18,0,80,100],[136,0,33,33]],""],[0,"Bloodrise","mst",15,0,[[17,0,100,100],[18,0,100,100],[119,0,50,50],[135,0,25,25],[501,0,6,8],[93,0,20,30],[107,96,3,3],[60,0,4,6]],""],[0,"The General's Tan Do Li Ga","fla",21,0,[[21,0,10,10],[23,0,10,10],[159,0,10,10],[22,0,30,40],[24,0,30,40],[160,0,30,40],[150,0,10,10],[31,0,25,75],[62,0,5,5],[17,0,50,60],[18,0,50,60],[93,0,20,20]],""],[0,"Ironstone","whm",27,0,[[19,0,100,150],[17,0,100,150],[18,0,100,150],[50,0,1,1],[51,0,50,50],[0,0,10,10],[93,0,20,20]],""],[0,"Bonesnap","mau",24,0,[[17,0,200,300],[18,0,200,300],[136,0,20,40],[39,0,20,30],[43,0,20,30],[122,0,50,50]],""],[0,"Steeldriver","gma",29,0,[[91,0,-50,-50],[93,0,40,40],[28,0,25,25],[17,0,180,280],[18,0,180,280]],""],[0,"Rixot's Keen","ssd",2,0,[[21,0,5,5],[23,0,5,5],[159,0,5,5],[119,0,20,20],[89,0,2,2],[136,0,25,25],[31,0,25,25],[17,0,100,100],[18,0,100,100]],""],[0,"Blood Crescent","scm",7,0,[[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[17,0,60,80],[18,0,60,80],[501,0,4,4],[89,0,4,4],[135,0,33,33],[93,0,15,15],[60,0,15,15]],""],[0,"Skewer of Krintiz","sbr",10,0,[[115,0,1,1],[0,0,10,10],[2,0,10,10],[62,0,7,7],[17,0,50,70],[18,0,50,70],[22,0,10,10],[24,0,10,10],[160,0,10,10],[21,0,5,5],[23,0,5,5],[159,0,5,5]],""],[0,"Gleamscythe","flc",13,0,[[89,0,3,3],[9,0,7680,7680],[31,0,20,20],[93,0,20,20],[17,0,60,100],[18,0,60,100],[54,0,3,6],[55,0,6,10],[56,0,50,50]],""],[0,"Griswold's Edge","bsd",17,0,[[48,0,20,25],[49,0,30,35],[19,0,100,100],[93,0,30,30],[17,0,80,120],[18,0,80,120],[0,0,12,12]],""],[0,"Hellplague","lsd",22,0,[[62,0,5,5],[60,0,5,5],[57,0,48,48],[58,0,96,96],[59,0,150,150],[17,0,70,80],[18,0,70,80],[49,0,75,75],[48,0,25,25],[126,1,2,2],[363,0,2,2]],""],[0,"Culwen's Point","wsd",29,0,[[127,0,1,1],[110,0,50,50],[99,0,20,20],[93,0,20,20],[19,0,60,120],[17,0,120,150],[18,0,120,150]],""],[0,"Shadowfang","2hs",12,0,[[62,0,9,9],[43,0,20,20],[89,0,-2,-2],[55,0,30,30],[54,0,10,10],[17,0,120,160],[18,0,120,160],[60,0,9,9],[93,0,20,20]],""],[0,"Soulflay","clm",19,0,[[62,0,4,10],[60,0,4,10],[17,0,100,130],[18,0,100,130],[39,0,10,15],[41,0,10,15],[43,0,10,15],[45,0,10,15],[39,0,10,15],[41,0,10,15],[43,0,10,15],[45,0,10,15],[93,0,30,30]],""],[0,"Kinemil's Awl","gis",23,0,[[19,0,100,150],[93,0,20,20],[48,0,16,16],[49,0,40,40],[17,0,80,100],[18,0,80,100],[107,102,4,6]],""],[0,"Blacktongue","bsw",26,0,[[58,0,1226,1226],[57,0,1022,1022],[117,0,1,1],[19,0,50,100],[45,0,30,50],[17,0,50,80],[18,0,50,80],[93,0,30,30]],""],[0,"Ripsaw","flb",26,0,[[135,0,80,80],[22,0,15,15],[24,0,15,15],[160,0,15,15],[62,0,6,6],[17,0,120,160],[18,0,120,160],[93,0,30,30],[501,0,30,30]],""],[0,"The Patriarch","gsd",29,0,[[34,0,2,5],[35,0,2,5],[113,0,1,1],[79,0,100,100],[17,0,230,260],[18,0,230,260],[0,0,10,10]],""],[0,"Gull","dgr",4,0,[[21,0,1,1],[23,0,1,1],[159,0,1,1],[22,0,15,15],[24,0,15,15],[160,0,15,15],[80,0,100,100],[9,0,-1280,-1280],[141,0,20,20]],""],[0,"The Diggler","dir",11,0,[[2,0,10,10],[17,0,70,90],[18,0,70,90],[93,0,30,30],[43,0,25,25],[39,0,25,25],[115,0,1,1],[141,0,20,20]],""],[0,"The Jade Tan Do","kri",19,0,[[19,0,100,150],[153,0,1,1],[58,0,460,460],[57,0,460,460],[45,0,50,75],[46,0,10,10],[107,73,2,2],[126,5,1,2],[365,0,1,2],[141,0,20,20]],""],[0,"Spectral Shard","bld",25,0,[[105,0,50,50],[9,0,12800,12800],[19,0,55,55],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[141,0,20,20]],""],[0,"The Dragon Chang","spr",8,0,[[19,0,35,35],[21,0,10,10],[23,0,10,10],[159,0,10,10],[89,0,2,2],[122,0,100,100],[49,0,6,6],[48,0,3,3],[107,19,4,6]],""],[0,"Razortine","tri",12,0,[[150,0,25,25],[116,0,50,50],[0,0,15,15],[2,0,8,8],[93,0,30,30],[17,0,30,50],[18,0,30,50]],""],[0,"Bloodthief","brn",17,0,[[135,0,35,35],[0,0,10,10],[60,0,8,12],[7,0,6656,6656],[17,0,50,110],[18,0,50,110],[501,0,10,10]],""],[0,"Lance of Yaggai","spt",22,0,[[78,0,24,24],[50,0,1,1],[51,0,60,60],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[93,0,40,40],[107,14,2,3],[107,24,1,2]],""],[0,"The Tannr Gorerod","pik",27,0,[[48,0,23,23],[49,0,54,54],[40,0,5,10],[7,0,7680,7680],[19,0,80,160],[89,0,3,3],[39,0,15,15],[17,0,160,180],[18,0,160,180]],""],[0,"Dimoak's Hew","bar",8,0,[[2,0,15,15],[17,0,100,100],[18,0,100,100],[93,0,40,40],[31,0,-8,-8]],""],[0,"Steelgoad","vou",14,0,[[112,0,14,14],[141,0,50,50],[19,0,30,30],[39,0,5,5],[41,0,5,5],[43,0,5,5],[45,0,5,5],[39,0,5,5],[41,0,5,5],[43,0,5,5],[45,0,5,5],[17,0,60,80],[18,0,60,80]],""],[0,"Soul Harvest","scy",19,0,[[58,0,820,820],[57,0,820,820],[19,0,45,45],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[17,0,50,80],[18,0,50,80],[62,0,10,10],[107,381,4,6],[105,0,40,40]],""],[0,"The Battlebranch","pax",25,0,[[93,0,30,30],[2,0,10,10],[17,0,70,130],[18,0,70,130],[19,0,50,100],[60,0,7,7]],""],[0,"Woestave","hal",28,0,[[150,0,20,20],[135,0,50,50],[113,0,3,3],[120,0,-50,-50],[134,0,1,1],[89,0,-3,-3],[501,0,30,40],[17,0,40,80],[18,0,40,80]],""],[0,"The Grim Reaper","wsc",29,0,[[141,0,75,75],[93,0,20,20],[332,0,10,20],[62,0,5,5],[17,0,90,140],[18,0,90,140],[21,0,15,15],[23,0,15,15],[159,0,15,15]],""],[0,"Bane Ash","sst",5,0,[[200,2312,1,1],[39,0,50,50],[9,0,7680,7680],[93,0,20,20],[17,0,50,60],[18,0,50,60],[107,36,3,3],[126,1,1,2],[363,0,1,2],[105,0,10,10]],""],[0,"Serpent Lord","lst",9,0,[[58,0,40,40],[57,0,40,40],[45,0,50,50],[200,15043,1,1],[9,0,2560,2560],[17,0,30,40],[18,0,30,40],[62,0,100,100],[116,0,50,50],[200,14415,1,1],[105,0,20,20]],""],[0,"Spire of Lazarus","cst",18,0,[[41,0,50,75],[34,0,5,5],[1,0,15,15],[107,53,2,2],[107,49,2,2],[200,2703,1,1],[27,0,35,45],[51,0,280,280],[50,0,1,1],[127,0,2,3],[105,0,40,40]],""],[0,"The Salamander","bst",21,0,[[49,0,32,32],[48,0,15,15],[39,0,30,30],[107,51,2,3],[107,47,2,2],[107,37,2,2],[126,1,2,3],[363,0,2,3],[200,24526,1,1],[105,0,10,10]],""],[0,"The Iron Jang Bong","wst",28,0,[[31,0,30,30],[105,0,30,50],[17,0,100,100],[18,0,100,100],[119,0,50,50],[200,3092,1,1],[200,2968,1,1],[200,2840,1,1],[127,0,2,2],[105,0,10,10]],""],[0,"Pluckeye","sbw",7,0,[[19,0,28,28],[17,0,100,100],[18,0,100,100],[7,0,2560,2560],[89,0,2,2],[62,0,3,3],[138,0,2,2],[97,11,2,3]],""],[0,"Witherstring","hbw",13,0,[[93,0,30,30],[21,0,3,3],[23,0,3,3],[159,0,3,3],[22,0,6,6],[24,0,6,6],[160,0,6,6],[19,0,50,50],[157,0,6,6],[17,0,40,50],[18,0,40,50],[150,0,30,30]],""],[0,"Raven Claw","lbw",15,0,[[119,0,50,50],[2,0,3,3],[158,0,3,3],[0,0,3,3],[17,0,60,70],[18,0,60,70]],""],[0,"Rogue's Bow","cbw",20,0,[[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[141,0,30,30],[19,0,60,60],[122,0,100,100],[17,0,80,120],[18,0,80,120],[93,0,20,20],[107,12,2,3]],""],[0,"Stormstrike","sbb",25,0,[[50,0,1,1],[51,0,60,60],[0,0,8,8],[19,0,28,84],[156,0,25,50],[41,0,25,25],[17,0,140,170],[18,0,140,170]],""],[0,"Wizendraw","lbb",26,0,[[157,0,5,5],[9,0,7680,7680],[93,0,30,30],[43,0,26,26],[19,0,50,100],[17,0,70,80],[18,0,70,80],[1,0,15,15],[335,0,20,35]],""],[0,"Hellclap","swb",27,0,[[93,0,20,20],[48,0,15,15],[49,0,30,50],[19,0,50,75],[39,0,40,40],[2,0,12,12],[17,0,120,160],[18,0,120,160],[126,1,2,3],[363,0,2,3],[156,0,20,20]],""],[0,"Blastbark","lwb",28,0,[[17,0,120,150],[18,0,120,150],[0,0,5,5],[83,0,1,2],[62,0,3,3],[97,16,2,3],[81,0,1,1],[156,0,20,20]],""],[0,"Leadcrow","lxb",9,0,[[2,0,10,10],[7,0,2560,2560],[17,0,70,70],[18,0,70,70],[45,0,30,30],[141,0,25,25],[19,0,40,40]],""],[0,"Ichorsting","mxb",18,0,[[58,0,340,340],[57,0,340,340],[2,0,20,20],[156,0,50,50],[19,0,50,50],[17,0,50,80],[18,0,50,80],[93,0,20,20]],""],[0,"Hellcast","hxb",27,0,[[158,0,5,5],[40,0,15,15],[39,0,15,15],[19,0,70,70],[93,0,40,40],[17,0,70,80],[18,0,70,80],[49,0,50,50],[48,0,30,30]],""],[0,"Doomslinger","rxb",28,0,[[83,0,1,2],[156,0,35,35],[93,0,30,30],[7,0,7680,10240],[17,0,90,140],[18,0,90,140],[198,3020,1,1]],""],[0,"Biggin's Bonnet","cap",3,0,[[7,0,3840,3840],[19,0,30,50],[17,0,30,50],[18,0,30,50],[9,0,3840,3840],[31,0,14,14]],""],[0,"Tarnhelm","skp",15,0,[[79,0,75,75],[80,0,25,50],[127,0,1,1],[138,0,2,3]],""],[0,"Coif of Glory","hlm",14,0,[[128,0,17,17],[113,0,1,1],[41,0,15,15],[32,0,100,100],[31,0,10,10],[86,0,2,3]],""],[0,"Duskdeep","fhl",17,0,[[89,0,-2,-2],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[34,0,7,7],[22,0,10,15],[24,0,10,15],[160,0,10,15],[31,0,10,20],[16,0,30,50]],""],[0,"Wormskull","bhm",21,0,[[83,2,1,1],[60,0,5,5],[9,0,2560,2560],[45,0,25,25],[188,17,1,1],[58,0,306,306],[57,0,306,306]],""],[0,"Howltusk","ghm",25,0,[[35,0,2,2],[78,0,30,30],[16,0,80,80],[114,0,35,35],[93,0,20,20],[198,8325,1,1]],""],[0,"Undead Crown","crn",29,0,[[60,0,5,5],[31,0,40,40],[45,0,50,50],[118,0,1,1],[122,0,50,50],[124,0,50,100],[97,69,6,8],[97,70,6,8]],""],[0,"The Face of Horror","msk",20,0,[[112,0,64,64],[0,0,20,20],[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20],[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20],[122,0,50,50],[31,0,25,25]],""],[0,"Greyform","qui",7,0,[[35,0,3,3],[43,0,20,20],[39,0,20,20],[2,0,10,10],[60,0,5,5],[31,0,20,20]],""],[0,"Blinkbat's Form","lea",12,0,[[32,0,50,50],[96,0,20,20],[31,0,25,25],[48,0,10,10],[49,0,15,15],[99,0,40,40]],""],[0,"The Centurion","hla",14,0,[[31,0,30,30],[19,0,50,50],[34,0,2,2],[7,0,3840,3840],[9,0,3840,3840],[20,0,20,20],[74,0,5,15],[17,0,30,30],[18,0,30,30]],""],[0,"Twitchthroe","stu",16,0,[[93,0,20,40],[2,0,10,10],[20,0,25,25],[31,0,25,25],[0,0,10,10],[99,0,20,20]],""],[0,"Darkglow","rng",14,0,[[19,0,60,120],[40,0,2,5],[42,0,2,5],[44,0,2,5],[46,0,2,5],[40,0,2,5],[42,0,2,5],[44,0,2,5],[46,0,2,5],[89,0,3,3],[33,0,50,50],[39,0,10,15],[41,0,10,15],[43,0,10,15],[45,0,10,15],[39,0,10,15],[41,0,10,15],[43,0,10,15],[45,0,10,15],[16,0,70,100]],""],[0,"Hawkmail","scl",15,0,[[16,0,80,100],[44,0,5,5],[43,0,20,30],[153,0,1,1],[96,0,25,25],[97,221,2,3]],""],[0,"Sparking Mail","chn",17,0,[[16,0,75,85],[51,0,45,45],[50,0,1,1],[128,0,20,28],[41,0,30,30],[330,0,5,10]],""],[0,"Venom Ward","brs",20,0,[[46,0,5,8],[110,0,50,50],[45,0,40,60],[89,0,2,2],[16,0,60,100],[336,0,6,12]],""],[0,"Iceblink","spl",22,0,[[134,0,1,1],[43,0,20,35],[89,0,4,4],[35,0,2,6],[16,0,70,80],[126,4,1,2],[362,0,1,2]],""],[0,"Boneflesh","plt",26,0,[[60,0,5,5],[16,0,100,120],[19,0,235,235],[135,0,25,25],[501,0,24,32],[201,4367,1,1]],""],[0,"Rockfleece","fld",28,0,[[91,0,-10,-10],[16,0,100,130],[36,0,10,15],[34,0,5,10],[0,0,10,15]],""],[0,"Rattlecage","gth",29,0,[[112,0,10,10],[19,0,100,145],[136,0,25,25],[31,0,200,200],[17,0,60,90],[18,0,60,90]],""],[0,"Goldskin","ful",28,0,[[16,0,120,150],[39,0,35,35],[41,0,35,35],[43,0,35,35],[45,0,35,35],[39,0,35,35],[41,0,35,35],[43,0,35,35],[45,0,35,35],[78,0,40,40],[89,0,2,2],[79,0,100,200]],""],[0,"Silks of the Victor","aar",28,0,[[62,0,2,5],[127,0,1,1],[89,0,2,2],[16,0,100,120],[96,0,25,25],[86,0,2,4]],""],[0,"Heavenly Garb","ltp",29,0,[[16,0,100,100],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[27,0,25,25],[1,0,15,15],[122,0,50,50],[124,0,100,100],[151,119,4,6],[126,3,1,1],[366,0,1,1]],""],[0,"Pelta Lunata","buc",2,0,[[31,0,30,30],[3,0,10,10],[0,0,2,2],[1,0,10,10],[16,0,30,40],[20,0,20,20],[102,0,40,40]],""],[0,"Umbral Disk","sml",9,0,[[113,0,1,1],[2,0,10,10],[31,0,30,30],[7,0,5120,5120],[22,0,8,8],[24,0,8,8],[160,0,8,8],[21,0,4,4],[23,0,4,4],[159,0,4,4],[16,0,40,50],[20,0,30,30]],""],[0,"Stormguild","lrg",13,0,[[35,0,1,3],[41,0,25,25],[31,0,30,30],[51,0,18,18],[50,0,1,1],[16,0,50,60],[20,0,30,30],[128,0,9,9]],""],[0,"Wall of the Eyeless","bsh",20,0,[[138,0,3,5],[62,0,3,3],[105,0,20,20],[45,0,20,20],[16,0,30,40],[31,0,10,10],[43,0,20,20],[39,0,20,20]],""],[0,"Swordback Hold","spk",15,0,[[78,0,25,32],[20,0,20,20],[135,0,50,50],[140,0,3,5],[16,0,30,60],[501,0,8,8],[31,0,10,10]],""],[0,"Steelclash","kit",17,0,[[20,0,25,25],[127,0,1,1],[89,0,3,3],[16,0,60,100],[102,0,20,20],[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10],[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10],[31,0,20,20]],""],[0,"Bverrit Keep","tow",19,0,[[31,0,30,30],[39,0,30,50],[0,0,5,15],[35,0,5,5],[16,0,80,120],[20,0,10,10],[36,0,5,10]],""],[0,"The Ward","gts",26,0,[[31,0,40,40],[35,0,2,2],[0,0,10,10],[20,0,10,10],[16,0,100,100],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50]],""],[0,"The Hand of Broc","lgl",5,0,[[62,0,3,3],[60,0,3,3],[45,0,10,10],[9,0,5120,5120],[31,0,10,10],[16,0,10,20],[17,0,20,30],[18,0,20,30]],""],[0,"Bloodfist","vgl",9,0,[[22,0,5,10],[24,0,5,10],[160,0,5,10],[7,0,10240,10240],[99,0,30,30],[31,0,10,10],[16,0,10,20],[93,0,10,10]],""],[0,"Chance Guards","mgl",15,0,[[79,0,200,200],[80,0,25,40],[19,0,25,25],[31,0,15,15],[89,0,2,2],[16,0,20,30],[138,0,1,2]],""],[0,"Magefist","tgl",23,0,[[105,0,20,20],[27,0,15,25],[126,1,1,1],[363,0,1,1],[49,0,36,36],[48,0,6,6],[31,0,10,10],[16,0,20,30]],""],[0,"Frostburn","hgl",29,0,[[31,0,20,40],[49,0,28,28],[48,0,14,14],[77,0,20,40],[55,0,22,22],[54,0,6,6],[333,0,5,10],[335,0,5,10]],""],[0,"Hotspur","lbt",5,0,[[40,0,4,6],[7,0,3840,3840],[49,0,6,6],[48,0,3,3],[31,0,6,6],[39,0,20,30],[16,0,10,20]],""],[0,"Gorefoot","vbt",12,0,[[140,0,3,5],[96,0,25,25],[62,0,2,4],[423,0,20,30],[16,0,20,30],[107,132,2,2]],""],[0,"Treads of Cthon","mbt",15,0,[[96,0,30,30],[32,0,50,50],[154,0,50,50],[7,0,2560,7680],[31,0,12,12],[16,0,30,40],[156,0,20,20]],""],[0,"Goblin Toe","tbt",22,0,[[136,0,15,25],[34,0,3,5],[35,0,3,5],[31,0,15,15],[96,0,20,20],[16,0,50,60],[17,0,20,30],[18,0,20,30]],""],[0,"Tearhaunch","hbt",29,0,[[31,0,35,35],[0,0,5,10],[2,0,5,10],[96,0,20,20],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[16,0,60,80],[107,115,1,2],[188,26,2,2]],""],[0,"Lenymo","lbl",7,0,[[9,0,3840,3840],[27,0,20,30],[39,0,5,5],[41,0,5,5],[43,0,5,5],[45,0,5,5],[39,0,5,5],[41,0,5,5],[43,0,5,5],[45,0,5,5],[89,0,1,1],[105,0,10,10]],""],[0,"Snakecord","vbl",12,0,[[332,0,4,6],[45,0,25,25],[31,0,10,10],[16,0,20,30],[74,0,5,15],[110,0,50,50]],""],[0,"Nightsmoke","mbl",20,0,[[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[114,0,50,50],[9,0,5120,5120],[34,0,2,2],[31,0,15,15],[16,0,30,50]],""],[0,"Goldwrap","tbl",27,0,[[80,0,20,40],[89,0,2,2],[31,0,25,25],[93,0,20,20],[16,0,40,60],[79,0,50,80]],""],[0,"Bladebuckle","hbl",39,0,[[78,0,420,480],[31,0,30,30],[34,0,4,7],[0,0,5,5],[2,0,10,10],[16,0,80,100],[99,0,20,30]],""],[0,"Nokozan Relic","amu",10,0,[[48,0,3,6],[49,0,7,12],[40,0,4,8],[39,0,20,35],[89,0,3,3],[99,0,20,30]],""],[0,"The Eye of Etlich","amu",15,0,[[32,0,10,40],[89,0,1,5],[127,0,1,1],[60,0,3,7],[54,0,4,6],[55,0,12,20],[56,0,50,250]],""],[0,"The Mahim-Oak Curio","amu",25,0,[[0,0,5,10],[1,0,5,10],[2,0,5,10],[3,0,5,10],[0,0,5,10],[1,0,5,10],[2,0,5,10],[3,0,5,10],[31,0,5,10],[119,0,30,50],[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10],[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10],[16,0,5,10],[105,0,5,10]],""],[0,"Nagelring","rin",7,0,[[35,0,3,3],[78,0,3,3],[19,0,50,75],[80,0,15,40],[138,0,1,1]],""],[0,"Manald Heal","rin",15,0,[[62,0,4,7],[74,0,5,8],[7,0,5120,5120],[27,0,20,20]],""],[0,"The Stone of Jordan","rin",29,0,[[9,0,5120,10240],[77,0,15,20],[51,0,120,120],[50,0,1,1],[127,0,1,1]],""],[0,"Amulet of the Viper","vip",0,0,[[9,0,2560,2560],[45,0,25,25],[7,0,2560,2560]],""],[0,"Staff of Kings","msf",0,0,[[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[93,0,50,50]],""],[0,"Horadric Staff","hst",0,0,[[9,0,2560,2560],[45,0,25,25],[7,0,2560,2560],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[93,0,50,50]],""],[0,"Hell Forge Hammer","hfh",0,0,[[48,0,5,5],[49,0,20,20],[39,0,40,40],[31,0,35,35]],""],[0,"Khalim's Flail","qf1",0,0,[[50,0,1,1],[51,0,20,20],[93,0,50,50],[19,0,40,40]],""],[0,"Khalim's Will","qf2",0,0,[[50,0,1,1],[51,0,40,40],[93,0,50,50],[19,0,40,40],[62,0,6,6],[60,0,6,6]],""],[0,"Coldkill","9ha",36,0,[[55,0,240,240],[54,0,160,160],[43,0,15,15],[44,0,10,10],[93,0,30,30],[198,2898,1,1],[201,2836,1,1],[17,0,150,190],[18,0,150,190]],""],[0,"Butcher's Pupil","9ax",39,0,[[141,0,35,35],[135,0,25,25],[17,0,150,200],[18,0,150,200],[501,0,90,120],[93,0,30,30],[22,0,30,30],[24,0,30,30],[160,0,30,30],[21,0,20,20],[23,0,20,20],[159,0,20,20]],""],[0,"Islestrike","92a",43,0,[[83,5,2,2],[0,0,10,10],[2,0,10,10],[3,0,10,10],[1,0,10,10],[93,0,50,50],[136,0,25,25],[17,0,170,190],[18,0,170,190],[107,233,3,4],[107,248,3,4]],""],[0,"Pompeii's Wrath","9mp",45,0,[[198,14684,1,1],[150,0,40,40],[49,0,175,175],[48,0,60,60],[17,0,170,200],[18,0,170,200],[93,0,40,40]],""],[0,"Guardian Naga","9wa",48,0,[[198,5913,1,1],[78,0,75,150],[45,0,30,30],[17,0,150,180],[18,0,150,180],[58,0,1280,1280],[57,0,1280,1280],[22,0,20,20],[24,0,20,20],[160,0,20,20]],""],[0,"Warlord's Trust","9la",35,0,[[31,0,75,75],[74,0,20,20],[223,0,4,4],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[17,0,175,255],[18,0,175,255],[93,0,40,40],[36,0,10,20]],""],[0,"Spellsteel","9ba",39,0,[[91,0,-60,-60],[9,0,25600,25600],[35,0,12,15],[105,0,50,50],[17,0,165,245],[18,0,165,245],[27,0,25,25],[204,22849,1,1],[204,28302,1,1],[198,6489,1,1],[198,14425,1,1]],""],[0,"Stormrider","9bt",41,0,[[198,3417,1,1],[198,2459,1,1],[51,0,200,200],[50,0,1,1],[22,0,75,75],[24,0,75,75],[160,0,75,75],[21,0,35,35],[23,0,35,35],[159,0,35,35],[17,0,100,100],[18,0,100,100],[128,0,75,150],[201,2457,1,1]],""],[0,"Boneslayer Blade","9ga",42,0,[[246,0,10,10],[244,0,20,20],[0,0,8,8],[93,0,40,40],[119,0,35,35],[17,0,180,220],[18,0,180,220],[97,106,10,12],[198,6494,1,1]],""],[0,"The Minotaur","9gi",45,0,[[113,0,2,2],[153,0,1,1],[0,0,15,20],[150,0,10,10],[136,0,30,30],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,40,40],[23,0,40,40],[159,0,40,40],[17,0,200,260],[18,0,200,260]],""],[0,"Suicide Branch","9wn",33,0,[[107,367,2,3],[105,0,50,50],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[77,0,10,10],[7,0,10240,10240],[127,0,1,1],[468,0,2,2]],""],[0,"Carin Shard","9yw",35,0,[[216,0,2560,2560],[105,0,10,10],[217,0,2560,2560],[99,0,30,30],[74,0,15,25],[83,2,1,1],[188,18,1,2],[107,75,2,2]],""],[0,"Arm of King Leoric","9bw",36,0,[[83,2,2,2],[217,0,2560,2560],[74,0,24,32],[105,0,20,20],[461,0,2,2],[107,89,2,3],[107,69,2,3],[107,70,2,3]],""],[0,"Blackhand Key","9gw",41,0,[[188,16,2,3],[114,0,20,20],[7,0,7680,15360],[86,0,4,7],[105,0,30,30],[39,0,37,37],[83,2,2,2],[204,9607,1,1]],""],[0,"Dark Clan Crusher","9cl",34,0,[[83,5,2,2],[121,0,200,200],[123,0,200,200],[17,0,180,240],[18,0,180,240],[119,0,20,25],[139,0,15,15],[93,0,40,40]],""],[0,"Zakarum's Hand","9sc",37,0,[[62,0,8,8],[115,0,1,1],[27,0,10,10],[28,0,15,15],[198,3796,1,1],[17,0,180,220],[18,0,180,220],[93,0,30,30],[188,25,2,3]],""],[0,"The Fetid Sprinkler","9qs",38,0,[[83,3,2,2],[198,28550,1,1],[201,5194,1,1],[58,0,819,819],[57,0,819,819],[17,0,160,220],[18,0,160,220],[19,0,150,200],[22,0,25,25],[24,0,25,25],[160,0,25,25],[21,0,15,15],[23,0,15,15],[159,0,15,15]],""],[0,"Hand of Blessed Light","9ws",42,0,[[83,3,2,2],[17,0,130,160],[18,0,130,160],[119,0,100,100],[107,371,2,4],[27,0,15,15],[89,0,4,4],[22,0,45,45],[24,0,45,45],[160,0,45,45],[21,0,20,20],[23,0,20,20],[159,0,20,20],[107,101,2,4],[107,121,2,3],[107,364,2,3]],""],[0,"Fleshrender","9sp",38,0,[[135,0,25,25],[93,0,40,40],[136,0,20,20],[501,0,50,50],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,35,35],[23,0,35,35],[159,0,35,35],[17,0,130,180],[18,0,130,180],[83,5,1,2],[188,41,2,2],[141,0,20,20]],""],[0,"Sureshrill Frost","9ma",39,0,[[55,0,112,112],[54,0,63,63],[153,0,1,1],[17,0,150,180],[18,0,150,180],[22,0,30,30],[24,0,30,30],[160,0,30,30],[21,0,15,15],[23,0,15,15],[159,0,15,15],[134,0,3,3],[198,4110,1,1],[126,4,2,3],[362,0,2,3]],""],[0,"Moonfall","9mt",42,0,[[198,3610,1,1],[49,0,115,115],[48,0,55,55],[35,0,9,12],[17,0,140,170],[18,0,140,170],[89,0,2,2],[126,3,2,3],[366,0,2,3],[22,0,15,15],[24,0,15,15],[160,0,15,15],[21,0,10,10],[23,0,10,10],[159,0,10,10]],""],[0,"Baezil's Vortex","9fl",45,0,[[198,3097,1,1],[51,0,150,150],[50,0,1,1],[9,0,25600,25600],[41,0,25,25],[17,0,160,200],[18,0,160,200],[93,0,20,20],[204,3097,1,1]],""],[0,"Earthshaker","9wh",43,0,[[196,15000,1,1],[93,0,30,30],[17,0,180,230],[18,0,180,230],[113,0,1,1],[188,42,3,4],[105,0,20,20]],""],[0,"Bloodtree Stump","9m9",48,0,[[136,0,50,50],[17,0,210,260],[18,0,210,260],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[0,0,25,25],[188,33,2,2],[107,134,3,3],[107,143,3,3]],""],[0,"The Gavel of Pain","9gm",45,0,[[198,28315,1,1],[201,28417,1,1],[78,0,260,260],[22,0,30,30],[24,0,30,30],[160,0,30,30],[21,0,12,12],[23,0,12,12],[159,0,12,12],[17,0,215,245],[18,0,215,245],[204,28292,1,1],[504,0,20,20]],""],[0,"Bloodletter","9ss",30,0,[[22,0,45,45],[24,0,45,45],[160,0,45,45],[21,0,12,12],[23,0,12,12],[159,0,12,12],[19,0,90,90],[60,0,8,8],[154,0,10,10],[93,0,-40,-40],[17,0,280,340],[18,0,280,340],[107,128,2,4],[107,151,2,3]],""],[0,"Coldsteel Eye","9sm",31,0,[[113,0,1,1],[134,0,1,1],[141,0,50,50],[17,0,225,275],[18,0,225,275],[93,0,20,20],[62,0,6,6],[55,0,80,80],[54,0,50,50]],""],[0,"Hexfire","9sb",33,0,[[105,0,25,25],[115,0,1,1],[39,0,25,25],[40,0,5,5],[22,0,40,40],[24,0,40,40],[160,0,40,40],[21,0,35,35],[23,0,35,35],[159,0,35,35],[17,0,180,200],[18,0,180,200],[126,1,2,3],[363,0,2,3]],""],[0,"Blade of Ali Baba","9fc",35,0,[[194,0,2,3],[239,0,20,20],[240,0,8,8],[9,0,3840,3840],[17,0,60,120],[18,0,60,120],[2,0,5,15]],""],[0,"Ginther's Rift","9cr",37,0,[[35,0,7,12],[93,0,30,30],[53,0,180,180],[52,0,75,75],[17,0,150,250],[18,0,150,250]],""],[0,"Headstriker","9bs",39,0,[[117,0,1,1],[0,0,15,15],[250,0,6,6],[218,0,8,8],[17,0,150,200],[18,0,150,200],[93,0,20,20],[210,0,10,15]],""],[0,"Plague Bearer","9ls",41,0,[[198,5908,1,1],[58,0,1024,1024],[57,0,1024,1024],[22,0,45,45],[24,0,45,45],[160,0,45,45],[21,0,10,10],[23,0,10,10],[159,0,10,10],[17,0,150,250],[18,0,150,250],[45,0,45,45],[107,238,4,5],[93,0,30,30]],""],[0,"The Atlantean","9wd",42,0,[[31,0,75,75],[0,0,16,16],[2,0,12,12],[3,0,8,8],[17,0,230,280],[18,0,230,280],[83,3,2,2],[119,0,50,50]],""],[0,"Crainte Vomir","92h",42,0,[[150,0,25,25],[120,0,-70,-70],[96,0,20,20],[36,0,10,20],[17,0,250,290],[18,0,250,290],[93,0,50,50]],""],[0,"Bing Sz Wang","9cm",43,0,[[91,0,-30,-30],[55,0,350,350],[54,0,200,200],[0,0,20,20],[134,0,2,2],[198,4121,1,1],[17,0,180,230],[18,0,180,230],[335,0,10,20],[93,0,40,40]],""],[0,"The Vile Husk","9gs",44,0,[[198,28315,1,1],[244,0,30,30],[45,0,50,50],[58,0,1280,1280],[57,0,1280,1280],[17,0,175,225],[18,0,175,225],[246,0,20,20],[93,0,20,20]],""],[0,"Cloudcrack","9b9",45,0,[[198,7765,1,1],[51,0,480,480],[50,0,1,1],[31,0,120,120],[89,0,5,5],[42,0,10,10],[17,0,180,230],[18,0,180,230],[128,0,100,150],[188,25,5,6],[188,26,5,6]],""],[0,"Todesfaelle Flamme","9fb",46,0,[[49,0,200,200],[48,0,50,50],[151,100,6,6],[143,0,10,10],[195,3028,1,1],[17,0,180,220],[18,0,180,220],[204,3338,1,1],[195,3284,1,1],[195,24080,1,1],[93,0,20,20]],""],[0,"Swordguard","9gd",48,0,[[91,0,-50,-50],[214,0,40,40],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[32,0,100,100],[114,0,30,30],[17,0,240,280],[18,0,240,280],[33,0,200,200],[99,0,40,40],[20,0,40,40],[102,0,40,40]],""],[0,"Spineripper","9dg",32,0,[[115,0,1,1],[60,0,8,8],[117,0,1,1],[93,0,15,15],[2,0,10,10],[17,0,200,240],[18,0,200,240],[22,0,27,27],[24,0,27,27],[160,0,27,27],[21,0,15,15],[23,0,15,15],[159,0,15,15],[127,0,1,1],[141,0,20,20]],""],[0,"Heart Carver","9di",36,0,[[141,0,35,35],[115,0,1,1],[22,0,35,35],[24,0,35,35],[160,0,35,35],[21,0,15,15],[23,0,15,15],[159,0,15,15],[17,0,190,240],[18,0,190,240],[107,131,5,7],[107,142,5,7],[107,150,5,7],[141,0,20,20]],""],[0,"Blackbog's Sharp","9kr",38,0,[[150,0,20,20],[31,0,50,150],[22,0,45,45],[24,0,45,45],[160,0,45,45],[21,0,15,15],[23,0,15,15],[159,0,15,15],[93,0,30,30],[58,0,512,512],[57,0,512,512],[107,73,2,2],[126,5,2,4],[365,0,2,4],[141,0,20,20]],""],[0,"Stormspike","9bl",41,0,[[50,0,1,1],[51,0,360,360],[128,0,60,120],[198,2464,1,1],[17,0,175,250],[18,0,175,250],[334,0,10,20],[330,0,20,20],[141,0,20,20]],""],[0,"The Impaler","9sr",31,0,[[115,0,1,1],[19,0,150,150],[93,0,20,20],[135,0,40,40],[501,0,40,40],[17,0,140,200],[18,0,140,200],[97,19,4,6],[97,30,3,4],[97,10,4,6]],""],[0,"Kelpie Snare","9tr",33,0,[[150,0,50,50],[39,0,50,50],[216,0,2560,2560],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,30,30],[23,0,30,30],[159,0,30,30],[0,0,10,10],[17,0,140,180],[18,0,140,180]],""],[0,"Soulfeast Tine","9br",35,0,[[91,0,-20,-20],[60,0,7,7],[62,0,7,7],[154,0,20,20],[17,0,190,270],[18,0,190,270],[19,0,150,250]],""],[0,"Hone Sundan","9st",37,0,[[194,0,3,3],[22,0,40,40],[24,0,40,40],[160,0,40,40],[21,0,20,20],[23,0,20,20],[159,0,20,20],[136,0,45,45],[17,0,160,200],[18,0,160,200]],""],[0,"Spire of Honor","9p9",39,0,[[119,0,25,25],[89,0,3,3],[74,0,20,20],[99,0,20,20],[22,0,40,40],[24,0,40,40],[160,0,40,40],[21,0,20,20],[23,0,20,20],[159,0,20,20],[243,0,14,14],[17,0,200,250],[18,0,200,250],[188,24,3,3],[16,0,75,75]],""],[0,"The Meat Scraper","9b7",41,0,[[17,0,150,200],[18,0,150,200],[93,0,30,30],[60,0,10,10],[135,0,50,50],[80,0,50,50],[188,33,3,3],[501,0,170,250]],""],[0,"Blackleach Blade","9vo",42,0,[[91,0,-25,-25],[198,28357,1,1],[89,0,-2,-2],[60,0,8,8],[218,0,16,16],[17,0,140,180],[18,0,140,180]],""],[0,"Athena's Wrath","9s8",42,0,[[83,5,2,3],[2,0,15,15],[93,0,50,50],[216,0,2048,2048],[218,0,12,12],[17,0,220,260],[18,0,220,260],[188,40,2,2],[193,0,3,4]],""],[0,"Pierre Tombale Couant","9pa",43,0,[[141,0,55,55],[83,4,3,3],[99,0,30,30],[62,0,6,6],[21,0,24,36],[23,0,24,36],[159,0,24,36],[22,0,40,60],[24,0,40,60],[160,0,40,60],[17,0,160,220],[18,0,160,220],[19,0,100,200]],""],[0,"Husoldal Evo","9h9",44,0,[[74,0,40,60],[19,0,200,250],[117,0,1,1],[22,0,32,32],[24,0,32,32],[160,0,32,32],[21,0,20,20],[23,0,20,20],[159,0,20,20],[17,0,240,280],[18,0,240,280],[93,0,20,20]],""],[0,"Grim's Burning Dead","9wc",45,0,[[49,0,232,232],[48,0,131,131],[39,0,45,45],[17,0,220,260],[18,0,220,260],[107,80,3,5],[91,0,-50,-50],[83,2,2,3],[116,0,50,50],[462,0,6,6],[19,0,200,250]],""],[0,"Razorswitch","8ss",28,0,[[105,0,40,40],[78,0,15,15],[9,0,44800,44800],[7,0,20480,20480],[35,0,15,15],[39,0,50,50],[41,0,50,50],[43,0,50,50],[45,0,50,50],[39,0,50,50],[41,0,50,50],[43,0,50,50],[45,0,50,50],[127,0,1,2]],""],[0,"Ribcracker","8ls",31,0,[[22,0,65,65],[24,0,65,65],[160,0,65,65],[21,0,30,30],[23,0,30,30],[159,0,30,30],[17,0,200,300],[18,0,200,300],[136,0,50,50],[2,0,15,15],[268,0,30,40],[16,0,100,100],[99,0,50,50],[93,0,50,50]],""],[0,"Chromatic Ire","8cs",35,0,[[127,0,3,3],[39,0,25,40],[41,0,25,40],[43,0,25,40],[45,0,25,40],[39,0,25,40],[41,0,25,40],[43,0,25,40],[45,0,25,40],[105,0,45,45],[128,0,20,20],[76,0,20,25],[107,61,1,2],[107,63,1,2],[107,65,1,2],[200,1094,1,1]],""],[0,"Warpspear","8bs",39,0,[[127,0,3,3],[115,0,1,1],[107,54,3,3],[200,3530,1,1],[107,58,3,3],[32,0,250,250],[107,369,2,3],[105,0,55,55]],""],[0,"Skull Collector","8ws",41,0,[[77,0,20,20],[138,0,10,15],[127,0,2,3],[240,0,8,8],[83,2,2,3],[105,0,60,60],[200,4377,1,1]],""],[0,"Skystrike","8sb",28,0,[[51,0,250,250],[50,0,1,1],[19,0,100,100],[1,0,10,10],[93,0,30,30],[17,0,150,200],[18,0,150,200],[198,3592,1,1],[83,0,1,2]],""],[0,"Riphook","8hb",31,0,[[135,0,30,30],[17,0,220,260],[18,0,220,260],[150,0,10,10],[9,0,8960,8960],[93,0,50,50],[60,0,7,10],[501,0,50,50]],""],[0,"Kuko Shakaku","8lb",33,0,[[158,0,7,7],[17,0,150,180],[18,0,150,180],[156,0,50,50],[49,0,180,180],[48,0,40,40],[188,0,3,3],[138,0,3,6]],""],[0,"Endlesshail","8cb",36,0,[[43,0,35,35],[9,0,10240,10240],[198,23640,1,1],[97,26,3,5],[17,0,180,220],[18,0,180,220],[55,0,30,30],[54,0,15,15]],""],[0,"Witchwild String","8s8",39,0,[[198,28315,1,1],[39,0,20,40],[41,0,20,40],[43,0,20,40],[45,0,20,40],[39,0,20,40],[41,0,20,40],[43,0,20,40],[45,0,20,40],[250,0,4,4],[17,0,150,190],[18,0,150,190],[157,0,20,20],[194,0,2,4]],""],[0,"Cliffkiller","8l8",41,0,[[83,0,2,2],[17,0,190,230],[18,0,190,230],[32,0,80,80],[81,0,1,1],[7,0,12800,12800],[21,0,10,20],[23,0,10,20],[159,0,10,20],[22,0,30,40],[24,0,30,40],[160,0,30,40],[93,0,80,80],[156,0,30,30]],""],[0,"Magewrath","8sw",43,0,[[62,0,5,15],[35,0,9,13],[107,22,4,4],[19,0,250,250],[2,0,10,10],[113,0,1,1],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,25,25],[23,0,25,25],[159,0,25,25],[17,0,180,210],[18,0,180,210],[83,0,2,2],[107,6,1,2]],""],[0,"Goldstrike Arch","8lw",46,0,[[17,0,225,275],[18,0,225,275],[119,0,100,150],[122,0,250,300],[121,0,250,300],[198,7764,1,1],[93,0,50,50],[74,0,12,24]],""],[0,"Langer Briser","8lx",32,0,[[81,0,1,1],[17,0,170,200],[18,0,170,200],[80,0,30,60],[7,0,7680,7680],[22,0,20,30],[24,0,20,30],[160,0,20,30],[51,0,312,312],[50,0,1,1],[93,0,40,40]],""],[0,"Pus Spitter","8mx",36,0,[[58,0,768,768],[57,0,768,768],[198,28634,1,1],[91,0,-60,-60],[201,5894,1,1],[93,0,10,10],[17,0,150,220],[18,0,150,220],[224,0,10,10],[127,0,2,2],[424,0,5,8]],""],[0,"Buriza-Do Kyanon","8hx",41,0,[[156,0,20,20],[2,0,35,35],[31,0,75,150],[218,0,10,10],[93,0,60,60],[17,0,200,275],[18,0,200,275],[134,0,3,3],[55,0,196,196],[54,0,32,32]],""],[0,"Demon Machine","8rx",49,0,[[31,0,333,666],[9,0,8448,16896],[198,38796,1,1],[158,0,6,6],[17,0,265,315],[18,0,265,315],[19,0,333,666]],""],[0,"Peasant Crown","xap",28,0,[[1,0,20,20],[3,0,20,20],[127,0,1,1],[96,0,20,20],[74,0,6,12],[16,0,100,100]],""],[0,"Rockstopper","xkp",31,0,[[41,0,20,40],[36,0,10,10],[99,0,30,30],[16,0,160,220],[39,0,20,50],[43,0,20,40],[3,0,15,15]],""],[0,"Stealskull","xlm",35,0,[[62,0,3,5],[60,0,3,5],[99,0,20,20],[93,0,20,20],[16,0,200,240],[80,0,30,50]],""],[0,"Darksight Helm","xhl",38,0,[[89,0,-4,-4],[214,0,24,24],[153,0,1,1],[62,0,5,5],[201,4547,1,1],[97,264,1,1],[39,0,20,40],[113,0,1,1]],""],[0,"Valkyrie Wing","xhm",44,0,[[16,0,150,200],[96,0,30,30],[99,0,30,30],[83,0,1,2],[138,0,3,6],[17,0,40,60],[18,0,40,60],[107,32,2,2]],""],[0,"Crown of Thieves","xrn",49,0,[[2,0,25,25],[60,0,9,12],[7,0,12800,12800],[79,0,80,100],[39,0,33,33],[16,0,160,200],[80,0,40,65]],""],[0,"Blackhorn's Face","xsk",41,0,[[128,0,225,325],[150,0,20,20],[117,0,1,1],[145,0,10,20],[41,0,20,30],[16,0,180,220],[42,0,5,5]],""],[0,"Vampire Gaze","xh9",41,0,[[62,0,6,10],[60,0,6,10],[154,0,15,15],[36,0,15,25],[35,0,10,15],[16,0,100,100],[55,0,60,60],[54,0,30,30]],""],[0,"The Spirit Shroud","xui",28,0,[[153,0,1,1],[127,0,1,1],[35,0,7,11],[74,0,10,20],[16,0,150,150],[504,0,20,30]],""],[0,"Skin of the Vipermagi","xea",29,0,[[16,0,120,120],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[105,0,30,30],[35,0,5,8],[127,0,1,1]],""],[0,"Skin of the Flayed One","xla",31,0,[[74,0,15,25],[60,0,5,7],[16,0,150,190],[49,0,135,135],[48,0,80,80],[39,0,20,45]],""],[0,"Iron Pelt","xtu",33,0,[[7,0,20480,25600],[35,0,10,16],[34,0,15,20],[214,0,24,24],[16,0,50,100],[20,0,20,40]],""],[0,"Spirit Forge","xng",35,0,[[89,0,4,4],[216,0,2560,2560],[49,0,65,65],[48,0,20,20],[39,0,20,30],[16,0,120,160],[0,0,15,15],[194,0,2,2],[126,1,1,2],[363,0,1,2]],""],[0,"Crow Caw","xcl",37,0,[[135,0,35,35],[16,0,150,180],[2,0,20,30],[501,0,140,140],[93,0,20,20],[17,0,50,80],[18,0,50,80],[156,0,30,30]],""],[0,"Shaftstop","xhn",38,0,[[32,0,250,250],[36,0,20,30],[7,0,25600,35840],[16,0,180,220]],""],[0,"Duriel's Shell","xrs",41,0,[[0,0,15,15],[214,0,10,10],[216,0,2048,3072],[16,0,160,200],[39,0,20,20],[41,0,20,20],[45,0,20,20],[43,0,50,50],[153,0,1,1]],""],[0,"Skullder's Ire","xpl",42,0,[[127,0,1,1],[240,0,8,12],[16,0,160,200],[35,0,10,15]],""],[0,"Guardian Angel","xlt",45,0,[[89,0,4,4],[127,0,1,2],[16,0,180,200],[102,0,30,30],[20,0,20,20],[245,0,14,14],[40,0,4,6],[44,0,4,6],[42,0,4,6],[46,0,4,6]],""],[0,"Toothrow","xld",48,0,[[501,0,300,350],[31,0,40,60],[0,0,20,20],[135,0,40,40],[39,0,15,15],[16,0,160,220],[141,0,15,25]],""],[0,"Atma's Wail","xth",51,0,[[2,0,15,15],[74,0,20,30],[77,0,20,30],[99,0,30,30],[214,0,16,16],[16,0,120,160],[80,0,25,25],[127,0,1,1],[105,0,20,20]],""],[0,"Black Hades","xul",53,0,[[89,0,-2,-2],[123,0,400,450],[118,0,1,1],[194,0,3,4],[16,0,140,200],[121,0,185,225]],""],[0,"Corpsemourn","xar",55,0,[[0,0,8,8],[3,0,10,10],[43,0,35,35],[16,0,150,180],[48,0,120,160],[49,0,300,340],[97,74,30,40],[91,0,-15,-15]],""],[0,"Que-Hegan's Wisdom","xtp",51,0,[[105,0,20,20],[138,0,8,12],[35,0,6,10],[1,0,20,30],[99,0,20,20],[16,0,140,160],[127,0,1,1]],""],[0,"Visceratuant","xuc",28,0,[[83,1,1,1],[102,0,30,30],[20,0,30,30],[16,0,100,150],[128,0,35,50],[330,0,5,10]],""],[0,"Moser's Blessed Circle","xml",31,0,[[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[20,0,25,25],[194,0,2,2],[16,0,180,220],[102,0,30,30],[504,0,10,10]],""],[0,"Stormchaser","xrg",35,0,[[51,0,270,270],[50,0,1,1],[20,0,20,20],[153,0,1,1],[41,0,50,50],[19,0,150,250],[16,0,160,220],[96,0,20,30],[201,3785,1,1],[201,15695,1,1]],""],[0,"Tiamat's Rebuke","xit",38,0,[[55,0,80,80],[54,0,40,40],[49,0,142,142],[48,0,53,53],[51,0,180,180],[50,0,1,1],[39,0,25,35],[41,0,25,35],[43,0,25,35],[45,0,25,35],[39,0,25,35],[41,0,25,35],[43,0,25,35],[45,0,25,35],[16,0,140,200],[201,2835,1,1],[201,3089,1,1],[201,3980,1,1]],""],[0,"Gerke's Sanctuary","xow",44,0,[[34,0,14,18],[35,0,14,18],[74,0,25,25],[16,0,180,240],[20,0,30,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[127,0,1,1],[102,0,20,20]],""],[0,"Radament's Sphere","xts",50,0,[[201,5923,1,1],[45,0,50,75],[16,0,160,200],[20,0,35,35],[102,0,20,20],[126,5,1,2],[365,0,1,2],[105,0,30,30],[58,0,1230,1230],[57,0,1230,1230]],""],[0,"Lidless Wall","xsh",41,0,[[89,0,1,1],[127,0,1,1],[105,0,40,40],[138,0,4,6],[16,0,80,130],[1,0,10,10],[77,0,10,10]],""],[0,"Lance Guard","xpk",35,0,[[216,0,5120,5120],[99,0,30,30],[78,0,165,265],[16,0,70,120],[141,0,25,35],[257,0,25,25],[2,0,12,16]],""],[0,"Venom Grip","xlg",29,0,[[45,0,30,30],[46,0,5,5],[332,0,10,15],[136,0,5,10],[60,0,2,4],[31,0,15,25],[16,0,130,160]],""],[0,"Gravepalm","xvg",32,0,[[1,0,10,10],[0,0,10,10],[122,0,100,200],[124,0,100,200],[16,0,140,180],[141,0,10,15],[188,18,1,1]],""],[0,"Ghoulhide","xmg",36,0,[[246,0,16,16],[244,0,16,16],[62,0,4,5],[7,0,5120,10240],[16,0,150,190],[93,0,20,20]],""],[0,"Lava Gout","xtg",42,0,[[39,0,24,36],[118,0,1,1],[198,3338,1,1],[93,0,20,20],[16,0,150,200],[49,0,92,92],[48,0,26,26],[40,0,3,5]],""],[0,"Hellmouth","xhg",47,0,[[49,0,144,144],[48,0,30,30],[16,0,150,200],[198,3618,1,1],[195,14678,1,1],[78,0,250,400],[333,0,5,10]],""],[0,"Infernostride","xlb",29,0,[[49,0,66,66],[48,0,24,24],[96,0,30,30],[40,0,5,5],[39,0,30,30],[89,0,2,2],[16,0,120,150],[79,0,40,70],[31,0,15,15],[201,2960,1,1]],""],[0,"Waterwalk","xvb",32,0,[[102,0,20,20],[96,0,30,30],[2,0,15,15],[16,0,180,210],[7,0,11520,16640],[40,0,5,5],[28,0,50,50]],""],[0,"Silkweave","xmb",36,0,[[16,0,150,190],[138,0,5,5],[32,0,200,200],[77,0,10,20],[96,0,30,30]],""],[0,"War Traveler","xtb",42,0,[[3,0,10,10],[0,0,10,10],[80,0,30,50],[96,0,25,25],[16,0,150,190],[22,0,25,25],[24,0,25,25],[160,0,25,25],[21,0,15,15],[23,0,15,15],[159,0,15,15],[78,0,5,10],[154,0,40,40]],""],[0,"Gore Rider","xhb",47,0,[[91,0,-25,-25],[141,0,15,20],[96,0,30,30],[136,0,15,15],[135,0,10,10],[16,0,160,200],[501,0,140,200]],""],[0,"String of Ears","zlb",29,0,[[35,0,10,15],[36,0,10,15],[60,0,6,8],[16,0,150,180],[31,0,15,15]],""],[0,"Razortail","zvb",32,0,[[238,0,8,8],[2,0,15,20],[156,0,33,33],[31,0,50,50],[16,0,120,150],[22,0,10,20],[24,0,10,20],[160,0,10,20]],""],[0,"Gloom's Trap","zmb",36,0,[[89,0,-3,-3],[77,0,15,15],[62,0,5,5],[16,0,120,150],[3,0,15,15],[27,0,15,15],[105,0,10,20]],""],[0,"Snowclash","ztb",42,0,[[201,3776,1,1],[44,0,5,8],[55,0,63,63],[54,0,39,39],[16,0,130,170],[43,0,30,45],[126,4,1,2],[362,0,1,2],[118,0,1,1]],""],[0,"Thundergod's Vigor","zhb",47,0,[[201,7761,1,1],[50,0,1,1],[51,0,150,250],[42,0,5,8],[126,2,2,2],[364,0,2,2],[16,0,160,200],[3,0,10,15],[0,0,10,15]],""],[0,"Harlequin Crest","uap",62,0,[[127,0,2,2],[216,0,2048,2048],[217,0,2048,2048],[80,0,25,50],[1,0,2,2],[0,0,2,2],[2,0,2,2],[3,0,2,2],[36,0,4,6]],""],[0,"Veil of Steel","uhm",73,0,[[39,0,30,40],[41,0,30,40],[43,0,30,40],[45,0,30,40],[39,0,30,40],[41,0,30,40],[43,0,30,40],[45,0,30,40],[16,0,160,220],[0,0,15,15],[3,0,15,15],[17,0,60,90],[18,0,60,90],[31,0,140,140],[127,0,1,1]],""],[0,"The Gladiator's Bane","utu",85,0,[[16,0,150,200],[35,0,10,20],[34,0,15,25],[78,0,600,700],[110,0,50,50],[99,0,40,40],[258,0,12,16],[153,0,1,1]],""],[0,"Arkaine's Valor","upl",85,0,[[16,0,150,180],[99,0,40,40],[127,0,1,2],[34,0,10,15],[223,0,8,8]],""],[0,"Blackoak Shield","uml",61,0,[[221,0,4,4],[16,0,160,200],[44,0,6,10],[191,555,11,11],[216,0,2560,2560],[102,0,50,50],[153,0,1,1],[335,0,10,20]],""],[0,"Stormshield","uit",73,0,[[214,0,30,30],[36,0,20,30],[0,0,20,30],[152,0,1,1],[102,0,35,35],[41,0,25,25],[20,0,25,25],[43,0,40,50],[128,0,150,250]],""],[0,"Hellslayer","7bt",66,0,[[220,0,4,4],[223,0,4,4],[219,0,24,24],[48,0,400,400],[49,0,600,600],[333,0,25,35],[17,0,140,200],[18,0,140,200],[198,3053,1,1],[93,0,40,40]],""],[0,"Messerschmidt's Reaver","7ga",70,0,[[219,0,20,20],[17,0,200,250],[18,0,200,250],[0,0,20,20],[2,0,20,20],[3,0,20,20],[1,0,20,20],[119,0,100,100],[93,0,20,20],[135,0,35,35],[501,0,1050,1250]],""],[0,"Baranar's Star","7mt",65,0,[[119,0,200,200],[17,0,200,250],[18,0,200,250],[2,0,15,15],[0,0,15,15],[93,0,50,50],[51,0,300,300],[50,0,50,50],[49,0,300,300],[48,0,50,50],[55,0,300,300],[54,0,50,50]],""],[0,"Schaefer's Hammer","7wh",79,0,[[198,2713,1,1],[7,0,12800,12800],[224,0,16,16],[41,0,50,75],[93,0,40,40],[218,0,16,16],[17,0,200,260],[18,0,200,260],[89,0,4,8],[51,0,585,585],[50,0,75,75]],""],[0,"The Cranium Basher","7gm",87,0,[[93,0,30,30],[198,28317,1,1],[0,0,25,25],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25],[136,0,75,75],[22,0,25,25],[24,0,25,25],[160,0,25,25],[21,0,20,20],[23,0,20,20],[159,0,20,20],[17,0,220,260],[18,0,220,260]],""],[0,"Lightsabre","7cr",58,0,[[89,0,7,7],[195,3171,1,1],[115,0,1,1],[144,0,5,10],[93,0,20,20],[53,0,120,120],[52,0,60,60],[51,0,700,700],[50,0,1,1],[62,0,5,7],[17,0,150,250],[18,0,150,250],[22,0,30,30],[24,0,30,30],[160,0,30,30],[21,0,10,10],[23,0,10,10],[159,0,10,10],[151,110,6,6]],""],[0,"Doombringer","7b7",69,0,[[76,0,10,15],[17,0,240,280],[18,0,240,280],[119,0,40,40],[22,0,150,150],[24,0,150,150],[160,0,150,150],[21,0,120,120],[23,0,120,120],[159,0,120,120],[198,28373,1,1],[60,0,8,10]],""],[0,"The Grandfather","7gd",81,0,[[0,0,20,20],[2,0,20,20],[3,0,20,20],[1,0,20,20],[119,0,50,50],[7,0,20480,20480],[218,0,20,20],[127,0,2,2],[17,0,200,275],[18,0,200,275],[107,154,2,3]],""],[0,"Wizardspike","7dg",61,0,[[217,0,4096,4096],[27,0,15,15],[77,0,15,15],[39,0,75,75],[41,0,75,75],[43,0,75,75],[45,0,75,75],[39,0,75,75],[41,0,75,75],[43,0,75,75],[45,0,75,75],[152,0,1,1],[105,0,50,50],[91,0,-50,-50],[141,0,20,20]],""],[0,"Constricting Loop","rin",65,0,[[74,0,-20,-20],[105,0,20,20],[112,0,16,16],[86,0,4,6],[0,0,12,18]],""],[0,"Stormspire","7wc",70,0,[[41,0,50,50],[198,39080,1,1],[17,0,150,250],[18,0,150,250],[0,0,30,30],[198,2467,1,1],[93,0,30,30],[50,0,1,1],[51,0,1000,1000],[128,0,700,800],[330,0,20,30]],""],[0,"Eaglehorn","6l7",69,0,[[115,0,1,1],[224,0,12,12],[219,0,16,16],[17,0,200,250],[18,0,200,250],[83,0,2,2],[2,0,60,100],[97,221,10,10],[198,14172,1,1],[490,0,1250,1250]],""],[0,"Windforce","6lw",73,0,[[2,0,20,20],[218,0,16,16],[198,15400,1,1],[62,0,6,8],[81,0,1,1],[17,0,275,350],[18,0,275,350],[93,0,40,40],[0,0,20,20]],""],[0,"Bul-Kathos' Wedding Band","rin",58,0,[[216,0,1024,1024],[127,0,1,1],[60,0,4,6]],""],[0,"The Cat's Eye","amu",50,0,[[96,0,20,30],[93,0,30,30],[156,0,20,20],[32,0,100,100],[2,0,25,35]],""],[0,"The Rising Sun","amu",65,0,[[89,0,4,4],[201,3607,1,1],[48,0,80,124],[49,0,200,248],[126,1,1,2],[363,0,1,2],[74,0,10,10],[333,0,4,8]],""],[0,"Crescent Moon","amu",50,0,[[62,0,4,8],[35,0,5,10],[93,0,10,10],[126,4,2,2],[362,0,2,2],[9,0,11520,11520],[60,0,3,6],[105,0,10,10]],""],[0,"Mara's Kaleidoscope","amu",67,0,[[127,0,2,2],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[0,0,4,6],[1,0,4,6],[2,0,4,6],[3,0,4,6],[0,0,4,6],[1,0,4,6],[2,0,4,6],[3,0,4,6]],""],[0,"Atma's Scarab","amu",60,0,[[501,0,200,300],[45,0,30,60],[89,0,3,3],[78,0,300,450],[198,28299,1,1],[119,0,40,60],[135,0,10,10]],""],[0,"Dwarf Star","rin",45,0,[[79,0,100,100],[20,0,5,5],[7,0,8960,12800],[35,0,12,15],[142,0,4,6]],""],[0,"Raven Frost","rin",45,0,[[153,0,1,1],[55,0,45,45],[54,0,15,15],[148,0,5,5],[9,0,10240,10240],[2,0,15,20],[19,0,150,250]],""],[0,"Highlord's Wrath","amu",65,0,[[41,0,30,40],[51,0,300,300],[50,0,1,1],[93,0,20,20],[127,0,1,1],[250,0,2,2],[128,0,100,150]],""],[0,"Saracen's Chance","amu",47,0,[[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[17,0,30,50],[18,0,30,50],[0,0,12,12],[1,0,12,12],[2,0,12,12],[3,0,12,12],[0,0,12,12],[1,0,12,12],[2,0,12,12],[3,0,12,12],[201,28428,1,1],[504,0,10,10]],""],[0,"Arreat's Face","baa",42,0,[[83,4,2,2],[188,32,1,2],[16,0,150,200],[99,0,30,30],[119,0,20,20],[0,0,10,20],[2,0,10,20],[60,0,3,6],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30]],""],[0,"Homunculus","nea",42,0,[[83,2,2,2],[16,0,150,200],[102,0,30,30],[20,0,40,40],[1,0,20,20],[27,0,33,33],[138,0,5,5],[39,0,30,40],[41,0,30,40],[43,0,30,40],[45,0,30,40],[39,0,30,40],[41,0,30,40],[43,0,30,40],[45,0,30,40]],""],[0,"Titan's Revenge","ama",42,0,[[83,0,2,2],[188,2,1,2],[17,0,150,250],[18,0,150,250],[96,0,30,30],[0,0,20,20],[2,0,20,20],[60,0,5,9],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,25,25],[23,0,25,25],[159,0,25,25]],""],[0,"Lycander's Aim","am7",42,0,[[83,0,2,2],[188,0,2,2],[17,0,225,275],[18,0,225,275],[93,0,20,20],[116,0,50,50],[2,0,20,20],[1,0,20,20],[62,0,5,8],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,25,25],[23,0,25,25],[159,0,25,25]],""],[0,"Lycander's Flank","am9",42,0,[[83,0,2,2],[188,2,2,2],[17,0,250,300],[18,0,250,300],[93,0,30,30],[36,0,15,20],[0,0,20,20],[3,0,20,20],[60,0,5,9],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,25,25],[23,0,25,25],[159,0,25,25]],""],[0,"The Oculus","oba",42,0,[[127,0,2,3],[201,3457,1,1],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[105,0,30,30],[16,0,20,20],[3,0,20,20],[1,0,20,20],[138,0,5,5],[80,0,25,50]],""],[0,"Herald of Zakarum","pa9",42,0,[[127,0,2,2],[188,24,1,2],[16,0,150,200],[102,0,30,30],[20,0,30,30],[0,0,15,25],[3,0,15,25],[119,0,30,30],[39,0,40,40],[41,0,40,40],[43,0,40,40],[45,0,40,40],[39,0,40,40],[41,0,40,40],[43,0,40,40],[45,0,40,40]],""],[0,"Bartuc's Cut-Throat","9tw",42,0,[[83,6,2,2],[188,50,1,2],[17,0,200,300],[18,0,200,300],[99,0,30,30],[119,0,20,20],[0,0,20,20],[2,0,20,20],[60,0,5,9],[22,0,50,50],[24,0,50,50],[160,0,50,50],[21,0,25,25],[23,0,25,25],[159,0,25,25]],""],[0,"Jalal's Mane","dra",42,0,[[83,5,2,2],[188,41,1,2],[16,0,150,200],[99,0,30,30],[119,0,20,20],[0,0,15,20],[1,0,15,20],[138,0,5,5],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25]],""],[0,"The Scalper","9ta",57,0,[[17,0,200,250],[18,0,200,250],[119,0,25,25],[501,0,500,700],[135,0,33,33],[60,0,4,6],[138,0,4,4]],""],[0,"Bloodmoon","7sb",61,0,[[17,0,240,280],[18,0,240,280],[60,0,10,15],[97,85,12,12],[86,0,7,13],[135,0,50,50],[501,0,450,450]],""],[0,"Djinn Slayer","7sm",65,0,[[17,0,190,240],[18,0,190,240],[49,0,500,500],[48,0,250,250],[121,0,200,250],[123,0,200,300],[145,0,3,7],[62,0,3,6],[194,0,2,3],[151,100,6,6]],""],[0,"Deathbit","9tk",44,0,[[141,0,40,40],[17,0,180,230],[18,0,180,230],[19,0,200,450],[60,0,7,9],[62,0,4,6],[256,0,15,15]],""],[0,"Warshrike","7bk",75,0,[[17,0,375,425],[18,0,375,425],[156,0,50,50],[93,0,30,30],[258,0,25,35],[198,3112,1,1],[256,0,25,35]],""],[0,"Gut Siphon","6rx",71,0,[[17,0,340,400],[18,0,340,400],[156,0,45,45],[60,0,6,8],[150,0,10,10],[135,0,33,33],[74,0,-30,-30],[501,0,1450,1450],[198,5340,1,1]],""],[0,"Razor's Edge","7ha",67,0,[[17,0,225,300],[18,0,225,300],[93,0,60,60],[116,0,25,25],[141,0,40,40],[135,0,60,60],[501,0,260,340]],""],[0,"Demon Limb","7sp",63,0,[[17,0,180,230],[18,0,180,230],[49,0,333,333],[48,0,222,222],[60,0,7,13],[204,3351,1,1],[121,0,123,123],[39,0,15,20]],""],[0,"Steel Shade","ulm",62,0,[[16,0,100,130],[143,0,4,6],[62,0,4,8],[74,0,30,48],[127,0,2,2],[20,0,20,20],[102,0,20,20],[79,0,60,80]],""],[0,"Tomb Reaver","7pa",84,0,[[93,0,60,60],[89,0,4,4],[17,0,200,280],[18,0,200,280],[122,0,150,230],[80,0,50,80],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[124,0,250,350],[86,0,10,14],[194,0,3,5]],""],[0,"Death's Web","7gw",66,0,[[127,0,2,2],[336,0,10,20],[86,0,4,6],[138,0,4,6],[188,17,2,3]],""],[0,"Nature's Peace","rin",69,0,[[117,0,1,1],[108,0,1,1],[34,0,7,11],[42,0,1,3],[204,14466,1,1],[44,0,1,3],[40,0,1,3],[46,0,1,3]],""],[0,"Azurewrath","7cr",85,0,[[53,0,650,650],[52,0,500,500],[17,0,280,320],[18,0,280,320],[151,119,10,12],[55,0,500,500],[54,0,250,250],[93,0,30,30],[0,0,5,10],[1,0,5,10],[2,0,5,10],[3,0,5,10],[0,0,5,10],[1,0,5,10],[2,0,5,10],[3,0,5,10],[89,0,3,3],[127,0,2,2],[198,23775,1,1]],""],[0,"Seraph's Hymn","amu",65,0,[[127,0,2,2],[188,26,1,2],[121,0,80,120],[122,0,80,120],[123,0,150,250],[124,0,150,250],[89,0,2,2]],""],[0,"Fleshripper","7kr",68,0,[[17,0,225,275],[18,0,225,275],[116,0,50,50],[257,0,25,25],[136,0,25,25],[135,0,50,50],[141,0,30,30],[501,0,320,360],[188,50,2,3],[141,0,20,20]],""],[0,"Odium","7fb",80,0,[[17,0,250,290],[18,0,250,290],[93,0,65,65],[109,0,40,40],[21,0,65,65],[23,0,65,65],[159,0,65,65],[91,0,-20,-20],[54,0,600,600],[55,0,900,900],[139,0,10,15],[335,0,20,30]],""],[0,"Horizon's Tornado","7fl",64,0,[[17,0,250,300],[18,0,250,300],[93,0,50,50],[105,0,35,35],[198,15708,1,1],[107,240,3,4],[107,245,3,4],[200,15392,1,1]],""],[0,"Stone Crusher","7wh",68,0,[[17,0,240,280],[18,0,240,280],[0,0,20,30],[136,0,40,40],[425,0,10,15],[120,0,-75,-75],[21,0,10,10],[23,0,10,10],[159,0,10,10],[22,0,30,30],[24,0,30,30],[160,0,30,30]],""],[0,"Jade Talon","7wb",66,0,[[17,0,240,320],[18,0,240,320],[62,0,10,15],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[99,0,30,30],[188,49,2,3],[188,50,2,3],[102,0,30,30]],""],[0,"Shadow Dancer","uhb",71,0,[[16,0,70,100],[96,0,30,30],[99,0,30,30],[2,0,20,30],[188,49,1,2],[91,0,-25,-25],[504,0,20,20]],""],[0,"Cerebus' Bite","drb",63,0,[[16,0,130,140],[188,41,3,4],[501,0,360,360],[119,0,120,180],[135,0,33,33],[107,232,2,2],[141,0,33,33],[107,242,2,2]],""],[0,"Tyrael's Might","uar",84,0,[[91,0,-100,-100],[152,0,1,1],[16,0,120,150],[122,0,200,250],[121,0,200,250],[153,0,1,1],[96,0,45,45],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[0,0,20,30]],""],[0,"Soul Drainer","umg",74,0,[[16,0,90,120],[62,0,2,3],[60,0,2,3],[74,0,-30,-30],[120,0,-50,-50],[425,0,3,4]],""],[0,"Rune Master","72a",72,0,[[17,0,250,300],[18,0,250,300],[194,0,4,5],[44,0,5,5],[153,0,1,1],[93,0,40,40],[504,0,20,20]],""],[0,"Death Cleaver","7wa",70,0,[[17,0,300,350],[18,0,300,350],[141,0,40,40],[116,0,33,33],[93,0,40,40],[86,0,6,9],[21,0,20,30],[23,0,20,30],[159,0,20,30],[257,0,50,50]],""],[0,"Executioner's Justice","7gi",75,0,[[17,0,285,335],[18,0,285,335],[136,0,50,50],[116,0,33,33],[196,28565,1,1],[93,0,40,40],[504,0,20,20],[127,0,3,3]],""],[0,"Stoneraven","amd",64,0,[[17,0,330,380],[18,0,330,380],[53,0,187,187],[52,0,101,101],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[39,0,30,50],[41,0,30,50],[43,0,30,50],[45,0,30,50],[31,0,400,600],[188,2,3,4],[93,0,40,40]],""],[0,"Leviathan","uld",65,0,[[16,0,170,200],[31,0,100,150],[36,0,15,25],[0,0,40,50],[152,0,1,1],[504,0,20,20]],""],[0,"Wisp Projector","rin",76,0,[[144,0,4,6],[127,0,1,1],[80,0,10,15],[204,15106,1,1],[204,15746,1,1]],""],[0,"Gargoyle's Bite","7ts",70,0,[[17,0,250,330],[18,0,250,330],[336,0,10,15],[126,5,2,3],[365,0,2,3],[60,0,9,15]],""],[0,"Lacerator","7b8",68,0,[[17,0,180,240],[18,0,180,240],[198,28315,1,1],[93,0,30,30],[117,0,1,1],[135,0,33,33],[501,0,450,450]],""],[0,"Mang Song's Lesson","6ws",82,0,[[127,0,5,5],[333,0,12,20],[334,0,12,20],[335,0,12,20],[27,0,20,30],[105,0,75,75],[200,28619,1,1]],""],[0,"Viperfork","7br",71,0,[[17,0,240,290],[18,0,240,290],[58,0,7168,7168],[57,0,7168,7168],[93,0,60,60],[19,0,200,250],[45,0,30,50],[336,0,20,30],[126,5,4,5],[365,0,4,5],[198,5344,1,1]],""],[0,"Ethereal Edge","7ba",74,1,[[17,0,150,180],[18,0,150,180],[93,0,45,45],[143,0,10,12],[121,0,150,200],[139,0,10,20],[19,0,270,350],[152,0,1,1]],""],[0,"Demonhorn's Edge","bad",61,0,[[16,0,120,160],[135,0,20,20],[34,0,18,24],[78,0,900,1050],[501,0,350,350],[83,4,2,3],[107,368,2,2]],""],[0,"The Reaper's Toll","7s8",75,0,[[17,0,190,290],[18,0,190,290],[198,28315,1,1],[115,0,1,1],[60,0,11,15],[91,0,-25,-25],[141,0,33,33],[55,0,44,44],[54,0,4,4]],""],[0,"Spirit Keeper","drd",67,0,[[16,0,170,190],[99,0,20,20],[145,0,4,6],[39,0,20,30],[46,0,5,8],[83,5,2,2],[459,0,1,1]],""],[0,"Hellrack","6hx",76,0,[[17,0,180,230],[18,0,180,230],[48,0,63,63],[49,0,324,324],[50,0,63,63],[51,0,324,324],[54,0,63,63],[55,0,324,324],[93,0,60,60],[119,0,100,150],[194,0,3,5],[126,1,4,5],[363,0,4,5],[333,0,20,20]],""],[0,"Alma Negra","pac",77,0,[[16,0,180,210],[102,0,30,30],[127,0,2,2],[20,0,20,20],[35,0,10,18],[119,0,100,150],[17,0,160,200],[18,0,160,200],[465,0,13,13]],""],[0,"Darkforce Spawn","nef",65,0,[[16,0,140,180],[105,0,30,30],[77,0,40,50],[39,0,50,50],[368,0,1,1],[188,18,2,3],[188,16,2,3],[188,17,2,3]],""],[0,"Widowmaker","6sw",65,0,[[17,0,275,350],[18,0,275,350],[141,0,33,33],[115,0,1,1],[157,0,11,11],[97,22,3,5],[97,12,3,5],[83,0,2,2]],""],[0,"Blood Raven's Charge","amb",71,0,[[17,0,230,330],[18,0,230,330],[119,0,200,300],[158,0,13,13],[127,0,2,3],[204,6095,1,1],[107,7,2,3],[444,0,4,4]],""],[0,"Ghostflame","7bl",66,1,[[17,0,280,340],[18,0,280,340],[115,0,1,1],[49,0,316,316],[48,0,208,208],[62,0,10,15],[152,0,1,1],[93,0,50,50],[329,0,15,25],[141,0,20,20]],""],[0,"Shadow Killer","7cs",78,1,[[17,0,170,270],[18,0,170,270],[116,0,25,25],[134,0,2,2],[138,0,5,8],[198,2866,1,1],[152,0,1,1],[188,49,3,4],[105,0,25,25]],""],[0,"Gimmershred","7ta",70,0,[[17,0,190,240],[18,0,190,240],[49,0,523,523],[48,0,258,258],[55,0,437,437],[54,0,216,216],[51,0,581,581],[50,0,29,29],[93,0,30,30]],""],[0,"Griffon's Eye","ci3",76,0,[[31,0,100,200],[105,0,25,25],[127,0,1,1],[330,0,10,15],[334,0,15,20]],""],[0,"Windhammer","7m7",68,0,[[17,0,230,280],[18,0,230,280],[136,0,50,50],[93,0,40,40],[198,15395,1,1]],""],[0,"Thunderstroke","amf",69,0,[[17,0,200,250],[18,0,200,250],[51,0,511,511],[50,0,1,1],[198,3164,1,1],[93,0,15,15],[334,0,10,10],[107,20,3,3],[188,2,2,3]],""],[0,"Demon's Arch","7s7",68,0,[[17,0,210,310],[18,0,210,310],[49,0,323,323],[48,0,232,232],[60,0,6,12],[333,0,15,25],[93,0,30,30],[51,0,666,666],[50,0,1,1],[334,0,15,25]],""],[0,"Boneflame","nee",72,0,[[16,0,120,150],[96,0,30,30],[201,4931,1,1],[83,2,2,2],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[86,0,4,8],[36,0,10,20]],""],[0,"Steel Pillar","7p7",69,0,[[17,0,210,260],[18,0,210,260],[93,0,25,25],[116,0,20,20],[16,0,100,150],[136,0,40,40],[425,0,5,10]],""],[0,"Nightwing's Veil","uhm",67,0,[[16,0,90,120],[127,0,2,2],[2,0,10,20],[149,0,5,9],[118,0,1,1],[331,0,5,10],[91,0,-50,-50],[335,0,5,10]],""],[0,"Crown of Ages","urn",82,0,[[99,0,30,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[109,0,50,50],[31,0,100,150],[152,0,1,1],[36,0,10,15],[16,0,50,50],[194,0,2,3]],""],[0,"Andariel's Visage","usk",83,0,[[16,0,100,150],[45,0,50,50],[127,0,2,2],[46,0,5,5],[93,0,20,20],[0,0,20,30],[201,5924,1,1],[336,0,6,10],[60,0,8,10],[39,0,-20,-20]],""],[0,"Dragonscale","pae",80,0,[[16,0,170,200],[36,0,15,25],[40,0,4,6],[0,0,25,25],[49,0,371,371],[48,0,211,211],[202,4013,1,1],[329,0,15,20],[20,0,20,20]],""],[0,"Steel Carapace","uul",66,0,[[16,0,250,280],[99,0,40,40],[34,0,19,24],[43,0,40,60],[201,28442,1,1],[127,0,1,2],[78,0,1400,1600]],""],[0,"Medusa's Gaze","uow",76,0,[[16,0,150,180],[150,0,20,20],[201,28613,1,1],[60,0,5,9],[126,4,2,2],[362,0,2,2],[43,0,40,80],[105,0,30,40],[91,0,-25,-25]],""],[0,"Ravenlore","dre",74,0,[[16,0,120,150],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[188,42,3,3],[1,0,20,30],[333,0,10,20],[107,221,7,7]],""],[0,"Boneshade","7bw",79,0,[[83,2,2,2],[105,0,25,25],[107,67,4,5],[107,68,4,5],[107,84,2,3],[107,93,2,2],[107,78,2,3]],""],[0,"Flamebellow","7gs",71,0,[[17,0,180,240],[18,0,180,240],[49,0,482,482],[48,0,233,233],[126,1,3,3],[363,0,3,3],[93,0,40,40],[198,14422,1,1],[0,0,10,20],[3,0,10,20],[151,102,26,28]],""],[0,"Death's Fathom","obf",73,0,[[127,0,3,3],[331,0,20,30],[105,0,20,20],[39,0,25,35],[41,0,25,35],[86,0,3,6]],""],[0,"Wolfhowl","bac",79,0,[[16,0,120,150],[188,34,2,3],[0,0,10,15],[2,0,10,15],[97,223,4,6],[97,237,12,15],[97,232,4,6]],""],[0,"Spirit Ward","uts",68,0,[[16,0,130,180],[149,0,6,11],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[39,0,20,30],[41,0,20,30],[43,0,20,30],[45,0,20,30],[20,0,20,30],[102,0,25,25],[201,25034,1,1]],""],[0,"Kira's Guardian","ci2",77,0,[[31,0,50,120],[39,0,25,40],[41,0,25,40],[43,0,25,40],[45,0,25,40],[39,0,25,40],[41,0,25,40],[43,0,25,40],[45,0,25,40],[118,0,1,1],[99,0,20,20],[334,0,10,15],[335,0,10,15],[333,0,10,15]],""],[0,"Ormus' Robes","uui",75,0,[[31,0,100,200],[105,0,30,30],[329,0,10,15],[331,0,10,15],[330,0,10,15],[27,0,20,30]],""],[0,"Stormlash","7fl",82,0,[[17,0,300,340],[18,0,300,340],[93,0,30,30],[198,39065,1,1],[198,15710,1,1],[51,0,600,600],[50,0,1,1],[128,0,200,360],[136,0,33,33],[145,0,3,9]],""],[0,"Halaberd's Reign","bae",77,0,[[16,0,140,170],[83,4,2,2],[99,0,20,20],[36,0,10,15],[107,149,2,3],[107,146,2,3],[224,0,6,6]],""],[0,"Warriv's Warder","uuc",41,0,[[31,0,100,150],[97,13,6,8],[28,0,75,75],[96,0,20,30],[20,0,-100,-100],[39,0,35,35],[41,0,35,35],[43,0,35,35],[45,0,35,35],[39,0,35,35],[41,0,35,35],[43,0,35,35],[45,0,35,35],[136,0,20,20],[145,0,5,5]],""],[0,"Spike Thorn","upk",70,0,[[16,0,120,150],[238,0,240,240],[99,0,30,30],[36,0,15,25],[22,0,80,80],[24,0,80,80],[160,0,80,80],[21,0,50,50],[23,0,50,50],[159,0,50,50]],""],[0,"Dracul's Grasp","uvg",76,0,[[16,0,90,120],[60,0,8,12],[135,0,25,25],[501,0,240,320],[86,0,5,10],[0,0,20,30]],""],[0,"Frostwind","7ls",70,0,[[17,0,220,270],[18,0,220,270],[134,0,4,4],[118,0,1,1],[55,0,486,486],[54,0,237,237],[93,0,25,25],[151,105,6,6],[97,230,2,2],[126,4,2,3],[362,0,2,3]],""],[0,"Templar's Might","uar",74,0,[[16,0,170,220],[99,0,20,20],[32,0,250,300],[0,0,40,50],[3,0,40,50],[504,0,20,20],[151,98,6,8]],""],[0,"Eschuta's Temper","obc",72,0,[[127,0,2,3],[105,0,40,40],[329,0,10,20],[330,0,10,20],[1,0,20,30],[200,2969,1,1],[107,54,4,5]],""],[0,"Firelizard's Talons","7lw",67,0,[[17,0,230,270],[18,0,230,270],[93,0,15,15],[49,0,480,480],[48,0,236,236],[39,0,30,50],[126,1,3,4],[363,0,3,4],[333,0,10,15],[202,2984,1,1]],""],[0,"Sandstorm Trek","uvb",64,0,[[16,0,140,170],[96,0,30,30],[99,0,20,20],[46,0,4,4],[78,0,480,540],[45,0,30,50],[0,0,10,15],[3,0,10,15],[154,0,50,50]],""],[0,"Marrowwalk","umb",66,0,[[16,0,170,200],[96,0,20,20],[28,0,10,10],[27,0,10,20],[153,0,1,1],[0,0,10,20],[2,0,17,17],[97,69,1,2]],""],[0,"Heaven's Light","7sc",61,0,[[17,0,275,325],[18,0,275,325],[93,0,20,20],[116,0,33,33],[89,0,3,3],[139,0,15,20],[136,0,33,33],[194,0,2,3],[83,3,2,3]],""],[0,"Merman's Sprocket","ulb",45,0,[[31,0,50,100],[96,0,60,60],[27,0,10,20],[154,0,50,50],[54,0,40,40],[55,0,80,80]],""],[0,"Arachnid Mesh","ulc",80,0,[[16,0,90,120],[105,0,10,10],[204,17795,1,1],[127,0,1,1],[150,0,20,20],[77,0,5,10]],""],[0,"Nosferatu's Coil","uvc",51,0,[[0,0,10,15],[138,0,2,2],[150,0,10,10],[60,0,3,6],[93,0,20,20],[141,0,10,10]],""],[0,"Metalgrid","amu",81,0,[[78,0,750,1000],[39,0,25,35],[41,0,25,35],[43,0,25,35],[45,0,25,35],[39,0,25,35],[41,0,25,35],[43,0,25,35],[45,0,25,35],[19,0,400,450],[97,90,25,25],[204,28428,1,1],[31,0,300,350],[97,79,20,20]],""],[0,"Verdungo's Hearty Cord","umc",63,0,[[16,0,90,140],[3,0,30,40],[99,0,10,10],[36,0,10,15],[74,0,10,13]],""],[0,"Siggard's Staunch","uhc",72,0,[[16,0,300,400],[97,145,4,6],[136,0,20,20],[154,0,50,50],[76,0,5,8]],""],[0,"Carrion Wind","rin",60,0,[[32,0,100,160],[60,0,6,9],[45,0,40,55],[78,0,180,300],[204,14219,1,1],[198,15390,1,1],[96,0,20,20]],""],[0,"Giant Skull","uh9",65,0,[[31,0,250,320],[0,0,25,35],[136,0,25,25],[156,0,25,35],[81,0,1,1],[17,0,60,80],[18,0,60,80]],""],[0,"Astreon's Iron Ward","7ws",60,0,[[17,0,240,290],[18,0,240,290],[150,0,25,25],[119,0,150,200],[93,0,40,40],[53,0,480,480],[52,0,160,160],[34,0,4,7],[111,0,100,125],[188,24,3,4],[136,0,33,33]],""],[0,"Arioc's Needle","7sr",81,0,[[17,0,240,290],[18,0,240,290],[501,0,750,750],[141,0,50,50],[115,0,1,1],[127,0,4,5],[93,0,30,30],[135,0,20,20]],""],[0,"Cranebeak","7mp",63,0,[[17,0,240,300],[18,0,240,300],[51,0,305,305],[50,0,1,1],[93,0,40,40],[116,0,75,75],[80,0,30,60],[107,221,4,6]],""],[0,"Nord's Tenderizer","7cl",68,0,[[17,0,270,330],[18,0,270,330],[134,0,2,4],[93,0,25,25],[198,3808,1,1],[119,0,150,180],[148,0,5,15],[55,0,455,455],[54,0,205,205]],""],[0,"Earth Shifter","7gm",69,0,[[17,0,250,300],[18,0,250,300],[198,15004,1,1],[136,0,33,33],[93,0,40,40],[196,15644,1,1],[126,1,3,4],[363,0,3,4],[105,0,60,60],[91,0,-25,-25]],""],[0,"Wraith Flight","7gl",76,1,[[17,0,190,240],[18,0,190,240],[156,0,30,30],[60,0,6,12],[138,0,8,15],[53,0,450,450],[52,0,200,200],[504,0,20,20]],""],[0,"Bonehew","7o7",64,0,[[17,0,270,320],[18,0,270,320],[93,0,30,30],[204,4750,1,1],[198,5398,1,1],[117,0,1,1],[194,0,2,4],[504,0,30,40]],""],[0,"Ondal's Wisdom","6cs",66,0,[[105,0,105,105],[1,0,40,50],[127,0,4,5],[31,0,750,950],[35,0,10,16],[200,532,1,1]],""],[0,"The Redeemer","7sc",72,0,[[17,0,250,300],[18,0,250,300],[121,0,200,250],[83,3,2,2],[91,0,-60,-60],[107,124,2,4],[107,101,2,4],[89,0,3,3],[116,0,33,33],[111,0,60,120],[107,119,2,4]],""],[0,"Head Hunter's Glory","ush",75,0,[[31,0,320,420],[32,0,300,350],[45,0,30,40],[194,0,1,3],[39,0,20,30],[86,0,5,7],[198,28315,1,1],[504,0,20,30]],""],[0,"Steelrend","uhg",70,0,[[31,0,170,210],[0,0,15,20],[17,0,60,80],[18,0,60,80],[136,0,10,20],[268,0,10,20]],""],[0,"Itherael's Path","utb",85,0,[[31,0,40,60],[105,0,20,20],[96,0,20,20],[2,0,10,15],[3,0,10,15],[99,0,20,20]],""],[0,"Overlord's Helm","uh9",85,0,[[425,0,15,15],[60,0,5,8],[31,0,460,680],[0,0,20,30],[504,0,-20,-20],[3,0,15,15],[2,0,15,15]],""],[0,"Dark Abyss","uth",85,0,[[16,0,150,250],[86,0,4,6],[138,0,4,6],[43,0,60,60],[39,0,-30,-30],[105,0,50,50],[127,0,1,1],[91,0,-20,-20]],""],[0,"Aidan's Scar","7qr",85,0,[[17,0,440,480],[18,0,440,480],[93,0,40,40],[188,49,4,4],[21,0,30,30],[23,0,30,30],[159,0,30,30],[152,0,1,1],[198,28315,1,1],[3,0,-20,-30],[224,0,12,12]],""],[0,"Hadriel's Hand","7bs",85,0,[[17,0,450,500],[18,0,450,500],[93,0,30,30],[198,28629,1,1],[49,0,750,750],[48,0,400,400],[2,0,20,30],[152,0,1,1],[22,0,50,50],[24,0,50,50],[160,0,50,50]],""],[0,"True Silver","am5",20,0,[[17,0,80,120],[18,0,80,120],[80,0,25,45],[93,0,40,40],[136,0,10,15],[218,0,18,18]],""],[0,"Quetzalcoatl","dr2",29,0,[[16,0,50,80],[83,5,1,2],[105,0,10,10],[86,0,2,4],[43,0,10,25],[460,0,50,50]],""],[0,"Cyclopean Roar","ba6",28,0,[[16,0,90,145],[423,0,20,20],[96,0,20,20],[198,9350,1,1],[188,34,2,3],[136,0,20,20]],""],[0,"Sankekur's Fall","pa3",29,0,[[55,0,90,90],[54,0,55,55],[49,0,120,120],[48,0,40,40],[51,0,185,185],[50,0,1,1],[16,0,120,165],[35,0,2,5],[115,0,1,1],[86,0,2,4]],""],[0,"Mage Slayer","9ar",27,0,[[219,0,20,20],[107,275,2,2],[99,0,20,20],[22,0,25,25],[24,0,25,25],[160,0,25,25],[21,0,10,10],[23,0,10,10],[159,0,10,10],[0,0,10,15],[89,0,6,6],[36,0,10,15],[83,6,1,1]],""],[0,"Kalan's Legacy","ne6",26,0,[[83,2,1,1],[31,0,40,75],[102,0,20,20],[20,0,20,20],[194,0,1,2],[151,115,4,6]],""],[0,"Tempest","ob6",25,0,[[127,0,1,2],[201,2828,1,1],[9,0,25600,37120],[105,0,30,30],[27,0,20,30],[77,0,20,20],[191,554,16,16],[507,0,16,16]],""],[0,"Band of Skulls","rbe",90,0,[[16,0,100,150],[201,4380,1,1],[80,0,25,30],[36,0,10,10],[194,0,1,1],[89,0,-4,-4]],""],[0,"Cage of the Unsullied","rar",90,0,[[16,0,200,300],[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20],[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20],[89,0,-4,-8],[194,0,6,6]],""],[0,"The Third Eye","ram",90,0,[[127,0,1,1],[105,0,20,20],[153,0,1,1],[89,0,-4,-4],[200,25625,1,1],[1,0,40,50],[194,0,1,1],[479,0,1,1]],""],[0,"Zerae's Resolve","ame",76,0,[[83,0,3,4],[209,0,38,38],[17,0,270,315],[18,0,270,315],[93,0,20,20],[97,378,5,5],[41,0,40,60],[35,0,14,14],[188,1,3,3]],""],[0,"Occultist","utg",70,0,[[113,0,1,1],[109,0,25,35],[77,0,25,35],[105,0,20,20],[16,0,80,100]],""],[0,"Brimstone Rain","6bs",80,0,[[105,0,75,75],[39,0,50,75],[127,0,3,4],[7,0,12800,25600],[107,56,3,3],[200,3619,1,1],[107,61,3,3],[425,0,10,10]],""],[0,"Akarat's Devotion","7qs",74,0,[[83,3,2,2],[17,0,240,270],[18,0,240,270],[93,0,40,40],[107,112,3,4],[80,0,25,25],[74,0,10,15],[200,7203,1,1]],""],[0,"Martyrdom","ned",68,0,[[83,2,2,3],[16,0,160,200],[99,0,35,35],[504,0,20,30],[107,73,2,2],[58,0,1793,1793],[57,0,1538,1538],[35,0,18,24],[198,4387,1,1],[20,0,35,35]],""],[0,"Stalker's Cull","7tw",65,0,[[17,0,230,280],[18,0,230,280],[188,49,3,4],[137,0,30,40],[258,0,20,20],[107,275,2,2],[107,254,4,4],[256,0,30,50]],""],[0,"Purgatory","utp",75,0,[[20,0,20,20],[102,0,20,20],[35,0,16,24],[80,0,40,65],[16,0,220,260]],""],[0,"Raekor's Virtue","baf",78,0,[[83,4,2,2],[107,140,2,3],[16,0,140,180],[107,133,2,3],[62,0,5,8],[2,0,20,30],[368,0,1,1],[504,0,25,25],[17,0,40,60],[18,0,40,60]],""],[0,"Ursa's Nightmare","drf",66,0,[[117,0,1,1],[188,41,2,4],[16,0,130,160],[99,0,40,40],[76,0,30,35],[74,0,-30,-30],[488,0,25,25]],""],[0,"Zhar's Sanctum","t51",80,0,[],""],[0,"Warlord of Blood","t52",80,0,[],""],[0,"Akarat's Devotion","7qs",74,0,[[83,3,2,2],[17,0,240,270],[18,0,240,270],[93,0,40,40],[107,112,3,4],[80,0,25,25],[74,0,10,15],[198,7203,1,1]],""],[0,"Cyclopean Roar","ba6",28,0,[[16,0,90,145],[423,0,20,20],[96,0,20,20],[200,9350,1,1],[188,34,2,3],[136,0,20,20]],""],[0,"Fallen Gardens","t53",80,0,[],""],[0,"Uldyssian's Awakening","7st",74,0,[[17,0,230,270],[18,0,230,270],[191,554,30,30],[93,0,40,40],[62,0,10,14],[217,0,15360,15360],[77,0,30,30],[89,0,8,8],[507,0,20,20],[127,0,3,4]],""],[0,"Leoric's Mithril Bane","7cm",68,0,[[83,3,3,4],[17,0,260,320],[18,0,260,320],[93,0,20,20],[271,0,19,19],[136,0,33,33],[60,0,6,10],[244,0,20,20]],""],[0,"Twilight's Reflection","urg",48,0,[[202,16910,1,1],[504,0,20,30],[109,0,20,30],[41,0,35,35],[16,0,140,180],[20,0,20,20],[425,0,10,10]],""],[0,"Wraithskin","ung",54,0,[[504,0,30,40],[93,0,20,20],[210,0,10,10],[16,0,130,130],[17,0,60,100],[18,0,60,100],[86,0,4,6],[257,0,25,25]],""],[0,"Titan's Grip","ulg",38,0,[[20,0,15,20],[16,0,140,185],[102,0,20,20],[41,0,25,35],[118,0,1,1],[32,0,120,120]],""],[0,"Shatterblade","7di",65,0,[[17,0,240,280],[18,0,240,280],[120,0,-100,-100],[126,4,2,2],[362,0,2,2],[21,0,25,25],[23,0,25,25],[159,0,25,25],[196,23648,1,1],[134,0,2,2],[335,0,15,25],[198,2913,1,1],[141,0,20,20]],""],[0,"Denmother","drc",58,0,[[16,0,125,125],[83,5,2,2],[105,0,20,20],[79,0,50,80],[107,247,2,3],[194,0,2,3],[74,0,25,35],[509,0,2,2],[510,0,10,10],[107,233,2,3]],""],[0,"Ebonbane","amc",63,0,[[107,29,2,3],[107,13,2,3],[368,0,1,1],[96,0,30,30],[93,0,60,60],[17,0,275,350],[18,0,275,350],[188,1,4,5],[198,4624,1,1],[107,6,4,5]],""],[0,"Whispering Mirage","7xf",68,0,[[17,0,160,220],[18,0,160,220],[107,268,1,2],[107,279,1,2],[83,6,2,2],[105,0,10,10],[192,0,1,1],[425,0,5,5],[122,0,200,250]],""],[0,"Skywarden","paf",77,0,[[16,0,135,170],[20,0,30,30],[202,15075,1,1],[188,25,1,2],[83,3,2,2],[136,0,20,20],[2,0,15,25],[43,0,75,75],[41,0,50,50]],""],[0,"Skorn","ob7",27,0,[[21,0,10,10],[23,0,10,10],[159,0,10,10],[22,0,18,18],[24,0,18,18],[160,0,18,18],[478,0,20,20],[188,8,2,3],[93,0,20,20],[136,0,40,40],[20,0,30,40]],""],[0,"Achilles Strike","9b8",51,0,[[21,0,40,40],[23,0,40,40],[159,0,40,40],[22,0,80,80],[24,0,80,80],[160,0,80,80],[49,0,450,450],[48,0,200,200],[194,0,2,3],[188,32,2,3],[150,0,30,40],[0,0,20,30],[107,147,2,2],[107,152,2,2]],""],[0,"Wildspeaker","ba7",44,0,[[16,0,160,240],[83,4,1,2],[77,0,25,25],[105,0,20,20],[27,0,33,33],[107,138,2,3],[107,150,2,3],[39,0,50,50],[3,0,10,20]],""],[0,"Fenris","dr6",40,0,[[31,0,160,220],[83,5,1,2],[193,0,2,2],[107,227,2,2],[107,236,2,2],[116,0,25,25],[425,0,5,8],[2,0,20,30]],""],[0,"Sacred Totem","neg",64,0,[[83,2,2,3],[16,0,150,175],[107,66,2,2],[201,2482,1,1],[41,0,45,45],[444,0,4,4],[107,91,2,2]],""],[0,"Imperial Palace","t54",80,0,[],""],[0,"Outer Void","t55",80,0,[],""],[0,"Balefire","aqv",14,0,[[333,0,5,8],[60,0,2,3],[80,0,18,32],[32,0,20,45],[48,0,6,6],[49,0,10,10],[22,0,2,2],[24,0,2,2],[160,0,2,2]],""],[0,"Swiftwind Needle","aqv2",32,0,[[96,0,20,40],[120,0,-20,-30],[2,0,25,35],[43,0,50,50],[41,0,-25,-25],[21,0,12,12],[23,0,12,12],[159,0,12,12],[22,0,14,14],[24,0,14,14],[160,0,14,14]],""],[0,"Tombsong","aqv2",36,0,[[156,0,20,40],[122,0,50,100],[124,0,125,175],[97,89,12,12],[504,0,20,20],[475,0,4,4],[22,0,10,10],[24,0,10,10],[160,0,10,10]],""],[0,"Aetherwing","aqv3",55,0,[[93,0,40,40],[51,0,775,775],[50,0,1,1],[334,0,15,25],[201,39080,1,1],[224,0,4,8],[41,0,20,35],[42,0,4,6],[22,0,18,18],[24,0,18,18],[160,0,18,18]],""],[0,"Basilisk's Quill","aqv3",62,0,[[83,0,2,2],[45,0,45,45],[46,0,5,5],[336,0,20,30],[79,0,75,125],[86,0,5,8],[57,0,2767,2767],[58,0,3275,3275],[59,0,50,50],[21,0,30,40],[23,0,30,40],[159,0,30,40],[22,0,0,0],[24,0,0,0],[160,0,0,0]],""],[0,"Doom's Finger","aqv3",68,0,[[141,0,25,35],[210,0,10,10],[22,0,40,60],[24,0,40,60],[160,0,40,60],[118,0,1,1],[35,0,12,12],[188,1,2,2],[121,0,80,100]],""],[0,"Ramfodder","cqv",8,0,[[81,0,1,1],[99,0,20,20],[93,0,10,10],[7,0,2560,6400],[28,0,20,20],[425,0,2,2]],""],[0,"Anvilguard Strap","cqv2",34,0,[[36,0,10,18],[201,28315,1,1],[117,0,1,1],[156,0,20,20],[78,0,400,500],[89,0,2,4],[425,0,4,4]],""],[0,"Shatterhead","cqv2",47,0,[[136,0,20,30],[17,0,30,40],[18,0,30,40],[188,0,2,2],[0,0,10,20],[268,0,15,25],[31,0,145,145],[425,0,4,4]],""],[0,"Abyssal Ward","cqv3",60,0,[[425,0,10,14],[93,0,-20,-20],[112,0,8,8],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[40,0,4,5],[44,0,4,5],[42,0,4,5],[46,0,4,5]],""],[0,"Bannerlord's Call","cqv3",65,0,[[105,0,20,20],[127,0,2,2],[97,17,2,3],[0,0,8,14],[1,0,8,14],[2,0,8,14],[3,0,8,14],[0,0,8,14],[1,0,8,14],[2,0,8,14],[3,0,8,14],[109,0,20,30],[97,8,2,3],[114,0,18,18],[425,0,6,6]],""],[0,"Frozen Sorrow","cqv3",72,0,[[141,0,15,25],[126,4,3,3],[362,0,3,3],[62,0,4,5],[39,0,40,50],[1,0,28,28],[150,0,25,25],[269,0,3,4],[335,0,6,6]],""],[0,"Crackleshot","6hb",72,0,[[198,1305,1,1],[198,2268,1,1],[51,0,600,600],[50,0,100,100],[138,0,5,5],[93,0,20,20],[17,0,260,330],[18,0,260,330],[107,32,2,3],[107,9,2,3]],""],[0,"City of Ureh","t56",80,0,[],""],[0,"Arm of King Leoric","9bw",36,0,[[83,2,2,2],[217,0,2560,2560],[74,0,24,32],[105,0,20,20],[475,0,2,2],[107,89,2,3],[107,69,2,3],[107,70,2,3]],""],[0,"Nethercrux","7yw",52,0,[[96,0,20,20],[462,0,2,2],[107,80,2,3],[107,95,3,4],[107,69,3,4],[45,0,40,50],[110,0,75,75],[83,2,2,2]],""],[0,"Embersworn","obd",66,0,[[126,1,4,4],[363,0,4,4],[105,0,20,20],[107,47,2,2],[107,37,2,3],[107,58,4,5],[77,0,20,30],[153,0,1,1],[43,0,45,45]],""],[0,"Skyfall","obe",68,0,[[126,2,3,3],[364,0,3,3],[105,0,20,20],[107,42,2,3],[334,0,10,20],[191,596,25,25],[79,0,30,50],[2,0,15,25]],""],[0,"Sage's Defiance","uhl",58,0,[[105,0,20,20],[36,0,15,25],[16,0,125,175],[86,0,3,5],[114,0,45,45],[89,0,-6,-6]],""],[0,"Djinn's Domain","t57",80,0,[],""],[0,"Giant Maimer","7vo",75,0,[[17,0,175,225],[18,0,175,225],[21,0,120,160],[23,0,120,160],[159,0,120,160],[136,0,20,20],[268,0,40,50],[107,146,3,4],[83,4,4,4],[198,9888,1,1],[91,0,35,35]],""],[0,"Ephemeral","pab",72,0,[[16,0,150,250],[20,0,40,40],[188,24,3,4],[107,117,2,2],[118,0,1,1],[0,0,12,18],[1,0,12,18],[2,0,12,18],[3,0,12,18],[0,0,12,18],[1,0,12,18],[2,0,12,18],[3,0,12,18],[202,1104,1,1],[105,0,20,20]],""],[0,"Na-Krul's Abyss","t58",80,0,[],""],[0,"Spectral Plate","urs",65,1,[[127,0,1,1],[191,605,1,1],[36,0,8,12],[152,0,1,1],[1,0,24,38],[41,0,40,50]],""],[1,"Civerb's Ward","lrg",9,0,[[31,0,30,60],[20,0,30,30]],"Civerb's Vestments"],[1,"Civerb's Icon","amu",9,0,[[27,0,40,40],[74,0,10,20]],"Civerb's Vestments"],[1,"Civerb's Cudgel","gsc",9,0,[[19,0,75,75],[22,0,17,23],[24,0,17,23],[160,0,17,23],[218,0,8,8]],"Civerb's Vestments"],[1,"Hsarus' Iron Heel","mbt",3,0,[[39,0,25,25],[96,0,20,20]],"Hsarus' Defense"],[1,"Hsarus' Iron Fist","buc",3,0,[[34,0,2,2],[0,0,20,20]],"Hsarus' Defense"],[1,"Hsarus' Iron Stay","mbl",3,0,[[43,0,20,20],[7,0,5120,5120]],"Hsarus' Defense"],[1,"Cleglaw's Tooth","lsd",4,0,[[119,0,30,30],[141,0,50,50]],"Cleglaw's Brace"],[1,"Cleglaw's Claw","sml",4,0,[[31,0,17,17],[110,0,75,75]],"Cleglaw's Brace"],[1,"Cleglaw's Pincers","mgl",4,0,[[81,0,1,1],[150,0,25,25],[57,0,52,52],[58,0,52,52],[59,0,75,75]],"Cleglaw's Brace"],[1,"Iratha's Collar","amu",15,0,[[45,0,30,30],[110,0,25,25]],"Iratha's Finery"],[1,"Iratha's Cuff","tgl",15,0,[[43,0,20,20],[118,0,1,1],[156,0,20,20]],"Iratha's Finery"],[1,"Iratha's Coil","crn",15,0,[[39,0,30,30],[41,0,30,30]],"Iratha's Finery"],[1,"Iratha's Cord","tbl",15,0,[[31,0,25,25],[21,0,5,5],[23,0,5,5],[159,0,5,5]],"Iratha's Finery"],[1,"Isenhart's Lightbrand","bsd",8,0,[[21,0,10,10],[23,0,10,10],[159,0,10,10],[93,0,20,20],[224,0,10,10]],"Isenhart's Armory"],[1,"Isenhart's Parry","gts",8,0,[[31,0,40,40],[238,0,20,20]],"Isenhart's Armory"],[1,"Isenhart's Case","brs",8,0,[[31,0,40,40],[35,0,2,4]],"Isenhart's Armory"],[1,"Isenhart's Horns","fhl",8,0,[[2,0,6,6],[34,0,2,4],[22,0,4,8],[24,0,4,8],[160,0,4,8]],"Isenhart's Armory"],[1,"Vidala's Barb","lbb",14,0,[[50,0,1,1],[51,0,45,45],[17,0,30,45],[18,0,30,45]],"Vidala's Rig"],[1,"Vidala's Fetlock","tbt",14,0,[[96,0,30,30]],"Vidala's Rig"],[1,"Vidala's Ambush","lea",14,0,[[31,0,50,50],[2,0,15,25]],"Vidala's Rig"],[1,"Vidala's Snare","amu",14,0,[[7,0,6400,6400],[43,0,20,20],[156,0,30,30]],"Vidala's Rig"],[1,"Milabrega's Orb","kit",17,0,[[80,0,20,60],[31,0,25,25],[7,0,12800,12800]],"Milabrega's Regalia"],[1,"Milabrega's Rod","wsp",17,0,[[83,3,1,1],[17,0,50,50],[18,0,50,50],[89,0,2,2],[55,0,55,55],[54,0,35,35]],"Milabrega's Regalia"],[1,"Milabrega's Diadem","crn",17,0,[[7,0,3840,3840],[9,0,3840,3840],[55,0,35,35],[54,0,25,25]],"Milabrega's Regalia"],[1,"Milabrega's Robe","aar",17,0,[[78,0,13,13],[34,0,2,2],[55,0,35,35],[54,0,25,25],[16,0,60,100]],"Milabrega's Regalia"],[1,"Cathan's Rule","bst",11,0,[[126,1,1,2],[363,0,1,2],[49,0,10,10],[105,0,10,10],[200,2954,1,1]],"Cathan's Traps"],[1,"Cathan's Mesh","chn",11,0,[[31,0,15,15],[91,0,-50,-50],[96,0,20,20]],"Cathan's Traps"],[1,"Cathan's Visage","msk",11,0,[[9,0,5120,5120],[43,0,25,25],[62,0,3,5]],"Cathan's Traps"],[1,"Cathan's Sigil","amu",11,0,[[99,0,10,10],[238,0,8,8],[41,0,20,30]],"Cathan's Traps"],[1,"Cathan's Seal","rin",11,0,[[60,0,6,6],[34,0,2,2]],"Cathan's Traps"],[1,"Tancred's Crowbill","mpi",20,0,[[19,0,100,175],[17,0,60,80],[18,0,60,80],[9,0,5120,5120],[195,2444,1,1]],"Tancred's Battlegear"],[1,"Tancred's Spine","ful",20,0,[[7,0,10240,10240],[0,0,15,15],[17,0,30,45],[18,0,30,45]],"Tancred's Battlegear"],[1,"Tancred's Hobnails","lbt",20,0,[[28,0,25,25],[2,0,10,20],[36,0,5,10]],"Tancred's Battlegear"],[1,"Tancred's Weird","amu",20,0,[[34,0,3,6],[35,0,2,4],[51,0,45,45],[50,0,1,1]],"Tancred's Battlegear"],[1,"Tancred's Skull","bhm",20,0,[[17,0,20,30],[18,0,20,30],[19,0,80,80]],"Tancred's Battlegear"],[1,"Sigon's Gage","hgl",6,0,[[0,0,10,10],[19,0,20,20]],"Sigon's Complete Steel"],[1,"Sigon's Visor","ghm",6,0,[[9,0,7680,7680],[31,0,25,25]],"Sigon's Complete Steel"],[1,"Sigon's Shelter","gth",6,0,[[16,0,25,25],[41,0,30,30]],"Sigon's Complete Steel"],[1,"Sigon's Sabot","hbt",6,0,[[96,0,20,20],[43,0,40,40]],"Sigon's Complete Steel"],[1,"Sigon's Wrap","hbl",6,0,[[39,0,20,20],[7,0,5120,5120]],"Sigon's Complete Steel"],[1,"Sigon's Guard","tow",6,0,[[127,0,1,1],[20,0,20,20],[43,0,30,30]],"Sigon's Complete Steel"],[1,"Infernal Cranium","cap",5,0,[[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[114,0,20,20]],"Infernal Tools"],[1,"Infernal Spire","dgr",5,0,[[21,0,8,8],[23,0,8,8],[159,0,8,8],[83,2,1,1],[141,0,20,20],[122,0,150,150]],""],[1,"Infernal Sign","tbl",5,0,[[31,0,25,25],[7,0,5120,5120]],"Infernal Tools"],[1,"Berserker's Headgear","hlm",3,0,[[31,0,15,15],[39,0,25,25]],"Berserker's Arsenal"],[1,"Berserker's Hauberk","spl",3,0,[[35,0,2,2],[83,4,1,1]],"Berserker's Arsenal"],[1,"Berserker's Hatchet","2ax",3,0,[[119,0,30,30],[62,0,5,5]],"Berserker's Arsenal"],[1,"Death's Hand","lgl",6,0,[[45,0,50,50],[110,0,45,45]],"Death's Disguise"],[1,"Death's Guard","lbl",6,0,[[31,0,20,20],[153,0,1,1]],"Death's Disguise"],[1,"Death's Touch","wsd",6,0,[[17,0,60,90],[18,0,60,90],[60,0,4,4]],"Death's Disguise"],[1,"Angelic Sickle","sbr",12,0,[[19,0,75,75],[122,0,250,250],[22,0,12,12],[24,0,12,12],[160,0,12,12]],"Angelic Raiment"],[1,"Angelic Mantle","rng",12,0,[[34,0,3,3],[16,0,40,40],[122,0,50,80]],"Angelic Raiment"],[1,"Angelic Halo","rin",12,0,[[74,0,6,6],[7,0,5120,5120]],"Angelic Raiment"],[1,"Angelic Wings","amu",12,0,[[89,0,3,3],[114,0,20,20]],"Angelic Raiment"],[1,"Arctic Horn","swb",2,0,[[119,0,20,20],[17,0,50,50],[18,0,50,50],[226,0,16,16]],"Arctic Gear"],[1,"Arctic Furs","qui",2,0,[[16,0,275,325],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10],[39,0,10,10],[41,0,10,10],[43,0,10,10],[45,0,10,10]],"Arctic Gear"],[1,"Arctic Binding","vbl",2,0,[[43,0,40,40],[31,0,30,30]],"Arctic Gear"],[1,"Arctic Mitts","tgl",2,0,[[7,0,5120,5120],[93,0,10,10]],"Arctic Gear"],[1,"Arcanna's Sign","amu",15,0,[[9,0,8960,8960],[27,0,20,20]],"Arcanna's Tricks"],[1,"Arcanna's Deathwand","wst",15,0,[[83,1,1,1],[141,0,25,50],[17,0,50,75],[18,0,50,75],[105,0,10,10],[200,5378,1,1]],"Arcanna's Tricks"],[1,"Arcanna's Head","skp",15,0,[[74,0,10,14],[78,0,12,12],[27,0,20,20],[9,0,7680,10240]],"Arcanna's Tricks"],[1,"Arcanna's Flesh","ltp",15,0,[[89,0,2,2],[34,0,3,6],[105,0,10,10]],"Arcanna's Tricks"],[1,"Natalya's Totem","xh9",59,0,[[31,0,135,175],[2,0,25,30],[0,0,15,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[35,0,3,6]],"Natalya's Odium"],[1,"Natalya's Mark","7qr",79,0,[[93,0,40,40],[17,0,150,200],[18,0,150,200],[55,0,150,150],[54,0,150,150],[49,0,136,136],[48,0,96,96],[122,0,100,200],[121,0,100,200]],"Natalya's Odium"],[1,"Natalya's Shadow","ucl",73,0,[[31,0,150,225],[216,0,3072,3072],[188,49,2,3],[110,0,75,75],[45,0,25,25],[194,0,1,3]],"Natalya's Odium"],[1,"Natalya's Soul","xmb",25,0,[[31,0,75,125],[96,0,40,40],[241,0,2,2],[43,0,15,25],[41,0,15,25]],"Natalya's Odium"],[1,"Aldur's Stony Gaze","dr8",36,0,[[31,0,90,90],[27,0,17,17],[99,0,25,25],[43,0,40,50],[188,40,1,2],[83,5,1,2]],"Aldur's Watchtower"],[1,"Aldur's Deception","uul",76,0,[[31,0,300,300],[188,41,1,2],[0,0,20,20],[2,0,15,15],[41,0,40,50],[91,0,-50,-50],[188,42,1,2]],"Aldur's Watchtower"],[1,"Aldur's Rhythm","9mt",42,0,[[22,0,62,62],[24,0,62,62],[160,0,62,62],[21,0,40,40],[23,0,40,40],[159,0,40,40],[51,0,75,75],[50,0,50,50],[60,0,10,10],[93,0,45,45],[121,0,200,250],[62,0,5,5],[194,0,2,3],[122,0,100,200]],"Aldur's Watchtower"],[1,"Aldur's Advance","xtb",45,0,[[152,0,1,1],[28,0,32,32],[7,0,12800,12800],[114,0,10,10],[96,0,40,40],[39,0,40,50]],"Aldur's Watchtower"],[1,"Immortal King's Will","ba5",47,0,[[31,0,125,125],[79,0,37,67],[188,34,2,2],[89,0,4,4],[80,0,25,40],[194,0,2,2]],"Immortal King"],[1,"Immortal King's Soul Cage","uar",76,0,[[31,0,300,550],[201,3356,1,1],[188,32,3,4],[45,0,40,60]],"Immortal King"],[1,"Immortal King's Detail","zhb",29,0,[[31,0,28,56],[39,0,23,28],[41,0,26,33],[0,0,20,25]],"Immortal King"],[1,"Immortal King's Forge","xhg",30,0,[[31,0,45,90],[0,0,20,20],[2,0,20,20],[201,2456,1,1]],"Immortal King"],[1,"Immortal King's Pillar","xhb",31,0,[[31,0,50,85],[96,0,40,40],[19,0,90,140],[7,0,9728,13824]],"Immortal King"],[1,"Immortal King's Stone Crusher","7m7",76,0,[[152,0,1,1],[93,0,45,45],[121,0,150,200],[122,0,100,200],[136,0,20,30],[17,0,150,200],[18,0,150,200]],"Immortal King"],[1,"Tal Rasha's Fine-Spun Cloth","zmb",53,0,[[91,0,-20,-20],[9,0,5120,10240],[2,0,20,20],[114,0,37,37],[80,0,10,20]],"Tal Rasha's Wrappings"],[1,"Tal Rasha's Adjudication","amu",67,0,[[41,0,33,33],[83,1,2,2],[7,0,10240,15360],[51,0,32,32],[50,0,3,3],[9,0,8192,13312]],"Tal Rasha's Wrappings"],[1,"Tal Rasha's Lidless Eye","oba",65,0,[[7,0,14592,14592],[9,0,19712,19712],[1,0,10,10],[105,0,30,30],[107,61,2,3],[107,63,2,3],[107,65,2,3]],"Tal Rasha's Wrappings"],[1,"Tal Rasha's Guardianship","uth",71,0,[[91,0,-60,-60],[35,0,12,18],[80,0,70,90],[43,0,40,40],[39,0,40,40],[41,0,40,40],[31,0,400,400]],"Tal Rasha's Wrappings"],[1,"Tal Rasha's Horadric Crest","xsk",66,0,[[9,0,6400,8960],[7,0,12800,16640],[31,0,45,45],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[39,0,10,20],[41,0,10,20],[43,0,10,20],[45,0,10,20],[60,0,6,10],[62,0,6,10]],"Tal Rasha's Wrappings"],[1,"Griswold's Valor","urn",69,0,[[16,0,50,75],[234,0,2,2],[194,0,2,3],[91,0,-40,-40],[80,0,30,50],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25]],"Griswold's Legacy"],[1,"Griswold's Heart","xar",45,0,[[31,0,500,500],[83,3,1,2],[194,0,2,3],[0,0,10,20],[91,0,-40,-40]],"Griswold's Legacy"],[1,"Griswold's Redemption","7ws",53,0,[[17,0,200,240],[18,0,200,240],[93,0,40,40],[122,0,200,200],[91,0,-20,-20],[194,0,3,5]],"Griswold's Legacy"],[1,"Griswold's Honor","paf",68,0,[[31,0,108,108],[194,0,2,3],[102,0,65,65],[20,0,20,20],[39,0,35,45],[41,0,35,45],[43,0,35,45],[45,0,35,45],[39,0,35,45],[41,0,35,45],[43,0,35,45],[45,0,35,45],[105,0,35,35],[188,26,2,2]],"Griswold's Legacy"],[1,"Trang-Oul's Guise","uh9",65,0,[[31,0,80,100],[99,0,25,25],[78,0,420,620],[9,0,38400,38400],[74,0,20,30]],"Trang-Oul's Avatar"],[1,"Trang-Oul's Scales","xul",49,0,[[91,0,-40,-40],[32,0,100,100],[45,0,40,40],[188,18,2,2],[107,367,2,3],[96,0,40,40],[16,0,150,150]],"Trang-Oul's Avatar"],[1,"Trang-Oul's Wing","ne9",54,0,[[31,0,125,125],[0,0,20,28],[2,0,10,18],[39,0,38,45],[20,0,30,30],[45,0,40,40],[188,17,2,2]],"Trang-Oul's Avatar"],[1,"Trang-Oul's Claws","xmg",45,0,[[31,0,30,30],[105,0,20,20],[43,0,30,30],[188,16,2,2],[332,0,10,15]],"Trang-Oul's Avatar"],[1,"Trang-Oul's Girth","utc",47,0,[[31,0,75,100],[74,0,10,20],[7,0,14336,19456],[153,0,1,1],[91,0,-40,-40],[9,0,6400,12800]],"Trang-Oul's Avatar"],[1,"M'avina's True Sight","ci3",59,0,[[31,0,150,150],[74,0,5,15],[93,0,30,30],[9,0,6400,11520]],"M'avina's Battle Hymn"],[1,"M'avina's Embrace","uld",70,0,[[201,3533,1,1],[91,0,-30,-30],[35,0,5,12],[83,0,1,2],[214,0,32,32],[31,0,350,350]],"M'avina's Battle Hymn"],[1,"M'avina's Icy Clutch","xtg",32,0,[[31,0,45,50],[55,0,36,36],[54,0,12,12],[153,0,1,1],[79,0,56,56],[0,0,8,12],[2,0,10,20]],"M'avina's Battle Hymn"],[1,"M'avina's Tenet","zvb",45,0,[[31,0,50,50],[96,0,20,20],[62,0,3,6],[89,0,5,5]],"M'avina's Battle Hymn"],[1,"M'avina's Caster","amc",70,0,[[17,0,230,288],[18,0,230,288],[93,0,40,40],[19,0,50,150]],"M'avina's Battle Hymn"],[1,"Telling of Beads","amu",30,0,[[45,0,35,50],[127,0,1,1],[43,0,18,18],[78,0,24,30]],"The Disciple"],[1,"Laying of Hands","ulg",63,0,[[31,0,25,50],[93,0,20,20],[39,0,30,50],[121,0,150,200],[198,6477,1,1]],"The Disciple"],[1,"Rite of Passage","xlb",29,0,[[31,0,25,25],[96,0,30,30],[153,0,1,1]],"The Disciple"],[1,"Dark Adherent","uui",43,0,[[31,0,305,415],[39,0,40,55],[201,3095,1,1],[58,0,3482,3482],[57,0,2458,2458],[122,0,200,250]],"The Disciple"],[1,"Credendum","umc",65,0,[[31,0,50,50],[0,0,10,10],[2,0,10,10],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15],[39,0,15,15],[41,0,15,15],[43,0,15,15],[45,0,15,15]],"The Disciple"],[1,"Dangoon's Teaching","7ma",68,0,[[218,0,12,12],[93,0,40,40],[198,2847,1,1],[48,0,40,60],[49,0,70,100]],"Heaven's Brethren"],[1,"Taebaek's Glory","uts",81,0,[[31,0,300,500],[9,0,25600,30720],[41,0,25,30],[78,0,380,560],[152,0,1,1],[20,0,25,25],[102,0,30,30],[105,0,40,40]],"Heaven's Brethren"],[1,"Haemosu's Adamant","xrs",44,0,[[31,0,500,500],[32,0,200,250],[7,0,12800,25600],[33,0,200,250],[91,0,-20,-20],[127,0,1,1]],"Heaven's Brethren"],[1,"Ondal's Almighty","uhm",69,0,[[31,0,50,150],[91,0,-15,-15],[198,4621,1,1],[0,0,10,15],[2,0,10,20],[99,0,24,24],[127,0,1,2]],"Heaven's Brethren"],[1,"Guillaume's Face","xhm",34,0,[[16,0,120,120],[99,0,30,30],[136,0,35,35],[141,0,15,15],[0,0,15,15]],"Orphan's Call"],[1,"Wilhelm's Pride","ztb",42,0,[[16,0,75,75],[62,0,4,6],[43,0,10,20],[60,0,4,6]],"Orphan's Call"],[1,"Magnus' Skin","xvg",37,0,[[16,0,50,50],[39,0,15,15],[93,0,20,20],[89,0,3,3],[19,0,100,100],[156,0,20,20]],"Orphan's Call"],[1,"Whitstan's Guard","xml",29,0,[[16,0,175,175],[102,0,40,40],[20,0,55,55],[118,0,1,1],[89,0,5,5]],"Orphan's Call"],[1,"Hwanin's Splendor","xrn",45,0,[[74,0,30,40],[35,0,10,10],[43,0,37,37],[16,0,100,150],[19,0,200,350]],"Hwanin's Majesty"],[1,"Hwanin's Refuge","xcl",30,0,[[31,0,200,200],[45,0,27,27],[7,0,25600,25600],[201,2697,1,1]],"Hwanin's Majesty"],[1,"Hwanin's Blessing","mbl",35,0,[[51,0,330,330],[50,0,3,3],[117,0,1,1],[214,0,12,12],[114,0,12,12],[144,0,4,6]],"Hwanin's Majesty"],[1,"Hwanin's Justice","9vo",28,0,[[19,0,330,330],[152,0,1,1],[198,2883,1,1],[93,0,40,40],[17,0,200,250],[18,0,200,250],[51,0,25,25],[50,0,5,5]],"Hwanin's Majesty"],[1,"Sazabi's Cobalt Redeemer","7ls",73,0,[[17,0,150,250],[18,0,150,250],[55,0,250,250],[54,0,175,175],[93,0,40,40],[121,0,318,318],[152,0,1,1],[2,0,15,15],[0,0,5,5]],"Sazabi's Grand Tribute"],[1,"Sazabi's Ghost Liberator","upl",67,0,[[31,0,400,400],[99,0,30,30],[0,0,25,25],[123,0,300,300],[7,0,12800,19200],[121,0,100,150]],"Sazabi's Grand Tribute"],[1,"Sazabi's Mental Sheath","xhl",43,0,[[31,0,100,100],[127,0,1,1],[39,0,15,20],[41,0,15,20]],"Sazabi's Grand Tribute"],[1,"Bul-Kathos' Sacred Charge","7gd",61,0,[[136,0,35,35],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[39,0,20,20],[41,0,20,20],[43,0,20,20],[45,0,20,20],[93,0,20,20],[17,0,200,250],[18,0,200,250]],"Bul-Kathos' Children"],[1,"Bul-Kathos' Tribal Guardian","7fb",54,0,[[43,0,50,50],[58,0,2560,2560],[57,0,2560,2560],[93,0,20,20],[0,0,20,20],[17,0,225,275],[18,0,225,275]],"Bul-Kathos' Children"],[1,"Bul-Kathos' Death Band","rin",69,0,[[17,0,20,30],[18,0,20,30],[19,0,100,100],[41,0,15,25],[36,0,6,8]],"Bul-Kathos' Children"],[1,"Cow King's Horns","xap",25,0,[[31,0,75,75],[153,0,1,1],[114,0,35,35],[78,0,10,10],[127,0,1,1]],"Cow King's Leathers"],[1,"Cow King's Hide","stu",18,0,[[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[39,0,15,25],[41,0,15,25],[43,0,15,25],[45,0,15,25],[16,0,60,60],[7,0,7680,7680],[201,3397,1,1]],"Cow King's Leathers"],[1,"Cow King's Hooves","vbt",13,0,[[31,0,25,35],[96,0,30,30],[80,0,25,25],[2,0,20,20],[49,0,35,35],[48,0,25,25]],"Cow King's Leathers"],[1,"Naj's Puzzler","6cs",78,0,[[1,0,35,35],[17,0,150,150],[18,0,150,150],[204,22849,1,1],[105,0,50,50],[51,0,450,450],[50,0,6,6],[9,0,17920,17920],[127,0,3,3]],"Naj's Ancient Vestige"],[1,"Naj's Light Plate","ult",71,0,[[91,0,-60,-60],[7,0,16640,16640],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25],[39,0,25,25],[41,0,25,25],[43,0,25,25],[45,0,25,25],[114,0,45,45],[127,0,1,1],[31,0,300,300]],"Naj's Ancient Vestige"],[1,"Naj's Circlet","ci0",28,0,[[31,0,75,75],[49,0,35,35],[48,0,25,25],[89,0,5,5],[0,0,15,15],[201,3397,1,1],[105,0,20,20]],"Naj's Ancient Vestige"],[1,"Sander's Paragon","cap",25,0,[[80,0,35,70],[78,0,8,8],[214,0,8,8]],"Sander's Folly"],[1,"Sander's Riprap","vbt",20,0,[[96,0,40,40],[19,0,100,100],[0,0,5,5],[2,0,10,10]],"Sander's Folly"],[1,"Sander's Taboo","vgl",28,0,[[31,0,20,25],[93,0,20,20],[7,0,10240,10240],[58,0,113,113],[57,0,92,92]],"Sander's Folly"],[1,"Sander's Superstition","bwn",25,0,[[17,0,75,75],[18,0,75,75],[9,0,6400,6400],[62,0,8,8],[105,0,20,20],[55,0,75,75],[54,0,25,25]],"Sander's Folly"]],"stats":[[0,"strength",0,67,"to Strength","to Strength","",1,1,1,1,1,"to all Attributes",0,0,""],[1,"energy",0,61,"to Energy","to Energy","",1,1,1,1,1,"to all Attributes",8,0,""],[2,"dexterity",0,65,"to Dexterity","to Dexterity","",1,1,1,1,1,"to all Attributes",0,0,""],[3,"vitality",0,63,"to Vitality","to Vitality","",1,1,1,1,1,"to all Attributes",9,0,""],[4,"statpts",0,0,"","","",0,0,0,0,0,"",0,0,""],[5,"newskills",0,0,"","","",0,0,0,0,0,"",0,0,""],[6,"hitpoints",8,0,"","","",0,0,0,0,0,"",0,0,""],[7,"maxhp",8,59,"to Life","to Life","",1,1,0,0,0,"",0,0,""],[8,"mana",8,0,"","","",0,0,0,0,0,"",0,0,""],[9,"maxmana",8,55,"to Mana","to Mana","",1,1,0,0,0,"",0,0,""],[10,"stamina",8,0,"","","",0,0,0,0,0,"",0,0,""],[11,"maxstamina",8,51,"Maximum Stamina","Maximum Stamina","",1,1,0,0,0,"",0,0,""],[12,"level",0,0,"","","",0,0,0,0,0,"",0,0,""],[13,"experience",0,0,"","","",0,0,0,0,0,"",0,0,""],[14,"gold",0,0,"","","",0,0,0,0,0,"",0,0,""],[15,"goldbank",0,0,"","","",0,0,0,0,0,"",0,0,""],[16,"item_armor_percent",0,74,"Enhanced Defense","Enhanced Defense","",4,1,0,0,0,"",13,0,""],[17,"item_maxdamage_percent",0,129,"Enhanced Maximum Damage","Enhanced Maximum Damage","",3,0,0,0,0,"",13,0,""],[18,"item_mindamage_percent",0,130,"Enhanced Minimum Damage","Enhanced Minimum Damage","",3,0,0,0,0,"",13,0,""],[19,"tohit",0,115,"to Attack Rating","to Attack Rating","",1,1,0,0,0,"",0,0,""],[20,"toblock",0,134,"Increased Chance of Blocking","Increased Chance of Blocking","",2,1,0,0,0,"",0,0,""],[21,"mindamage",0,127,"to Minimum Damage","to Minimum Damage","",1,1,0,0,0,"",0,0,""],[22,"maxdamage",0,126,"to Maximum Damage","to Maximum Damage","",1,1,0,0,0,"",0,0,""],[23,"secondary_mindamage",0,124,"to Minimum Damage","to Minimum Damage","",1,1,0,0,0,"",0,0,""],[24,"secondary_maxdamage",0,123,"to Maximum Damage","to Maximum Damage","",1,1,0,0,0,"",0,0,""],[25,"damagepercent",0,0,"","","",0,0,0,0,0,"",0,0,""],[26,"manarecovery",0,0,"","","",0,0,0,0,0,"",0,0,""],[27,"manarecoverybonus",0,52,"Regenerate Mana","Regenerate Mana","",2,2,0,0,0,"",0,0,""],[28,"staminarecoverybonus",0,48,"Heal Stamina Plus","Heal Stamina Plus","",2,2,0,0,0,"",0,0,""],[29,"lastexp",0,0,"","","",0,0,0,0,0,"",0,0,""],[30,"nextexp",0,0,"","","",0,0,0,0,0,"",0,0,""],[31,"armorclass",0,71,"Defense","Defense","",1,1,0,0,0,"",0,0,""],[32,"armorclass_vs_missile",0,69,"Defense vs. Missile","Defense vs. Missile","",1,1,0,0,0,"",0,0,""],[33,"armorclass_vs_hth",0,70,"Defense vs. Melee","Defense vs. Melee","",1,1,0,0,0,"",0,0,""],[34,"normal_damage_reduction",0,22,"Physical Damage Taken Reduced by","Physical Damage Taken Reduced by","",3,2,0,0,0,"",0,0,""],[35,"magic_damage_reduction",0,21,"Magic Damage Taken Reduced by","Magic Damage Taken Reduced by","",3,2,0,0,0,"",0,0,""],[36,"damageresist",0,22,"Physical Damage Taken Reduced by","Physical Damage Taken Reduced by","",2,2,0,0,0,"",0,0,""],[37,"magicresist",0,41,"Magic Resist","Magic Resist","",4,2,0,0,0,"",0,0,""],[38,"maxmagicresist",0,46,"to Maximum Magic Resist","to Maximum Magic Resist","",4,1,0,0,0,"",0,0,""],[39,"fireresist",0,36,"Fire Resist","Fire Resist","",4,2,2,19,0,"All Resistances +%d",0,0,""],[40,"maxfireresist",0,42,"to Maximum Fire Resist","to Maximum Fire Resist","",4,1,0,0,0,"",0,0,""],[41,"lightresist",0,38,"Lightning Resist","Lightning Resist","",4,2,2,19,0,"All Resistances +%d",0,0,""],[42,"maxlightresist",0,43,"to Maximum Lightning Resist","to Maximum Lightning Resist","",4,1,0,0,0,"",0,0,""],[43,"coldresist",0,40,"Cold Resist","Cold Resist","",4,2,2,19,0,"All Resistances +%d",0,0,""],[44,"maxcoldresist",0,44,"to Maximum Cold Resist","to Maximum Cold Resist","",4,1,0,0,0,"",0,0,""],[45,"poisonresist",0,34,"Poison Resist","Poison Resist","",4,2,2,19,0,"All Resistances +%d",0,0,""],[46,"maxpoisonresist",0,45,"to Maximum Poison Resist","to Maximum Poison Resist","",4,1,0,0,0,"",0,0,""],[47,"damageaura",0,0,"","","",0,0,0,0,0,"",0,0,""],[48,"firemindam",0,102,"to Minimum Fire Damage","to Minimum Fire Damage","",1,1,0,0,0,"",0,0,""],[49,"firemaxdam",0,101,"to Maximum Fire Damage","to Maximum Fire Damage","",1,1,0,0,0,"",0,0,""],[50,"lightmindam",0,99,"to Minimum Lightning Damage","to Minimum Lightning Damage","",1,1,0,0,0,"",0,0,""],[51,"lightmaxdam",0,98,"to Maximum Lightning Damage","to Maximum Lightning Damage","",1,1,0,0,0,"",0,0,""],[52,"magicmindam",0,104,"+%d magic damage","+%d magic damage","",1,1,0,0,0,"",0,0,""],[53,"magicmaxdam",0,103,"+%d magic damage","+%d magic damage","",1,1,0,0,0,"",0,0,""],[54,"coldmindam",0,96,"to Minimum Cold Damage","to Minimum Cold Damage","",1,1,0,0,0,"",0,0,""],[55,"coldmaxdam",0,95,"to Maximum Cold Damage","to Maximum Cold Damage","",1,1,0,0,0,"",0,0,""],[56,"coldlength",0,0,"","","",0,0,0,0,0,"",0,0,""],[57,"poisonmindam",0,92,"to Minimum Poison Damage","to Minimum Poison Damage","",1,1,0,0,0,"",0,0,""],[58,"poisonmaxdam",0,91,"to Maximum Poison Damage","to Maximum Poison Damage","",1,1,0,0,0,"",0,0,""],[59,"poisonlength",0,0,"","","",0,0,0,0,0,"",0,0,""],[60,"lifedrainmindam",0,88,"Life stolen per hit","Life stolen per hit","",2,1,0,0,0,"",0,0,""],[61,"lifedrainmaxdam",0,0,"","","",0,0,0,0,0,"",0,0,""],[62,"manadrainmindam",0,89,"Mana stolen per hit","Mana stolen per hit","",2,1,0,0,0,"",0,0,""],[63,"manadrainmaxdam",0,0,"","","",0,0,0,0,0,"",0,0,""],[64,"stamdrainmindam",0,0,"","","",0,0,0,0,0,"",0,0,""],[65,"stamdrainmaxdam",0,0,"","","",0,0,0,0,0,"",0,0,""],[66,"stunlength",0,0,"","","",0,0,0,0,0,"",0,0,""],[67,"velocitypercent",0,0,"","","",0,0,0,0,0,"",0,0,""],[68,"attackrate",0,0,"","","",0,0,0,0,0,"",0,0,""],[69,"other_animrate",0,0,"","","",0,0,0,0,0,"",0,0,""],[70,"quantity",0,0,"","","",0,0,0,0,0,"",0,0,""],[71,"value",0,0,"","","",0,0,0,0,0,"",0,0,""],[72,"durability",0,0,"","","",0,0,0,0,0,"",0,0,""],[73,"maxdurability",0,0,"","","",0,0,0,0,0,"",0,0,""],[74,"hpregen",0,56,"Replenish Life","Drain Life","",1,2,0,0,0,"",0,0,""],[75,"item_maxdurability_percent",0,3,"Increase Maximum Durability","Increase Maximum Durability","",2,2,0,0,0,"",13,0,""],[76,"item_maxhp_percent",0,58,"Increase Maximum Life","Increase Maximum Life","",2,2,0,0,0,"",11,0,""],[77,"item_maxmana_percent",0,54,"Increase Maximum Mana","Increase Maximum Mana","",2,2,0,0,0,"",11,0,""],[78,"item_attackertakesdamage",0,13,"Attacker Takes Damage of","Attacker Takes Damage of","",3,2,0,0,0,"",0,0,""],[79,"item_goldbonus",0,10,"Extra Gold from Monsters","Extra Gold from Monsters","",2,1,0,0,0,"",0,0,""],[80,"item_magicbonus",0,8,"Better Chance of Getting Magic Items","Better Chance of Getting Magic Items","",2,1,0,0,0,"",0,0,""],[81,"item_knockback",0,76,"Knockback","Knockback","",3,0,0,0,0,"",0,0,""],[82,"item_timeduration",0,0,"","","",0,0,0,0,0,"",0,0,""],[83,"item_addclassskills",0,157,"to Amazon Skill Levels","to Amazon Skill Levels","",13,1,0,0,0,"",0,0,""],[84,"unsentparam1",0,0,"","","",0,0,0,0,0,"",0,0,""],[85,"item_addexperience",0,11,"to Experience Gained","to Experience Gained","",4,1,0,0,0,"",0,0,""],[86,"item_healafterkill",0,16,"Life after each Kill","Life after each Kill","",1,1,0,0,0,"",0,0,""],[87,"item_reducedprices",0,8,"Reduces all Vendor Prices","Reduces all Vendor Prices","",2,2,0,0,0,"",0,0,""],[88,"item_doubleherbduration",0,0,"","","",0,0,0,0,0,"",0,0,""],[89,"item_lightradius",0,6,"to Light Radius","to Light Radius","",1,1,0,0,0,"",0,0,""],[90,"item_lightcolor",0,0,"","","",0,0,0,0,0,"",0,0,""],[91,"item_req_percent",0,0,"Requirements","Requirements","",4,2,0,0,0,"",0,0,""],[92,"item_levelreq",0,0,"","","",0,0,0,0,0,"",0,0,""],[93,"item_fasterattackrate",0,145,"Increased Attack Speed","Increased Attack Speed","",4,1,0,0,0,"",0,0,""],[94,"item_levelreqpct",0,0,"","","",0,0,0,0,0,"",13,0,""],[95,"lastblockframe",0,0,"","","",0,0,0,0,0,"",0,0,""],[96,"item_fastermovevelocity",0,148,"Faster Run/Walk","Faster Run/Walk","",4,1,0,0,0,"",0,0,""],[97,"item_nonclassskill",0,152,"","","",28,0,0,0,0,"",0,0,""],[98,"state",0,0,"","","",0,0,0,0,0,"",0,0,""],[99,"item_fastergethitrate",0,139,"Faster Hit Recovery","Faster Hit Recovery","",4,1,0,0,0,"",0,0,""],[100,"monster_playercount",0,0,"","","",0,0,0,0,0,"",0,0,""],[101,"skill_poison_override_length",0,0,"","","",0,0,0,0,0,"",0,0,""],[102,"item_fasterblockrate",0,136,"Faster Block Rate","Faster Block Rate","",4,1,0,0,0,"",0,0,""],[103,"skill_bypass_undead",0,0,"","","",0,0,0,0,0,"",0,0,""],[104,"skill_bypass_demons",0,0,"","","",0,0,0,0,0,"",0,0,""],[105,"item_fastercastrate",0,142,"Faster Cast Rate","Faster Cast Rate","",4,1,0,0,0,"",0,0,""],[106,"skill_bypass_beasts",0,0,"","","",0,0,0,0,0,"",0,0,""],[107,"item_singleskill",0,81,"","","",27,0,0,0,0,"",0,0,""],[108,"item_restinpeace",0,81,"Slain Monsters Rest in Peace","Slain Monsters Rest in Peace","",3,0,0,0,0,"",0,0,""],[109,"curse_resistance",0,100,"Reduced Curse Duration","Reduced Curse Duration","",2,1,0,0,0,"",0,0,""],[110,"item_poisonlengthresist",0,18,"Poison Length Reduced by","Poison Length Reduced by","",2,2,0,0,0,"",0,0,""],[111,"item_normaldamage",0,122,"Damage","Damage","",1,2,0,0,0,"",0,0,""],[112,"item_howl",0,79,"Hit Causes Monster to Flee","Hit Causes Monster to Flee","",5,2,0,0,0,"",0,0,""],[113,"item_stupidity",0,80,"Hit Blinds Target","Hit Blinds Target","",12,2,0,0,0,"",0,0,""],[114,"item_damagetomana",0,11,"Damage Taken Gained as Mana when Hit","Damage Taken Gained as Mana when Hit","",2,1,0,0,0,"",0,0,""],[115,"item_ignoretargetac",0,119,"Ignore Target's Defense","Ignore Target's Defense","",3,0,0,0,0,"",0,0,""],[116,"item_fractionaltargetac",0,118,"Target Defense","Target Defense","",20,1,0,0,0,"",0,0,""],[117,"item_preventheal",0,81,"Prevent Monster Heal","Prevent Monster Heal","",3,0,0,0,0,"",0,0,""],[118,"item_halffreezeduration",0,19,"Half Freeze Duration","Half Freeze Duration","",3,0,0,0,0,"",0,0,""],[119,"item_tohit_percent",0,117,"Bonus to Attack Rating","Bonus to Attack Rating","",2,1,0,0,0,"",0,0,""],[120,"item_damagetargetac",0,75,"to Monster Defense Per Hit","to Monster Defense Per Hit","",1,1,0,0,0,"",0,0,""],[121,"item_demondamage_percent",0,112,"Damage to Demons","Damage to Demons","",4,1,0,0,0,"",0,0,""],[122,"item_undeaddamage_percent",0,108,"Damage to Undead","Damage to Undead","",4,1,0,0,0,"",0,0,""],[123,"item_demon_tohit",0,110,"to Attack Rating against Demons","to Attack Rating against Demons","",1,1,0,0,0,"",0,0,""],[124,"item_undead_tohit",0,106,"to Attack Rating against Undead","to Attack Rating against Undead","",1,1,0,0,0,"",0,0,""],[125,"item_throwable",0,5,"Throwable","Throwable","",3,0,0,0,0,"",0,0,""],[126,"item_elemskill",0,1,"","","",0,0,0,0,0,"",0,0,""],[127,"item_allskills",0,158,"to All Skills","to All Skills","",1,1,0,0,0,"",0,0,""],[128,"item_attackertakeslightdamage",0,14,"Attacker Takes Lightning Damage of","Attacker Takes Lightning Damage of","",3,2,0,0,0,"",0,0,""],[129,"ironmaiden_level",0,0,"","","",0,0,0,0,0,"",0,0,""],[130,"lifetap_level",0,0,"","","",0,0,0,0,0,"",0,0,""],[131,"thorns_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[132,"bonearmor",0,0,"","","",0,0,0,0,0,"",0,0,""],[133,"bonearmormax",0,0,"","","",0,0,0,0,0,"",0,0,""],[134,"item_freeze",0,78,"Freezes target","Freezes target","",12,2,0,0,0,"",0,0,""],[135,"item_openwounds",0,83,"Chance of Open Wounds","Chance of Open Wounds","",4,1,0,0,0,"",0,0,""],[136,"item_crushingblow",0,87,"Chance of Crushing Blow","Chance of Crushing Blow","",4,1,0,0,0,"",0,0,""],[137,"item_kickdamage",0,121,"Kick Damage","Kick Damage","",1,1,0,0,0,"",0,0,""],[138,"item_manaafterkill",0,16,"to Mana after each Kill","to Mana after each Kill","",1,1,0,0,0,"",0,0,""],[139,"item_healafterdemonkill",0,15,"Life after each Demon Kill","Life after each Demon Kill","",1,1,0,0,0,"",0,0,""],[140,"item_extrablood",0,0,"","","",0,0,0,0,0,"",0,0,""],[141,"item_deadlystrike",0,85,"Chance of Deadly Strike","Chance of Deadly Strike","",4,1,0,0,0,"",0,0,""],[142,"item_absorbfire_percent",0,23,"Fire Absorb","Fire Absorb","",2,2,0,0,0,"",0,0,""],[143,"item_absorbfire",0,27,"Fire Absorb","Fire Absorb","",1,1,0,0,0,"",0,0,""],[144,"item_absorblight_percent",0,24,"Lightning Absorb","Lightning Absorb","",2,2,0,0,0,"",0,0,""],[145,"item_absorblight",0,29,"Lightning Absorb","Lightning Absorb","",1,1,0,0,0,"",0,0,""],[146,"item_absorbmagic_percent",0,26,"Magic Absorb","Magic Absorb","",2,2,0,0,0,"",0,0,""],[147,"item_absorbmagic",0,33,"Magic Absorb","Magic Absorb","",1,1,0,0,0,"",0,0,""],[148,"item_absorbcold_percent",0,25,"Cold Absorb","Cold Absorb","",2,2,0,0,0,"",0,0,""],[149,"item_absorbcold",0,31,"Cold Absorb","Cold Absorb","",1,1,0,0,0,"",0,0,""],[150,"item_slow",0,77,"Slows Target by","Slows Target by","",2,2,0,0,0,"",0,0,""],[151,"item_aura",0,159,"Level %d %s Aura When Equipped","Level %d %s Aura When Equipped","",16,0,0,0,0,"",0,0,""],[152,"item_indesctructible",0,160,"Indestructible","Indestructible","",3,0,0,0,0,"",0,0,""],[153,"item_cannotbefrozen",0,20,"Cannot Be Frozen","Cannot Be Frozen","",3,0,0,0,0,"",0,0,""],[154,"item_staminadrainpct",0,49,"Slower Stamina Drain","Slower Stamina Drain","",2,1,0,0,0,"",0,0,""],[155,"item_reanimate",0,17,"Reanimate as:","Reanimate as:","",23,1,0,0,0,"",0,0,""],[156,"item_pierce",0,132,"Chance to Pierce","Chance to Pierce","",4,1,0,0,0,"",0,0,""],[157,"item_magicarrow",0,131,"Fires Magic Arrows","Fires Magic Arrows","",3,0,0,0,0,"",0,0,""],[158,"item_explosivearrow",0,133,"Fires Explosive Arrows or Bolts","Fires Explosive Arrows or Bolts","",3,0,0,0,0,"",0,0,""],[159,"item_throw_mindamage",0,0,"","","",0,0,0,0,0,"",0,0,""],[160,"item_throw_maxdamage",0,0,"","","",0,0,0,0,0,"",0,0,""],[161,"skill_handofathena",0,0,"","","",0,0,0,0,0,"",0,0,""],[162,"skill_staminapercent",0,0,"","","",0,0,0,0,0,"",1,0,""],[163,"skill_passive_staminapercent",0,0,"","","",0,0,0,0,0,"",1,0,""],[164,"skill_concentration",0,0,"","","",0,0,0,0,0,"",0,0,""],[165,"skill_enchant",0,0,"","","",0,0,0,0,0,"",0,0,""],[166,"skill_pierce",0,0,"","","",0,0,0,0,0,"",0,0,""],[167,"skill_conviction",0,0,"","","",0,0,0,0,0,"",0,0,""],[168,"skill_chillingarmor",0,0,"","","",0,0,0,0,0,"",0,0,""],[169,"skill_frenzy",0,0,"","","",0,0,0,0,0,"",0,0,""],[170,"skill_decrepify",0,0,"","","",0,0,0,0,0,"",0,0,""],[171,"skill_armor_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[172,"alignment",0,0,"","","",0,0,0,0,0,"",0,0,""],[173,"target0",0,0,"","","",0,0,0,0,0,"",0,0,""],[174,"target1",0,0,"","","",0,0,0,0,0,"",0,0,""],[175,"goldlost",0,0,"","","",0,0,0,0,0,"",0,0,""],[176,"conversion_level",0,0,"","","",0,0,0,0,0,"",0,0,""],[177,"conversion_maxhp",0,0,"","","",0,0,0,0,0,"",0,0,""],[178,"unit_dooverlay",0,0,"","","",0,0,0,0,0,"",0,0,""],[179,"attack_vs_montype",0,108,"to Attack Rating versus","to Attack Rating versus","",22,1,0,0,0,"",0,0,""],[180,"damage_vs_montype",0,106,"to Damage versus","to Damage versus","",22,1,0,0,0,"",0,0,""],[181,"fade",0,0,"","","",0,0,0,0,0,"",0,0,""],[182,"armor_override_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[183,"equipped_eth",0,0,"","","",0,0,0,0,0,"",0,0,""],[184,"missing_hp",0,0,"","","",0,0,0,0,0,"",0,0,""],[185,"uber_difficulty",0,100,"Tier:","Tier:","",3,2,0,0,0,"",0,0,""],[186,"map_glob_boss_dropskillers",0,208,"Map boss drops a skill charm","Map boss drops a skill charm","",3,0,0,0,0,"",0,0,""],[187,"map_glob_boss_dropcorruptedunique",0,208,"Map boss drops a corrupted unique","Map boss drops a corrupted unique","",3,0,0,0,0,"",0,0,""],[188,"item_addskill_tab",0,151,"+%d to Javelin and Spear Skills","+%d to Javelin and Spear Skills","",14,0,0,0,0,"",0,0,""],[189,"openwounds_stack",0,0,"","","",0,0,0,0,0,"",0,0,""],[190,"curse_slots",0,0,"","","",0,0,0,0,0,"",0,0,""],[191,"item_skillonequip",0,159,"Level %d %s When Equipped","Level %d %s When Equipped","",16,0,0,0,0,"",0,0,""],[192,"extra_shadow",0,149,"to Maximum Shadows","to Maximum Shadows","",1,1,0,0,0,"",0,0,""],[193,"extra_spiritwolf",0,149,"to Maximum Spirit Wolves","to Maximum Spirit Wolves","",1,1,0,0,0,"",0,0,""],[194,"item_numsockets",0,0,"","","",0,0,0,0,0,"",0,0,""],[195,"item_skillonattack",0,160,"%d%% Chance to cast level %d %s on attack","%d%% Chance to cast level %d %s on attack","",15,0,0,0,0,"",0,0,""],[196,"item_skillonkill",0,160,"%d%% Chance to cast level %d %s when you Kill an Enemy","%d%% Chance to cast level %d %s when you Kill an Enemy","",15,0,0,0,0,"",0,0,""],[197,"item_skillondeath",0,160,"%d%% Chance to cast level %d %s when you Die","%d%% Chance to cast level %d %s when you Die","",15,0,0,0,0,"",0,0,""],[198,"item_skillonhit",0,160,"%d%% Chance to cast level %d %s on striking","%d%% Chance to cast level %d %s on striking","",15,0,0,0,0,"",0,0,""],[199,"item_skillonlevelup",0,160,"%d%% Chance to cast level %d %s when you Level-Up","%d%% Chance to cast level %d %s when you Level-Up","",15,0,0,0,0,"",0,0,""],[200,"item_skilloncast",0,160,"%d%% Chance to cast level %d %s on casting","%d%% Chance to cast level %d %s on casting","",15,0,0,0,0,"",0,0,""],[201,"item_skillongethit",0,160,"%d%% Chance to cast level %d %s when struck","%d%% Chance to cast level %d %s when struck","",15,0,0,0,0,"",0,0,""],[202,"item_skillonblock",0,160,"%d%% Chance to cast level %d %s on block","%d%% Chance to cast level %d %s on block","",15,0,0,0,0,"",0,0,""],[203,"item_skilloncrit",0,160,"%d%% Chance to cast level %d %s on critical hit","%d%% Chance to cast level %d %s on critical hit","",15,0,0,0,0,"",0,0,""],[204,"item_charged_skill",0,1,"(%d/%d Charges)","(%d/%d Charges)","",24,0,0,0,0,"",0,0,""],[205,"item_skillonpierce",0,160,"%d%% Chance to cast level %d %s on pierce","%d%% Chance to cast level %d %s on pierce","",15,0,0,0,0,"",0,0,""],[206,"desecrated",0,246,"ÿc4Desecrated","ÿc4Desecrated","",3,0,0,0,0,"",0,0,""],[207,"desecrator",0,245,"Corrupt","Corrupt","",0,0,0,0,0,"",0,0,""],[208,"progressive_mindblast",0,0,"","","",0,0,0,0,0,"",0,0,""],[209,"joustreduction_zeraes",0,150,"Joust Cooldown Reduced By 1.5 Seconds","Joust Cooldown Reduced By 1.5 Seconds","",3,0,0,0,0,"",0,0,""],[210,"item_maxdeadlystrike",0,85,"Maximum Deadly Strike","Maximum Deadly Strike","",4,2,0,0,0,"",0,0,""],[211,"map_glob_boss_dropubermats",0,208,"Map bosses drop an Uber Material","Map bosses drop an Uber Material","",3,0,0,0,0,"",0,0,""],[212,"map_glob_boss_droppuzzlebox",0,208,"Map boss drops a Larzuk's Puzzlebox","Map boss drops a Larzuk's Puzzlebox","",3,0,0,0,0,"",0,0,""],[213,"item_mindamage_energy",0,53,"to Minimum Damage","to Minimum Damage","(Based on Energy)",6,1,0,0,0,"",4,3,""],[214,"item_armor_perlevel",0,72,"Defense","Defense","(Based on Character Level)",6,1,0,0,0,"",4,3,""],[215,"item_armorpercent_perlevel",0,73,"Enhanced Defense","Enhanced Defense","(Based on Character Level)",8,1,0,0,0,"",5,3,""],[216,"item_hp_perlevel",8,57,"to Life","to Life","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[217,"item_mana_perlevel",8,53,"to Mana","to Mana","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[218,"item_maxdamage_perlevel",0,125,"to Maximum Damage","to Maximum Damage","(Based on Character Level)",6,1,0,0,0,"",4,3,""],[219,"item_maxdamage_percent_perlevel",0,128,"Enhanced Maximum Damage","Enhanced Maximum Damage","(Based on Character Level)",8,1,0,0,0,"",5,3,""],[220,"item_strength_perlevel",0,66,"to Strength","to Strength","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[221,"item_dexterity_perlevel",0,64,"to Dexterity","to Dexterity","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[222,"item_energy_perlevel",0,60,"to Energy","to Energy","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[223,"item_vitality_perlevel",0,62,"to Vitality","to Vitality","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[224,"item_tohit_perlevel",0,114,"to Attack Rating","to Attack Rating","(Based on Character Level)",6,1,0,0,0,"",2,1,""],[225,"item_tohitpercent_perlevel",0,116,"Bonus to Attack Rating","Bonus to Attack Rating","(Based on Character Level)",7,1,0,0,0,"",2,1,""],[226,"item_cold_damagemax_perlevel",0,94,"to Maximum Cold Damage","to Maximum Cold Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[227,"item_fire_damagemax_perlevel",0,100,"to Maximum Fire Damage","to Maximum Fire Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[228,"item_ltng_damagemax_perlevel",0,97,"to Maximum Lightning Damage","to Maximum Lightning Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[229,"item_pois_damagemax_perlevel",0,90,"to Maximum Poison Damage","to Maximum Poison Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[230,"item_resist_cold_perlevel",0,39,"Cold Resist","Cold Resist","(Based on Character Level)",7,2,0,0,0,"",2,3,""],[231,"item_resist_fire_perlevel",0,35,"Fire Resist","Fire Resist","(Based on Character Level)",7,2,0,0,0,"",2,3,""],[232,"item_resist_ltng_perlevel",0,37,"Lightning Resist","Lightning Resist","(Based on Character Level)",7,2,0,0,0,"",2,3,""],[233,"item_resist_pois_perlevel",0,33,"Poison Resist","Poison Resist","(Based on Character Level)",7,2,0,0,0,"",2,3,""],[234,"item_absorb_cold_perlevel",0,32,"Absorbs Cold Damage","Absorbs Cold Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[235,"item_absorb_fire_perlevel",0,28,"Absorbs Fire Damage","Absorbs Fire Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[236,"item_absorb_ltng_perlevel",0,30,"Absorbs Lightning Damage","Absorbs Lightning Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[237,"item_absorb_pois_perlevel",0,0,"","","",0,0,0,0,0,"",2,3,""],[238,"item_thorns_perlevel",0,12,"Attacker Takes Damage of","Attacker Takes Damage of","(Based on Character Level)",9,2,0,0,0,"",2,3,""],[239,"item_find_gold_perlevel",0,9,"Extra Gold from Monsters","Extra Gold from Monsters","(Based on Character Level)",7,1,0,0,0,"",2,3,""],[240,"item_find_magic_perlevel",0,7,"Better Chance of Getting Magic Items","Better Chance of Getting Magic Items","(Based on Character Level)",7,1,0,0,0,"",2,3,""],[241,"item_regenstamina_perlevel",0,47,"Heal Stamina Plus","Heal Stamina Plus","(Based on Character Level)",8,2,0,0,0,"",2,3,""],[242,"item_stamina_perlevel",0,50,"Maximum Stamina","Maximum Stamina","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[243,"item_damage_demon_perlevel",0,111,"Damage to Demons","Damage to Demons","(Based on Character Level)",8,1,0,0,0,"",2,3,""],[244,"item_damage_undead_perlevel",0,107,"Damage to Undead","Damage to Undead","(Based on Character Level)",8,1,0,0,0,"",2,3,""],[245,"item_tohit_demon_perlevel",0,109,"to Attack Rating against Demons","to Attack Rating against Demons","(Based on Character Level)",6,1,0,0,0,"",2,1,""],[246,"item_tohit_undead_perlevel",0,105,"to Attack Rating against Undead","to Attack Rating against Undead","(Based on Character Level)",6,1,0,0,0,"",2,1,""],[247,"item_crushingblow_perlevel",0,86,"Chance of Crushing Blow","Chance of Crushing Blow","(Based on Character Level)",7,1,0,0,0,"",2,3,""],[248,"item_openwounds_perlevel",0,82,"Chance of Open Wounds","Chance of Open Wounds","(Based on Character Level)",7,1,0,0,0,"",2,3,""],[249,"item_kick_damage_perlevel",0,120,"Kick Damage","Kick Damage","(Based on Character Level)",6,1,0,0,0,"",2,3,""],[250,"item_deadlystrike_perlevel",0,84,"Chance of Deadly Strike","Chance of Deadly Strike","(Based on Character Level)",7,1,0,0,0,"",2,3,""],[251,"item_find_gems_perlevel",0,0,"","","",0,0,0,0,0,"",0,0,""],[252,"item_replenish_durability",0,1,"Repairs %d durability per second","Repairs %d durability per second","",11,0,0,0,0,"",0,0,""],[253,"item_replenish_quantity",0,2,"Replenishes quantity","Replenishes quantity","",3,0,0,0,0,"",0,0,""],[254,"item_extra_stack",0,4,"Increased Stack Size","Increased Stack Size","",3,0,0,0,0,"",0,0,""],[255,"item_find_item",0,0,"","","",0,0,0,0,0,"",0,0,""],[256,"item_crit_multiplier",0,85,"Critical Strike Multiplier","Critical Strike Multiplier","",4,1,0,0,0,"",0,0,""],[257,"item_ds_multiplier",0,86,"Deadly Strike Multiplier","Deadly Strike Multiplier","",4,1,0,0,0,"",0,0,""],[258,"item_crit_chance",0,84,"Chance of Critical Strike","Chance of Critical Strike","",4,1,0,0,0,"",0,0,""],[259,"previous_hitpoints",8,0,"","","",0,0,0,0,0,"",0,0,""],[260,"item_thrust_damage",0,0,"","","",0,0,0,0,0,"",0,0,""],[261,"item_thrust_damage_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[262,"item_absorb_slash",0,0,"","","",0,0,0,0,0,"",0,0,""],[263,"item_absorb_crush",0,0,"","","",0,0,0,0,0,"",0,0,""],[264,"item_absorb_thrust",0,0,"","","",0,0,0,0,0,"",0,0,""],[265,"item_absorb_slash_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[266,"item_absorb_crush_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[267,"item_absorb_thrust_percent",0,0,"","","",0,0,0,0,0,"",0,0,""],[268,"item_crushingblow_efficiency",0,86,"Crushing Blow Efficiency","Crushing Blow Efficiency","",4,1,0,0,0,"",0,0,""],[269,"extra_cold_arrows",0,145,"Cold Arrow fires","Cold Arrow fires","additional arrows",9,2,0,0,0,"",0,0,""],[270,"item_shiny_appearance",0,255,"","","",30,0,0,0,0,"",0,0,""],[271,"joustreduction_leorics",0,150,"Joust Cooldown Reduced By 0.75 Seconds","Joust Cooldown Reduced By 0.75 Seconds","",3,0,0,0,0,"",0,0,""],[272,"map_glob_dropsocketed",0,206,"Monsters have +%d%% chance to drop socketed items\\nMap boss drops socketed uniques","Monsters have +%d%% chance to drop socketed items\\nMap boss drops socketed uniques","",19,0,0,0,0,"",0,0,""],[273,"map_glob_dropbonus",0,206,"Monsters have +%d%% chance to drop additional items","Monsters have +%d%% chance to drop additional items","",19,0,0,0,0,"",0,0,""],[274,"map_glob_dropethereal",0,206,"Monsters have +%d%% chance to drop ethereal items\\nMap boss drops ethereal uniques","Monsters have +%d%% chance to drop ethereal items\\nMap boss drops ethereal uniques","",19,0,0,0,0,"",0,0,""],[275,"map_glob_bossdropstreasure",0,207,"Map boss drops a treasure explosion","Map boss drops a treasure explosion","",19,0,0,0,0,"",0,0,""],[276,"treacherous",0,249,"ÿc;Treacherous","ÿc;Treacherous","",3,0,0,0,0,"",0,0,""],[277,"map_mon_att",0,115,"Monsters have","Monsters have","to Attack Rating",8,2,0,0,0,"",0,0,""],[278,"phasing",0,205,"Phasing","Phasing","",3,0,0,0,0,"",0,0,""],[279,"zon_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional ranged weapons",8,2,0,0,0,"",0,0,""],[280,"sin_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional melee weapons",8,2,0,0,0,"",0,0,""],[281,"barb_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional helmets and body armors",8,2,0,0,0,"",0,0,""],[282,"necro_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional accessories",8,2,0,0,0,"",0,0,""],[283,"paladin_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional shields",8,2,0,0,0,"",0,0,""],[284,"sorc_ear_drops",0,205,"Monsters have","Monsters have","chance to drop additional caster weapons",8,2,0,0,0,"",0,0,""],[285,"map_mon_dropclassitems",0,205,"Monsters have","Monsters have","chance to drop additional class-specific items",8,2,0,0,0,"",0,0,""],[286,"item_resist_ltng_bytime",0,180,"Lightning Resist","Lightning Resist","",18,2,0,0,0,"",6,0,""],[287,"item_resist_pois_bytime",0,180,"Poison Resist","Poison Resist","",18,2,0,0,0,"",6,0,""],[288,"item_absorb_cold_bytime",0,180,"Absorbs Cold Damage","Absorbs Cold Damage","",18,1,0,0,0,"",6,0,""],[289,"item_absorb_fire_bytime",0,180,"Absorbs Fire Damage","Absorbs Fire Damage","",18,1,0,0,0,"",6,0,""],[290,"item_absorb_ltng_bytime",0,180,"Absorbs Lightning Damage","Absorbs Lightning Damage","",18,1,0,0,0,"",6,0,""],[291,"item_absorb_pois_bytime",0,0,"","","",0,0,0,0,0,"",6,0,""],[292,"item_find_gold_bytime",0,180,"Extra Gold from Monsters","Extra Gold from Monsters","",18,2,0,0,0,"",6,0,""],[293,"item_find_magic_bytime",0,180,"Better Chance of Getting Magic Items","Better Chance of Getting Magic Items","",18,1,0,0,0,"",6,0,""],[294,"item_regenstamina_bytime",0,180,"Heal Stamina Plus","Heal Stamina Plus","",18,2,0,0,0,"",6,0,""],[295,"item_stamina_bytime",0,180,"Maximum Stamina","Maximum Stamina","",17,1,0,0,0,"",6,0,""],[296,"item_damage_demon_bytime",0,180,"Damage to Demons","Damage to Demons","",18,1,0,0,0,"",6,0,""],[297,"item_damage_undead_bytime",0,180,"Damage to Undead","Damage to Undead","",18,1,0,0,0,"",6,0,""],[298,"item_tohit_demon_bytime",0,180,"to Attack Rating against Demons","to Attack Rating against Demons","",17,1,0,0,0,"",6,0,""],[299,"item_tohit_undead_bytime",0,180,"to Attack Rating against Undead","to Attack Rating against Undead","",17,1,0,0,0,"",6,0,""],[300,"item_crushingblow_bytime",0,180,"Chance of Crushing Blow","Chance of Crushing Blow","",18,1,0,0,0,"",6,0,""],[301,"item_openwounds_bytime",0,180,"Chance of Open Wounds","Chance of Open Wounds","",18,1,0,0,0,"",6,0,""],[302,"item_kick_damage_bytime",0,180,"Kick Damage","Kick Damage","",17,1,0,0,0,"",6,0,""],[303,"item_deadlystrike_bytime",0,180,"Chance of Deadly Strike","Chance of Deadly Strike","",18,1,0,0,0,"",6,0,""],[304,"item_find_gems_bytime",0,0,"","","",0,0,0,0,0,"",0,0,""],[305,"item_pierce_cold",0,88,"to Enemy Cold Resistance","to Enemy Cold Resistance","",20,1,0,0,0,"",0,0,""],[306,"item_pierce_fire",0,88,"to Enemy Fire Resistance","to Enemy Fire Resistance","",20,1,0,0,0,"",0,0,""],[307,"item_pierce_ltng",0,88,"to Enemy Lightning Resistance","to Enemy Lightning Resistance","",20,1,0,0,0,"",0,0,""],[308,"item_pierce_pois",0,88,"to Enemy Poison Resistance","to Enemy Poison Resistance","",20,1,0,0,0,"",0,0,""],[309,"item_damage_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[310,"item_damage_percent_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[311,"item_tohit_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[312,"item_tohit_percent_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[313,"item_ac_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[314,"item_ac_percent_vs_monster",0,0,"","","",0,0,0,0,0,"",0,0,""],[315,"firelength",0,0,"","","",0,0,0,0,0,"",0,0,""],[316,"burningmin",0,0,"","","",0,0,0,0,0,"",0,0,""],[317,"burningmax",0,0,"","","",0,0,0,0,0,"",0,0,""],[318,"progressive_damage",0,0,"","","",0,0,0,0,0,"",0,0,""],[319,"progressive_steal",0,0,"","","",0,0,0,0,0,"",0,0,""],[320,"progressive_other",0,0,"","","",0,0,0,0,0,"",0,0,""],[321,"progressive_fire",0,0,"","","",0,0,0,0,0,"",0,0,""],[322,"progressive_cold",0,0,"","","",0,0,0,0,0,"",0,0,""],[323,"progressive_lightning",0,0,"","","",0,0,0,0,0,"",0,0,""],[324,"item_extra_charges",0,0,"","","",0,0,0,0,0,"",0,0,""],[325,"progressive_tohit",0,0,"","","",0,0,0,0,0,"",0,0,""],[326,"poison_count",0,0,"","","",0,0,0,0,0,"",0,0,""],[327,"damage_framerate",0,0,"","","",0,0,0,0,0,"",0,0,""],[328,"pierce_idx",0,0,"","","",0,0,0,0,0,"",0,0,""],[329,"passive_fire_mastery",0,88,"to Fire Skill Damage","to Fire Skill Damage","",4,1,0,0,0,"",0,0,""],[330,"passive_ltng_mastery",0,88,"to Lightning Skill Damage","to Lightning Skill Damage","",4,1,0,0,0,"",0,0,""],[331,"passive_cold_mastery",0,88,"to Cold Skill Damage","to Cold Skill Damage","",4,1,0,0,0,"",0,0,""],[332,"passive_pois_mastery",0,88,"to Poison Skill Damage","to Poison Skill Damage","",4,1,0,0,0,"",0,0,""],[333,"passive_fire_pierce",0,88,"to Enemy Fire Resistance","to Enemy Fire Resistance","",20,1,0,0,0,"",0,0,""],[334,"passive_ltng_pierce",0,88,"to Enemy Lightning Resistance","to Enemy Lightning Resistance","",20,1,0,0,0,"",0,0,""],[335,"passive_cold_pierce",0,88,"to Enemy Cold Resistance","to Enemy Cold Resistance","",20,1,0,0,0,"",0,0,""],[336,"passive_pois_pierce",0,88,"to Enemy Poison Resistance","to Enemy Poison Resistance","",20,1,0,0,0,"",0,0,""],[337,"passive_critical_strike",0,0,"","","",0,0,0,0,0,"",0,0,""],[338,"passive_dodge",0,0,"","","",0,0,0,0,0,"",0,0,""],[339,"passive_avoid",0,0,"","","",0,0,0,0,0,"",0,0,""],[340,"passive_evade",0,0,"","","",0,0,0,0,0,"",0,0,""],[341,"passive_warmth",0,0,"","","",0,0,0,0,0,"",0,0,""],[342,"passive_mastery_melee_th",0,0,"","","",0,0,0,0,0,"",0,0,""],[343,"passive_mastery_melee_dmg",0,0,"","","",0,0,0,0,0,"",0,0,""],[344,"passive_mastery_melee_crit",0,0,"","","",0,0,0,0,0,"",0,0,""],[345,"passive_mastery_throw_th",0,0,"","","",0,0,0,0,0,"",0,0,""],[346,"passive_mastery_throw_dmg",0,0,"","","",0,0,0,0,0,"",0,0,""],[347,"passive_mastery_throw_crit",0,0,"","","",0,0,0,0,0,"",0,0,""],[348,"passive_weaponblock",0,0,"","","",0,0,0,0,0,"",0,0,""],[349,"passive_summon_resist",0,0,"","","",0,0,0,0,0,"",0,0,""],[350,"modifierlist_skill",0,0,"","","",0,0,0,0,0,"",0,0,""],[351,"modifierlist_level",0,0,"","","",0,0,0,0,0,"",0,0,""],[352,"last_sent_hp_pct",0,0,"","","",0,0,0,0,0,"",0,0,""],[353,"source_unit_type",0,0,"","","",0,0,0,0,0,"",0,0,""],[354,"source_unit_id",0,0,"","","",0,0,0,0,0,"",0,0,""],[355,"shortparam1",0,0,"","","",0,0,0,0,0,"",0,0,""],[356,"questitemdifficulty",0,0,"","","",0,0,0,0,0,"",0,0,""],[357,"passive_mag_mastery",0,88,"To Magic Skill Damage","To Magic Skill Damage","",4,1,0,0,0,"",0,0,""],[358,"passive_mag_pierce",0,0,"","","",0,0,0,0,0,"",0,0,""],[359,"item_splashonhit",0,245,"Melee Attacks Deal Splash Damage","Melee Attacks Deal Splash Damage","",15,0,0,0,0,"",0,0,""],[360,"corrupted",0,246,"ÿc1Corrupted","ÿc1Corrupted","",3,0,0,0,0,"",0,0,""],[361,"corruptor",0,245,"Corrupt","Corrupt","",0,0,0,0,0,"",0,0,""],[362,"item_elemskill_cold",0,157,"to Cold Skills","to Cold Skills","",1,1,0,0,0,"",0,0,""],[363,"item_elemskill_fire",0,157,"to Fire Skills","to Fire Skills","",1,1,0,0,0,"",0,0,""],[364,"item_elemskill_lightning",0,157,"to Lightning Skills","to Lightning Skills","",1,1,0,0,0,"",0,0,""],[365,"item_elemskill_poison",0,157,"to Poison Skills","to Poison Skills","",1,1,0,0,0,"",0,0,""],[366,"item_elemskill_magic",0,157,"to Magic Skills","to Magic Skills","",1,1,0,0,0,"",0,0,""],[367,"skill_cold_enchant",0,0,"","","",0,0,0,0,0,"",0,0,""],[368,"max_curses",0,159,"You May Apply An Additional Curse","You May Apply An Additional Curse","",3,0,0,0,0,"",0,0,""],[369,"map_defense",0,244,"Corrupt","Corrupt","",2,1,0,0,0,"",0,0,""],[370,"map_play_magicbonus",0,210,"ÿc0Magic Find:ÿc3","ÿc0Magic Find:ÿc3","",4,2,6,4,2,"ÿc0Magic and Gold Find:ÿc3",0,0,""],[371,"map_play_goldbonus",0,210,"ÿc0Gold Find:ÿc3","ÿc0Gold Find:ÿc3","",4,2,6,4,2,"ÿc0Magic and Gold Find:ÿc3",0,0,""],[372,"map_glob_density",0,211,"ÿc0Monster Density:ÿc3","ÿc0Monster Density:ÿc3","",4,2,0,0,0,"",0,0,""],[373,"map_play_addexperience",0,213,"ÿc0Experience:ÿc3","ÿc0Experience:ÿc3","",4,2,0,0,0,"",0,0,""],[374,"map_glob_arealevel",0,209,"to Area Level","to Area Level","",1,1,0,0,0,"",0,0,""],[375,"map_glob_monsterrarity",0,212,"ÿc0Monster Rarity:ÿc3","ÿc0Monster Rarity:ÿc3","",4,2,0,0,0,"",0,0,""],[376,"map_mon_firemindam",0,102,"Monsters have","Monsters have","to Minimum Fire Damage",6,2,0,0,0,"",0,0,""],[377,"map_mon_firemaxdam",0,101,"Monsters have","Monsters have","to Maximum Fire Damage",6,2,0,0,0,"",0,0,""],[378,"map_mon_lightmindam",0,99,"Monsters have","Monsters have","to Minimum Lightning Damage",6,2,0,0,0,"",0,0,""],[379,"map_mon_lightmaxdam",0,98,"Monsters have","Monsters have","to Maximum Lightning Damage",6,2,0,0,0,"",0,0,""],[380,"map_mon_magicmindam",0,104,"Monsters have","Monsters have","+%d magic damage",6,2,0,0,0,"",0,0,""],[381,"map_mon_magicmaxdam",0,103,"Monsters have","Monsters have","+%d magic damage",6,2,0,0,0,"",0,0,""],[382,"map_mon_coldmindam",0,96,"Monsters have","Monsters have","to Minimum Cold Damage",6,2,0,0,0,"",0,0,""],[383,"map_mon_coldmaxdam",0,95,"Monsters have","Monsters have","to Maximum Cold Damage",6,2,0,0,0,"",0,0,""],[384,"map_mon_coldlength",0,0,"","","",0,0,0,0,0,"",0,0,""],[385,"map_mon_poisonmindam",0,92,"Monsters have","Monsters have","to Minimum Poison Damage",6,2,0,0,0,"",0,0,""],[386,"map_mon_poisonmaxdam",0,91,"Monsters have","Monsters have","to Maximum Poison Damage",6,2,0,0,0,"",0,0,""],[387,"map_mon_poisonlength",0,0,"","","",0,0,0,0,0,"",0,0,""],[388,"map_mon_passive_fire_mastery",0,88,"Monsters have","Monsters have","to Fire Skill Damage",8,2,0,0,0,"",0,0,""],[389,"map_mon_passive_ltng_mastery",0,88,"Monsters have","Monsters have","to Lightning Skill Damage",8,2,0,0,0,"",0,0,""],[390,"map_mon_passive_cold_mastery",0,88,"Monsters have","Monsters have","to Cold Skill Damage",8,2,0,0,0,"",0,0,""],[391,"map_mon_passive_pois_mastery",0,88,"Monsters have","Monsters have","to Poison Skill Damage",8,2,0,0,0,"",0,0,""],[392,"map_mon_fasterattackrate",0,145,"Monsters have","Monsters have","Increased Attack Speed",8,2,4,8,2,"Monsters have",0,0,"Increased Cast and Attack Speed"],[393,"map_mon_fastercastrate",0,142,"Monsters have","Monsters have","Faster Cast Rate",8,2,4,8,2,"Monsters have",0,0,"Increased Cast and Attack Speed"],[394,"map_mon_tohit",0,115,"Monsters have","Monsters have","to Attack Rating",8,2,5,8,2,"Monsters have",0,0,"Attack Rating and Chance to Pierce"],[395,"map_mon_ac%",0,114,"Monsters have","Monsters have","Enhanced Defense",8,2,0,0,0,"",13,0,""],[396,"map_mon_absorbcold_percent",0,25,"Monsters have","Monsters have","Cold Absorb",7,2,0,0,0,"",0,0,""],[397,"map_mon_absorbmagic_percent",0,26,"Monsters have","Monsters have","Magic Absorb",7,2,0,0,0,"",0,0,""],[398,"map_mon_absorblight_percent",0,24,"Monsters have","Monsters have","Lightning Absorb",7,2,0,0,0,"",0,0,""],[399,"map_mon_absorbfire_percent",0,23,"Monsters have","Monsters have","Fire Absorb",7,2,0,0,0,"",0,0,""],[400,"map_mon_normal_damage_reduction",0,22,"Monsters take","Monsters take","Reduced Physical Damage",9,2,0,0,0,"",0,0,""],[401,"map_mon_velocitypercent",0,155,"Monsters have","Monsters have","increased Velocity",7,2,0,0,0,"",0,0,""],[402,"map_mon_hpregen",0,56,"Monsters have","Monsters have","Replenish Life",6,2,0,0,0,"",0,0,""],[403,"map_mon_lifedrainmindam",0,88,"Monsters have","Monsters have","Life stolen per hit",7,2,0,0,0,"",0,0,""],[404,"map_mon_fastergethitrate",0,139,"Monsters have","Monsters have","Faster Hit Recovery",8,2,0,0,0,"",0,0,""],[405,"map_mon_maxhp_percent",0,58,"Monsters have","Monsters have","Increased Maximum Life",7,2,0,0,0,"",11,0,""],[406,"map_mon_pierce",0,132,"Monsters have","Monsters have","Chance to Pierce",8,2,5,8,2,"Monsters have",0,0,"Attack Rating and Chance to Pierce"],[407,"map_mon_openwounds",0,83,"Monsters have","Monsters have","Chance of Open Wounds",7,2,0,0,0,"",0,0,""],[408,"map_mon_crushingblow",0,87,"Monsters have","Monsters have","Chance of Crushing Blow",7,2,0,0,0,"",0,0,""],[409,"map_mon_curse_resistance",0,55,"Monsters have","Monsters have","Curse Duration Reduction",7,2,0,0,0,"",0,0,""],[410,"map_play_ac%",0,198,"Players have","Players have","Enhanced Defense",7,2,0,0,0,"",13,0,""],[411,"map_play_fastergethitrate",0,199,"Players have","Players have","Faster Hit Recovery",8,2,0,0,0,"",0,0,""],[412,"map_play_toblock",0,199,"Players have","Players have","Chance to Block",7,2,0,0,0,"",0,0,""],[413,"map_play_hpregen",0,204,"Players have","Players have","Drain Life",6,2,0,0,0,"",0,0,""],[414,"map_mon_passive_fire_pierce",0,200,"Monsters ignore","Monsters have","of Enemy Fire Resistance",7,2,0,0,0,"",0,0,""],[415,"map_mon_passive_ltng_pierce",0,200,"Monsters ignore","Monsters have","of Enemy Lightning Resistance",7,2,0,0,0,"",0,0,""],[416,"map_mon_passive_cold_pierce",0,200,"Monsters ignore","Monsters have","of Enemy Cold Resistance",7,2,0,0,0,"",0,0,""],[417,"map_mon_passive_pois_pierce",0,200,"Monsters ignore","Monsters have","of Enemy Poison Resistance",7,2,0,0,0,"",0,0,""],[418,"map_play_maxfireresist",0,204,"Players have","Players have","to Maximum Fire Resist",7,2,8,7,2,"Players have",0,0,"to All Maximum Resistances"],[419,"map_play_maxlightresist",0,203,"Players have","Players have","to Maximum Lightning Resist",7,2,8,7,2,"Players have",0,0,"to All Maximum Resistances"],[420,"map_play_maxcoldresist",0,202,"Players have","Players have","to Maximum Cold Resist",7,2,8,7,2,"Players have",0,0,"to All Maximum Resistances"],[421,"map_play_maxpoisonresist",0,201,"Players have","Players have","to Maximum Poison Resist",7,2,8,7,2,"Players have",0,0,"to All Maximum Resistances"],[422,"item_replenish_charges",0,1,"Replenish 1 Charge in 3 Seconds","Replenish 1 Charge in 3 Seconds","Charges per 100 seconds (do math)",3,0,0,0,0,"",0,0,""],[423,"item_leap_speed",0,120,"to Leap and Leap Attack Movement Speed","to Leap and Leap Attack Movement Speed","",4,1,0,0,0,"",0,0,""],[424,"item_healafterhit",0,16,"Life after each Hit","Life after each Hit","",1,1,0,0,0,"",0,0,""],[425,"passive_phys_pierce",0,158,"to Enemy Physical Resistance","to Enemy Physical Resistance","",20,1,0,0,0,"",0,0,""],[426,"map_mon_ed%",0,115,"Monsters have","Monsters have","Enhanced Physical Damage",8,2,0,0,0,"",0,0,""],[427,"map_mon_splash",0,160,"Monster's","Monster's","Melee Attacks Deal Splash Damage",9,0,0,0,0,"",0,0,""],[428,"map_play_fireresist",0,204,"Players have","Players have","Fire Resist",7,2,3,7,2,"Players have",0,0,"to All Resistances"],[429,"map_play_lightresist",0,203,"Players have","Players have","Lightning Resist",7,2,3,7,2,"Players have",0,0,"to All Resistances"],[430,"map_play_coldresist",0,202,"Players have","Players have","Cold Resist",7,2,3,7,2,"Players have",0,0,"to All Resistances"],[431,"map_play_poisonresist",0,201,"Players have","Players have","Poison Resist",7,2,3,7,2,"Players have",0,0,"to All Resistances"],[432,"map_mon_phys_as_extra_ltng",0,200,"Monsters have","Monsters have","of Physical Damage as Extra Lightning Damage",8,2,0,0,0,"",0,0,""],[433,"map_mon_phys_as_extra_cold",0,200,"Monsters have","Monsters have","of Physical Damage as Extra Cold Damage",8,2,0,0,0,"",0,0,""],[434,"map_mon_phys_as_extra_fire",0,200,"Monsters have","Monsters have","of Physical Damage as Extra Fire Damage",8,2,0,0,0,"",0,0,""],[435,"map_mon_phys_as_extra_pois",0,200,"Monsters have","Monsters have","of Physical Damage as Extra Poison Damage over 5 Seconds",8,2,0,0,0,"",0,0,""],[436,"map_mon_phys_as_extra_mag",0,200,"Monsters have","Monsters have","of Physical Damage as Extra Magic Damage",8,2,0,0,0,"",0,0,""],[437,"map_glob_add_mon_doll",0,160,"Map contains Stygian Dolls","Map contains Stygian Dolls","",3,0,0,0,0,"",0,0,""],[438,"map_glob_add_mon_succ",0,160,"Map contains Succubus Witches","Map contains Succubus Witches","",3,0,0,0,0,"",0,0,""],[439,"map_glob_add_mon_vamp",0,160,"Map contains Vampire Lords","Map contains Vampire Lords","",3,0,0,0,0,"",0,0,""],[440,"map_glob_add_mon_cow",0,160,"Map contains Hell Bovines","Map contains Hell Bovines","",3,0,0,0,0,"",0,0,""],[441,"map_glob_add_mon_horde",0,160,"Map contains Reanimated Horde","Map contains Reanimated Horde","",3,0,0,0,0,"",0,0,""],[442,"map_glob_add_mon_ghost",0,160,"Map contains Ghosts","Map contains Ghosts","",3,0,0,0,0,"",0,0,""],[443,"extra_bonespears",0,120,"Bonespear Now Fires","Bonespear Now Fires","Additional Spears",9,2,0,0,0,"",0,0,""],[444,"extra_revives",0,151,"to Maximum Revives","to Maximum Revives","",1,1,0,0,0,"",0,0,""],[445,"immune_stat",0,88,"to Fire Skill Damage","to Fire Skill Damage","",4,1,0,0,0,"",0,0,""],[446,"mon_cooldown1",0,88,"to Fire Skill Damage","to Fire Skill Damage","",4,1,0,0,0,"",0,0,""],[447,"mon_cooldown2",0,88,"to Fire Skill Damage","to Fire Skill Damage","",4,1,0,0,0,"",0,0,""],[448,"mon_cooldown3",0,88,"to Fire Skill Damage","to Fire Skill Damage","",4,1,0,0,0,"",0,0,""],[449,"map_mon_deadlystrike",0,85,"Monsters have","Monsters have","Chance of Deadly Strike",7,2,0,0,0,"",0,0,""],[450,"map_mon_cannotbefrozen",0,20,"Monsters have","Monsters have","Cannot Be Frozen",9,0,0,0,0,"",0,0,""],[451,"map_play_fasterattackrate",0,145,"Players have","Players have","Increased Attack Speed",7,2,7,7,2,"Players have",0,0,"Attack and Cast Speed"],[452,"map_play_fastercastrate",0,142,"Players have","Players have","Faster Cast Rate",7,2,7,7,2,"Players have",0,0,"Attack and Cast Speed"],[453,"map_mon_skillondeath",0,160,"%d%% Chance to cast level %d %s when you Die","%d%% Chance to cast level %d %s when you Die","",15,0,0,0,0,"",0,0,""],[454,"map_play_maxhp_percent",0,58,"Players have","Players have","Increase Maximum Life",7,2,0,0,0,"",11,0,""],[455,"map_play_maxmana_percent",0,54,"Players have","Players have","Increase Maximum Mana",7,2,0,0,0,"",11,0,""],[456,"map_play_damageresist",0,60,"Players have","Players have","Physical Damage Reduction",7,2,0,0,0,"",0,0,""],[457,"map_play_velocitypercent",0,0,"Players have","Players have","to Velocity",7,2,0,0,0,"",0,0,""],[458,"heroic",0,249,"ÿc:Heroic","ÿc:Heroic","",3,0,0,0,0,"",0,0,""],[459,"extra_spirits",0,149,"to Maximum Spirits","to Maximum Spirits","",1,1,0,0,0,"",0,0,""],[460,"gustreduction",0,150,"Gust Cooldown Reduced By 2 Seconds","Gust Cooldown Reduced By 2 Seconds","",3,0,0,0,0,"",0,0,""],[461,"extra_skele_war",0,149,"to Maximum Skeleton Warriors","to Maximum Skeleton Warriors","",1,1,0,0,0,"",0,0,""],[462,"extra_skele_mage",0,149,"to Maximum Skeleton Mages","to Maximum Skeleton Mages","",1,1,0,0,0,"",0,0,""],[463,"extra_hydra",0,149,"to Maximum Hydras","to Maximum Hydras","",1,1,0,0,0,"",0,0,""],[464,"extra_valk",0,149,"to Maximum Valkyries","to Maximum Valkyries","",1,1,0,0,0,"",0,0,""],[465,"joustreduction",0,150,"Joust Cooldown Reduced By 0.5 Seconds","Joust Cooldown Reduced By 0.5 Seconds","",3,0,0,0,0,"",0,0,""],[466,"grims_extra_skele_mage",0,149,"to Maximum Skeleton Mages","to Maximum Skeleton Mages","",1,1,0,0,0,"",0,0,""],[467,"map_play_lightradius",0,196,"Players have","Players have","reduced light radius",9,2,0,0,0,"",0,0,""],[468,"blood_warp_life_reduction",0,150,"Bloodwarp Costs 2% Less Health","Bloodwarp Costs 2% Less Health","",3,0,0,0,0,"",0,0,""],[469,"pierce_count",0,0,"","","",0,0,0,0,0,"",0,0,""],[470,"map_glob_add_mon_souls",0,160,"Map contains Burning Souls","Map contains Burning Souls","",3,0,0,0,0,"",0,0,""],[471,"map_glob_add_mon_fetish",0,160,"Map contains Fetishes","Map contains Fetishes","",3,0,0,0,0,"",0,0,""],[472,"dclone_clout",0,255,"Top Three Diablo Clone Killer (Class Specific)","Top Three Diablo Clone Killer (Class Specific)","",3,0,0,0,0,"",0,0,""],[473,"maxlevel_clout",0,255,"Top Three To Reach Level 99 (Class Specific)","Top Three To Reach Level 99 (Class Specific)","",3,0,0,0,0,"",0,0,""],[474,"dev_clout",0,255,"Untold Power Is Contained Within","Untold Power Is Contained Within","",3,0,0,0,0,"",0,0,""],[475,"extra_skele_archer",0,149,"to Maximum Skeleton Archers","to Maximum Skeleton Archers","",1,1,0,0,0,"",0,0,""],[476,"extra_golem",0,149,"to Maximum Golems","to Maximum Golems","",1,1,0,0,0,"",0,0,""],[477,"transform_dye",0,0,"","","",0,0,0,0,0,"",0,0,""],[478,"inc_splash_radius",0,159,"Melee Splash Radius Increased by 20%","Melee Splash Radius Increased by 20%","",3,0,0,0,0,"",0,0,""],[479,"item_numsockets_textonly",0,1,"Socketed [1]","Socketed [1]","",3,0,0,0,0,"",0,0,""],[480,"rathma_clout",0,255,"Top Three Rathma Killer (Class Specific)","Top Three Rathma Killer (Class Specific)","",3,0,0,0,0,"",0,0,""],[481,"extra_holybolts",0,0,"","","",0,0,0,0,0,"",0,0,""],[482,"pvp_cd",0,0,"","","",0,0,0,0,0,"",0,0,""],[483,"dragonflightreduction",0,159,"Dragon Flight Cooldown Reduced By 0.5 Seconds","Dragon Flight Cooldown Reduced By 0.5 Seconds","",3,0,0,0,0,"",0,0,""],[484,"item_dmgpercent_pereth",0,158,"Enhanced Damage","Enhanced Damage","(based on Equipped Ethereals)\\nGains +60% Enhanced Damage per equipped ethereal item",8,1,0,0,0,"",4,0,""],[485,"corpseexplosionradius",0,159,"Corpse Explosion Radius Increased by 2 Yards","Corpse Explosion Radius Increased by 2 Yards","",3,0,0,0,0,"",0,0,""],[486,"mirrored",0,250,"ÿc;Mirrored","ÿc;Mirrored","",3,0,0,0,0,"",0,0,""],[487,"item_dmgpercent_permissinghppercent",0,158,"Enhanced Damage","Enhanced Damage","(based on missing life)\\nGains +2% Enhanced Damage per missing life percentage",8,1,0,0,0,"",4,0,""],[488,"lifedrain_percentcap",0,159,"You cannot life steal when above","You cannot life steal when above","maximum life",7,2,0,0,0,"",0,0,""],[489,"inc_splash_radius_permissinghp",0,158,"Increased Splash Radius","Increased Splash Radius","(based on missing life)",8,1,0,0,0,"",0,0,""],[490,"eaglehorn_raven",0,160,"Your Ravens Deal","Your Ravens Deal","Cold Damage",6,2,0,0,0,"",0,0,""],[491,"pvp_disable",0,0,"","","",0,0,0,0,0,"",0,0,""],[492,"pvp_lld_cd",0,0,"","","",0,0,0,0,0,"",0,0,""],[493,"map_glob_skirmish_mode",0,248,"ÿc8Fortifiedÿc/","ÿc8Fortifiedÿc/","",3,0,0,0,0,"",0,0,""],[494,"map_mon_dropjewelry",0,205,"Monsters have","Monsters have","chance to drop additional jewelry and charms",8,2,0,0,0,"",0,0,""],[495,"map_mon_dropweapons",0,205,"Monsters have","Monsters have","chance to drop additional weapons",8,2,0,0,0,"",0,0,""],[496,"map_mon_droparmor",0,205,"Monsters have","Monsters have","chance to drop additional armor",8,2,0,0,0,"",0,0,""],[497,"map_mon_dropcrafting",0,205,"Monsters have","Monsters have","chance to drop additional crafting materials",8,2,0,0,0,"",0,0,""],[498,"map_glob_extra_boss",0,206,"Map contains an additional boss","Map contains an additional boss","",3,0,0,0,0,"",0,0,""],[499,"map_glob_add_mon_shriek",0,160,"Map contains Minions of Destruction","Map contains Minions of Destruction","",3,0,0,0,0,"",0,0,""],[500,"map_force_event",0,203,"Map contains a random event","Map contains a random event","",3,0,0,0,0,"",0,0,""],[501,"deep_wounds",0,82,"Open Wounds Damage Per Second","Open Wounds Damage Per Second","",1,1,0,0,0,"",0,0,""],[502,"map_mon_dropcharms",0,205,"Monsters have","Monsters have","chance to drop additional charms",8,2,0,0,0,"",0,0,""],[503,"map_glob_dropcorrupted",0,205,"Monsters have","Monsters have","chance to drop corrupted items",8,2,0,0,0,"",0,0,""],[504,"curse_effectiveness",0,38,"Curse Resistance","Curse Resistance","",4,2,0,0,0,"",0,0,""],[505,"map_glob_boss_dropfacet",0,208,"Map boss drops a Rainbow Facet","Map boss drops a Rainbow Facet","",3,0,0,0,0,"",0,0,""],[506,"map_mon_dropjewels",0,205,"Monsters have","Monsters have","chance to drop additional jewels",8,2,0,0,0,"",0,0,""],[507,"es_efficiency",0,0,"","","",0,0,0,0,0,"",0,0,""],[508,"map_glob_sundermonsters",0,208,"Monsters have sundered resistances","Monsters have sundered resistances","",3,0,0,0,0,"",0,0,""],[509,"extra_grizzly",0,149,"to Maximum Grizzlies","to Maximum Grizzlies","",1,1,0,0,0,"",0,0,""],[510,"no_wolves",0,148,"You May No Longer Summon Wolves","You May No Longer Summon Wolves","",3,0,0,0,0,"",0,0,""]],"skills":[[0,"Attack","",-1,1],[1,"Kick","",-1,1],[2,"Throw","",-1,1],[3,"Unsummon","",-1,1],[4,"Left Hand Throw","",-1,1],[5,"Left Hand Swing","",-1,1],[6,"Magic Arrow","ama",0,1],[7,"Fire Arrow","ama",0,6],[8,"Inner Sight","ama",1,1],[9,"Critical Strike","ama",1,1],[10,"Jab","ama",2,1],[11,"Cold Arrow","ama",0,6],[12,"Multiple Shot","ama",0,6],[13,"Dodge","ama",1,18],[14,"Power Strike","ama",2,6],[15,"Poison Javelin","ama",2,1],[16,"Exploding Arrow","ama",0,18],[17,"Slow Movement","ama",1,12],[18,"Avoid","ama",1,12],[19,"Javelin and Spear Mastery","ama",2,6],[20,"Lightning Bolt","ama",2,12],[21,"Ice Arrow","ama",0,12],[22,"Guided Arrow","ama",0,18],[23,"Penetrate","ama",1,24],[24,"Charged Strike","ama",2,18],[25,"Plague Javelin","ama",2,18],[26,"Strafe","ama",0,24],[27,"Immolation Arrow","ama",0,30],[28,"Decoy","ama",1,18],[29,"Evade","ama",1,6],[30,"Fend","ama",2,18],[31,"Freezing Arrow","ama",0,30],[32,"Valkyrie","ama",1,30],[33,"Pierce","ama",1,12],[34,"Lightning Strike","ama",2,30],[35,"Lightning Fury","ama",2,30],[36,"Fire Bolt","sor",8,1],[37,"Warmth","sor",8,1],[38,"Charged Bolt","sor",9,1],[39,"Ice Bolt","sor",10,1],[40,"Cold Enchant","sor",10,1],[41,"Inferno","sor",8,1],[42,"Static Field","sor",9,1],[43,"Telekinesis","sor",9,1],[44,"Frost Nova","sor",10,6],[45,"Ice Blast","sor",10,6],[46,"Blaze","sor",8,6],[47,"Fire Ball","sor",8,12],[48,"Nova","sor",9,12],[49,"Lightning","sor",9,12],[50,"Shiver Armor","sor",10,12],[51,"Fire Wall","sor",8,12],[52,"Enchant Fire","sor",8,18],[53,"Chain Lightning","sor",9,24],[54,"Teleport","sor",9,18],[55,"Glacial Spike","sor",10,18],[56,"Meteor","sor",8,24],[57,"Thunder Storm","sor",9,24],[58,"Energy Shield","sor",9,30],[59,"Blizzard","sor",10,24],[60,"Chilling Armor","sor",10,24],[61,"Fire Mastery","sor",8,30],[62,"Hydra","sor",8,30],[63,"Lightning Mastery","sor",9,30],[64,"Frozen Orb","sor",10,30],[65,"Cold Mastery","sor",10,30],[66,"Amplify Damage","nec",16,1],[67,"Teeth","nec",17,1],[68,"Bone Armor","nec",17,6],[69,"Skeleton Mastery","nec",18,1],[70,"Raise Skeleton Warrior","nec",18,1],[71,"Dim Vision","nec",16,6],[72,"Weaken","nec",16,18],[73,"Poison Strike","nec",17,1],[74,"Corpse Explosion","nec",17,6],[75,"Clay Golem","nec",18,6],[76,"Iron Maiden","nec",16,12],[77,"Terror","nec",16,12],[78,"Bone Wall","nec",17,12],[79,"Golem Mastery","nec",18,12],[80,"Raise Skeletal Mage","nec",18,12],[81,"Confuse","nec",16,18],[82,"Life Tap","nec",16,12],[83,"Desecrate","nec",17,12],[84,"Bone Spear","nec",17,18],[85,"Blood Golem","nec",18,18],[86,"Attract","nec",16,24],[87,"Decrepify","nec",16,24],[88,"Bone Prison","nec",17,24],[89,"Raise Skeleton Archer","nec",18,24],[90,"Iron Golem","nec",18,24],[91,"Lower Resist","nec",16,30],[92,"Poison Nova","nec",17,30],[93,"Bone Spirit","nec",17,30],[94,"Fire Golem","nec",18,30],[95,"Revive","nec",18,30],[96,"Sacrifice","pal",24,6],[97,"Smite","pal",24,1],[98,"Might","pal",25,1],[99,"Prayer","pal",26,1],[100,"Resist Fire","pal",26,1],[101,"Holy Bolt","pal",24,1],[102,"Holy Fire","pal",25,6],[103,"Thorns","pal",25,6],[104,"Defiance","pal",26,6],[105,"Resist Cold","pal",26,1],[106,"Zeal","pal",24,1],[107,"Charge","pal",24,12],[108,"Blessed Aim","pal",25,12],[109,"Cleansing","pal",26,12],[110,"Resist Lightning","pal",26,1],[111,"Vengeance","pal",24,18],[112,"Blessed Hammer","pal",24,18],[113,"Concentration","pal",25,18],[114,"Holy Freeze","pal",25,18],[115,"Vigor","pal",26,18],[116,"Holy Sword","pal",24,24],[117,"Holy Shield","pal",24,18],[118,"Holy Shock","pal",25,24],[119,"Sanctuary","pal",25,24],[120,"Meditation","pal",26,24],[121,"Fist of the Heavens","pal",24,24],[122,"Fanaticism","pal",25,30],[123,"Conviction","pal",25,30],[124,"Redemption","pal",26,30],[125,"Salvation","pal",26,30],[126,"Bash","bar",32,1],[127,"Sword Mastery","bar",33,1],[128,"One Handed Weapon Mastery","bar",33,1],[129,"Mace Mastery","bar",33,1],[130,"Howl","bar",34,1],[131,"Find Potion","bar",34,1],[132,"Leap","bar",32,12],[133,"Double Swing","bar",32,1],[134,"Two Handed Weapon Mastery","bar",33,6],[135,"Throwing Mastery","bar",33,1],[136,"Spear Mastery","bar",33,6],[137,"Taunt","bar",34,18],[138,"Shout","bar",34,6],[139,"Stun","bar",32,6],[140,"Double Throw","bar",32,12],[141,"Combat Reflexes","bar",33,12],[142,"Find Item","bar",34,12],[143,"Leap Attack","bar",32,24],[144,"Concentrate","bar",32,12],[145,"Iron Skin","bar",33,18],[146,"Battle Cry","bar",34,30],[147,"Frenzy","bar",32,6],[148,"Increased Speed","bar",33,24],[149,"Battle Orders","bar",34,24],[150,"Grim Ward","bar",34,24],[151,"Whirlwind","bar",32,30],[152,"Berserk","bar",32,24],[153,"Natural Resistance","bar",33,30],[154,"War Cry","bar",34,6],[155,"Battle Command","bar",34,30],[156,"Fire Hit","",-1,1],[157,"UnHolyBolt","",-1,1],[158,"SkeletonRaise","",-1,1],[159,"MaggotEgg","",-1,1],[160,"ShamanFire","",-1,1],[161,"MagottUp","",-1,1],[162,"MagottDown","",-1,1],[163,"MagottLay","",-1,1],[164,"AndrialSpray","",-1,1],[165,"Jump","",-1,1],[166,"Swarm Move","",-1,1],[167,"Nest","",-1,1],[168,"Quick Strike","",-1,1],[169,"VampireFireball","",-1,1],[170,"VampireFirewall","",-1,1],[171,"Meteor","",-1,1],[172,"GargoyleTrap","",-1,1],[173,"SpiderLay","",-1,1],[174,"VampireHeal","",-1,1],[175,"VampireRaise","",-1,1],[176,"Submerge","",-1,1],[177,"FetishAura","",-1,1],[178,"FetishInferno","",-1,1],[179,"ZakarumHeal","",-1,1],[180,"Emerge","",-1,1],[181,"Resurrect","",-1,1],[182,"Bestow","",-1,1],[183,"MissileSkill1","",-1,1],[184,"MonTeleport","",-1,1],[185,"PrimeLightning","",-1,1],[186,"PrimeBolt","",-1,1],[187,"PrimeBlaze","",-1,1],[188,"PrimeFirewall","",-1,1],[189,"PrimeSpike","",-1,1],[190,"PrimeIceNova","",-1,1],[191,"PrimePoisonball","",-1,1],[192,"PrimePoisonNova","",-1,1],[193,"DiabLight","",-1,1],[194,"DiabCold","",-1,1],[195,"DiabFire","",-1,1],[196,"FingerMageSpider","",-1,1],[197,"DiabWall","",-1,1],[198,"DiabRun","",-1,1],[199,"DiabPrison","",-1,1],[200,"PoisonBallTrap","",-1,1],[201,"AndyPoisonBolt","",-1,1],[202,"HireableMissile","",-1,1],[203,"DesertTurret","",-1,1],[204,"ArcaneTower","",-1,1],[205,"MonBlizzard","",-1,1],[206,"Mosquito","",-1,1],[207,"CursedBallTrapRight","",-1,1],[208,"CursedBallTrapLeft","",-1,1],[209,"MonFrozenArmor","",-1,1],[210,"MonBoneArmor","",-1,1],[211,"MonBoneSpirit","",-1,1],[212,"MonCurseCast","",-1,1],[213,"HellMeteor","",-1,1],[214,"RegurgitatorEat","",-1,1],[215,"MonFrenzy","",-1,1],[216,"QueenDeath","",-1,1],[217,"Scroll of Identify","",-1,1],[218,"Tome of Identify","",-1,1],[219,"Scroll of Townportal","",-1,1],[220,"Tome of Townportal","",-1,1],[221,"Summon Ravens","dru",40,1],[222,"Poison Creeper","dru",40,1],[223,"Werewolf","dru",41,1],[224,"Lycanthropy","dru",41,1],[225,"Firestorm","dru",42,1],[226,"Oak Sage","dru",40,30],[227,"Summon Spirit Wolf","dru",40,12],[228,"Werebear","dru",41,1],[229,"Molten Boulder","dru",42,6],[230,"Arctic Blast","dru",42,1],[231,"Carrion Vine","dru",40,12],[232,"Feral Rage","dru",41,6],[233,"Maul","dru",41,6],[234,"Fissure","dru",42,12],[235,"Cyclone Armor","dru",42,6],[236,"Heart of Wolverine","dru",40,6],[237,"Summon Dire Wolf","dru",40,24],[238,"Rabies","dru",41,18],[239,"Fire Claws","dru",41,24],[240,"Twister","dru",42,12],[241,"Solar Creeper","dru",40,24],[242,"Hunger","dru",41,12],[243,"Shock Wave","dru",41,18],[244,"Volcano","dru",42,24],[245,"Tornado","dru",42,24],[246,"Spirit of Barbs","dru",40,18],[247,"Summon Grizzly","dru",40,30],[248,"Fury","dru",41,30],[249,"Armageddon","dru",42,30],[250,"Hurricane","dru",42,30],[251,"Fire Blast","ass",48,1],[252,"Claw and Dagger Mastery","ass",49,1],[253,"Psychic Hammer","ass",49,1],[254,"Tiger Strike","ass",50,1],[255,"Dragon Talon","ass",50,1],[256,"Shock Web","ass",48,6],[257,"Blade Sentinel","ass",48,6],[258,"Burst of Speed","ass",49,6],[259,"Fists of Fire","ass",50,6],[260,"Dragon Claw","ass",50,6],[261,"Charged Bolt Sentry","ass",48,12],[262,"Wake of Fire","ass",48,12],[263,"Weapon Block","ass",49,12],[264,"Cloak of Shadows","ass",49,12],[265,"Cobra Strike","ass",50,12],[266,"Blade Fury","ass",48,18],[267,"Fade","ass",49,18],[268,"Shadow Warrior","ass",49,18],[269,"Claws of Thunder","ass",50,18],[270,"Dragon Tail","ass",50,18],[271,"Chain Lightning Sentry","ass",48,30],[272,"Wake of Inferno","ass",48,24],[273,"Mind Blast","ass",49,18],[274,"Blades of Ice","ass",50,24],[275,"Dragon Flight","ass",50,24],[276,"Death Sentry","ass",48,30],[277,"Blade Shield","ass",48,24],[278,"Venom","ass",49,30],[279,"Shadow Master","ass",49,30],[280,"Phoenix Strike","ass",50,30],[281,"Wake Of Destruction Sentry","",-1,1],[282,"Imp Inferno","",-1,1],[283,"Imp Fireball","",-1,1],[284,"Baal Taunt","",-1,1],[285,"Baal Corpse Explode","",-1,1],[286,"Baal Monster Spawn","",-1,1],[287,"Catapult Charged Ball","",-1,1],[288,"Catapult Spike Ball","",-1,1],[289,"Suck Blood","",-1,1],[290,"Cry Help","",-1,1],[291,"Healing Vortex","",-1,1],[292,"Teleport 2","",-1,1],[293,"Self-resurrect","",-1,1],[294,"Vine Attack","",-1,1],[295,"Overseer Whip","",-1,1],[296,"Barbs Aura","",-1,1],[297,"Wolverine Aura","",-1,1],[298,"Oak Sage Aura","",-1,1],[299,"Imp Fire Missile","",-1,1],[300,"Impregnate","",-1,1],[301,"Siege Beast Stomp","",-1,1],[302,"MinionSpawner","",-1,1],[303,"CatapultBlizzard","",-1,1],[304,"CatapultPlague","",-1,1],[305,"CatapultMeteor","",-1,1],[306,"BoltSentry","",-1,1],[307,"CorpseCycler","",-1,1],[308,"DeathMaul","",-1,1],[309,"Defense Curse","",-1,1],[310,"Blood Mana","",-1,1],[311,"mon inferno sentry","",-1,1],[312,"mon death sentry","",-1,1],[313,"Sentry Chain Lightning","",-1,1],[314,"fenris rage","",-1,1],[315,"Baal Tentacle","",-1,1],[316,"Baal Nova","",-1,1],[317,"Baal Inferno","",-1,1],[318,"Baal Cold Missiles","",-1,1],[319,"MegademonInferno","",-1,1],[320,"EvilHutSpawner","",-1,1],[321,"CountessFirewall","",-1,1],[322,"ImpBolt","",-1,1],[323,"Horror Arctic Blast","",-1,1],[324,"death sentry ltng","",-1,1],[325,"VineCycler","",-1,1],[326,"BearSmite","",-1,1],[327,"Resurrect2","",-1,1],[328,"BloodLordFrenzy","",-1,1],[329,"Baal Teleport","",-1,1],[330,"Imp Teleport","",-1,1],[331,"Baal Clone Teleport","",-1,1],[332,"ZakarumLightning","",-1,1],[333,"VampireMissile","",-1,1],[334,"MephistoMissile","",-1,1],[335,"DoomKnightMissile","",-1,1],[336,"RogueMissile","",-1,1],[337,"HydraMissile","",-1,1],[338,"NecromageMissile","",-1,1],[339,"MonBow","",-1,1],[340,"MonFireArrow","",-1,1],[341,"MonColdArrow","",-1,1],[342,"MonExplodingArrow","",-1,1],[343,"MonFreezingArrow","",-1,1],[344,"MonPowerStrike","",-1,1],[345,"SuccubusBolt","",-1,1],[346,"MephFrostNova","",-1,1],[347,"MonIceSpear","",-1,1],[348,"ShamanIce","",-1,1],[349,"Diablogeddon","",-1,1],[350,"Delirium","",-1,1],[351,"NihlathakCorpseExplosion","",-1,1],[352,"SerpentCharge","",-1,1],[353,"Trap Nova","",-1,1],[354,"UnHolyBoltEx","",-1,1],[355,"ShamanFireEx","",-1,1],[356,"Imp Fire Missile Ex","",-1,1],[357,"Blink","",-1,18],[358,"proc_SplashDamage","",-1,1],[359,"RoguePierce","",-1,1],[360,"Battle Orders","",-1,24],[361,"ExtraDrop","",-1,1],[362,"Immolation Arrow","",-1,1],[363,"DollMeteor","",-1,1],[364,"Holy Nova","pal",24,30],[365,"Freezing Arrow","ama",-1,24],[366,"Lightning Sentry","ass",48,24],[367,"Blood Warp","nec",18,24],[368,"Deep Wounds","bar",33,30],[369,"Ice Barrage","sor",10,24],[370,"Gust","dru",42,18],[371,"Holy Light","pal",24,12],[372,"Attack","ama",-1,1],[373,"Attack","ass",-1,1],[374,"Curse Mastery","nec",16,1],[375,"Split Throw","bar",32,18],[376,"Combustion","sor",8,24],[377,"Attack","dru",-1,1],[378,"Joust","pal",24,24],[379,"Attack","ama",-1,1],[380,"Blade Dance","ass",-1,30],[381,"Dark Pact","nec",16,6],[382,"Attack","bar",-1,1],[383,"Lesser Hydra","sor",8,12],[384,"Attack","dru",-1,1],[385,"Fire Arrow","",-1,6],[386,"Cold Arrow","",-1,6],[387,"Raven Splash","",-1,1],[388,"Vampire Form","",-1,1],[389,"Golem Splash","",-1,1],[390,"KanemithBossBlaze","",-1,6],[391,"Lesser Fade","",-1,1],[392,"Sentry Lightning","",-1,1],[393,"Skeleton Splash","",-1,1],[394,"Move Only","",-1,1],[395,"Immune Aura","",-1,30],[396,"Immune Passive","",-1,1],[397,"MegademonInfernoBoss","",-1,1],[398,"MegademonBlazeBoss","",-1,12],[399,"MegademonArmaBoss","",-1,30],[400,"Bone Nova","",-1,1],[401,"FingermageBossDiabWall","",-1,1],[402,"FingermageBossShockWave","",-1,18],[403,"CantorBossEruption","",-1,12],[404,"CantorBossTornado","",-1,24],[405,"UnravelerBossMultiShot","",-1,6],[406,"UnravelerBossBuff","",-1,6],[407,"UnravelerMinionBuff","",-1,6],[408,"BaalMinionBossBerserk","",-1,24],[409,"BaalMinionBossRabies","",-1,18],[410,"BaalMinionBossCharge","",-1,12],[411,"BaalMinionBossNova","",-1,1],[412,"Leap","",-1,6],[413,"Jab","",-1,1],[414,"Smite","",-1,1],[415,"Charge","",-1,12],[416,"Holy Freeze","",-1,18],[417,"Glacial Spike","",-1,18],[418,"Frost Nova","",-1,6],[419,"Fire Ball","",-1,12],[420,"Weaken","",-1,6],[421,"Hydra","",-1,30],[422,"Lightning","",-1,12],[423,"Fixed Siege Beast Stomp","",-1,1],[424,"MonAmplifyDamage","",-1,1],[425,"Whirlwind","",-1,30],[426,"Shout","",-1,6],[427,"Decrepify","",-1,24],[428,"Chain Lightning","",-1,18],[429,"Chilling Armor","",-1,24],[430,"Meteor","",-1,1],[431,"Immolation Arrow","",-1,30],[432,"UberDiabWall","",-1,1],[433,"UberDiabLight","",-1,1],[434,"UberDiabCold","",-1,1],[435,"UberDiabFire","",-1,1],[436,"UberDiabSuperFire","",-1,1],[437,"Chain Lightning","",-1,24],[438,"Lightning","",-1,12],[439,"Conviction","",-1,30],[440,"Leap Attack","",-1,18],[441,"FingerMageBossSpider","",-1,1],[442,"Amplify Damage","",-1,1],[443,"Weaken","",-1,18],[444,"Iron Maiden","",-1,12],[445,"Life Tap","",-1,12],[446,"Decrepify","",-1,24],[447,"Lower Resist","",-1,30],[448,"Freezing Arrow","",-1,30],[449,"Blizzard","",-1,24],[450,"Lightning Strike","",-1,30],[451,"Poison Nova","",-1,30],[452,"Power Strike","",-1,6],[453,"PoisonEggSpawn","",-1,30],[454,"Hydra","",-1,30],[455,"Hurricane","",-1,30],[456,"A3 Mastery Fire","",-1,1],[457,"A3 Mastery Cold","",-1,1],[458,"A3 Mastery Ltng","",-1,1],[459,"Static Field","",-1,1],[460,"Lightning","",-1,12],[461,"Meteor","",-1,24],[462,"Fire Ball","",-1,12],[463,"Blizzard","",-1,24],[464,"Ice Blast","",-1,6],[465,"Blessed Aim","",-1,12],[466,"Vigor","",-1,18],[467,"Teeth","",-1,1],[468,"Bone Spear","",-1,18],[469,"Blizzard","",-1,24],[470,"Multiple Shot","",-1,6],[471,"Multiple Shot","",-1,6],[472,"Conviction","",-1,30],[473,"Fanaticism","",-1,30],[474,"Holy Shock","",-1,24],[475,"Holy Freeze","",-1,18],[476,"Holy Fire","",-1,6],[477,"Might","",-1,1],[478,"Concentration","",-1,18],[479,"Vigor","",-1,18],[480,"Lower Resist","",-1,30],[481,"Poison Strike","",-1,1],[482,"Delirium Form","",-1,1],[483,"Cow Form","",-1,1],[484,"Skeleton Archer Bow","",-1,1],[485,"RathmaDeath","",-1,1],[486,"NihlathakMapMobSpawn","",-1,1],[487,"NihlathakMapDeath","",-1,1],[488,"DoppleZonStrafe","",-1,1],[489,"Power Strike","",-1,6],[490,"RathmaSummon","",-1,1],[491,"Bone Spear","",-1,18],[492,"Teeth","",-1,1],[493,"VoidBolt","",-1,30],[494,"SummonVoidling","",-1,18],[495,"Hurricane","",-1,30],[496,"RathmaPoisonOrb","",-1,30],[497,"Fissure","",-1,12],[498,"Poison Nova","",-1,30],[499,"Horror Arctic Blast Boss","",-1,1],[500,"Frost Nova","",-1,6],[501,"Holy Freeze","",-1,18],[502,"Poison Nova","",-1,30],[503,"Shock Wave","",-1,18],[504,"RathmaPrison","",-1,1],[505,"RathmaColdMissiles","",-1,1],[506,"Glacial Spike","",-1,18],[507,"Poison Nova","",-1,30],[508,"Teeth","",-1,1],[509,"Blaze","",-1,6],[510,"Whirlwind","",-1,30],[511,"Bash","",-1,1],[512,"Meteor","",-1,24],[513,"Identify All","",-1,1],[514,"Create Townportal","",-1,1],[515,"Meteor","",-1,24],[516,"Molten Boulder","",-1,6],[517,"Shock Wave","",-1,18],[518,"Vigor","",-1,18],[519,"UberMadawcDoubleThrow","",-1,1],[520,"UberMadawcCursedAxe","",-1,1],[521,"UberMadawcOWAxe","",-1,1],[522,"Smite","",-1,1],[523,"Battle Orders","",-1,24],[524,"Blizzard","",-1,24],[525,"Cyclone Armor","",-1,6],[526,"LeoricSummonNova","",-1,1],[527,"Volcano","",-1,24],[528,"Nova","",-1,12],[529,"SiegeBeastBuffNova","",-1,6],[530,"Frozen Orb","",-1,30],[531,"Holy Fire","",-1,6],[532,"Holy Freeze","",-1,18],[533,"Leap Attack","",-1,24],[534,"Holy Fire","",-1,6],[535,"Howl","",-1,1],[536,"Bone Spear","",-1,18],[537,"Fire Ball","",-1,12],[538,"Frost Nova","",-1,6],[539,"Ice Barrage","",-1,24],[540,"ZharStrike","",-1,1],[541,"Armageddon","",-1,30],[542,"ZharNovaOrb","",-1,30],[543,"Cloak of Shadows","",-1,12],[544,"DemonPillar Fireball","",-1,1],[545,"Magic Arrow","",-1,1],[546,"UberDiabRun","",-1,1],[547,"ZharMiniBossMeteorBlizzard","",-1,1],[548,"ZharMiniBossCombustion","",-1,24],[549,"DemonPillar Lightning","",-1,1],[550,"GuardianOfFateSummon","",-1,30],[551,"A4 Mastery","",-1,1],[552,"Amplify Damage","",-1,1],[553,"WarlordMiniBoss1BaalFire","",-1,1],[554,"Energy Shield","",-1,30],[555,"Chilling Armor","",-1,24],[556,"Burst of Speed","",-1,6],[557,"Blade Shield","",-1,24],[558,"IskatuBlizzard","",-1,1],[559,"ButcherAura","",-1,30],[560,"IskatuMagicOrb","",-1,30],[561,"Cobra Strike","",-1,12],[562,"TorajanBossNest","",-1,1],[563,"Firestorm","",-1,1],[564,"Shock Web","",-1,6],[565,"Frozen Orb","",-1,30],[566,"Chain Lightning","",-1,24],[567,"SharptoothArmageddon","",-1,1],[568,"RadamentBossRoyalFire","",-1,30],[569,"Nova","",-1,1],[570,"Meteor","",-1,24],[571,"LucionNova","",-1,1],[572,"LucionBoneWave","",-1,12],[573,"LucionBlink","",-1,18],[574,"LucionRoyalFire","",-1,30],[575,"Charge","",-1,12],[576,"LucionPunish","",-1,24],[577,"Fissure","",-1,12],[578,"Hydra","",-1,30],[579,"Charge","",-1,12],[580,"LucionDeath1","",-1,1],[581,"LucionDeath2","",-1,1],[582,"LucionDeath3","",-1,1],[583,"LucionDeath4","",-1,1],[584,"Smite","",-1,1],[585,"Lower Resist","",-1,1],[586,"HydraFireball","",-1,1],[587,"SummonVoidlingUniqueMap","",-1,18],[588,"Bone Spear","",-1,18],[589,"SummonViperUniqueMap","",-1,18],[590,"Charged Bolt","",-1,1],[591,"ImperialMiniBossBlast","",-1,1],[592,"UberDiabSummon","",-1,1],[593,"Armageddon","",-1,30],[594,"Shock Web","",-1,6],[595,"Fire Blast","",-1,1],[596,"Thunder Storm","",-1,24],[597,"Volcano","",-1,24],[598,"Armageddon","",-1,30],[599,"Frozen Orb","",-1,30],[600,"Charged Bolt","",-1,1],[601,"Fire Ball","",-1,12],[602,"UnHolyBolt DjinnBoss","",-1,1],[603,"Tornado","",-1,24],[604,"AndyPoisonBolt Spider Boss","",-1,1],[605,"Phasing","",-1,6],[606,"Multiple Shot","",-1,6],[607,"Frozen Orb","",-1,30],[608,"FingerMageSpiderTombEvent","",-1,1],[609,"Nova","",-1,12],[610,"Static Field","",-1,1],[611,"Nova","",-1,12],[612,"Inferno DescentBoss","",-1,1],[613,"Blink","",-1,18]],"statMax":511,"skillMax":614,"townIds":[1,40,75,103,109,202,203,204,205,206],"strings":{"3329":"Cost: ","3453":"Socketed","3457":"Durability:","3458":"Required Strength:","3459":"Required Dexterity:","3460":"Damage:","3461":"Defense:","3462":"Quantity:","3463":"of","3464":"to","3465":"One-Hand Damage:","3466":"Two-Hand Damage:","3467":"Throw Damage:","3468":"Smite Damage:","3469":"Required Level:","3996":"-","4077":"Mace Class","4078":"Axe Class","4079":"Sword Class","4080":"Dagger Class","4081":"Equip to Throw","4082":"Javelin Class","4083":"Spear Class","4084":"Bow Class","4085":"Staff Class","4086":"Polearm Class","4087":"Crossbow Class","4088":"Fastest Attack Speed","4089":"Very Fast Attack Speed","4090":"Fast Attack Speed","4091":"Normal Attack Speed","4092":"Slow Attack Speed","4093":"Very Slow Attack Speed","4094":"Slowest Attack Speed","10917":"(Amazon Only)","10918":"(Sorceress Only)","10919":"(Necromancer Only)","10920":"(Paladin Only)","10921":"(Barbarian Only)","10922":"(Druid Only)","10923":"(Assassin Only)","11018":"Chance to Block: ","20506":"'","21258":"Claw Class","21782":"Kick Damage:","22745":"Ethereal (Cannot be Repaired)","class:0:StrAllSkills":"to Amazon Skill Levels","class:0:StrSkillTab1":"+%d to Bow and Crossbow Skills","class:0:StrSkillTab2":"+%d to Passive and Magic Skills","class:0:StrSkillTab3":"+%d to Javelin and Spear Skills","class:0:StrClassOnly":"(Amazon Only)","class:0:BlockFactor":"25","class:1:StrAllSkills":"to Sorceress Skill Levels","class:1:StrSkillTab1":"+%d to Fire Skills","class:1:StrSkillTab2":"+%d to Lightning Skills","class:1:StrSkillTab3":"+%d to Cold Skills","class:1:StrClassOnly":"(Sorceress Only)","class:1:BlockFactor":"20","class:2:StrAllSkills":"to Necromancer Skill Levels","class:2:StrSkillTab1":"+%d to Curses","class:2:StrSkillTab2":"+%d to Poison and Bone Skills","class:2:StrSkillTab3":"+%d to Summoning Skills","class:2:StrClassOnly":"(Necromancer Only)","class:2:BlockFactor":"20","class:3:StrAllSkills":"to Paladin Skill Levels","class:3:StrSkillTab1":"+%d to Combat Skills","class:3:StrSkillTab2":"+%d to Offensive Auras","class:3:StrSkillTab3":"+%d to Defensive Auras","class:3:StrClassOnly":"(Paladin Only)","class:3:BlockFactor":"30","class:4:StrAllSkills":"to Barbarian Skill Levels","class:4:StrSkillTab1":"+%d to Combat Skills","class:4:StrSkillTab2":"+%d to Masteries","class:4:StrSkillTab3":"+%d to Warcries","class:4:StrClassOnly":"(Barbarian Only)","class:4:BlockFactor":"25","class:5:StrAllSkills":"to Druid Skill Levels","class:5:StrSkillTab1":"+%d to Summoning Skills","class:5:StrSkillTab2":"+%d to Shape Shifting Skills","class:5:StrSkillTab3":"+%d to Elemental Skills","class:5:StrClassOnly":"(Druid Only)","class:5:BlockFactor":"20","class:6:StrAllSkills":"to Assassin Skill Levels","class:6:StrSkillTab1":"+%d to Traps","class:6:StrSkillTab2":"+%d to Shadow Disciplines","class:6:StrSkillTab3":"+%d to Martial Arts","class:6:StrClassOnly":"(Assassin Only)","class:6:BlockFactor":"25"},"statPools":{"axe,1han,mgen,weap,mele,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[204,-20,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"swor,2hsw,mgen,2han,mele,gen,weap":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"staf,2han,rod,weap,blun,mgen,mele,gen":[[0,1,9],[1,1,30],[7,1,60],[9,1,120],[17,10,120],[18,10,120],[19,10,250],[21,2,5],[22,1,10],[27,10,40],[34,2,5],[35,2,8],[39,5,50],[41,5,50],[43,5,50],[45,5,40],[48,1,10],[49,2,20],[50,1,1],[51,8,32],[54,1,4],[55,1,12],[56,125,150],[57,8,1012],[58,20,1270],[59,50,50],[60,3,10],[62,3,12],[74,3,40],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,4],[86,1,8],[89,1,5],[91,-50,-25],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[114,7,30],[115,1,1],[116,10,20],[117,1,1],[120,-60,-40],[121,100,150],[122,100,150],[123,200,200],[124,200,200],[127,1,1],[136,20,30],[138,1,8],[141,20,30],[152,1,1],[188,1,3],[194,1,4],[200,8,18],[201,1,1],[204,-30,6],[252,3,5],[329,5,30],[330,5,30],[331,5,30],[332,5,5],[333,3,15],[334,3,15],[335,3,15],[336,7,10],[359,100,100],[424,3,6],[425,5,5]],"bow,miss,rng,weap":[[2,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,50],[45,5,30],[48,1,306],[49,2,432],[50,1,1],[51,3,576],[54,1,112],[55,1,348],[56,25,125],[57,8,3780],[58,8,3780],[59,50,150],[60,3,7],[62,3,8],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[89,1,8],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[115,1,1],[116,10,20],[119,10,20],[120,-60,-40],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[225,2,2],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,7,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"xbow,miss,rng,weap":[[2,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,50],[45,5,30],[48,1,306],[49,2,432],[50,1,1],[51,3,576],[54,1,112],[55,1,348],[56,25,125],[57,8,3780],[58,8,3780],[59,50,150],[60,3,7],[62,3,8],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[89,1,8],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[115,1,1],[116,10,20],[119,10,20],[120,-60,-40],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[225,2,2],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,7,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"h2h2,1han,h2h,weap,mele,assn,clas,asm":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,2,10],[335,2,10],[336,2,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"taxe,1han,comb,axe,weap,mele,thro,mgen,rng,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[198,8,20],[201,1,1],[204,-20,1],[218,4,6],[224,12,33],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"axe,2han,mgen,weap,mele,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[204,-20,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"tkni,1han,comb,knif,weap,mele,thro,mgen,asm,rng,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[198,8,20],[201,1,1],[204,-60,6],[218,4,6],[224,12,33],[256,15,15],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"knif,1han,mgen,asm,weap,mele,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,4535],[58,8,4535],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[204,-60,6],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"spea,2han,mele,pas,weap":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"swor,1han,mgen,weap,mele,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"wand,1han,rod,weap,blun,mgen,mele,gen":[[0,1,9],[1,1,30],[2,3,15],[7,1,60],[9,1,120],[17,10,120],[18,10,120],[19,10,250],[21,2,5],[22,1,10],[27,5,30],[34,2,5],[35,2,8],[39,5,50],[41,5,50],[43,5,50],[45,5,40],[48,1,10],[49,2,20],[50,1,1],[51,8,32],[54,1,4],[55,1,12],[56,125,150],[57,8,1012],[58,20,1270],[59,50,50],[60,3,10],[62,3,12],[74,3,30],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,8],[89,1,5],[91,-50,-25],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-40],[121,100,150],[122,100,150],[123,200,200],[124,200,200],[127,1,1],[136,20,30],[138,1,8],[141,20,30],[188,1,3],[194,1,4],[201,1,1],[204,-60,6],[329,2,20],[330,5,5],[331,5,5],[332,2,20],[333,7,10],[334,7,10],[335,7,10],[336,2,10],[357,2,20],[359,100,100],[424,3,6],[425,5,5]],"club,1han,blun,weap,mgen,mele,gen":[[0,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"swor,crys,mgen,1han,mele,gen,weap":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,2,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"2hcs,2han,2hsw,pala,weap,swor,clas,mgen,mele,gen":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"mace,1han,blun,weap,mgen,mele,gen":[[0,1,20],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"jave,1han,comb,spea,weap,mele,thro,pas,rng":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,2,10],[335,7,10],[336,2,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"hamm,2han,blun,weap,mgen,mele,gen":[[0,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"pole,2han,mele,pas,weap":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"scep,1han,rod,gen,weap,blun,mgen,mele":[[0,1,20],[1,1,15],[2,1,15],[7,1,60],[9,1,120],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,40],[41,5,40],[43,5,40],[45,5,50],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,15,3780],[58,20,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,30],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[89,1,8],[91,-50,-25],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[119,10,20],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,2,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"sc9,2han,pole,weap,mele,pas":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,4535],[58,8,4535],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"hamm,1han,blun,weap,mgen,mele,gen":[[0,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"h2h,1han,mele,assn,weap,clas,asm":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,2,10],[335,2,10],[336,2,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"tors,armo":[[0,1,30],[1,1,30],[2,2,30],[7,1,100],[9,1,90],[16,10,200],[17,10,200],[18,10,200],[19,10,240],[20,10,20],[21,2,2],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,4,5],[41,3,50],[42,4,5],[43,3,40],[44,4,5],[45,3,40],[46,4,5],[57,15,1012],[58,20,1270],[59,50,50],[62,3,6],[74,3,10],[76,4,7],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,6],[89,1,8],[91,-40,-20],[96,-10,20],[99,10,40],[105,10,50],[110,25,75],[119,10,20],[127,1,1],[138,1,6],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[214,24,24],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,10,20]],"abow,bow,amaz,miss,rng,clas,weap":[[2,1,30],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,50],[45,5,30],[48,1,306],[49,2,432],[50,1,1],[51,3,576],[54,1,112],[55,1,348],[56,25,125],[57,8,3780],[58,8,3780],[59,50,150],[60,3,7],[62,3,8],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[89,1,8],[91,-50,-20],[93,10,40],[96,-10,20],[105,10,50],[115,1,1],[116,10,20],[119,10,20],[120,-60,-40],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[225,2,2],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,2,10],[334,7,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"aspe,2han,spea,amaz,weap,mele,pas,clas":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,20],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[188,1,3],[194,1,4],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[252,3,5],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,3,15],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"ajav,1han,jave,amaz,weap,comb,spea,clas,mele,thro,pas,rng":[[0,1,15],[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,8,3780],[58,8,3780],[59,50,150],[60,3,10],[62,3,12],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,20],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[117,1,1],[120,-60,-10],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,2,10],[335,7,10],[336,2,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"amul,misc":[[0,1,30],[1,1,30],[2,1,30],[3,4,20],[7,1,100],[9,1,120],[17,30,40],[18,30,40],[19,10,240],[20,10,10],[21,2,13],[22,1,14],[27,4,10],[32,100,150],[34,1,25],[35,1,12],[39,3,50],[40,2,2],[41,3,50],[42,2,2],[43,3,50],[44,2,2],[45,3,50],[46,2,2],[48,1,1],[49,2,6],[50,1,1],[51,8,23],[54,1,1],[55,1,6],[56,50,125],[57,8,171],[58,171,2580],[59,50,75],[60,2,7],[62,3,8],[74,3,30],[79,25,120],[80,5,35],[83,1,2],[86,1,6],[89,1,8],[96,10,10],[99,10,10],[105,5,20],[109,15,25],[110,25,75],[114,7,30],[118,1,1],[119,10,20],[127,1,1],[138,1,5],[153,1,1],[156,10,20],[188,1,3],[201,1,14],[204,-20,-3],[216,6,6],[217,6,6],[504,10,10]],"bowq,misl,misc":[[0,3,15],[1,4,15],[2,3,15],[3,5,10],[7,6,40],[9,5,40],[17,10,80],[18,10,80],[19,15,300],[21,1,15],[22,1,18],[23,10,15],[24,10,15],[32,100,150],[34,1,7],[35,1,12],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,24,3780],[58,24,3780],[59,50,150],[60,2,9],[62,2,9],[74,15,25],[79,25,100],[80,5,35],[81,1,1],[86,1,5],[89,1,3],[93,10,20],[96,10,20],[99,10,20],[105,10,10],[110,25,75],[115,1,1],[116,10,20],[117,1,1],[121,10,100],[122,10,125],[123,25,150],[124,25,175],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[156,5,40],[159,10,15],[160,10,15],[188,1,3],[201,1,1],[333,5,10],[335,5,10],[501,8,563],[504,10,10]],"phlm,helm,barb,armo,clas":[[0,1,30],[1,1,30],[2,1,30],[7,1,100],[9,1,80],[16,10,200],[17,10,80],[18,10,80],[19,10,250],[21,2,13],[22,1,14],[27,5,10],[34,1,1],[35,1,8],[36,4,15],[39,3,40],[40,4,5],[41,3,50],[42,4,5],[43,3,40],[44,4,5],[45,3,40],[46,4,5],[57,15,1012],[58,20,1270],[59,50,50],[60,2,6],[62,2,6],[74,3,30],[76,4,6],[78,1,100],[79,25,40],[80,5,30],[83,1,2],[86,1,5],[89,1,8],[91,-40,-20],[93,5,10],[96,-10,-5],[99,10,30],[105,10,50],[110,25,75],[118,1,1],[119,10,20],[121,26,50],[123,51,100],[127,1,1],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[153,1,1],[156,10,15],[188,1,3],[194,1,3],[201,1,14],[216,6,6],[217,6,6],[225,2,2],[252,3,5],[359,100,100],[425,5,5],[504,10,20]],"helm,armo":[[0,1,30],[1,1,30],[2,1,30],[7,1,60],[9,1,80],[16,10,200],[17,10,80],[18,10,80],[19,10,250],[21,2,13],[22,1,14],[27,5,10],[34,1,1],[35,1,8],[36,4,15],[39,3,40],[40,4,5],[41,3,50],[42,4,5],[43,3,40],[44,4,5],[45,3,40],[46,4,5],[57,15,1012],[58,20,1270],[59,50,50],[60,2,6],[62,2,6],[74,3,30],[76,4,6],[78,1,100],[79,25,40],[80,5,30],[83,1,2],[86,1,5],[89,1,8],[91,-40,-20],[93,5,10],[96,-10,-5],[99,10,30],[105,10,50],[110,25,75],[118,1,1],[119,10,20],[121,26,50],[123,51,100],[127,1,1],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[153,1,1],[156,10,15],[188,1,3],[194,1,3],[201,1,14],[217,6,6],[225,2,2],[252,3,5],[359,100,100],[425,5,5],[504,10,20]],"shie,bshi,shld,armo,seco":[[0,1,30],[1,1,30],[2,4,30],[7,1,100],[9,1,90],[16,10,200],[17,10,160],[18,10,160],[19,15,121],[20,10,20],[22,3,4],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,2,5],[41,3,40],[42,2,5],[43,3,40],[44,2,5],[45,3,40],[46,2,5],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,10],[76,4,7],[77,20,30],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,5],[89,1,2],[91,-40,-20],[96,-10,-5],[99,10,30],[102,10,30],[105,10,50],[110,25,75],[114,7,30],[118,1,1],[127,1,1],[138,1,5],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[214,4,4],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,15,25]],"shie,shld,armo,seco":[[0,1,30],[1,1,30],[2,4,30],[7,1,100],[9,1,90],[16,10,200],[17,10,160],[18,10,160],[19,15,121],[20,10,20],[22,3,4],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,2,5],[41,3,40],[42,2,5],[43,3,40],[44,2,5],[45,3,40],[46,2,5],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,10],[76,4,7],[77,20,30],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,5],[89,1,2],[91,-40,-20],[96,-10,-5],[99,10,30],[102,10,30],[105,10,50],[110,25,75],[114,7,30],[118,1,1],[127,1,1],[138,1,5],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[214,4,4],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,15,25]],"circ,helm,armo":[[0,1,30],[1,1,30],[2,1,30],[7,1,100],[9,1,120],[16,10,200],[17,10,65],[18,10,65],[19,10,250],[21,2,13],[22,1,14],[27,5,10],[34,1,25],[35,1,12],[36,4,10],[39,3,40],[40,4,5],[41,3,50],[42,4,5],[43,3,40],[44,4,5],[45,3,40],[46,4,5],[48,16,25],[49,31,60],[50,1,1],[51,49,120],[54,6,9],[55,19,30],[56,25,25],[57,15,1012],[58,20,1270],[59,50,125],[60,2,8],[62,2,8],[74,3,30],[76,4,6],[78,1,400],[79,25,80],[80,5,35],[83,1,2],[86,1,5],[89,1,8],[91,-40,-20],[93,5,10],[96,-10,30],[99,10,30],[105,10,50],[110,25,75],[118,1,1],[119,10,20],[121,10,50],[123,25,100],[127,1,1],[136,10,15],[138,1,5],[141,10,20],[152,1,1],[153,1,1],[156,10,15],[188,1,3],[194,1,3],[201,1,14],[204,-20,-3],[216,4,4],[217,2,6],[225,2,2],[252,3,5],[359,100,100],[425,5,5],[504,10,20]],"scha,char,misc":[[0,1,2],[2,1,2],[7,5,20],[9,1,17],[19,2,36],[22,1,3],[31,1,30],[39,3,11],[41,3,11],[43,3,11],[45,3,11],[48,1,19],[49,2,29],[50,1,1],[51,3,50],[54,1,13],[55,2,27],[56,25,25],[57,20,335],[58,20,335],[59,50,50],[79,5,10],[80,3,7],[96,3,3],[99,5,5]],"schp,chap,char,misc":[[7,10,20],[19,10,10],[22,2,2],[39,3,7],[41,3,7],[43,3,7],[45,3,7],[99,5,5]],"mcha,char,misc":[[0,2,5],[2,2,5],[7,6,35],[9,2,34],[19,4,77],[21,1,2],[22,1,6],[31,2,60],[39,3,15],[41,3,15],[43,3,15],[45,3,15],[48,2,38],[49,4,58],[50,1,1],[51,6,100],[54,2,26],[55,3,54],[56,25,25],[57,40,665],[58,40,665],[59,50,50],[79,5,22],[80,1,6],[93,4,7],[96,5,5],[99,8,8],[105,3,6],[329,2,3],[330,2,3],[331,2,3],[332,2,3],[357,2,3]],"mchp,chap,char,misc":[[7,15,15],[329,2,2],[330,2,2],[331,2,2],[332,2,2],[357,2,2]],"lcha,char,misc":[[0,3,6],[2,3,6],[7,5,45],[9,3,59],[19,6,132],[21,1,3],[22,1,10],[31,3,100],[39,3,30],[41,3,30],[43,3,30],[45,3,30],[48,1,51],[49,2,78],[50,1,1],[51,8,135],[54,3,35],[55,4,73],[56,25,25],[57,55,895],[58,55,895],[59,50,50],[79,10,40],[80,1,12],[96,7,7],[99,12,12],[188,1,1]],"lchp,chap,char,misc":[[7,15,15],[188,1,1]],"xboq,misl,misc":[[0,3,15],[1,4,15],[2,3,15],[3,5,10],[7,6,40],[9,5,40],[17,10,80],[18,10,80],[19,15,300],[21,1,15],[22,1,15],[23,10,15],[24,10,15],[32,100,150],[34,1,7],[35,1,12],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,6],[51,3,576],[54,1,118],[55,1,365],[56,25,150],[57,24,3780],[58,24,3780],[59,50,150],[60,2,9],[62,2,9],[74,15,25],[79,25,100],[80,5,35],[81,1,1],[86,1,5],[89,1,3],[93,10,20],[96,10,20],[99,10,20],[105,10,10],[110,25,75],[115,1,1],[116,10,20],[117,1,1],[121,10,100],[122,10,125],[123,25,150],[124,25,175],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[156,5,40],[159,10,15],[160,10,15],[188,1,3],[201,1,1],[333,5,10],[335,5,10],[425,2,6],[501,8,563],[504,10,10]],"pelt,helm,drui,armo,clas":[[0,1,30],[1,1,30],[2,1,30],[7,1,60],[9,1,80],[16,10,200],[17,10,80],[18,10,80],[19,10,250],[21,2,13],[22,1,14],[27,5,10],[34,1,1],[35,1,8],[36,4,15],[39,3,40],[40,4,5],[41,3,50],[42,4,5],[43,3,40],[44,4,5],[45,3,40],[46,4,5],[57,15,1012],[58,20,1270],[59,50,50],[60,2,6],[62,2,6],[74,3,30],[76,4,6],[78,1,100],[79,25,40],[80,5,30],[83,1,2],[86,1,5],[89,1,8],[91,-40,-20],[93,5,10],[96,-10,-5],[99,10,30],[105,10,50],[110,25,75],[118,1,1],[119,10,20],[121,26,50],[123,51,100],[127,1,1],[136,5,30],[138,1,5],[141,5,30],[152,1,1],[153,1,1],[156,10,15],[188,1,3],[194,1,3],[201,1,14],[216,4,6],[217,2,6],[225,2,2],[252,3,5],[333,2,10],[335,2,10],[359,100,100],[425,5,5],[504,10,20]],"tpot,thro,weap,rng":[[7,1,60],[9,1,80],[17,10,400],[18,10,400],[19,10,450],[21,1,20],[22,1,63],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,306],[49,2,432],[50,1,1],[51,3,576],[54,1,112],[55,1,348],[56,25,125],[57,8,3780],[58,8,3780],[59,50,150],[60,3,7],[62,3,8],[74,3,10],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[86,1,5],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[115,1,1],[116,10,20],[120,-60,-40],[121,10,300],[122,25,350],[123,25,400],[124,25,450],[127,1,1],[135,10,20],[136,5,30],[138,1,5],[141,5,30],[188,1,3],[198,8,20],[201,1,1],[218,4,6],[224,12,33],[329,5,5],[330,5,5],[331,5,5],[332,5,5],[333,7,10],[334,7,10],[335,7,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5],[501,8,563]],"belt,armo":[[0,1,30],[1,4,10],[2,4,15],[3,4,10],[7,1,100],[9,1,80],[16,10,200],[17,10,65],[18,10,65],[19,15,150],[20,10,10],[27,4,10],[34,2,5],[35,2,8],[36,3,10],[39,5,30],[40,2,3],[41,5,50],[42,2,3],[43,5,30],[44,2,3],[45,5,30],[46,2,3],[54,1,1],[55,1,6],[56,50,125],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,20],[78,1,100],[79,25,120],[80,15,30],[89,1,2],[93,5,10],[96,-10,10],[99,10,24],[102,10,10],[105,10,50],[109,20,20],[110,15,25],[118,1,1],[135,10,20],[141,20,20],[152,1,1],[156,10,15],[188,1,3],[201,1,14],[214,4,4],[252,3,5],[359,100,100],[425,5,5]],"boot,armo":[[0,7,20],[2,1,15],[7,1,60],[9,1,80],[16,10,200],[17,10,65],[18,10,65],[19,15,121],[20,10,10],[27,4,15],[28,10,50],[32,100,150],[33,60,120],[34,2,5],[35,2,8],[36,3,4],[39,5,50],[40,2,3],[41,5,50],[42,2,3],[43,5,50],[44,2,3],[45,5,40],[46,2,3],[50,1,1],[51,8,23],[57,15,1012],[58,20,1270],[59,50,50],[60,2,4],[62,2,4],[74,3,20],[77,10,15],[78,3,100],[79,20,120],[80,5,35],[86,2,3],[89,1,2],[96,-10,40],[99,10,20],[102,10,10],[105,10,50],[109,20,20],[110,15,25],[118,1,1],[135,5,10],[138,2,3],[141,20,20],[152,1,1],[154,80,90],[188,1,3],[201,1,14],[214,4,4],[252,3,5],[359,100,100],[425,5,5]],"glov,armo":[[0,1,15],[1,4,6],[2,1,20],[3,4,6],[7,1,60],[9,1,80],[16,10,200],[17,10,65],[18,10,65],[19,10,150],[20,6,16],[27,20,30],[34,2,5],[35,2,8],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,1],[49,2,6],[57,15,1012],[58,20,1270],[59,50,50],[60,2,4],[62,2,4],[74,3,20],[78,3,100],[79,20,120],[80,5,35],[81,1,1],[86,1,5],[89,1,8],[93,5,20],[96,-10,-5],[102,10,20],[105,5,50],[110,25,25],[116,10,25],[118,1,1],[119,10,20],[136,4,20],[138,1,5],[141,4,20],[152,1,1],[156,10,15],[188,1,3],[201,1,14],[214,4,4],[252,3,5],[359,100,100],[425,5,5]],"jewl,jewg,sock,misc":[[0,1,9],[1,1,9],[2,1,9],[7,3,20],[9,5,30],[17,5,40],[18,5,40],[19,10,100],[21,1,14],[22,1,15],[31,5,64],[39,5,30],[41,5,30],[43,5,30],[45,5,30],[48,1,25],[49,6,50],[50,1,1],[51,10,100],[54,1,5],[55,3,15],[56,50,50],[57,103,103],[58,103,103],[59,50,50],[74,1,4],[78,30,40],[79,10,30],[80,3,15],[86,2,3],[89,1,1],[91,-15,-15],[93,15,15],[99,7,7],[114,7,12],[121,25,40],[122,25,50],[123,25,50],[124,25,50],[135,5,5],[138,2,3],[329,2,5],[330,2,5],[331,2,5],[332,2,5],[357,2,5],[501,30,125]],"head,shld,necr,armo,seco,clas":[[0,1,30],[1,1,30],[2,4,30],[7,1,100],[9,1,90],[16,10,200],[17,10,160],[18,10,160],[19,15,121],[20,10,20],[22,3,4],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,2,5],[41,3,40],[42,2,5],[43,3,40],[44,2,5],[45,3,40],[46,2,5],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,10],[76,4,7],[77,20,30],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,5],[89,1,2],[91,-40,-20],[96,-10,-5],[99,10,30],[102,10,30],[105,10,50],[110,25,75],[114,7,30],[118,1,1],[127,1,1],[138,1,5],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[204,-60,6],[214,4,4],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,15,25]],"orb,weap,sorc,clas":[[0,1,9],[1,1,30],[2,3,15],[7,1,60],[9,1,120],[17,10,120],[18,10,120],[19,10,250],[21,1,5],[22,1,20],[27,5,30],[34,2,5],[35,1,12],[39,5,40],[41,5,40],[43,5,40],[45,5,40],[48,1,10],[49,2,20],[50,1,1],[51,8,32],[54,1,1],[55,1,4],[56,125,125],[57,8,1012],[58,20,1270],[59,50,50],[60,3,7],[62,3,8],[74,3,30],[78,3,100],[79,25,40],[80,15,30],[81,1,1],[83,1,2],[86,1,8],[89,1,2],[91,-50,-20],[93,10,40],[96,-10,-5],[105,10,50],[112,128,128],[114,7,30],[115,1,1],[116,10,20],[118,1,1],[120,-60,-40],[121,100,150],[122,100,150],[123,200,200],[124,200,200],[127,1,1],[136,20,30],[138,1,8],[141,20,30],[188,1,3],[194,1,4],[201,1,1],[329,2,20],[330,2,20],[331,2,20],[332,5,5],[333,2,10],[334,2,10],[335,2,10],[336,7,10],[359,100,100],[424,3,6],[425,5,5]],"ashd,shld,pala,armo,seco,clas":[[0,1,30],[1,1,30],[2,4,30],[7,1,100],[9,1,90],[16,10,200],[17,10,160],[18,10,160],[19,15,121],[20,10,20],[22,3,4],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,2,5],[41,3,40],[42,2,5],[43,3,40],[44,2,5],[45,3,40],[46,2,5],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,10],[76,4,7],[77,20,30],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,5],[89,1,2],[91,-40,-20],[96,-10,-5],[99,10,30],[102,10,30],[105,10,50],[110,25,75],[114,7,30],[118,1,1],[127,1,1],[138,1,5],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[214,4,4],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,15,25]],"amus,amul,misc":[[0,1,30],[1,1,30],[2,1,30],[3,4,20],[7,1,100],[9,1,120],[17,30,40],[18,30,40],[19,10,240],[20,10,10],[21,2,13],[22,1,14],[27,4,10],[32,100,150],[34,1,25],[35,1,12],[39,3,50],[40,2,2],[41,3,50],[42,2,2],[43,3,50],[44,2,2],[45,3,50],[46,2,2],[48,1,1],[49,2,6],[50,1,1],[51,8,23],[54,1,1],[55,1,6],[56,50,125],[57,8,171],[58,171,2580],[59,50,75],[60,2,7],[62,3,8],[74,3,30],[79,25,120],[80,5,35],[83,1,2],[86,1,6],[89,1,8],[96,10,10],[99,10,10],[105,5,20],[109,15,25],[110,25,75],[114,7,30],[118,1,1],[119,10,20],[127,1,1],[138,1,5],[153,1,1],[156,10,20],[188,1,3],[201,1,14],[204,-20,-3],[216,6,6],[217,6,6],[504,10,10]],"bels,belt,armo":[[0,1,30],[1,4,10],[2,4,15],[3,4,10],[7,1,100],[9,1,80],[16,10,200],[17,10,65],[18,10,65],[19,15,150],[20,10,10],[27,4,10],[34,2,5],[35,2,8],[36,3,10],[39,5,30],[40,2,3],[41,5,50],[42,2,3],[43,5,30],[44,2,3],[45,5,30],[46,2,3],[54,1,1],[55,1,6],[56,50,125],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,20],[78,1,100],[79,25,120],[80,15,30],[89,1,2],[93,5,10],[96,-10,10],[99,10,24],[102,10,10],[105,10,50],[109,20,20],[110,15,25],[118,1,1],[135,10,20],[141,20,20],[152,1,1],[156,10,15],[188,1,3],[201,1,14],[214,4,4],[252,3,5],[359,100,100],[425,5,5]],"ring,misc":[[0,1,20],[1,1,20],[2,1,20],[3,4,10],[7,1,40],[9,1,120],[19,10,150],[21,2,13],[22,1,14],[23,2,4],[24,2,4],[32,50,100],[34,1,7],[35,1,6],[36,3,3],[39,3,50],[41,3,50],[43,3,50],[45,3,50],[48,1,1],[49,2,6],[50,1,1],[51,8,23],[57,8,171],[58,171,2580],[59,50,75],[60,2,8],[62,2,8],[74,3,18],[79,20,80],[80,5,25],[86,1,5],[89,1,8],[96,10,10],[105,10,10],[109,10,10],[110,15,25],[118,1,1],[119,10,20],[138,1,5],[159,2,4],[160,2,4],[201,1,14],[204,-20,-5]],"shie,sshi,shld,armo,seco":[[0,1,30],[1,1,30],[2,4,30],[7,1,100],[9,1,90],[16,10,200],[17,10,160],[18,10,160],[19,15,121],[20,10,20],[22,3,4],[33,100,150],[34,1,25],[35,1,16],[36,4,25],[39,3,40],[40,2,5],[41,3,40],[42,2,5],[43,3,40],[44,2,5],[45,3,40],[46,2,5],[57,15,1012],[58,20,1270],[59,50,50],[60,3,6],[62,3,6],[74,3,10],[76,4,7],[77,20,30],[78,1,400],[79,30,50],[80,20,30],[83,1,2],[86,1,5],[89,1,2],[91,-40,-20],[96,-10,-5],[99,10,30],[102,10,30],[105,10,50],[110,25,75],[114,7,30],[118,1,1],[127,1,1],[138,1,5],[141,20,20],[152,1,1],[153,1,1],[188,1,3],[194,1,4],[201,1,14],[214,4,4],[216,6,6],[252,3,5],[359,100,100],[425,5,5],[504,15,25]],"t1m,t1me,map":[[370,5,60],[371,5,60],[372,8,80],[373,3,16],[374,1,1],[375,10,60],[388,5,15],[389,5,15],[390,5,15],[391,5,15],[392,40,90],[393,40,90],[394,30,75],[395,50,150],[396,4,9],[397,4,9],[398,4,9],[399,4,9],[400,100,300],[401,20,45],[402,1024,2340],[403,4,16],[404,40,90],[405,4,20],[406,30,75],[407,5,15],[408,15,38],[409,20,60],[410,-45,-20],[411,-30,-10],[412,-30,-10],[413,-60,-30],[418,-3,-2],[419,-3,-2],[420,-3,-2],[421,-3,-2],[426,10,23],[427,100,127],[428,-23,-10],[429,-23,-10],[430,-23,-10],[431,-23,-10],[432,60,120],[433,60,120],[434,60,120],[435,123,245],[436,8,15],[437,690,690],[438,885,885],[439,1170,1170],[440,391,391],[441,698,698],[442,1111,1111],[449,4,8],[450,1,1],[451,-15,30],[452,-15,30],[456,-10,-5],[457,20,30],[470,918,918],[471,785,785],[494,1,1],[495,3,5],[496,2,5],[497,2,4],[498,1,1],[499,1169,1169]],"t2m,t2me,t1m,map":[[370,5,80],[371,5,80],[372,8,100],[373,3,20],[374,1,1],[375,15,75],[388,5,23],[389,5,23],[390,5,23],[391,5,23],[392,40,120],[393,40,120],[394,30,105],[395,50,225],[396,4,12],[397,4,12],[398,4,12],[399,4,12],[400,100,600],[401,20,60],[402,1024,3072],[403,4,24],[404,40,120],[405,4,30],[406,30,105],[407,5,23],[408,15,53],[409,20,90],[410,-60,-20],[411,-45,-10],[412,-45,-10],[413,-90,-30],[418,-4,-3],[419,-4,-3],[420,-4,-3],[421,-4,-3],[426,10,30],[427,100,127],[428,-30,-10],[429,-30,-10],[430,-30,-10],[431,-30,-10],[432,60,135],[433,60,135],[434,60,135],[435,123,276],[436,8,18],[437,690,690],[438,885,885],[439,1170,1170],[440,391,391],[441,698,698],[442,1111,1111],[449,8,12],[450,1,1],[451,-20,40],[452,-20,40],[456,-15,-10],[457,30,40],[470,918,918],[471,785,785],[494,1,1],[495,3,7],[496,2,7],[497,2,5],[498,1,1],[499,1169,1169]],"t3m,t3me,t2m,map,t1m":[[370,5,110],[371,5,110],[372,8,120],[373,3,24],[374,1,1],[375,20,90],[388,5,30],[389,5,30],[390,5,30],[391,5,30],[392,40,150],[393,40,150],[394,30,135],[395,50,300],[396,4,15],[397,4,15],[398,4,15],[399,4,15],[400,100,900],[401,20,75],[402,1024,3840],[403,4,32],[404,40,150],[405,4,40],[406,30,127],[407,5,30],[408,15,68],[409,20,120],[410,-60,-20],[411,-60,-10],[412,-60,-10],[413,-120,-30],[418,-5,-4],[419,-5,-4],[420,-5,-4],[421,-5,-4],[426,10,38],[427,100,127],[428,-38,-10],[429,-38,-10],[430,-38,-10],[431,-38,-10],[432,60,150],[433,60,150],[434,60,150],[435,123,308],[436,8,21],[437,690,690],[438,885,885],[439,1170,1170],[440,391,391],[441,698,698],[442,1111,1111],[449,12,16],[450,1,1],[451,-20,50],[452,-20,50],[456,-20,-15],[457,40,50],[470,918,918],[471,785,785],[494,1,1],[495,3,10],[496,2,10],[497,2,7],[498,1,1],[499,1169,1169]],"t4m,t4me,map":[[370,25,110],[371,25,110],[372,18,120],[373,5,24],[374,1,1],[375,20,90],[388,15,30],[389,15,30],[390,15,30],[391,15,30],[392,80,150],[393,80,150],[394,70,135],[395,150,300],[396,8,15],[397,8,15],[398,8,15],[399,8,15],[400,500,900],[401,40,75],[402,2048,3840],[403,12,32],[404,80,150],[405,12,40],[406,70,127],[407,15,30],[408,35,68],[410,-60,-40],[411,-60,-30],[412,-60,-30],[413,-120,-70],[418,-5,-4],[419,-5,-4],[420,-5,-4],[421,-5,-4],[426,20,38],[427,100,127],[428,-38,-20],[429,-38,-20],[430,-38,-20],[431,-38,-20],[432,80,150],[433,80,150],[434,80,150],[435,163,308],[436,12,21],[449,15,20],[450,1,1],[451,-20,50],[452,-20,50],[456,-20,-15],[457,40,50]]},"corruptions":[["weap,nos,nor",32,6,[]],["armo,nos,nor",32,6,[]],["misl,nos,nor",32,6,[]],["weap,nos,hiq",32,6,[]],["armo,nos,hiq",32,6,[]],["weap,nos,low",32,6,[]],["armo,nos,low",32,6,[]],["bow,nos",32,3,[]],["bow,nos",32,4,[]],["bow,nos",32,5,[]],["bow,nos",32,6,[]],["xbow,nos",32,3,[]],["xbow,nos",32,4,[]],["xbow,nos",32,5,[]],["xbow,nos",32,6,[]],["2han,nos",32,3,[]],["2han,nos",32,4,[]],["2han,nos",32,5,[]],["2han,nos",32,6,[]],["weap,nos",32,2,[]],["weap,nos",32,3,[]],["weap,nos",32,4,[]],["tors,nos",32,1,[]],["tors,nos",32,2,[]],["tors,nos",32,3,[]],["helm,nos",32,1,[]],["helm,nos",32,2,[]],["helm,nos",32,3,[]],["shld,nos",32,1,[]],["shld,nos",32,2,[]],["shld,nos",32,3,[]],["misl,nos",32,1,[]],["misl,nos",32,2,[]],["Annihilus",1,0,[[477,0,10,10]]],["Annihilus",27,0,[[127,0,1,1],[477,0,10,10]]],["Annihilus",90,0,[[3,0,20,25],[1,0,10,15],[477,0,10,10]]],["Annihilus",89,0,[[85,0,3,5],[477,0,10,10]]],["Annihilus",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10],[477,0,10,10]]],["weap,nos",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,nos",3,0,[[19,0,150,250]]],["weap,nos",4,0,[[424,0,3,6]]],["weap,nos",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,nos",6,0,[[91,0,-25,-50]]],["weap,nos",7,0,[[80,0,20,30]]],["weap,nos",8,0,[[86,0,3,5]]],["weap,nos",9,0,[[138,0,3,5]]],["weap,nos",16,0,[[105,0,10,10]]],["weap,nos",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,nos",12,0,[[333,0,7,10]]],["weap,nos",13,0,[[334,0,7,10]]],["weap,nos",14,0,[[335,0,7,10]]],["weap,nos",15,0,[[336,0,7,10]]],["weap,nos",16,0,[[105,0,20,20]]],["weap,nos",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,nos",91,0,[[120,0,-40,-60]]],["weap,nos",19,0,[[141,0,20,30]]],["weap,nos",20,0,[[93,0,30,40]]],["weap,nos",21,0,[[136,0,20,30]]],["weap,nos",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,nos",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,nos",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,nos",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,nos",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,nos",27,0,[[127,0,1,1]]],["weap,nos",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,nos",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,nos",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,nos",31,0,[[332,0,5,5],[105,0,10,10]]],["tors,nos",33,0,[[16,0,50,80]]],["tors,nos",7,0,[[80,0,20,30]]],["tors,nos",35,0,[[99,0,20,30]]],["tors,nos",36,0,[[39,0,30,35]]],["tors,nos",37,0,[[43,0,30,35]]],["tors,nos",38,0,[[41,0,30,35]]],["tors,nos",39,0,[[45,0,30,35]]],["tors,nos",10,0,[[9,0,7680,10240]]],["tors,nos",62,0,[[504,0,10,20]]],["tors,nos",43,0,[[76,0,4,6]]],["tors,nos",44,0,[[96,0,20,20]]],["tors,nos",45,0,[[153,0,1,1]]],["tors,nos",46,0,[[34,0,6,10]]],["tors,nos",47,0,[[35,0,6,10]]],["tors,nos",48,0,[[16,0,50,80]]],["tors,nos",42,0,[[105,0,20,20]]],["tors,nos",50,0,[[127,0,1,1]]],["tors,nos",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,nos",52,0,[[36,0,6,8]]],["tors,nos",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,nos",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,nos",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,nos",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,nos",33,0,[[16,0,50,80]]],["helm,nos",34,0,[[74,0,20,30]]],["helm,nos",35,0,[[99,0,20,30]]],["helm,nos",36,0,[[39,0,30,35]]],["helm,nos",37,0,[[43,0,30,35]]],["helm,nos",38,0,[[41,0,30,35]]],["helm,nos",39,0,[[45,0,30,35]]],["helm,nos",7,0,[[80,0,20,30]]],["helm,nos",48,0,[[16,0,50,80]]],["helm,nos",57,0,[[60,0,3,5]]],["helm,nos",58,0,[[62,0,3,5]]],["helm,nos",43,0,[[76,0,4,6]]],["helm,nos",45,0,[[153,0,1,1]]],["helm,nos",8,0,[[86,0,3,4]]],["helm,nos",9,0,[[138,0,3,4]]],["helm,nos",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,nos",62,0,[[504,0,10,20]]],["helm,nos",50,0,[[127,0,1,1]]],["helm,nos",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,nos",52,0,[[36,0,4,6]]],["helm,nos",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,nos",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,nos",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,nos",56,0,[[46,0,4,5],[45,0,15,15]]],["boot,nos",33,0,[[16,0,50,80]]],["boot,nos",7,0,[[80,0,10,25]]],["boot,nos",60,0,[[79,0,50,100]]],["boot,nos",36,0,[[39,0,15,20]]],["boot,nos",37,0,[[43,0,15,20]]],["boot,nos",38,0,[[41,0,15,20]]],["boot,nos",39,0,[[45,0,15,20]]],["boot,nos",40,0,[[27,0,10,15]]],["boot,nos",64,0,[[102,0,10,10]]],["boot,nos",61,0,[[7,0,5120,10240]]],["boot,nos",48,0,[[16,0,50,80]]],["boot,nos",51,0,[[39,0,5,8],[41,0,5,8],[43,0,5,8],[45,0,5,8]]],["boot,nos",92,0,[[118,0,1,1]]],["boot,nos",8,0,[[86,0,2,3]]],["boot,nos",9,0,[[138,0,2,3]]],["boot,nos",35,0,[[99,0,10,10]]],["boot,nos",44,0,[[96,0,15,15]]],["boot,nos",67,0,[[20,0,10,10]]],["boot,nos",49,0,[[109,0,20,20]]],["boot,nos",52,0,[[36,0,3,4]]],["boot,nos",53,0,[[40,0,2,3],[39,0,10,10]]],["boot,nos",54,0,[[44,0,2,3],[43,0,10,10]]],["boot,nos",55,0,[[42,0,2,3],[41,0,10,10]]],["boot,nos",56,0,[[46,0,2,3],[45,0,10,10]]],["glov,nos",33,0,[[16,0,50,80]]],["glov,nos",7,0,[[80,0,10,25]]],["glov,nos",60,0,[[79,0,50,100]]],["glov,nos",36,0,[[39,0,10,15]]],["glov,nos",37,0,[[43,0,10,15]]],["glov,nos",38,0,[[41,0,10,15]]],["glov,nos",39,0,[[45,0,10,15]]],["glov,nos",40,0,[[27,0,20,30]]],["glov,nos",3,0,[[19,0,100,150]]],["glov,nos",61,0,[[7,0,5120,10240]]],["glov,nos",63,0,[[156,0,10,15]]],["glov,nos",64,0,[[102,0,10,20]]],["glov,nos",92,0,[[118,0,1,1]]],["glov,nos",57,0,[[60,0,2,3]]],["glov,nos",58,0,[[62,0,2,3]]],["glov,nos",65,0,[[0,0,4,6],[1,0,4,6],[2,0,4,6],[3,0,4,6]]],["glov,nos",19,0,[[141,0,10,10]]],["glov,nos",9,0,[[138,0,3,4]]],["glov,nos",42,0,[[105,0,10,10]]],["glov,nos",51,0,[[39,0,5,8],[41,0,5,8],[43,0,5,8],[45,0,5,8]]],["glov,nos",20,0,[[93,0,10,10]]],["glov,nos",66,0,[[116,0,15,25]]],["glov,nos",67,0,[[20,0,10,10]]],["glov,nos",2,0,[[17,0,30,40],[18,0,30,40]]],["belt",68,0,[[0,0,7,10]]],["belt",69,0,[[2,0,7,10]]],["belt",70,0,[[3,0,7,10]]],["belt",71,0,[[1,0,7,10]]],["belt",36,0,[[39,0,10,15]]],["belt",37,0,[[43,0,10,15]]],["belt",38,0,[[41,0,10,15]]],["belt",39,0,[[45,0,10,15]]],["belt",65,0,[[0,0,4,6],[1,0,4,6],[2,0,4,6],[3,0,4,6]]],["belt",63,0,[[156,0,10,15]]],["belt",3,0,[[19,0,100,150]]],["belt",92,0,[[118,0,1,1]]],["belt",7,0,[[80,0,20,30]]],["belt",60,0,[[79,0,60,100]]],["belt",35,0,[[99,0,10,10]]],["belt",44,0,[[96,0,10,10]]],["belt",51,0,[[39,0,5,8],[41,0,5,8],[43,0,5,8],[45,0,5,8]]],["belt",49,0,[[109,0,20,20]]],["belt",52,0,[[36,0,3,4]]],["belt",42,0,[[105,0,10,10]]],["belt",67,0,[[20,0,10,10]]],["belt",20,0,[[93,0,10,10]]],["belt",72,0,[[40,0,2,2],[42,0,2,2],[44,0,2,2],[46,0,2,2]]],["misl,nos",35,0,[[99,0,20,20]]],["misl,nos",61,0,[[7,0,7680,10240]]],["misl,nos",7,0,[[80,0,10,25]]],["misl,nos",60,0,[[79,0,50,100]]],["misl,nos",36,0,[[39,0,10,20]]],["misl,nos",37,0,[[43,0,10,20]]],["misl,nos",38,0,[[41,0,10,20]]],["misl,nos",39,0,[[45,0,10,20]]],["misl,nos",3,0,[[19,0,50,100]]],["misl,nos",66,0,[[116,0,10,20]]],["misl,nos",63,0,[[156,0,10,15]]],["misl,nos",12,0,[[333,0,5,10]]],["misl,nos",14,0,[[335,0,5,10]]],["misl,nos",57,0,[[60,0,2,4]]],["misl,nos",58,0,[[62,0,2,4]]],["misl,nos",44,0,[[96,0,10,10]]],["misl,nos",74,0,[[21,0,10,15],[23,0,10,15],[159,0,10,15]]],["misl,nos",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10]]],["misl,nos",62,0,[[504,0,10,10]]],["misl,nos",75,0,[[22,0,10,15],[24,0,10,15],[160,0,10,15]]],["misl,nos",2,0,[[17,0,30,40],[18,0,30,40]]],["misl,nos",76,0,[[115,0,1,1]]],["misl,nos",20,0,[[93,0,10,10]]],["misl,nos",50,0,[[127,0,1,1]]],["shld,nos",64,0,[[102,0,20,20]]],["shld,nos",7,0,[[80,0,20,30]]],["shld,nos",35,0,[[99,0,20,30]]],["shld,nos",36,0,[[39,0,35,40]]],["shld,nos",37,0,[[43,0,35,40]]],["shld,nos",38,0,[[41,0,35,40]]],["shld,nos",39,0,[[45,0,35,40]]],["shld,nos",61,0,[[7,0,7680,10240]]],["shld,nos",43,0,[[76,0,4,6]]],["shld,nos",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,nos",48,0,[[16,0,50,80]]],["shld,nos",45,0,[[153,0,1,1]]],["shld,nos",46,0,[[34,0,6,10]]],["shld,nos",47,0,[[35,0,6,10]]],["shld,nos",42,0,[[105,0,10,10]]],["shld,nos",62,0,[[504,0,15,25]]],["shld,nos",50,0,[[127,0,1,1]]],["shld,nos",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,nos",52,0,[[36,0,6,8]]],["shld,nos",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,nos",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,nos",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,nos",56,0,[[46,0,4,5],[45,0,15,20]]],["rin,nos",68,0,[[0,0,7,10]]],["rin,nos",69,0,[[2,0,7,10]]],["rin,nos",70,0,[[3,0,7,10]]],["rin,nos",71,0,[[1,0,7,10]]],["rin,nos",36,0,[[39,0,10,15]]],["rin,nos",37,0,[[43,0,10,15]]],["rin,nos",38,0,[[41,0,10,15]]],["rin,nos",39,0,[[45,0,10,15]]],["rin,nos",61,0,[[7,0,7680,10240]]],["rin,nos",7,0,[[80,0,15,20]]],["rin,nos",60,0,[[79,0,40,80]]],["rin,nos",46,0,[[34,0,4,6]]],["rin,nos",47,0,[[35,0,4,6]]],["rin,nos",8,0,[[86,0,2,3]]],["rin,nos",9,0,[[138,0,2,3]]],["rin,nos",3,0,[[19,0,100,150]]],["rin,nos",44,0,[[96,0,10,10]]],["rin,nos",52,0,[[36,0,3,3]]],["rin,nos",49,0,[[109,0,10,10]]],["rin,nos",57,0,[[60,0,3,4]]],["rin,nos",58,0,[[62,0,3,4]]],["rin,nos",42,0,[[105,0,10,10]]],["rin,nos",51,0,[[39,0,4,6],[41,0,4,6],[43,0,4,6],[45,0,4,6]]],["rin,nos",65,0,[[0,0,4,6],[1,0,4,6],[2,0,4,6],[3,0,4,6]]],["amul",68,0,[[0,0,6,12]]],["amul",69,0,[[2,0,6,12]]],["amul",70,0,[[3,0,6,12]]],["amul",71,0,[[1,0,6,12]]],["amul",36,0,[[39,0,15,20]]],["amul",37,0,[[43,0,15,20]]],["amul",38,0,[[41,0,15,20]]],["amul",39,0,[[45,0,15,20]]],["amul",65,0,[[0,0,6,8],[1,0,6,8],[2,0,6,8],[3,0,6,8]]],["amul",7,0,[[80,0,20,30]]],["amul",60,0,[[79,0,60,100]]],["amul",63,0,[[156,0,10,20]]],["amul",67,0,[[20,0,10,10]]],["amul",8,0,[[86,0,2,3]]],["amul",9,0,[[138,0,2,3]]],["amul",35,0,[[99,0,10,10]]],["amul",44,0,[[96,0,10,10]]],["amul",2,0,[[17,0,30,40],[18,0,30,40]]],["amul",50,0,[[127,0,1,1]]],["amul",62,0,[[504,0,10,10]]],["amul",72,0,[[40,0,2,2],[42,0,2,2],[44,0,2,2],[46,0,2,2]]],["amul",42,0,[[105,0,10,10]]],["amul",51,0,[[39,0,7,10],[41,0,7,10],[43,0,7,10],[45,0,7,10]]],["amul",45,0,[[153,0,1,1]]],["weap,sock,mag",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,sock,mag",3,0,[[19,0,150,250]]],["weap,sock,mag",4,0,[[424,0,3,6]]],["weap,sock,mag",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,sock,mag",6,0,[[91,0,-25,-50]]],["weap,sock,mag",7,0,[[80,0,20,30]]],["weap,sock,mag",8,0,[[86,0,3,5]]],["weap,sock,mag",9,0,[[138,0,3,5]]],["weap,sock,mag",16,0,[[105,0,10,10]]],["weap,sock,mag",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,sock,mag",12,0,[[333,0,7,10]]],["weap,sock,mag",13,0,[[334,0,7,10]]],["weap,sock,mag",14,0,[[335,0,7,10]]],["weap,sock,mag",15,0,[[336,0,7,10]]],["weap,sock,mag",16,0,[[105,0,20,20]]],["weap,sock,mag",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,sock,mag",91,0,[[120,0,-40,-60]]],["weap,sock,mag",19,0,[[141,0,20,30]]],["weap,sock,mag",20,0,[[93,0,30,40]]],["weap,sock,mag",21,0,[[136,0,20,30]]],["weap,sock,mag",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,sock,mag",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,sock,mag",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,sock,mag",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,sock,mag",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,sock,mag",27,0,[[127,0,1,1]]],["weap,sock,mag",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,sock,mag",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,sock,mag",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,sock,mag",31,0,[[332,0,5,5],[105,0,10,10]]],["weap,sock,rar",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,sock,rar",3,0,[[19,0,150,250]]],["weap,sock,rar",4,0,[[424,0,3,6]]],["weap,sock,rar",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,sock,rar",6,0,[[91,0,-25,-50]]],["weap,sock,rar",7,0,[[80,0,20,30]]],["weap,sock,rar",8,0,[[86,0,3,5]]],["weap,sock,rar",9,0,[[138,0,3,5]]],["weap,sock,rar",16,0,[[105,0,10,10]]],["weap,sock,rar",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,sock,rar",12,0,[[333,0,7,10]]],["weap,sock,rar",13,0,[[334,0,7,10]]],["weap,sock,rar",14,0,[[335,0,7,10]]],["weap,sock,rar",15,0,[[336,0,7,10]]],["weap,sock,rar",16,0,[[105,0,20,20]]],["weap,sock,rar",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,sock,rar",91,0,[[120,0,-40,-60]]],["weap,sock,rar",19,0,[[141,0,20,30]]],["weap,sock,rar",20,0,[[93,0,30,40]]],["weap,sock,rar",21,0,[[136,0,20,30]]],["weap,sock,rar",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,sock,rar",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,sock,rar",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,sock,rar",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,sock,rar",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,sock,rar",27,0,[[127,0,1,1]]],["weap,sock,rar",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,sock,rar",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,sock,rar",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,sock,rar",31,0,[[332,0,5,5],[105,0,10,10]]],["weap,sock,set",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,sock,set",3,0,[[19,0,150,250]]],["weap,sock,set",4,0,[[424,0,3,6]]],["weap,sock,set",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,sock,set",6,0,[[91,0,-25,-50]]],["weap,sock,set",7,0,[[80,0,20,30]]],["weap,sock,set",8,0,[[86,0,3,5]]],["weap,sock,set",9,0,[[138,0,3,5]]],["weap,sock,set",16,0,[[105,0,10,10]]],["weap,sock,set",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,sock,set",12,0,[[333,0,7,10]]],["weap,sock,set",13,0,[[334,0,7,10]]],["weap,sock,set",14,0,[[335,0,7,10]]],["weap,sock,set",15,0,[[336,0,7,10]]],["weap,sock,set",16,0,[[105,0,20,20]]],["weap,sock,set",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,sock,set",91,0,[[120,0,-40,-60]]],["weap,sock,set",19,0,[[141,0,20,30]]],["weap,sock,set",20,0,[[93,0,30,40]]],["weap,sock,set",21,0,[[136,0,20,30]]],["weap,sock,set",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,sock,set",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,sock,set",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,sock,set",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,sock,set",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,sock,set",27,0,[[127,0,1,1]]],["weap,sock,set",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,sock,set",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,sock,set",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,sock,set",31,0,[[332,0,5,5],[105,0,10,10]]],["weap,sock,uni",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,sock,uni",3,0,[[19,0,150,250]]],["weap,sock,uni",4,0,[[424,0,3,6]]],["weap,sock,uni",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,sock,uni",6,0,[[91,0,-25,-50]]],["weap,sock,uni",7,0,[[80,0,20,30]]],["weap,sock,uni",8,0,[[86,0,3,5]]],["weap,sock,uni",9,0,[[138,0,3,5]]],["weap,sock,uni",16,0,[[105,0,10,10]]],["weap,sock,uni",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,sock,uni",12,0,[[333,0,7,10]]],["weap,sock,uni",13,0,[[334,0,7,10]]],["weap,sock,uni",14,0,[[335,0,7,10]]],["weap,sock,uni",15,0,[[336,0,7,10]]],["weap,sock,uni",16,0,[[105,0,20,20]]],["weap,sock,uni",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,sock,uni",91,0,[[120,0,-40,-60]]],["weap,sock,uni",19,0,[[141,0,20,30]]],["weap,sock,uni",20,0,[[93,0,30,40]]],["weap,sock,uni",21,0,[[136,0,20,30]]],["weap,sock,uni",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,sock,uni",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,sock,uni",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,sock,uni",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,sock,uni",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,sock,uni",27,0,[[127,0,1,1]]],["weap,sock,uni",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,sock,uni",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,sock,uni",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,sock,uni",31,0,[[332,0,5,5],[105,0,10,10]]],["weap,sock,crf",2,0,[[17,0,40,80],[18,0,40,80]]],["weap,sock,crf",3,0,[[19,0,150,250]]],["weap,sock,crf",4,0,[[424,0,3,6]]],["weap,sock,crf",5,0,[[123,0,200,200],[121,0,100,150]]],["weap,sock,crf",6,0,[[91,0,-25,-50]]],["weap,sock,crf",7,0,[[80,0,20,30]]],["weap,sock,crf",8,0,[[86,0,3,5]]],["weap,sock,crf",9,0,[[138,0,3,5]]],["weap,sock,crf",16,0,[[105,0,10,10]]],["weap,sock,crf",77,0,[[124,0,200,200],[122,0,100,150]]],["weap,sock,crf",12,0,[[333,0,7,10]]],["weap,sock,crf",13,0,[[334,0,7,10]]],["weap,sock,crf",14,0,[[335,0,7,10]]],["weap,sock,crf",15,0,[[336,0,7,10]]],["weap,sock,crf",16,0,[[105,0,20,20]]],["weap,sock,crf",17,0,[[60,0,5,5],[17,0,40,60],[18,0,40,60]]],["weap,sock,crf",91,0,[[120,0,-40,-60]]],["weap,sock,crf",19,0,[[141,0,20,30]]],["weap,sock,crf",20,0,[[93,0,30,40]]],["weap,sock,crf",21,0,[[136,0,20,30]]],["weap,sock,crf",22,0,[[93,0,20,20],[17,0,80,120],[18,0,80,120]]],["weap,sock,crf",23,0,[[93,0,30,30],[136,0,20,30]]],["weap,sock,crf",24,0,[[115,0,1,1],[17,0,60,80],[18,0,60,80]]],["weap,sock,crf",25,0,[[141,0,25,25],[17,0,50,70],[18,0,50,70]]],["weap,sock,crf",26,0,[[19,0,250,250],[17,0,80,120],[18,0,80,120]]],["weap,sock,crf",27,0,[[127,0,1,1]]],["weap,sock,crf",28,0,[[329,0,5,5],[105,0,10,10]]],["weap,sock,crf",29,0,[[331,0,5,5],[105,0,10,10]]],["weap,sock,crf",30,0,[[330,0,5,5],[105,0,10,10]]],["weap,sock,crf",31,0,[[332,0,5,5],[105,0,10,10]]],["tors,sock,mag",33,0,[[16,0,50,80]]],["tors,sock,mag",7,0,[[80,0,20,30]]],["tors,sock,mag",35,0,[[99,0,20,30]]],["tors,sock,mag",36,0,[[39,0,30,35]]],["tors,sock,mag",37,0,[[43,0,30,35]]],["tors,sock,mag",38,0,[[41,0,30,35]]],["tors,sock,mag",39,0,[[45,0,30,35]]],["tors,sock,mag",10,0,[[9,0,7680,10240]]],["tors,sock,mag",62,0,[[504,0,10,20]]],["tors,sock,mag",43,0,[[76,0,4,6]]],["tors,sock,mag",44,0,[[96,0,20,20]]],["tors,sock,mag",45,0,[[153,0,1,1]]],["tors,sock,mag",46,0,[[34,0,6,10]]],["tors,sock,mag",47,0,[[35,0,6,10]]],["tors,sock,mag",48,0,[[16,0,50,80]]],["tors,sock,mag",42,0,[[105,0,20,20]]],["tors,sock,mag",50,0,[[127,0,1,1]]],["tors,sock,mag",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,sock,mag",52,0,[[36,0,6,8]]],["tors,sock,mag",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,sock,mag",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,sock,mag",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,sock,mag",56,0,[[46,0,4,5],[45,0,15,15]]],["tors,sock,rar",33,0,[[16,0,50,80]]],["tors,sock,rar",7,0,[[80,0,20,30]]],["tors,sock,rar",35,0,[[99,0,20,30]]],["tors,sock,rar",36,0,[[39,0,30,35]]],["tors,sock,rar",37,0,[[43,0,30,35]]],["tors,sock,rar",38,0,[[41,0,30,35]]],["tors,sock,rar",39,0,[[45,0,30,35]]],["tors,sock,rar",10,0,[[9,0,7680,10240]]],["tors,sock,rar",62,0,[[504,0,10,20]]],["tors,sock,rar",43,0,[[76,0,4,6]]],["tors,sock,rar",44,0,[[96,0,20,20]]],["tors,sock,rar",45,0,[[153,0,1,1]]],["tors,sock,rar",46,0,[[34,0,6,10]]],["tors,sock,rar",47,0,[[35,0,6,10]]],["tors,sock,rar",48,0,[[16,0,50,80]]],["tors,sock,rar",42,0,[[105,0,20,20]]],["tors,sock,rar",50,0,[[127,0,1,1]]],["tors,sock,rar",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,sock,rar",52,0,[[36,0,6,8]]],["tors,sock,rar",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,sock,rar",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,sock,rar",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,sock,rar",56,0,[[46,0,4,5],[45,0,15,15]]],["tors,sock,set",33,0,[[16,0,50,80]]],["tors,sock,set",7,0,[[80,0,20,30]]],["tors,sock,set",35,0,[[99,0,20,30]]],["tors,sock,set",36,0,[[39,0,30,35]]],["tors,sock,set",37,0,[[43,0,30,35]]],["tors,sock,set",38,0,[[41,0,30,35]]],["tors,sock,set",39,0,[[45,0,30,35]]],["tors,sock,set",10,0,[[9,0,7680,10240]]],["tors,sock,set",62,0,[[504,0,10,20]]],["tors,sock,set",43,0,[[76,0,4,6]]],["tors,sock,set",44,0,[[96,0,20,20]]],["tors,sock,set",45,0,[[153,0,1,1]]],["tors,sock,set",46,0,[[34,0,6,10]]],["tors,sock,set",47,0,[[35,0,6,10]]],["tors,sock,set",48,0,[[16,0,50,80]]],["tors,sock,set",42,0,[[105,0,20,20]]],["tors,sock,set",50,0,[[127,0,1,1]]],["tors,sock,set",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,sock,set",52,0,[[36,0,6,8]]],["tors,sock,set",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,sock,set",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,sock,set",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,sock,set",56,0,[[46,0,4,5],[45,0,15,15]]],["tors,sock,uni",33,0,[[16,0,50,80]]],["tors,sock,uni",7,0,[[80,0,20,30]]],["tors,sock,uni",35,0,[[99,0,20,30]]],["tors,sock,uni",36,0,[[39,0,30,35]]],["tors,sock,uni",37,0,[[43,0,30,35]]],["tors,sock,uni",38,0,[[41,0,30,35]]],["tors,sock,uni",39,0,[[45,0,30,35]]],["tors,sock,uni",10,0,[[9,0,7680,10240]]],["tors,sock,uni",62,0,[[504,0,10,20]]],["tors,sock,uni",43,0,[[76,0,4,6]]],["tors,sock,uni",44,0,[[96,0,20,20]]],["tors,sock,uni",45,0,[[153,0,1,1]]],["tors,sock,uni",46,0,[[34,0,6,10]]],["tors,sock,uni",47,0,[[35,0,6,10]]],["tors,sock,uni",48,0,[[16,0,50,80]]],["tors,sock,uni",42,0,[[105,0,20,20]]],["tors,sock,uni",50,0,[[127,0,1,1]]],["tors,sock,uni",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,sock,uni",52,0,[[36,0,6,8]]],["tors,sock,uni",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,sock,uni",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,sock,uni",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,sock,uni",56,0,[[46,0,4,5],[45,0,15,15]]],["tors,sock,crf",33,0,[[16,0,50,80]]],["tors,sock,crf",7,0,[[80,0,20,30]]],["tors,sock,crf",35,0,[[99,0,20,30]]],["tors,sock,crf",36,0,[[39,0,30,35]]],["tors,sock,crf",37,0,[[43,0,30,35]]],["tors,sock,crf",38,0,[[41,0,30,35]]],["tors,sock,crf",39,0,[[45,0,30,35]]],["tors,sock,crf",10,0,[[9,0,7680,10240]]],["tors,sock,crf",62,0,[[504,0,10,20]]],["tors,sock,crf",43,0,[[76,0,4,6]]],["tors,sock,crf",44,0,[[96,0,20,20]]],["tors,sock,crf",45,0,[[153,0,1,1]]],["tors,sock,crf",46,0,[[34,0,6,10]]],["tors,sock,crf",47,0,[[35,0,6,10]]],["tors,sock,crf",48,0,[[16,0,50,80]]],["tors,sock,crf",42,0,[[105,0,20,20]]],["tors,sock,crf",50,0,[[127,0,1,1]]],["tors,sock,crf",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["tors,sock,crf",52,0,[[36,0,6,8]]],["tors,sock,crf",53,0,[[40,0,4,5],[39,0,15,15]]],["tors,sock,crf",54,0,[[44,0,4,5],[43,0,15,15]]],["tors,sock,crf",55,0,[[42,0,4,5],[41,0,15,15]]],["tors,sock,crf",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,sock,mag",33,0,[[16,0,50,80]]],["helm,sock,mag",34,0,[[74,0,20,30]]],["helm,sock,mag",35,0,[[99,0,20,30]]],["helm,sock,mag",36,0,[[39,0,30,35]]],["helm,sock,mag",37,0,[[43,0,30,35]]],["helm,sock,mag",38,0,[[41,0,30,35]]],["helm,sock,mag",39,0,[[45,0,30,35]]],["helm,sock,mag",7,0,[[80,0,20,30]]],["helm,sock,mag",48,0,[[16,0,50,80]]],["helm,sock,mag",57,0,[[60,0,3,5]]],["helm,sock,mag",58,0,[[62,0,3,5]]],["helm,sock,mag",43,0,[[76,0,4,6]]],["helm,sock,mag",45,0,[[153,0,1,1]]],["helm,sock,mag",8,0,[[86,0,3,4]]],["helm,sock,mag",9,0,[[138,0,3,4]]],["helm,sock,mag",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,sock,mag",49,0,[[504,0,10,20]]],["helm,sock,mag",50,0,[[127,0,1,1]]],["helm,sock,mag",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,sock,mag",52,0,[[36,0,4,6]]],["helm,sock,mag",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,sock,mag",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,sock,mag",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,sock,mag",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,sock,rar",33,0,[[16,0,50,80]]],["helm,sock,rar",34,0,[[74,0,20,30]]],["helm,sock,rar",35,0,[[99,0,20,30]]],["helm,sock,rar",36,0,[[39,0,30,35]]],["helm,sock,rar",37,0,[[43,0,30,35]]],["helm,sock,rar",38,0,[[41,0,30,35]]],["helm,sock,rar",39,0,[[45,0,30,35]]],["helm,sock,rar",7,0,[[80,0,20,30]]],["helm,sock,rar",48,0,[[16,0,50,80]]],["helm,sock,rar",57,0,[[60,0,3,5]]],["helm,sock,rar",58,0,[[62,0,3,5]]],["helm,sock,rar",43,0,[[76,0,4,6]]],["helm,sock,rar",45,0,[[153,0,1,1]]],["helm,sock,rar",8,0,[[86,0,3,4]]],["helm,sock,rar",9,0,[[138,0,3,4]]],["helm,sock,rar",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,sock,rar",49,0,[[504,0,10,20]]],["helm,sock,rar",50,0,[[127,0,1,1]]],["helm,sock,rar",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,sock,rar",52,0,[[36,0,4,6]]],["helm,sock,rar",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,sock,rar",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,sock,rar",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,sock,rar",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,sock,set",33,0,[[16,0,50,80]]],["helm,sock,set",34,0,[[74,0,20,30]]],["helm,sock,set",35,0,[[99,0,20,30]]],["helm,sock,set",36,0,[[39,0,30,35]]],["helm,sock,set",37,0,[[43,0,30,35]]],["helm,sock,set",38,0,[[41,0,30,35]]],["helm,sock,set",39,0,[[45,0,30,35]]],["helm,sock,set",7,0,[[80,0,20,30]]],["helm,sock,set",48,0,[[16,0,50,80]]],["helm,sock,set",57,0,[[60,0,3,5]]],["helm,sock,set",58,0,[[62,0,3,5]]],["helm,sock,set",43,0,[[76,0,4,6]]],["helm,sock,set",45,0,[[153,0,1,1]]],["helm,sock,set",8,0,[[86,0,3,4]]],["helm,sock,set",9,0,[[138,0,3,4]]],["helm,sock,set",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,sock,set",49,0,[[504,0,10,20]]],["helm,sock,set",50,0,[[127,0,1,1]]],["helm,sock,set",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,sock,set",52,0,[[36,0,4,6]]],["helm,sock,set",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,sock,set",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,sock,set",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,sock,set",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,sock,uni",33,0,[[16,0,50,80]]],["helm,sock,uni",34,0,[[74,0,20,30]]],["helm,sock,uni",35,0,[[99,0,20,30]]],["helm,sock,uni",36,0,[[39,0,30,35]]],["helm,sock,uni",37,0,[[43,0,30,35]]],["helm,sock,uni",38,0,[[41,0,30,35]]],["helm,sock,uni",39,0,[[45,0,30,35]]],["helm,sock,uni",7,0,[[80,0,20,30]]],["helm,sock,uni",48,0,[[16,0,50,80]]],["helm,sock,uni",57,0,[[60,0,3,5]]],["helm,sock,uni",58,0,[[62,0,3,5]]],["helm,sock,uni",43,0,[[76,0,4,6]]],["helm,sock,uni",45,0,[[153,0,1,1]]],["helm,sock,uni",8,0,[[86,0,3,4]]],["helm,sock,uni",9,0,[[138,0,3,4]]],["helm,sock,uni",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,sock,uni",49,0,[[504,0,10,20]]],["helm,sock,uni",50,0,[[127,0,1,1]]],["helm,sock,uni",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,sock,uni",52,0,[[36,0,4,6]]],["helm,sock,uni",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,sock,uni",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,sock,uni",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,sock,uni",56,0,[[46,0,4,5],[45,0,15,15]]],["helm,sock,crf",33,0,[[16,0,50,80]]],["helm,sock,crf",34,0,[[74,0,20,30]]],["helm,sock,crf",35,0,[[99,0,20,30]]],["helm,sock,crf",36,0,[[39,0,30,35]]],["helm,sock,crf",37,0,[[43,0,30,35]]],["helm,sock,crf",38,0,[[41,0,30,35]]],["helm,sock,crf",39,0,[[45,0,30,35]]],["helm,sock,crf",7,0,[[80,0,20,30]]],["helm,sock,crf",48,0,[[16,0,50,80]]],["helm,sock,crf",57,0,[[60,0,3,5]]],["helm,sock,crf",58,0,[[62,0,3,5]]],["helm,sock,crf",43,0,[[76,0,4,6]]],["helm,sock,crf",45,0,[[153,0,1,1]]],["helm,sock,crf",8,0,[[86,0,3,4]]],["helm,sock,crf",9,0,[[138,0,3,4]]],["helm,sock,crf",59,0,[[19,0,150,250],[89,0,2,4]]],["helm,sock,crf",49,0,[[504,0,10,20]]],["helm,sock,crf",50,0,[[127,0,1,1]]],["helm,sock,crf",51,0,[[39,0,15,20],[41,0,15,20],[43,0,15,20],[45,0,15,20]]],["helm,sock,crf",52,0,[[36,0,4,6]]],["helm,sock,crf",53,0,[[40,0,4,5],[39,0,15,15]]],["helm,sock,crf",54,0,[[44,0,4,5],[43,0,15,15]]],["helm,sock,crf",55,0,[[42,0,4,5],[41,0,15,15]]],["helm,sock,crf",56,0,[[46,0,4,5],[45,0,15,15]]],["shld,sock,mag",64,0,[[102,0,20,20]]],["shld,sock,mag",7,0,[[80,0,20,30]]],["shld,sock,mag",35,0,[[99,0,20,30]]],["shld,sock,mag",36,0,[[39,0,35,40]]],["shld,sock,mag",37,0,[[43,0,35,40]]],["shld,sock,mag",38,0,[[41,0,35,40]]],["shld,sock,mag",39,0,[[45,0,35,40]]],["shld,sock,mag",61,0,[[7,0,7680,10240]]],["shld,sock,mag",43,0,[[76,0,4,6]]],["shld,sock,mag",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,sock,mag",48,0,[[16,0,50,80]]],["shld,sock,mag",45,0,[[153,0,1,1]]],["shld,sock,mag",46,0,[[34,0,6,10]]],["shld,sock,mag",47,0,[[35,0,6,10]]],["shld,sock,mag",42,0,[[105,0,10,10]]],["shld,sock,mag",62,0,[[504,0,15,25]]],["shld,sock,mag",50,0,[[127,0,1,1]]],["shld,sock,mag",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,sock,mag",52,0,[[36,0,6,8]]],["shld,sock,mag",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,sock,mag",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,sock,mag",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,sock,mag",56,0,[[46,0,4,5],[45,0,15,20]]],["shld,sock,rar",64,0,[[102,0,20,20]]],["shld,sock,rar",7,0,[[80,0,20,30]]],["shld,sock,rar",35,0,[[99,0,20,30]]],["shld,sock,rar",36,0,[[39,0,35,40]]],["shld,sock,rar",37,0,[[43,0,35,40]]],["shld,sock,rar",38,0,[[41,0,35,40]]],["shld,sock,rar",39,0,[[45,0,35,40]]],["shld,sock,rar",61,0,[[7,0,7680,10240]]],["shld,sock,rar",43,0,[[76,0,4,6]]],["shld,sock,rar",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,sock,rar",48,0,[[16,0,50,80]]],["shld,sock,rar",45,0,[[153,0,1,1]]],["shld,sock,rar",46,0,[[34,0,6,10]]],["shld,sock,rar",47,0,[[35,0,6,10]]],["shld,sock,rar",42,0,[[105,0,10,10]]],["shld,sock,rar",62,0,[[504,0,15,25]]],["shld,sock,rar",50,0,[[127,0,1,1]]],["shld,sock,rar",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,sock,rar",52,0,[[36,0,6,8]]],["shld,sock,rar",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,sock,rar",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,sock,rar",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,sock,rar",56,0,[[46,0,4,5],[45,0,15,20]]],["shld,sock,set",64,0,[[102,0,20,20]]],["shld,sock,set",7,0,[[80,0,20,30]]],["shld,sock,set",35,0,[[99,0,20,30]]],["shld,sock,set",36,0,[[39,0,35,40]]],["shld,sock,set",37,0,[[43,0,35,40]]],["shld,sock,set",38,0,[[41,0,35,40]]],["shld,sock,set",39,0,[[45,0,35,40]]],["shld,sock,set",61,0,[[7,0,7680,10240]]],["shld,sock,set",43,0,[[76,0,4,6]]],["shld,sock,set",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,sock,set",48,0,[[16,0,50,80]]],["shld,sock,set",45,0,[[153,0,1,1]]],["shld,sock,set",46,0,[[34,0,6,10]]],["shld,sock,set",47,0,[[35,0,6,10]]],["shld,sock,set",42,0,[[105,0,10,10]]],["shld,sock,set",62,0,[[504,0,15,25]]],["shld,sock,set",50,0,[[127,0,1,1]]],["shld,sock,set",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,sock,set",52,0,[[36,0,6,8]]],["shld,sock,set",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,sock,set",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,sock,set",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,sock,set",56,0,[[46,0,4,5],[45,0,15,20]]],["shld,sock,uni",64,0,[[102,0,20,20]]],["shld,sock,uni",7,0,[[80,0,20,30]]],["shld,sock,uni",35,0,[[99,0,20,30]]],["shld,sock,uni",36,0,[[39,0,35,40]]],["shld,sock,uni",37,0,[[43,0,35,40]]],["shld,sock,uni",38,0,[[41,0,35,40]]],["shld,sock,uni",39,0,[[45,0,35,40]]],["shld,sock,uni",61,0,[[7,0,7680,10240]]],["shld,sock,uni",43,0,[[76,0,4,6]]],["shld,sock,uni",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,sock,uni",48,0,[[16,0,50,80]]],["shld,sock,uni",45,0,[[153,0,1,1]]],["shld,sock,uni",46,0,[[34,0,6,10]]],["shld,sock,uni",47,0,[[35,0,6,10]]],["shld,sock,uni",42,0,[[105,0,10,10]]],["shld,sock,uni",62,0,[[504,0,15,25]]],["shld,sock,uni",50,0,[[127,0,1,1]]],["shld,sock,uni",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,sock,uni",52,0,[[36,0,6,8]]],["shld,sock,uni",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,sock,uni",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,sock,uni",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,sock,uni",56,0,[[46,0,4,5],[45,0,15,20]]],["shld,sock,crf",64,0,[[102,0,20,20]]],["shld,sock,crf",7,0,[[80,0,20,30]]],["shld,sock,crf",35,0,[[99,0,20,30]]],["shld,sock,crf",36,0,[[39,0,35,40]]],["shld,sock,crf",37,0,[[43,0,35,40]]],["shld,sock,crf",38,0,[[41,0,35,40]]],["shld,sock,crf",39,0,[[45,0,35,40]]],["shld,sock,crf",61,0,[[7,0,7680,10240]]],["shld,sock,crf",43,0,[[76,0,4,6]]],["shld,sock,crf",73,0,[[20,0,10,20],[102,0,10,10]]],["shld,sock,crf",48,0,[[16,0,50,80]]],["shld,sock,crf",45,0,[[153,0,1,1]]],["shld,sock,crf",46,0,[[34,0,6,10]]],["shld,sock,crf",47,0,[[35,0,6,10]]],["shld,sock,crf",42,0,[[105,0,10,10]]],["shld,sock,crf",62,0,[[504,0,15,25]]],["shld,sock,crf",50,0,[[127,0,1,1]]],["shld,sock,crf",51,0,[[39,0,20,25],[41,0,20,25],[43,0,20,25],[45,0,20,25]]],["shld,sock,crf",52,0,[[36,0,6,8]]],["shld,sock,crf",53,0,[[40,0,4,5],[39,0,15,20]]],["shld,sock,crf",54,0,[[44,0,4,5],[43,0,15,20]]],["shld,sock,crf",55,0,[[42,0,4,5],[41,0,15,20]]],["shld,sock,crf",56,0,[[46,0,4,5],[45,0,15,20]]],["misl,sock,mag",35,0,[[99,0,20,20]]],["misl,sock,mag",61,0,[[7,0,7680,10240]]],["misl,sock,mag",7,0,[[80,0,10,25]]],["misl,sock,mag",60,0,[[79,0,50,100]]],["misl,sock,mag",36,0,[[39,0,10,20]]],["misl,sock,mag",37,0,[[43,0,10,20]]],["misl,sock,mag",38,0,[[41,0,10,20]]],["misl,sock,mag",39,0,[[45,0,10,20]]],["misl,sock,mag",3,0,[[19,0,50,100]]],["misl,sock,mag",66,0,[[116,0,10,20]]],["misl,sock,mag",63,0,[[156,0,10,15]]],["misl,sock,mag",12,0,[[333,0,5,10]]],["misl,sock,mag",14,0,[[335,0,5,10]]],["misl,sock,mag",57,0,[[60,0,2,4]]],["misl,sock,mag",58,0,[[62,0,2,4]]],["misl,sock,mag",44,0,[[96,0,10,10]]],["misl,sock,mag",74,0,[[21,0,10,15],[23,0,10,15],[159,0,10,15]]],["misl,sock,mag",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10]]],["misl,sock,mag",62,0,[[504,0,10,10]]],["misl,sock,mag",75,0,[[22,0,10,15],[24,0,10,15],[160,0,10,15]]],["misl,sock,mag",2,0,[[17,0,30,40],[18,0,30,40]]],["misl,sock,mag",76,0,[[115,0,1,1]]],["misl,sock,mag",20,0,[[93,0,10,10]]],["misl,sock,mag",50,0,[[127,0,1,1]]],["misl,sock,rar",35,0,[[99,0,20,20]]],["misl,sock,rar",61,0,[[7,0,7680,10240]]],["misl,sock,rar",7,0,[[80,0,10,25]]],["misl,sock,rar",60,0,[[79,0,50,100]]],["misl,sock,rar",36,0,[[39,0,10,20]]],["misl,sock,rar",37,0,[[43,0,10,20]]],["misl,sock,rar",38,0,[[41,0,10,20]]],["misl,sock,rar",39,0,[[45,0,10,20]]],["misl,sock,rar",3,0,[[19,0,50,100]]],["misl,sock,rar",66,0,[[116,0,10,20]]],["misl,sock,rar",63,0,[[156,0,10,15]]],["misl,sock,rar",12,0,[[333,0,5,10]]],["misl,sock,rar",14,0,[[335,0,5,10]]],["misl,sock,rar",57,0,[[60,0,2,4]]],["misl,sock,rar",58,0,[[62,0,2,4]]],["misl,sock,rar",44,0,[[96,0,10,10]]],["misl,sock,rar",74,0,[[21,0,10,15],[23,0,10,15],[159,0,10,15]]],["misl,sock,rar",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10]]],["misl,sock,rar",62,0,[[504,0,10,10]]],["misl,sock,rar",75,0,[[22,0,10,15],[24,0,10,15],[160,0,10,15]]],["misl,sock,rar",2,0,[[17,0,30,40],[18,0,30,40]]],["misl,sock,rar",76,0,[[115,0,1,1]]],["misl,sock,rar",20,0,[[93,0,10,10]]],["misl,sock,rar",50,0,[[127,0,1,1]]],["misl,sock,crf",35,0,[[99,0,20,20]]],["misl,sock,crf",61,0,[[7,0,7680,10240]]],["misl,sock,crf",7,0,[[80,0,10,25]]],["misl,sock,crf",60,0,[[79,0,50,100]]],["misl,sock,crf",36,0,[[39,0,10,20]]],["misl,sock,crf",37,0,[[43,0,10,20]]],["misl,sock,crf",38,0,[[41,0,10,20]]],["misl,sock,crf",39,0,[[45,0,10,20]]],["misl,sock,crf",3,0,[[19,0,50,100]]],["misl,sock,crf",66,0,[[116,0,10,20]]],["misl,sock,crf",63,0,[[156,0,10,15]]],["misl,sock,crf",12,0,[[333,0,5,10]]],["misl,sock,crf",14,0,[[335,0,5,10]]],["misl,sock,crf",57,0,[[60,0,2,4]]],["misl,sock,crf",58,0,[[62,0,2,4]]],["misl,sock,crf",44,0,[[96,0,10,10]]],["misl,sock,crf",74,0,[[21,0,10,15],[23,0,10,15],[159,0,10,15]]],["misl,sock,crf",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10]]],["misl,sock,crf",62,0,[[504,0,10,10]]],["misl,sock,crf",75,0,[[22,0,10,15],[24,0,10,15],[160,0,10,15]]],["misl,sock,crf",2,0,[[17,0,30,40],[18,0,30,40]]],["misl,sock,crf",76,0,[[115,0,1,1]]],["misl,sock,crf",20,0,[[93,0,10,10]]],["misl,sock,crf",50,0,[[127,0,1,1]]],["misl,sock,uni",35,0,[[99,0,20,20]]],["misl,sock,uni",61,0,[[7,0,7680,10240]]],["misl,sock,uni",7,0,[[80,0,10,25]]],["misl,sock,uni",60,0,[[79,0,50,100]]],["misl,sock,uni",36,0,[[39,0,10,20]]],["misl,sock,uni",37,0,[[43,0,10,20]]],["misl,sock,uni",38,0,[[41,0,10,20]]],["misl,sock,uni",39,0,[[45,0,10,20]]],["misl,sock,uni",3,0,[[19,0,50,100]]],["misl,sock,uni",66,0,[[116,0,10,20]]],["misl,sock,uni",63,0,[[156,0,10,15]]],["misl,sock,uni",12,0,[[333,0,5,10]]],["misl,sock,uni",14,0,[[335,0,5,10]]],["misl,sock,uni",57,0,[[60,0,2,4]]],["misl,sock,uni",58,0,[[62,0,2,4]]],["misl,sock,uni",44,0,[[96,0,10,10]]],["misl,sock,uni",74,0,[[21,0,10,15],[23,0,10,15],[159,0,10,15]]],["misl,sock,uni",51,0,[[39,0,5,10],[41,0,5,10],[43,0,5,10],[45,0,5,10]]],["misl,sock,uni",62,0,[[504,0,10,10]]],["misl,sock,uni",75,0,[[22,0,10,15],[24,0,10,15],[160,0,10,15]]],["misl,sock,uni",2,0,[[17,0,30,40],[18,0,30,40]]],["misl,sock,uni",76,0,[[115,0,1,1]]],["misl,sock,uni",20,0,[[93,0,10,10]]],["misl,sock,uni",50,0,[[127,0,1,1]]],["t1me",78,0,[[449,0,4,8],[372,0,30,40],[373,0,4,6]]],["t1me",79,0,[[450,0,1,1],[405,0,10,15],[372,0,30,40],[373,0,6,8]]],["t1me",80,0,[[451,0,-15,-5],[452,0,-15,-5],[372,0,30,40],[375,0,10,15]]],["t1me",81,0,[[456,0,-10,-5],[372,0,30,40],[375,0,10,15]]],["t1me",82,0,[[451,0,20,30],[452,0,20,30],[457,0,20,30],[375,0,10,15]]],["t1me",83,0,[[370,0,50,50],[371,0,50,50],[375,0,10,15]]],["t1me",84,0,[[372,0,60,80]]],["t1me",85,0,[[374,0,1,1],[372,0,15,20]]],["t1me",86,0,[[375,0,30,40]]],["t1me",87,0,[[418,0,-3,-2],[419,0,-3,-2],[420,0,-3,-2],[421,0,-3,-2],[372,0,30,40],[375,0,10,15]]],["t1me",88,0,[[494,0,1,1]]],["t2me",78,0,[[449,0,8,12],[372,0,40,50],[373,0,6,8]]],["t2me",79,0,[[450,0,1,1],[405,0,15,20],[372,0,40,50],[373,0,8,10]]],["t2me",80,0,[[451,0,-20,-15],[452,0,-20,-15],[372,0,40,50],[375,0,15,20]]],["t2me",81,0,[[456,0,-15,-10],[372,0,40,50],[375,0,15,20]]],["t2me",82,0,[[451,0,30,40],[452,0,30,40],[457,0,30,40],[375,0,15,20]]],["t2me",83,0,[[370,0,75,75],[371,0,75,75],[375,0,15,20]]],["t2me",84,0,[[372,0,80,100]]],["t2me",85,0,[[374,0,1,1],[372,0,20,25]]],["t2me",86,0,[[375,0,40,50]]],["t2me",87,0,[[418,0,-4,-3],[419,0,-4,-3],[420,0,-4,-3],[421,0,-4,-3],[372,0,40,50],[375,0,15,20]]],["t2me",88,0,[[494,0,1,1]]],["t3me",78,0,[[449,0,12,16],[372,0,50,60],[373,0,8,10]]],["t3me",79,0,[[450,0,1,1],[405,0,20,25],[372,0,50,60],[373,0,10,12]]],["t3me",80,0,[[451,0,-20,-20],[452,0,-20,-20],[372,0,50,60],[375,0,20,25]]],["t3me",81,0,[[456,0,-20,-15],[372,0,50,60],[375,0,20,25]]],["t3me",82,0,[[451,0,40,50],[452,0,40,50],[457,0,40,50],[375,0,20,25]]],["t3me",83,0,[[370,0,100,100],[371,0,100,100],[375,0,20,25]]],["t3me",84,0,[[372,0,100,120]]],["t3me",85,0,[[374,0,1,1],[372,0,25,30]]],["t3me",86,0,[[375,0,50,60]]],["t3me",87,0,[[418,0,-5,-4],[419,0,-5,-4],[420,0,-5,-4],[421,0,-5,-4],[372,0,50,60],[375,0,20,25]]],["t3me",88,0,[[494,0,1,1]]],["t4me",78,0,[[449,0,15,20],[372,0,50,60],[373,0,8,10]]],["t4me",79,0,[[450,0,1,1],[405,0,25,35],[372,0,50,60],[373,0,10,12]]],["t4me",80,0,[[451,0,-20,-20],[452,0,-20,-20],[372,0,50,60],[375,0,20,25]]],["t4me",81,0,[[456,0,-20,-15],[372,0,50,60],[375,0,20,25]]],["t4me",82,0,[[451,0,40,50],[452,0,40,50],[457,0,40,50],[375,0,20,25]]],["t4me",83,0,[[370,0,100,100],[371,0,100,100],[375,0,20,25]]],["t4me",84,0,[[372,0,100,120]]],["t4me",85,0,[[374,0,1,1],[372,0,25,30]]],["t4me",86,0,[[375,0,50,60]]],["t4me",87,0,[[418,0,-5,-4],[419,0,-5,-4],[420,0,-5,-4],[421,0,-5,-4],[372,0,50,60],[375,0,20,25]]]],"brickFams":{"6bs":[["bst","8bs","6bs"],-1],"6cs":[["cst","8cs","6cs"],-1],"6ls":[["lst","8ls","6ls"],-1],"6ss":[["sst","8ss","6ss"],-1],"6ws":[["wst","8ws","6ws"],-1],"72a":[["2ax","92a","72a"],-1],"72h":[["2hs","92h","72h"],-1],"7ar":[["ktr","9ar","7ar"],6],"7ax":[["axe","9ax","7ax"],-1],"7b7":[["bsw","9b9","7b7"],-1],"7b8":[["bal","9b8","7b8"],-1],"7ba":[["bax","9ba","7ba"],-1],"7bk":[["bkf","9bk","7bk"],-1],"7bl":[["bld","9bl","7bl"],-1],"7br":[["brn","9br","7br"],-1],"7bs":[["bsd","9bs","7bs"],-1],"7bt":[["btx","9bt","7bt"],-1],"7bw":[["bwn","9bw","7bw"],-1],"7cl":[["clb","9cl","7cl"],-1],"7cm":[["clm","9cm","7cm"],-1],"7cr":[["crs","9cr"],-1],"7cs":[["ces","9cs","7cs"],6],"7dg":[["dgr","9dg","7dg"],-1],"7di":[["dir","9di","7di"],-1],"7fb":[["flb","9fb","7fb"],-1],"7fc":[["flc","9fc","7fc"],-1],"7fl":[["fla","9fl","7fl"],-1],"7ga":[["gax","9ga","7ga"],-1],"7gd":[["gsd","9gd","7gd"],-1],"7gi":[["gix","9gi","7gi"],-1],"7gl":[["glv","9gl","7gl"],-1],"7gm":[["gma","9gm","7gm"],-1],"7gs":[["gis","9gs","7gs"],-1],"7gw":[["gwn","9gw","7gw"],-1],"7h7":[["hal","9h9","7h7"],-1],"7ha":[["hax","9ha","7ha"],-1],"7ja":[["jav","9ja","7ja"],-1],"7kr":[["kri","9kr","7kr"],-1],"7la":[["lax","9la","7la"],-1],"7ls":[["lsd","9ls","7ls"],-1],"7lw":[["clw","9lw","7lw"],6],"7m7":[["mau","9m9","7m7"],-1],"7ma":[["mac","9ma","7ma"],-1],"7mp":[["mpi","9mp","7mp"],-1],"7mt":[["mst","9mt","7mt"],-1],"7o7":[["bar","9b7","7o7"],-1],"7p7":[["pik","9p9","7p7"],-1],"7pa":[["pax","9pa","7pa"],-1],"7pi":[["pil","9pi","7pi"],-1],"7qr":[["skr","9qr","7qr"],6],"7qs":[["gsc","9qs","7qs"],-1],"7s7":[["ssp","9s9","7s7"],-1],"7s8":[["scy","9s8","7s8"],-1],"7sb":[["sbr","9sb","7sb"],-1],"7sc":[["scp","9sc","7sc"],-1],"7sm":[["scm","9sm","7sm"],-1],"7sp":[["spc","9sp","7sp"],-1],"7sr":[["spr","9sr","7sr"],-1],"7ss":[["ssd","9ss","7ss"],-1],"7st":[["spt","9st","7st"],-1],"7ta":[["tax","9ta","7ta"],-1],"7tk":[["tkf","9tk","7tk"],-1],"7tr":[["tri","9tr","7tr"],-1],"7ts":[["tsp","9ts","7ts"],-1],"7tw":[["btl","9tw","7tw"],6],"7vo":[["vou","9vo","7vo"],-1],"7wa":[["wax","9wa","7wa"],-1],"7wb":[["wrb","9wb","7wb"],6],"7wc":[["wsc","9wc","7wc"],-1],"7wd":[["wsd","9wd","7wd"],-1],"7wh":[["whm","9wh","7wh"],-1],"7wn":[["wnd","9wn","7wn"],-1],"7ws":[["wsp","9ws","7ws"],-1],"7xf":[["axf","9xf","7xf"],6],"7yw":[["ywn","9yw","7yw"],-1],"amd":[["am3","am8","amd"],0],"ame":[["am4","am9","ame"],0],"amf":[["am5","ama","amf"],0],"obb":[["ob1","ob6","obb"],1],"obc":[["ob2","ob7","obc"],1],"obd":[["ob3","ob8","obd"],1],"obe":[["ob4","ob9","obe"],1],"obf":[["ob5","oba","obf"],1]},"craftTypes":["amul","belt","boot","glov","helm","misl","ring","shld","tors","weap"],"extraUniques":[["UNI","Annihilus","cm1"],["UNI","Hellfire Torch","cm2"],["UNI","Gheed's Fortune","cm3"],["UNI","Rainbow Facet","jew"]]},"mapStats":[[370,"map-play-mag-gold%",5,110,[]],[371,"map-play-mag-gold%",5,110,[]],[372,"map-glob-density",8,120,[]],[373,"map-play-addxp",3,24,[]],[374,"map-glob-arealevel",1,1,[]],[375,"map-glob-monsterrarity",10,90,[]],[388,"map-mon-extra-fire",5,30,[]],[389,"map-mon-extra-ltng",5,30,[]],[390,"map-mon-extra-cold",5,30,[]],[391,"map-mon-extra-pois",5,30,[]],[392,"map-mon-att-cast-speed",40,150,[]],[393,"map-mon-att-cast-speed",40,150,[]],[394,"map-mon-att-pierce",30,135,[]],[395,"map-mon-ac%",50,300,[]],[396,"map-mon-abs-fire%",4,15,[]],[397,"map-mon-abs-ltng%",4,15,[]],[398,"map-mon-abs-mag%",4,15,[]],[399,"map-mon-abs-cold%",4,15,[]],[400,"map-mon-red-dmg",100,900,[]],[401,"map-mon-velocity%",20,75,[]],[402,"map-mon-regen",1024,3840,[]],[403,"map-mon-lifesteal-hp%",4,32,[]],[404,"map-mon-balance1",40,150,[]],[405,"map-mon-lifesteal-hp%",4,40,[]],[406,"map-mon-att-pierce",30,127,[]],[407,"map-mon-openwounds",5,30,[]],[408,"map-mon-crush",15,68,[]],[409,"map-mon-curseresist-hp%",20,120,[]],[410,"map-play-ac%",-60,-20,[]],[411,"map-play-balance1",-60,-10,[]],[412,"map-play-block",-60,-10,[]],[413,"map-play-regen",-120,-30,[]],[418,"map-play-res-all-max",-5,-2,[]],[419,"map-play-res-all-max",-5,-2,[]],[420,"map-play-res-all-max",-5,-2,[]],[421,"map-play-res-all-max",-5,-2,[]],[426,"map-mon-ed%",10,38,[]],[427,"map-mon-splash",100,127,[22913,22914]],[428,"map-play-res-all",-38,-10,[]],[429,"map-play-res-all",-38,-10,[]],[430,"map-play-res-all",-38,-10,[]],[431,"map-play-res-all",-38,-10,[]],[432,"map-mon-phys-as-extra-ltng",60,150,[]],[433,"map-mon-phys-as-extra-cold",60,150,[]],[434,"map-mon-phys-as-extra-fire",60,150,[]],[435,"map-mon-phys-as-extra-pois",123,308,[]],[436,"map-mon-phys-as-extra-mag",8,21,[]],[437,"map-glob-add-mon-doll",690,690,[]],[438,"map-glob-add-mon-succ",885,885,[]],[439,"map-glob-add-mon-vamp",1170,1170,[]],[440,"map-glob-add-mon-cow",391,391,[]],[441,"map-glob-add-mon-horde",698,698,[]],[442,"map-glob-add-mon-ghost",1111,1111,[]],[449,"map-mon-deadlystrike",4,20,[]],[450,"map-mon-nofreeze-hp%",1,1,[]],[451,"map-play-swing-cast",-20,-5,[]],[451,"map-play-speed-all",20,50,[]],[452,"map-play-swing-cast",-20,-5,[]],[452,"map-play-speed-all",20,50,[]],[456,"map-play-damageresist",-20,-5,[]],[457,"map-play-speed-all",20,50,[]],[470,"map-glob-add-mon-souls",918,918,[]],[471,"map-glob-add-mon-fetish",785,785,[]],[494,"map-mon-dropjewelry",1,1,[]],[495,"map-mon-dropweapons",3,10,[]],[496,"map-mon-droparmor",2,10,[]],[497,"map-mon-dropcrafting",2,7,[]],[498,"map-glob-extra-boss",1,1,[]],[499,"map-glob-add-mon-shriek",1169,1169,[]]],"assets":{"v":1,"fonts":{"label":{"id":16,"atlas":"ExocetBlizzard","size":14.5,"weight":1.01,"spacing":0.0,"lineHeight":1.1,"shadow":0.356,"offX":0.07,"offY":-0.22,"symbolOff":0.05},"hover":{"id":14,"atlas":"ExocetBlizzard","size":14.5,"weight":1.01,"spacing":0.0,"lineHeight":1.1,"shadow":0.356,"offX":0.07,"offY":-0.2,"symbolOff":0.05},"hoverSmall":{"id":15,"atlas":"ExocetBlizzard","size":11.2,"weight":1.01,"spacing":0.0,"lineHeight":1.1,"shadow":0.4,"offX":0.0,"offY":-0.2,"symbolOff":0.05},"chat":{"id":13,"atlas":"Formal436BT","size":11.15,"weight":1.092,"spacing":0.117,"lineHeight":2.197,"shadow":0.4,"offX":0.024,"offY":-0.172,"symbolOff":0.02}},"atlases":{"ExocetBlizzard":{"file":"font-exocet.png","w":512,"h":564,"em":32,"glyphs":{"32":[0.408,0.0,0.0,0.0,0.0,0,0,0,0],"33":[0.408,-0.17538,-0.31488,0.54338,0.90387,154.5,189.5,177.5,228.5],"34":[0.534,-0.20175,0.09175,0.73575,0.90425,178.5,509.5,208.5,535.5],"35":[0.53,-0.21938,-0.15812,0.74938,0.87313,269.5,436.5,300.5,469.5],"36":[0.611,-0.15475,-0.35463,0.78275,0.92663,451.5,98.5,481.5,139.5],"37":[0.817,-0.23212,-0.28612,1.04913,0.87013,346.5,315.5,387.5,352.5],"38":[0.745,-0.16525,-0.30175,1.02225,0.88575,434.5,232.5,472.5,270.5],"39":[0.32,-0.19937,0.09025,0.51938,0.90275,211.5,509.5,234.5,535.5],"40":[0.48,-0.0915,-0.41563,0.6585,0.99062,226.5,0.5,250.5,45.5],"41":[0.48,-0.1785,-0.41563,0.5715,0.99062,253.5,0.5,277.5,45.5],"42":[0.456,-0.2095,-0.01963,0.6655,0.88662,1.5,509.5,29.5,538.5],"43":[0.643,-0.13212,-0.14812,0.77413,0.75813,32.5,509.5,61.5,538.5],"44":[0.32,-0.217,-0.38075,0.533,0.43175,237.5,509.5,261.5,535.5],"45":[0.549,-0.13175,-0.0695,0.68075,0.6805,292.5,509.5,318.5,533.5],"46":[0.32,-0.215,-0.321,0.535,0.429,321.5,509.5,345.5,533.5],"47":[0.403,-0.2955,-0.46112,0.7045,0.94512,280.5,0.5,312.5,45.5],"48":[0.838,-0.17475,-0.30175,1.01275,0.88575,1.5,274.5,39.5,312.5],"49":[0.463,-0.15912,-0.28612,0.62213,0.87013,389.5,315.5,414.5,352.5],"50":[0.599,-0.19138,-0.29475,0.77738,0.89275,42.5,274.5,73.5,312.5],"51":[0.595,-0.18188,-0.30775,0.78687,0.87975,76.5,274.5,107.5,312.5],"52":[0.605,-0.24163,-0.28675,0.78963,0.90075,110.5,274.5,143.5,312.5],"53":[0.595,-0.17025,-0.30775,0.76725,0.87975,146.5,274.5,176.5,312.5],"54":[0.602,-0.18338,-0.30675,0.78538,0.88075,179.5,274.5,210.5,312.5],"55":[0.634,-0.1855,-0.28712,0.8145,0.86913,417.5,315.5,449.5,352.5],"56":[0.612,-0.17838,-0.30175,0.79038,0.88575,213.5,274.5,244.5,312.5],"57":[0.602,-0.18338,-0.29675,0.78538,0.89075,247.5,274.5,278.5,312.5],"58":[0.32,-0.215,-0.31562,0.535,0.71563,303.5,436.5,327.5,469.5],"59":[0.32,-0.217,-0.37537,0.533,0.71837,178.5,396.5,202.5,431.5],"60":[0.44,-0.212,-0.25488,0.663,0.83888,205.5,396.5,233.5,431.5],"61":[0.549,-0.163,-0.132,0.712,0.743,147.5,509.5,175.5,537.5],"62":[0.439,-0.221,-0.25488,0.654,0.83888,236.5,396.5,264.5,431.5],"63":[0.578,-0.18862,-0.30875,0.71763,0.87875,281.5,274.5,310.5,312.5],"64":[0.8,-0.17263,-0.30175,0.98362,0.88575,313.5,274.5,350.5,312.5],"65":[0.777,-0.25362,-0.3265,1.02763,0.9235,322.5,145.5,363.5,185.5],"66":[0.596,-0.17888,-0.28612,0.78987,0.87013,451.5,315.5,482.5,352.5],"67":[0.699,-0.17575,-0.30175,0.88675,0.88575,1.5,355.5,35.5,393.5],"68":[0.749,-0.17338,-0.28563,0.92038,0.87062,37.5,356.5,72.5,393.5],"69":[0.669,-0.15688,-0.36012,0.81188,0.92112,1.5,145.5,32.5,186.5],"70":[0.614,-0.15688,-0.35963,0.81188,0.92163,35.5,145.5,66.5,186.5],"71":[0.72,-0.17175,-0.30175,0.89075,0.88575,353.5,274.5,387.5,312.5],"72":[0.713,-0.17475,-0.28612,0.88775,0.87013,75.5,356.5,109.5,393.5],"73":[0.443,-0.16912,-0.28612,0.61213,0.87013,112.5,356.5,137.5,393.5],"74":[0.443,-0.16912,-0.52513,0.61213,0.88113,315.5,0.5,340.5,45.5],"75":[0.676,-0.17288,-0.28612,0.92087,0.87013,140.5,356.5,175.5,393.5],"76":[0.585,-0.17738,-0.3685,0.79138,0.8815,366.5,145.5,397.5,185.5],"77":[0.932,-0.17463,-0.28612,1.10662,0.87013,178.5,356.5,219.5,393.5],"78":[0.783,-0.18612,-0.28612,0.97013,0.87013,222.5,356.5,259.5,393.5],"79":[0.838,-0.17475,-0.30175,1.01275,0.88575,390.5,274.5,428.5,312.5],"80":[0.578,-0.17788,-0.28612,0.79087,0.87013,262.5,356.5,293.5,393.5],"81":[0.838,-0.17475,-0.41975,1.01275,0.89275,333.5,98.5,371.5,140.5],"82":[0.692,-0.18212,-0.28612,0.97413,0.87013,296.5,356.5,333.5,393.5],"83":[0.59,-0.17375,-0.30425,0.76375,0.88325,431.5,274.5,461.5,312.5],"84":[0.739,-0.20863,-0.29337,0.94763,0.92538,180.5,189.5,217.5,228.5],"85":[0.883,-0.19862,-0.30825,1.08262,0.87925,463.5,274.5,504.5,312.5],"86":[0.796,-0.24263,-0.31575,1.03863,0.87175,1.5,315.5,42.5,353.5],"87":[1.052,-0.25675,-0.31575,1.30575,0.87175,45.5,315.5,95.5,353.5],"88":[0.845,-0.202,-0.335,1.048,0.915,400.5,145.5,440.5,185.5],"89":[0.792,-0.234,-0.29487,1.016,0.92388,220.5,189.5,260.5,228.5],"90":[0.674,-0.17363,-0.333,0.85762,0.917,443.5,145.5,476.5,185.5],"91":[0.48,-0.0915,-0.4,0.6585,0.975,343.5,1.5,367.5,45.5],"92":[0.404,-0.2955,-0.46112,0.7045,0.94512,370.5,0.5,402.5,45.5],"93":[0.48,-0.1785,-0.4,0.5715,0.975,405.5,1.5,429.5,45.5],"94":[0.478,-0.15463,0.20037,0.62662,0.85662,432.5,509.5,457.5,530.5],"95":[0.437,-0.29763,-0.469,0.73362,0.156,59.5,541.5,92.5,561.5],"96":[0.458,-0.16162,0.39838,0.61962,1.05462,460.5,509.5,485.5,530.5],"97":[0.613,-0.27163,-0.32688,0.88462,0.76687,267.5,396.5,304.5,431.5],"98":[0.537,-0.19725,-0.29363,0.74025,0.73762,329.5,436.5,359.5,469.5],"99":[0.562,-0.20237,-0.30875,0.76638,0.75375,410.5,396.5,441.5,430.5],"100":[0.627,-0.20112,-0.29363,0.83013,0.73762,362.5,436.5,395.5,469.5],"101":[0.55,-0.20575,-0.3515,0.73175,0.7735,35.5,396.5,65.5,432.5],"102":[0.502,-0.21375,-0.3535,0.72375,0.7715,68.5,396.5,98.5,432.5],"103":[0.576,-0.19937,-0.29212,0.76938,0.73913,398.5,436.5,429.5,469.5],"104":[0.644,-0.19362,-0.29412,0.83763,0.73713,432.5,436.5,465.5,469.5],"105":[0.366,-0.192,-0.29363,0.558,0.73762,468.5,436.5,492.5,469.5],"106":[0.364,-0.20862,-0.48037,0.57263,0.73838,263.5,189.5,288.5,228.5],"107":[0.564,-0.19763,-0.29363,0.83363,0.73762,1.5,473.5,34.5,506.5],"108":[0.516,-0.19475,-0.35487,0.74275,0.73888,307.5,396.5,337.5,431.5],"109":[0.835,-0.19188,-0.29363,1.02687,0.73762,37.5,473.5,76.5,506.5],"110":[0.684,-0.20488,-0.29412,0.88887,0.73713,79.5,473.5,114.5,506.5],"111":[0.652,-0.20525,-0.30625,0.85725,0.75625,444.5,396.5,478.5,430.5],"112":[0.51,-0.19475,-0.29363,0.74275,0.73762,117.5,473.5,147.5,506.5],"113":[0.652,-0.20525,-0.381,0.85725,0.744,101.5,396.5,135.5,432.5],"114":[0.574,-0.20625,-0.29412,0.85625,0.73713,150.5,473.5,184.5,506.5],"115":[0.448,-0.2155,-0.29463,0.6595,0.73662,187.5,473.5,215.5,506.5],"116":[0.568,-0.24725,-0.28875,0.81525,0.77375,1.5,436.5,35.5,470.5],"117":[0.656,-0.21888,-0.29812,0.87488,0.73313,218.5,473.5,253.5,506.5],"118":[0.572,-0.26088,-0.32125,0.83288,0.74125,38.5,436.5,73.5,470.5],"119":[0.794,-0.27487,-0.31975,1.06888,0.74275,76.5,436.5,119.5,470.5],"120":[0.618,-0.22225,-0.33337,0.84025,0.76038,340.5,396.5,374.5,431.5],"121":[0.581,-0.25637,-0.29525,0.83737,0.76725,122.5,436.5,157.5,470.5],"122":[0.52,-0.20175,-0.32488,0.73575,0.76887,377.5,396.5,407.5,431.5],"123":[0.495,-0.195,-0.4,0.68,0.975,432.5,1.5,460.5,45.5],"124":[0.308,-0.1605,-0.4925,0.4645,1.0075,1.5,0.5,21.5,48.5],"125":[0.495,-0.185,-0.4,0.69,0.975,463.5,1.5,491.5,45.5],"126":[0.449,-0.19287,-0.03413,0.65087,0.62213,1.5,541.5,28.5,562.5],"160":[0.408,0.0,0.0,0.0,0.0,0,0,0,0],"161":[0.409,-0.13487,-0.31988,0.58388,0.89887,291.5,189.5,314.5,228.5],"162":[0.333,-0.28662,-0.31875,0.61962,0.86875,98.5,315.5,127.5,353.5],"163":[0.62,-0.14688,-0.33488,0.82188,0.88387,317.5,189.5,348.5,228.5],"165":[0.792,-0.234,-0.29487,1.016,0.92388,351.5,189.5,391.5,228.5],"166":[0.236,-0.18088,-0.48975,0.41287,0.94775,68.5,0.5,87.5,46.5],"167":[0.59,-0.17375,-0.42475,0.76375,0.88775,374.5,98.5,404.5,140.5],"168":[0.458,-0.19337,0.37925,0.65038,1.06675,375.5,509.5,402.5,531.5],"169":[0.838,-0.17475,-0.30175,1.01275,0.88575,130.5,315.5,168.5,353.5],"170":[0.551,-0.25725,-0.15825,0.80525,0.90425,160.5,436.5,194.5,470.5],"171":[0.623,-0.1765,-0.19237,0.8235,0.77638,396.5,473.5,428.5,504.5],"174":[0.609,-0.21063,-0.15112,0.82063,0.88013,256.5,473.5,289.5,506.5],"175":[0.458,-0.16162,0.4125,0.61962,1.0375,95.5,541.5,120.5,561.5],"176":[0.336,-0.23825,0.07275,0.57425,0.88525,263.5,509.5,289.5,535.5],"178":[0.419,-0.21075,-0.03613,0.60175,0.87013,64.5,509.5,90.5,538.5],"179":[0.422,-0.18725,-0.04013,0.62525,0.86613,93.5,509.5,119.5,538.5],"180":[0.458,-0.16162,0.39838,0.61962,1.05462,31.5,541.5,56.5,562.5],"181":[0.884,-0.19812,-0.43375,1.08313,0.87875,407.5,98.5,448.5,140.5],"182":[0.609,-0.221,-0.41263,0.779,0.86862,69.5,145.5,101.5,186.5],"183":[0.32,-0.215,-0.07,0.535,0.68,348.5,509.5,372.5,533.5],"184":[0.458,-0.1465,-0.42625,0.6035,0.26125,405.5,509.5,429.5,531.5],"185":[0.374,-0.17025,-0.03613,0.51725,0.87013,122.5,509.5,144.5,538.5],"186":[0.587,-0.207,-0.117,0.793,0.883,361.5,473.5,393.5,505.5],"187":[0.623,-0.2015,-0.19237,0.7985,0.77638,431.5,473.5,463.5,504.5],"188":[0.797,-0.18012,-0.28663,0.97613,0.86962,336.5,356.5,373.5,393.5],"189":[0.799,-0.18775,-0.28563,0.99975,0.87062,376.5,356.5,414.5,393.5],"190":[0.876,-0.1825,-0.28712,1.0675,0.86913,417.5,356.5,457.5,393.5],"191":[0.578,-0.13962,-0.29475,0.76663,0.89275,171.5,315.5,200.5,353.5],"192":[0.777,-0.25362,-0.33663,1.02763,1.06963,1.5,50.5,42.5,95.5],"193":[0.777,-0.25362,-0.33663,1.02763,1.06963,45.5,50.5,86.5,95.5],"194":[0.777,-0.25362,-0.33663,1.02763,1.06963,89.5,50.5,130.5,95.5],"195":[0.777,-0.25362,-0.322,1.02763,1.053,133.5,51.5,174.5,95.5],"196":[0.777,-0.25362,-0.33412,1.02763,1.07212,177.5,50.5,218.5,95.5],"197":[0.777,-0.25362,-0.33637,1.02763,1.13238,24.5,0.5,65.5,47.5],"198":[0.864,-0.2445,-0.36163,1.0055,0.91963,104.5,145.5,144.5,186.5],"199":[0.699,-0.17575,-0.38662,0.88675,0.89463,147.5,145.5,181.5,186.5],"200":[0.669,-0.15688,-0.36875,0.81188,1.06875,90.5,0.5,121.5,46.5],"201":[0.669,-0.15688,-0.36875,0.81188,1.06875,124.5,0.5,155.5,46.5],"202":[0.669,-0.15688,-0.36875,0.81188,1.06875,158.5,0.5,189.5,46.5],"203":[0.669,-0.15688,-0.36625,0.81188,1.07125,192.5,0.5,223.5,46.5],"204":[0.443,-0.21125,-0.28637,0.60125,1.05737,133.5,98.5,159.5,141.5],"205":[0.443,-0.15825,-0.28637,0.65425,1.05737,162.5,98.5,188.5,141.5],"206":[0.443,-0.18475,-0.28637,0.62775,1.05737,191.5,98.5,217.5,141.5],"207":[0.443,-0.20037,-0.28387,0.64338,1.05988,220.5,98.5,247.5,141.5],"208":[0.761,-0.182,-0.28563,0.943,0.87062,460.5,356.5,496.5,393.5],"209":[0.783,-0.18612,-0.28737,0.97013,1.05638,250.5,98.5,287.5,141.5],"210":[0.838,-0.17475,-0.3085,1.01275,1.0665,221.5,51.5,259.5,95.5],"211":[0.838,-0.17475,-0.3085,1.01275,1.0665,262.5,51.5,300.5,95.5],"212":[0.838,-0.17475,-0.3085,1.01275,1.0665,303.5,51.5,341.5,95.5],"213":[0.838,-0.17475,-0.3095,1.01275,1.0655,344.5,51.5,382.5,95.5],"214":[0.838,-0.17475,-0.306,1.01275,1.069,385.5,51.5,423.5,95.5],"215":[0.613,-0.17838,-0.17838,0.79038,0.79038,466.5,473.5,497.5,504.5],"216":[0.838,-0.17475,-0.30175,1.01275,0.88575,203.5,315.5,241.5,353.5],"217":[0.883,-0.19862,-0.3085,1.08262,1.0665,426.5,51.5,467.5,95.5],"218":[0.883,-0.19862,-0.3085,1.08262,1.0665,1.5,98.5,42.5,142.5],"219":[0.883,-0.19862,-0.3085,1.08262,1.0665,45.5,98.5,86.5,142.5],"220":[0.883,-0.19862,-0.306,1.08262,1.069,89.5,98.5,130.5,142.5],"221":[0.792,-0.234,-0.28637,1.016,1.05737,290.5,98.5,330.5,141.5],"222":[0.579,-0.17788,-0.28612,0.79087,0.87013,1.5,396.5,32.5,433.5],"223":[0.58,-0.2105,-0.30125,0.7895,0.76125,197.5,436.5,229.5,470.5],"224":[0.613,-0.27163,-0.323,0.88462,0.927,1.5,189.5,38.5,229.5],"225":[0.613,-0.27163,-0.323,0.88462,0.927,41.5,189.5,78.5,229.5],"226":[0.613,-0.27163,-0.323,0.88462,0.927,81.5,189.5,118.5,229.5],"227":[0.613,-0.27163,-0.31438,0.88462,0.90438,394.5,189.5,431.5,228.5],"228":[0.613,-0.27163,-0.31637,0.88462,0.90238,434.5,189.5,471.5,228.5],"229":[0.613,-0.27163,-0.31662,0.88462,0.96463,184.5,145.5,221.5,186.5],"230":[0.705,-0.26963,-0.3535,0.88662,0.7715,138.5,396.5,175.5,432.5],"231":[0.562,-0.20237,-0.43925,0.76638,0.74825,244.5,315.5,275.5,353.5],"232":[0.55,-0.20575,-0.35312,0.73175,0.92812,224.5,145.5,254.5,186.5],"233":[0.55,-0.20575,-0.35312,0.73175,0.92812,257.5,145.5,287.5,186.5],"234":[0.55,-0.20575,-0.35312,0.73175,0.92812,289.5,145.5,319.5,186.5],"235":[0.55,-0.20575,-0.3465,0.73175,0.9035,121.5,189.5,151.5,229.5],"236":[0.366,-0.27188,-0.29237,0.57188,0.92638,474.5,189.5,501.5,228.5],"237":[0.366,-0.19325,-0.29237,0.61925,0.92638,1.5,232.5,27.5,271.5],"238":[0.366,-0.23988,-0.29237,0.60388,0.92638,30.5,232.5,57.5,271.5],"239":[0.366,-0.24038,-0.28575,0.60337,0.90175,278.5,315.5,305.5,353.5],"240":[0.627,-0.20112,-0.29363,0.83013,0.73762,292.5,473.5,325.5,506.5],"241":[0.684,-0.20488,-0.28375,0.88887,0.90375,308.5,315.5,343.5,353.5],"242":[0.652,-0.20525,-0.29587,0.85725,0.92288,60.5,232.5,94.5,271.5],"243":[0.652,-0.20525,-0.29587,0.85725,0.92288,97.5,232.5,131.5,271.5],"244":[0.652,-0.20525,-0.29587,0.85725,0.92288,134.5,232.5,168.5,271.5],"245":[0.652,-0.20525,-0.30288,0.85725,0.91587,171.5,232.5,205.5,271.5],"246":[0.652,-0.20525,-0.30488,0.85725,0.91387,208.5,232.5,242.5,271.5],"248":[0.652,-0.20525,-0.30625,0.85725,0.75625,232.5,436.5,266.5,470.5],"249":[0.656,-0.21888,-0.29637,0.87488,0.92238,245.5,232.5,280.5,271.5],"250":[0.656,-0.21888,-0.29637,0.87488,0.92238,283.5,232.5,318.5,271.5],"251":[0.656,-0.21888,-0.29637,0.87488,0.92238,321.5,232.5,356.5,271.5],"252":[0.656,-0.21888,-0.30537,0.87488,0.91338,359.5,232.5,394.5,271.5],"253":[0.581,-0.25637,-0.29237,0.83737,0.92638,396.5,232.5,431.5,271.5],"254":[0.51,-0.19475,-0.29412,0.74275,0.73713,328.5,473.5,358.5,506.5]},"has":[[32,126],[160,163],[165,171],[174,176],[178,246],[248,254],[256,275],[278,297],[299,299],[302,305],[308,311],[313,318],[321,328],[332,333],[336,354],[356,357],[360,371],[376,382],[402,402],[536,537],[539,539],[1025,1036],[1038,1103],[1105,1116],[1118,1119],[1168,1169]],"v":"ecf59afa"},"Formal436BT":{"file":"font-formal.png","w":512,"h":653,"em":32,"glyphs":{"32":[0.28223,0.0,0.0,0.0,0.0,0,0,0,0],"33":[0.29199,-0.25171,-0.29883,0.49829,1.01367,466.5,207.5,490.5,249.5],"34":[0.2998,-0.24072,0.1438,0.54053,0.98755,98.5,597.5,123.5,624.5],"35":[0.76904,-0.24048,-0.28564,1.00952,0.99561,377.5,388.5,417.5,429.5],"36":[0.56494,-0.25879,-0.40381,0.80371,1.03369,458.5,108.5,492.5,154.5],"37":[0.85596,-0.25903,-0.30762,1.11597,0.97363,419.5,388.5,463.5,429.5],"38":[0.68115,-0.25415,-0.29883,0.9646,1.01367,1.5,253.5,40.5,295.5],"39":[0.15479,-0.25024,0.1438,0.40601,0.98755,126.5,597.5,147.5,624.5],"40":[0.31885,-0.24927,-0.36548,0.56323,1.00952,93.5,159.5,119.5,203.5],"41":[0.31885,-0.2583,-0.36548,0.5542,1.00952,122.5,159.5,148.5,203.5],"42":[0.5,-0.25,0.01855,0.75,1.01855,353.5,559.5,385.5,591.5],"43":[0.83301,-0.16162,-0.29565,0.99463,0.89185,332.5,477.5,369.5,515.5],"44":[0.28223,-0.23242,-0.41797,0.48633,0.42578,150.5,597.5,173.5,624.5],"45":[0.31006,-0.27808,-0.07861,0.59692,0.57764,58.5,629.5,86.5,650.5],"46":[0.28223,-0.21802,-0.29492,0.50073,0.42383,1.5,629.5,24.5,652.5],"47":[0.27783,-0.31421,-0.38599,0.59204,1.02026,1.5,159.5,30.5,204.5],"48":[0.56494,-0.2644,-0.30396,0.82935,0.78979,202.5,559.5,237.5,594.5],"49":[0.56494,-0.19141,-0.29688,0.68359,0.79688,208.5,520.5,236.5,555.5],"50":[0.56494,-0.22852,-0.28223,0.77148,0.78027,240.5,559.5,272.5,593.5],"51":[0.56494,-0.21094,-0.47412,0.78906,0.77588,1.5,477.5,33.5,517.5],"52":[0.56494,-0.29077,-0.47803,0.80298,0.80322,36.5,477.5,71.5,518.5],"53":[0.56494,-0.24365,-0.47437,0.7876,0.77563,74.5,477.5,107.5,517.5],"54":[0.56494,-0.24927,-0.30762,0.81323,0.97363,466.5,388.5,500.5,429.5],"55":[0.56494,-0.2168,-0.47461,0.81445,0.77539,110.5,477.5,143.5,517.5],"56":[0.56494,-0.24072,-0.30762,0.79053,0.97363,1.5,433.5,34.5,474.5],"57":[0.56494,-0.2522,-0.46851,0.8103,0.78149,146.5,477.5,180.5,517.5],"58":[0.28223,-0.21802,-0.30396,0.50073,0.78979,239.5,520.5,262.5,555.5],"59":[0.28223,-0.24072,-0.42676,0.50928,0.79199,372.5,476.5,396.5,515.5],"60":[0.83301,-0.16162,-0.26416,0.99463,0.86084,1.5,520.5,38.5,556.5],"61":[0.83301,-0.16162,-0.12378,0.99463,0.71997,176.5,597.5,213.5,624.5],"62":[0.83301,-0.16162,-0.26416,0.99463,0.86084,41.5,520.5,78.5,556.5],"63":[0.50879,-0.29224,-0.29883,0.77026,1.01367,43.5,253.5,77.5,295.5],"64":[1.0,-0.23389,-0.43237,1.23486,1.00513,344.5,108.5,391.5,154.5],"65":[0.6709,-0.35474,-0.32324,0.95776,1.02051,1.5,207.5,43.5,250.5],"66":[0.625,-0.27368,-0.30127,0.88257,1.01123,80.5,253.5,117.5,295.5],"67":[0.69922,-0.23315,-0.29883,0.9231,1.01367,120.5,253.5,157.5,295.5],"68":[0.71094,-0.27783,-0.29565,0.97217,1.01685,160.5,253.5,200.5,295.5],"69":[0.61084,-0.26343,-0.2832,0.86157,0.99805,37.5,433.5,73.5,474.5],"70":[0.55615,-0.27588,-0.31641,0.84912,0.99609,203.5,253.5,239.5,295.5],"71":[0.73584,-0.25684,-0.29883,0.99316,1.01367,242.5,253.5,282.5,295.5],"72":[0.74121,-0.26538,-0.32617,0.95337,1.01758,46.5,207.5,85.5,250.5],"73":[0.29395,-0.27002,-0.30176,0.51123,1.01074,285.5,253.5,310.5,295.5],"74":[0.29199,-0.27197,-0.39697,0.50928,1.00928,33.5,159.5,58.5,204.5],"75":[0.6499,-0.26929,-0.32227,0.94946,1.02148,88.5,207.5,127.5,250.5],"76":[0.49512,-0.26733,-0.2981,0.79517,1.0144,313.5,253.5,347.5,295.5],"77":[0.88916,-0.25,-0.32275,1.125,1.021,350.5,252.5,394.5,295.5],"78":[0.73584,-0.27441,-0.32617,0.97559,1.01758,130.5,207.5,170.5,250.5],"79":[0.76416,-0.25903,-0.29883,1.02222,1.01367,397.5,253.5,438.5,295.5],"80":[0.59277,-0.27051,-0.31372,0.85449,0.99878,441.5,253.5,477.5,295.5],"81":[0.76416,-0.25903,-0.30225,1.02222,1.01025,1.5,298.5,42.5,340.5],"82":[0.64404,-0.27368,-0.31274,0.94507,0.99976,45.5,298.5,84.5,340.5],"83":[0.59277,-0.26025,-0.29883,0.8335,1.01367,87.5,298.5,122.5,340.5],"84":[0.5791,-0.26611,-0.30493,0.85889,1.00757,125.5,298.5,161.5,340.5],"85":[0.70801,-0.26611,-0.30078,0.92139,1.01172,164.5,298.5,202.5,340.5],"86":[0.6709,-0.30005,-0.29492,0.94995,1.01758,205.5,298.5,245.5,340.5],"87":[0.96777,-0.30859,-0.29883,1.25391,1.01367,247.5,298.5,297.5,340.5],"88":[0.63379,-0.3103,-0.32617,0.90845,1.01758,173.5,207.5,212.5,250.5],"89":[0.64404,-0.29443,-0.39111,0.92432,1.01514,151.5,158.5,190.5,203.5],"90":[0.61084,-0.29028,-0.2832,0.89722,0.99805,76.5,433.5,114.5,474.5],"91":[0.31885,-0.20825,-0.37158,0.60425,1.00342,193.5,159.5,219.5,203.5],"92":[0.27783,-0.31421,-0.38599,0.59204,1.02026,61.5,159.5,90.5,204.5],"93":[0.31885,-0.28687,-0.37158,0.52563,1.00342,222.5,159.5,248.5,203.5],"94":[1.0,-0.07861,0.15405,1.07764,0.9978,216.5,597.5,253.5,624.5],"95":[0.5,-0.28125,-0.52905,0.78125,0.1272,89.5,629.5,123.5,650.5],"96":[0.5,-0.17285,0.26196,0.6084,1.01196,386.5,597.5,411.5,621.5],"97":[0.60205,-0.27686,-0.302,0.84814,0.823,81.5,520.5,117.5,556.5],"98":[0.6001,-0.28955,-0.302,0.8667,1.04175,215.5,207.5,252.5,250.5],"99":[0.52295,-0.27124,-0.30396,0.79126,0.78979,265.5,520.5,299.5,555.5],"100":[0.60205,-0.27588,-0.302,0.84912,1.04175,255.5,207.5,291.5,250.5],"101":[0.55615,-0.25732,-0.30396,0.80518,0.78979,302.5,520.5,336.5,555.5],"102":[0.37695,-0.29663,-0.4519,0.70337,1.0481,466.5,56.5,498.5,104.5],"103":[0.60205,-0.2644,-0.51636,0.82935,0.82739,294.5,207.5,329.5,250.5],"104":[0.58984,-0.30347,-0.32642,0.82153,1.04858,251.5,159.5,287.5,203.5],"105":[0.25879,-0.28052,-0.29639,0.50073,1.04736,332.5,207.5,357.5,250.5],"106":[0.25879,-0.28052,-0.51074,0.50073,1.05176,43.5,1.5,68.5,51.5],"107":[0.53711,-0.30566,-0.32642,0.85059,1.04858,290.5,159.5,327.5,203.5],"108":[0.229,-0.30664,-0.302,0.47461,1.04175,360.5,207.5,385.5,250.5],"109":[0.95801,-0.28491,-0.31274,1.18384,0.78101,338.5,520.5,385.5,555.5],"110":[0.62012,-0.28198,-0.31274,0.84302,0.78101,388.5,520.5,424.5,555.5],"111":[0.58301,-0.27148,-0.30396,0.85352,0.78979,427.5,520.5,463.5,555.5],"112":[0.604,-0.28271,-0.52173,0.87354,0.79077,300.5,298.5,337.5,340.5],"113":[0.60205,-0.27686,-0.51978,0.84814,0.82397,388.5,207.5,424.5,250.5],"114":[0.45801,-0.29565,-0.30396,0.7356,0.78979,466.5,520.5,499.5,555.5],"115":[0.51416,-0.26611,-0.30396,0.76514,0.78979,1.5,559.5,34.5,594.5],"116":[0.39795,-0.29224,-0.29346,0.67651,0.92529,298.5,477.5,329.5,516.5],"117":[0.62012,-0.29517,-0.30396,0.86108,0.78979,37.5,559.5,74.5,594.5],"118":[0.50195,-0.31665,-0.30396,0.80835,0.78979,77.5,559.5,113.5,594.5],"119":[0.77295,-0.32446,-0.30396,1.08179,0.78979,115.5,559.5,160.5,594.5],"120":[0.54199,-0.29785,-0.31226,0.82715,0.78149,163.5,559.5,199.5,594.5],"121":[0.53223,-0.31665,-0.45947,0.8396,0.79053,183.5,477.5,220.5,517.5],"122":[0.51904,-0.28638,-0.28979,0.80737,0.77271,275.5,559.5,310.5,593.5],"123":[0.5,-0.20068,-0.49048,0.70557,1.00952,1.5,108.5,30.5,156.5],"124":[0.5,-0.07764,-0.51709,0.57861,1.04541,71.5,1.5,92.5,51.5],"125":[0.5,-0.20459,-0.49048,0.70166,1.00952,33.5,108.5,62.5,156.5],"126":[0.83301,-0.20801,-0.06128,1.04199,0.65747,442.5,597.5,482.5,620.5],"161":[0.29199,-0.21411,-0.29932,0.53589,1.01318,340.5,298.5,364.5,340.5],"162":[0.56494,-0.2356,-0.40063,0.7644,0.88062,117.5,433.5,149.5,474.5],"163":[0.56494,-0.24316,-0.28589,0.78809,0.96411,223.5,477.5,256.5,517.5],"164":[0.56494,-0.28857,-0.30762,0.83643,0.97363,152.5,433.5,188.5,474.5],"165":[0.56494,-0.28516,-0.29517,0.83984,0.95483,259.5,477.5,295.5,517.5],"166":[0.5,-0.07764,-0.45459,0.57861,0.98291,394.5,108.5,415.5,154.5],"167":[0.5,-0.26562,-0.36548,0.76562,1.00952,330.5,159.5,363.5,203.5],"168":[0.5,-0.18799,0.28833,0.68701,0.97583,27.5,629.5,55.5,651.5],"169":[0.83301,-0.23926,-0.30127,1.07324,1.01123,367.5,298.5,409.5,340.5],"170":[0.45215,-0.26978,0.07129,0.69897,1.04004,388.5,559.5,419.5,590.5],"171":[0.46094,-0.27002,-0.21411,0.72998,0.72339,453.5,559.5,485.5,589.5],"172":[0.83301,-0.16162,-0.10889,0.99463,0.70361,316.5,597.5,353.5,623.5],"174":[0.83301,-0.23926,-0.30127,1.07324,1.01123,412.5,298.5,454.5,340.5],"175":[0.5,-0.17188,0.30396,0.67188,0.96021,126.5,629.5,153.5,650.5],"176":[0.3291,-0.25732,0.14868,0.58643,0.99243,256.5,597.5,283.5,624.5],"177":[0.83301,-0.16162,-0.28003,0.99463,0.87622,399.5,477.5,436.5,514.5],"178":[0.37305,-0.24292,-0.021,0.60083,0.854,286.5,597.5,313.5,625.5],"179":[0.37305,-0.24707,-0.12622,0.62793,0.84253,422.5,559.5,450.5,590.5],"180":[0.5,-0.1084,0.26196,0.67285,1.01196,414.5,597.5,439.5,621.5],"181":[0.56201,-0.34521,-0.49927,0.81104,0.81323,457.5,298.5,494.5,340.5],"182":[0.5,-0.25,-0.29517,0.75,1.01733,1.5,343.5,33.5,385.5],"183":[0.28223,-0.21851,-0.11646,0.50024,0.60229,485.5,597.5,508.5,620.5],"184":[0.5,-0.19385,-0.52222,0.6499,0.29028,356.5,597.5,383.5,623.5],"185":[0.37305,-0.22827,-0.03613,0.55298,0.87012,70.5,597.5,95.5,626.5],"186":[0.43701,-0.26587,0.07495,0.70288,1.01245,1.5,597.5,32.5,627.5],"187":[0.46094,-0.27002,-0.2146,0.72998,0.7229,35.5,596.5,67.5,626.5],"188":[0.87891,-0.23096,-0.40088,1.14404,0.97412,366.5,159.5,410.5,203.5],"189":[0.87891,-0.22681,-0.30762,1.11694,0.97363,191.5,433.5,234.5,474.5],"190":[0.87891,-0.23901,-0.40088,1.13599,0.97412,413.5,159.5,457.5,203.5],"191":[0.50879,-0.27075,-0.29932,0.79175,1.01318,36.5,343.5,70.5,385.5],"192":[0.6709,-0.35474,-0.3186,0.95776,1.2439,95.5,1.5,137.5,51.5],"193":[0.6709,-0.35474,-0.3186,0.95776,1.2439,140.5,1.5,182.5,51.5],"194":[0.6709,-0.35474,-0.32056,0.95776,1.24194,185.5,1.5,227.5,51.5],"195":[0.6709,-0.35474,-0.32056,0.95776,1.21069,315.5,1.5,357.5,50.5],"196":[0.6709,-0.35474,-0.32056,0.95776,1.21069,360.5,1.5,402.5,50.5],"197":[0.6709,-0.35474,-0.31104,0.95776,1.25146,230.5,1.5,272.5,51.5],"198":[0.93994,-0.34326,-0.31372,1.18799,0.99878,72.5,343.5,121.5,385.5],"199":[0.69922,-0.23315,-0.51807,0.9231,1.01318,405.5,1.5,442.5,50.5],"200":[0.61084,-0.26343,-0.28809,0.86157,1.24316,445.5,1.5,481.5,50.5],"201":[0.61084,-0.26343,-0.28809,0.86157,1.24316,1.5,56.5,37.5,105.5],"202":[0.61084,-0.26343,-0.29004,0.86157,1.24121,40.5,56.5,76.5,105.5],"203":[0.61084,-0.26343,-0.29004,0.86157,1.20996,65.5,108.5,101.5,156.5],"204":[0.29395,-0.27368,-0.29419,0.50757,1.23706,79.5,56.5,104.5,105.5],"205":[0.29395,-0.27124,-0.29419,0.57251,1.23706,107.5,56.5,134.5,105.5],"206":[0.29395,-0.29102,-0.29614,0.58398,1.23511,137.5,56.5,165.5,105.5],"207":[0.29395,-0.29102,-0.29614,0.58398,1.20386,104.5,108.5,132.5,156.5],"208":[0.73389,-0.26147,-0.29565,0.98853,1.01685,124.5,343.5,164.5,385.5],"209":[0.73584,-0.27441,-0.32056,0.97559,1.21069,168.5,56.5,208.5,105.5],"210":[0.76416,-0.25903,-0.29419,1.02222,1.23706,211.5,56.5,252.5,105.5],"211":[0.76416,-0.25903,-0.29419,1.02222,1.23706,255.5,56.5,296.5,105.5],"212":[0.76416,-0.25903,-0.29614,1.02222,1.23511,299.5,56.5,340.5,105.5],"213":[0.76416,-0.25903,-0.29614,1.02222,1.20386,135.5,108.5,176.5,156.5],"214":[0.76416,-0.25903,-0.29614,1.02222,1.20386,179.5,108.5,220.5,156.5],"215":[0.83301,-0.14258,-0.26392,0.98242,0.86108,120.5,520.5,156.5,556.5],"216":[0.76416,-0.28442,-0.29443,1.02808,1.01807,167.5,343.5,209.5,385.5],"217":[0.70801,-0.26611,-0.29419,0.92139,1.23706,343.5,56.5,381.5,105.5],"218":[0.70801,-0.26611,-0.29419,0.92139,1.23706,384.5,56.5,422.5,105.5],"219":[0.70801,-0.26611,-0.29614,0.92139,1.23511,425.5,56.5,463.5,105.5],"220":[0.70801,-0.26611,-0.29614,0.92139,1.20386,223.5,108.5,261.5,156.5],"221":[0.64404,-0.29443,-0.38354,0.92432,1.24146,1.5,1.5,40.5,53.5],"222":[0.59277,-0.27246,-0.32617,0.85254,1.01758,427.5,207.5,463.5,250.5],"223":[0.65283,-0.28979,-0.4519,0.89771,1.0481,264.5,108.5,302.5,156.5],"224":[0.60205,-0.27686,-0.29932,0.84814,1.01318,212.5,343.5,248.5,385.5],"225":[0.60205,-0.27686,-0.29932,0.84814,1.01318,251.5,343.5,287.5,385.5],"226":[0.60205,-0.27686,-0.30127,0.84814,1.01123,290.5,343.5,326.5,385.5],"227":[0.60205,-0.27686,-0.30127,0.84814,0.97998,237.5,433.5,273.5,474.5],"228":[0.60205,-0.27686,-0.30127,0.84814,0.97998,276.5,433.5,312.5,474.5],"229":[0.60205,-0.27686,-0.30249,0.84814,1.07251,460.5,159.5,496.5,203.5],"230":[0.93311,-0.27539,-0.302,1.19336,0.823,158.5,520.5,205.5,556.5],"231":[0.52295,-0.27124,-0.52319,0.79126,0.78931,329.5,343.5,363.5,385.5],"232":[0.55615,-0.25732,-0.29932,0.80518,1.01318,366.5,343.5,400.5,385.5],"233":[0.55615,-0.25732,-0.29932,0.80518,1.01318,403.5,343.5,437.5,385.5],"234":[0.55615,-0.25732,-0.30127,0.80518,1.01123,440.5,343.5,474.5,385.5],"235":[0.55615,-0.25732,-0.30127,0.80518,0.97998,315.5,433.5,349.5,474.5],"236":[0.25879,-0.29126,-0.29932,0.48999,1.01318,477.5,343.5,502.5,385.5],"237":[0.25879,-0.28833,-0.29932,0.55542,1.01318,1.5,388.5,28.5,430.5],"238":[0.25879,-0.30811,-0.30127,0.56689,1.01123,31.5,388.5,59.5,430.5],"239":[0.25879,-0.30811,-0.30127,0.56689,0.97998,352.5,433.5,380.5,474.5],"240":[0.58301,-0.27148,-0.29639,0.85352,1.04736,62.5,387.5,98.5,430.5],"241":[0.62012,-0.28198,-0.32568,0.84302,0.98682,101.5,388.5,137.5,430.5],"242":[0.58301,-0.27148,-0.29932,0.85352,1.01318,140.5,388.5,176.5,430.5],"243":[0.58301,-0.27148,-0.29932,0.85352,1.01318,179.5,388.5,215.5,430.5],"244":[0.58301,-0.27148,-0.30127,0.85352,1.01123,218.5,388.5,254.5,430.5],"245":[0.58301,-0.27148,-0.30127,0.85352,0.97998,383.5,433.5,419.5,474.5],"246":[0.58301,-0.27148,-0.30127,0.85352,0.97998,422.5,433.5,458.5,474.5],"247":[0.83301,-0.16162,-0.23267,0.99463,0.82983,313.5,559.5,350.5,593.5],"248":[0.58301,-0.29077,-0.33423,0.86548,0.82202,439.5,477.5,476.5,514.5],"249":[0.62012,-0.29517,-0.29932,0.86108,1.01318,257.5,388.5,294.5,430.5],"250":[0.62012,-0.29517,-0.29932,0.86108,1.01318,297.5,388.5,334.5,430.5],"251":[0.62012,-0.29517,-0.30127,0.86108,1.01123,337.5,388.5,374.5,430.5],"252":[0.62012,-0.29517,-0.30127,0.86108,0.97998,461.5,433.5,498.5,474.5],"253":[0.53223,-0.31665,-0.45483,0.8396,1.01392,305.5,108.5,342.5,155.5],"254":[0.58789,-0.2998,-0.51978,0.85645,1.04272,275.5,1.5,312.5,51.5],"255":[0.53223,-0.31665,-0.45679,0.8396,0.98071,418.5,108.5,455.5,154.5]},"has":[[32,126],[161,172],[174,328],[330,382],[399,399],[402,402],[416,417],[431,432],[452,476],[486,487],[490,491],[506,539],[554,557],[560,563],[567,567],[1024,1119],[1122,1123],[1130,1131],[1138,1141],[1168,1181],[1184,1189],[1194,1195],[1198,1203],[1206,1211],[1216,1218],[1227,1228],[1231,1241],[1244,1247],[1250,1257],[1262,1273],[7688,7689],[7692,7695],[7700,7703],[7708,7709],[7712,7713],[7716,7717],[7722,7723],[7726,7727],[7734,7735],[7738,7739],[7746,7753],[7756,7763],[7770,7771],[7774,7785],[7788,7791],[7800,7803],[7808,7813],[7822,7823],[7826,7827],[7831,7831],[7838,7838],[7840,7929]],"v":"6ce0abba"},"NotoSymbol":{"file":"font-symbol.png","w":512,"h":77,"em":32,"glyphs":{"8211":[0.5,-0.25,-0.06013,0.75,0.59613,238.5,48.5,270.5,69.5],"8212":[1.0,-0.2505,-0.06013,1.2495,0.59613,273.5,48.5,321.5,69.5],"8216":[0.188,-0.2815,0.16612,0.4685,1.00988,351.5,1.5,375.5,28.5],"8217":[0.188,-0.28,0.16612,0.47,1.00988,378.5,1.5,402.5,28.5],"8218":[0.261,-0.262,-0.42688,0.488,0.41687,405.5,1.5,429.5,28.5],"8220":[0.384,-0.27725,0.16612,0.66025,1.00988,432.5,1.5,462.5,28.5],"8221":[0.384,-0.27575,0.16612,0.66175,1.00988,465.5,1.5,495.5,28.5],"8222":[0.442,-0.25775,-0.42688,0.67975,0.41687,1.5,48.5,31.5,75.5],"8226":[0.379,-0.21675,-0.05688,0.59575,0.78687,34.5,47.5,60.5,74.5],"8230":[0.805,-0.2225,-0.30088,1.0275,0.41787,195.5,48.5,235.5,71.5],"8249":[0.326,-0.24275,-0.2335,0.56975,0.7665,293.5,1.5,319.5,33.5],"8250":[0.326,-0.24325,-0.2335,0.56925,0.7665,322.5,1.5,348.5,33.5],"8364":[0.575,-0.2695,-0.29975,0.8555,1.01275,44.5,0.5,80.5,42.5],"8592":[1.0,-0.14063,-0.06425,1.14062,0.74825,63.5,48.5,104.5,74.5],"8593":[0.5,-0.15625,-0.29363,0.65625,0.98762,83.5,1.5,109.5,42.5],"8594":[1.0,-0.14063,-0.06425,1.14062,0.74825,107.5,48.5,148.5,74.5],"8595":[0.5,-0.15625,-0.29363,0.65625,0.98762,112.5,1.5,138.5,42.5],"8596":[1.0,-0.14063,-0.06425,1.14062,0.74825,151.5,48.5,192.5,74.5],"9785":[0.796,-0.24263,-0.28763,1.03863,0.99362,141.5,1.5,182.5,42.5],"9790":[0.561,-0.23512,-0.28663,0.79612,0.99462,185.5,1.5,218.5,42.5],"9834":[0.451,-0.24375,-0.28687,0.69375,0.93188,260.5,1.5,290.5,40.5],"9835":[0.641,-0.242,-0.32812,0.883,0.95312,221.5,1.5,257.5,42.5],"9876":[0.82,-0.215,-0.315,1.035,1.06,1.5,1.5,41.5,45.5]},"has":[[710,711],[713,713],[728,733],[768,772],[774,776],[778,780],[786,786],[806,808],[8211,8212],[8216,8218],[8220,8222],[8226,8226],[8230,8230],[8249,8250],[8364,8364],[8413,8416],[8418,8420],[8482,8482],[8544,8579],[8581,8584],[8586,8587],[8592,8601],[8722,8722],[8960,8975],[8977,8981],[8983,8983],[8988,8991],[8994,8995],[9001,9002],[9004,9013],[9084,9084],[9088,9108],[9110,9114],[9135,9135],[9150,9165],[9168,9179],[9186,9192],[9312,9471],[9676,9676],[9738,9741],[9747,9747],[9764,9775],[9784,9787],[9789,9811],[9833,9854],[9872,9885],[9890,9897],[9901,9916],[9934,9934],[9954,9983],[10013,10017],[10102,10131],[10529,10530]],"v":"869c9098"}},"floors":{"baal":{"file":"floor-baal.png","rarity":[1,1,1,1,1,1,1,1,1,1,1,1,1,1],"light":560,"v":"f4505461"},"chaos":{"file":"floor-chaos.png","rarity":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"light":560,"v":"38a8accb"},"barracks":{"file":"floor-barracks.png","rarity":[2,1,2,2,1,1,1,1,1,1,1,11,11,11,11],"light":330,"v":"d0ab375e"},"rogue":{"file":"floor-rogue.png","rarity":[1,1,1,1,1,1,1,1,1,1,1,1],"light":null,"v":"6447c380"},"lut":{"file":"floor-lut.png","rarity":[1,1,1,1,1,1],"light":null,"v":"c9d5018"},"harrogath":{"file":"floor-harrogath.png","rarity":[1,1,1,1,1,1,1,1,1,1,1,1,1,1],"light":null,"v":"caf4d2fd"}},"ground":{"file":"ground.png","sprites":{"flppik":[0,0,35,55],"flpbrn":[36,0,43,42],"flplst":[80,0,24,40],"flpglv":[105,0,13,39],"flpspr":[119,0,33,39],"flppax":[153,0,57,34],"flpmsf":[211,0,12,33],"flpscy":[224,0,59,33],"flpwsc":[284,0,41,33],"flpba5":[326,0,17,32],"flphst":[344,0,53,31],"flpam3":[398,0,12,30],"flpcst":[411,0,20,30],"flpful":[432,0,35,30],"flppil":[468,0,53,30],"flptri":[522,0,40,30],"flptsp":[563,0,43,30],"flpflag":[607,0,60,29],"flpsst":[668,0,6,29],"flpclm":[675,0,24,28],"flplwb":[700,0,27,28],"flpspt":[728,0,39,28],"flpbsh":[768,0,30,26],"flpjav":[799,0,59,26],"flpmau":[859,0,14,26],"flpssp":[874,0,22,26],"flpbsw":[897,0,26,25],"flpgbi":[924,0,13,25],"flprxb":[938,0,42,25],"flpgts":[981,0,36,24],"flpaar":[0,56,29,23],"flpfld":[30,56,31,23],"flpgld":[62,56,46,23],"flpgma":[109,56,22,22],"flpspk":[132,56,29,22],"flpam5":[162,56,9,21],"flpbtx":[172,56,38,21],"flpdr4":[211,56,14,21],"flpltp":[226,56,30,21],"flptbt":[257,56,22,21],"flptow":[280,56,29,21],"flpwsp":[310,56,24,21],"flp2hs":[335,56,37,20],"flpbar":[373,56,48,20],"flpbrs":[422,56,25,20],"flpchn":[448,56,35,20],"flpdr3":[484,56,21,20],"flpgsd":[506,56,47,20],"flplax":[554,56,16,20],"flpmbt":[571,56,21,20],"flpqlt":[593,56,37,20],"flpwst":[631,56,69,20],"flpba3":[701,56,11,19],"flpgix":[713,56,48,19],"flpgsc":[762,56,11,19],"flpgth":[774,56,45,19],"flphla":[820,56,24,19],"flpmac":[845,56,10,19],"flpplt":[856,56,31,19],"flpswb":[888,56,21,19],"flpaxe":[910,56,24,18],"flpflb":[935,56,54,18],"flpmpi":[990,56,20,18],"flpscp":[1011,56,11,18],"flpbrx":[0,80,15,17],"flpgax":[16,80,45,17],"flphal":[62,80,84,17],"flphbt":[147,80,19,17],"flprng":[167,80,35,17],"flpspc":[203,80,13,17],"flpbpl":[217,80,12,16],"flpbsd":[230,80,31,16],"flpcpl":[262,80,12,16],"flpgis":[275,80,51,16],"flpgpl":[327,80,12,16],"flpkit":[340,80,32,16],"flplea":[373,80,25,16],"flplpl":[399,80,12,16],"flpopl":[412,80,12,16],"flpqvr":[425,80,20,16],"flprpl":[446,80,12,16],"flpvpl":[459,80,12,16],"flpwhm":[472,80,18,16],"flpam2":[491,80,19,15],"flpbhm":[511,80,16,15],"flpcrs":[528,80,28,15],"flpgwn":[557,80,18,15],"flphxb":[576,80,23,15],"flpjbi":[600,80,12,15],"flpkrs":[613,80,29,15],"flpmxb":[643,80,21,15],"flpne3":[665,80,15,15],"flppa3":[681,80,17,15],"flpscl":[699,80,28,15],"flpsml":[728,80,20,15],"flpstu":[749,80,24,15],"flpwax":[774,80,27,15],"flpba1":[802,80,15,14],"flpbal":[818,80,22,14],"flpbbb":[841,80,19,14],"flpbps":[861,80,8,14],"flpbsc":[870,80,16,14],"flpbst":[887,80,69,14],"flpcps":[957,80,8,14],"flpgps":[966,80,8,14],"flpleg":[975,80,13,14],"flplps":[989,80,8,14],"flplxb":[998,80,24,14],"flpops":[0,98,8,14],"flprps":[9,98,8,14],"flprsc":[18,98,17,14],"flpsbr":[36,98,25,14],"flpspl":[62,98,25,14],"flpvbt":[88,98,16,14],"flpvps":[105,98,8,14],"flpyps":[114,98,8,14],"flpam1":[123,98,12,13],"flpcbw":[136,98,21,13],"flpcrn":[158,98,17,13],"flpdr1":[176,98,12,13],"flphax":[189,98,9,13],"flplbt":[199,98,22,13],"flpne1":[222,98,21,13],"flptax":[244,98,23,13],"flpywn":[268,98,17,13],"flp2ax":[286,98,22,12],"flpbld":[309,98,12,12],"flpclb":[322,98,33,12],"flpghm":[356,98,25,12],"flphgl":[382,98,14,12],"flphrb":[397,98,7,12],"flplbl":[405,98,20,12],"flplrg":[426,98,23,12],"flpob3":[450,98,19,12],"flpob5":[470,98,30,12],"flppot":[501,98,7,12],"flprbk":[509,98,15,12],"flpskr":[525,98,15,12],"flptbl":[541,98,15,12],"flptgl":[557,98,21,12],"flptrch":[579,98,12,12],"flpvou":[592,98,76,12],"flpbbk":[669,98,17,11],"flpbwn":[687,98,21,11],"flpclw":[709,98,14,11],"flpdgr":[724,98,7,11],"flpfla":[732,98,37,11],"flphlm":[770,98,16,11],"flpne2":[787,98,13,11],"flpob4":[801,98,17,11],"flpquil":[819,98,5,11],"flpscm":[825,98,31,11],"flpskl":[857,98,6,11],"flpskp":[864,98,11,11],"flpwsd":[876,98,35,11],"flpamu":[912,98,28,10],"flpd33":[941,98,13,10],"flpg33":[955,98,13,10],"flphorn":[969,98,13,10],"flphscr":[983,98,30,10],"flplbw":[0,113,57,10],"flplsd":[58,113,45,10],"flpmsk":[104,113,20,10],"flpob1":[125,113,16,10],"flppa5":[142,113,19,10],"flpvgl":[162,113,16,10],"flpbuc":[179,113,18,9],"flpfhl":[198,113,17,9],"flphbl":[216,113,12,9],"flphbw":[229,113,29,9],"flphmr":[259,113,13,9],"flpjaw":[273,113,11,9],"flpktr":[285,113,11,9],"flpmbl":[297,113,12,9],"flpmgl":[310,113,23,9],"flpmst":[334,113,25,9],"flpnps":[360,113,5,9],"flppa1":[366,113,17,9],"flpsbw":[384,113,41,9],"flpssd":[426,113,27,9],"flpvbl":[454,113,12,9],"flpwps":[467,113,5,9],"flpbox":[473,113,8,8],"flpcap":[482,113,11,8],"flplbb":[494,113,61,8],"flplgl":[556,113,17,8],"flpsbb":[574,113,45,8],"flptkn":[620,113,11,8],"flpbrnz":[632,113,11,7],"flpci0":[644,113,9,7],"flpmph":[654,113,5,7],"flpsple":[660,113,10,7],"flpwnd":[671,113,22,7],"flpaxf":[694,113,11,6],"flpchm2":[706,113,13,6],"flpchm3":[720,113,21,6],"flpci1":[742,113,9,6],"flpci2":[752,113,8,6],"flphrt":[761,113,5,6],"flpbkf":[767,113,15,5],"flpchm1":[783,113,13,5],"flpfang":[797,113,8,5],"flpflc":[806,113,38,5],"flpgsb":[845,113,5,5],"flpgsg":[851,113,5,5],"flpgsr":[857,113,5,5],"flpgsv":[863,113,5,5],"flpgsw":[869,113,5,5],"flpgsy":[875,113,5,5],"flpkey":[881,113,6,5],"flpscr":[888,113,24,5],"flpdir":[913,113,18,4],"flpear":[932,113,6,4],"flpeye":[939,113,7,4],"flpmss":[947,113,9,4],"flprin":[957,113,5,4],"flprun":[963,113,4,4],"flpwss":[968,113,9,4]},"items":{"0sc":"flprsc","2ax":"flp2ax","2hs":"flp2hs","6bs":"flpbst","6cb":"flpcbw","6cs":"flpcst","6hb":"flphbw","6hx":"flphxb","6l7":"flplbb","6lb":"flplbw","6ls":"flplst","6lw":"flplwb","6lx":"flplxb","6mx":"flpmxb","6rx":"flprxb","6s7":"flpsbb","6sb":"flpsbw","6ss":"flpsst","6sw":"flpswb","6ws":"flpwst","72a":"flp2ax","72h":"flp2hs","7ar":"flpktr","7ax":"flpaxe","7b7":"flpbsw","7b8":"flpbal","7ba":"flpbrx","7bk":"flpbkf","7bl":"flpbld","7br":"flpbrn","7bs":"flpbsd","7bt":"flpbtx","7bw":"flpbwn","7cl":"flpclb","7cm":"flpclm","7cr":"flpcrs","7cr2":"flpcrs","7cs":"flpaxf","7dg":"flpdgr","7di":"flpdir","7fb":"flpflb","7fc":"flpflc","7fl":"flpfla","7ga":"flpgax","7gd":"flpgsd","7gi":"flpgix","7gl":"flpglv","7gm":"flpgma","7gs":"flpgis","7gw":"flpgwn","7h7":"flphal","7ha":"flphax","7ja":"flpjav","7kr":"flpkrs","7la":"flplax","7ls":"flplsd","7lw":"flpclw","7m7":"flpmau","7ma":"flpmac","7mp":"flpmpi","7mt":"flpmst","7o7":"flpbar","7p7":"flppik","7pa":"flppax","7pi":"flppil","7qr":"flpskr","7qs":"flpgsc","7s7":"flpssp","7s8":"flpscy","7sb":"flpsbr","7sc":"flpscp","7sm":"flpscm","7sp":"flpspc","7sr":"flpspr","7ss":"flpssd","7st":"flpspt","7ta":"flptax","7tk":"flptkn","7tr":"flptri","7ts":"flptsp","7tw":"flpclw","7vo":"flpvou","7wa":"flpwax","7wb":"flpktr","7wc":"flpwsc","7wd":"flpwsd","7wh":"flpwhm","7wn":"flpwnd","7ws":"flpwsp","7xf":"flpaxf","7yw":"flpywn","8bs":"flpbst","8cb":"flpcbw","8cs":"flpcst","8hb":"flphbw","8hx":"flphxb","8l8":"flplbb","8lb":"flplbw","8ls":"flplst","8lw":"flplwb","8lx":"flplxb","8mx":"flpmxb","8rx":"flprxb","8s8":"flpsbb","8sb":"flpsbw","8ss":"flpsst","8sw":"flpswb","8ws":"flpwst","92a":"flp2ax","92h":"flp2hs","9ar":"flpktr","9ax":"flpaxe","9b7":"flpbar","9b8":"flpbal","9b9":"flpbsw","9ba":"flpbrx","9bk":"flpbkf","9bl":"flpbld","9br":"flpbrn","9bs":"flpbsd","9bt":"flpbtx","9bw":"flpbwn","9cl":"flpclb","9cm":"flpclm","9cr":"flpcrs","9cs":"flpaxf","9dg":"flpdgr","9di":"flpdir","9fb":"flpflb","9fc":"flpflc","9fl":"flpfla","9ga":"flpgax","9gd":"flpgsd","9gi":"flpgix","9gl":"flpglv","9gm":"flpgma","9gs":"flpgis","9gw":"flpgwn","9h9":"flphal","9ha":"flphax","9ja":"flpjav","9kr":"flpkrs","9la":"flplax","9ls":"flplsd","9lw":"flpclw","9m9":"flpmau","9ma":"flpmac","9mp":"flpmpi","9mt":"flpmst","9p9":"flppik","9pa":"flppax","9pi":"flppil","9qr":"flpskr","9qs":"flpgsc","9s8":"flpscy","9s9":"flpssp","9sb":"flpsbr","9sc":"flpscp","9sm":"flpscm","9sp":"flpspc","9sr":"flpspr","9ss":"flpssd","9st":"flpspt","9ta":"flptax","9tk":"flptkn","9tr":"flptri","9ts":"flptsp","9tw":"flpclw","9vo":"flpvou","9wa":"flpwax","9wb":"flpktr","9wc":"flpwsc","9wd":"flpwsd","9wh":"flpwhm","9wn":"flpwnd","9ws":"flpwsp","9xf":"flpaxf","9yw":"flpywn","aar":"flpaar","am1":"flpam1","am2":"flpam2","am3":"flpam3","am4":"flppik","am5":"flpam5","am6":"flpam1","am7":"flpam2","am8":"flpam3","am9":"flppik","ama":"flpam5","amb":"flpam1","amc":"flpam2","amd":"flpam3","ame":"flppik","amf":"flpam5","amu":"flpamu","aqv":"flpqvr","aqv2":"flpqvr","aqv3":"flpqvr","ass":"flpbbk","axe":"flpaxe","axf":"flpaxf","ba1":"flpba1","ba2":"flpba1","ba3":"flpba3","ba4":"flpba5","ba5":"flpba5","ba6":"flpba1","ba7":"flpba1","ba8":"flpba3","ba9":"flpba5","baa":"flpba5","bab":"flpba1","bac":"flpba1","bad":"flpba3","bae":"flpba5","baf":"flpba5","bal":"flpbal","bar":"flpbar","bax":"flpbrx","bbb":"flpbbb","bet":"flpgsr","bey":"flpeye","bhm":"flpbhm","bkd":"flpscr","bkf":"flpbkf","bks":"flpscr","bld":"flpbld","box":"flpbox","bpl":"flpbpl","bps":"flpbps","brn":"flpbrn","brs":"flpbrs","brz":"flpbrnz","bsd":"flpbsd","bsh":"flpbsh","bst":"flpbst","bsw":"flpbsw","btl":"flpclw","btx":"flpbtx","buc":"flpbuc","bwn":"flpbwn","cap":"flpcap","cbw":"flpcbw","ceh":"flpgsy","ces":"flpaxf","chn":"flpchn","ci0":"flpci0","ci1":"flpci1","ci2":"flpci1","ci3":"flpci2","clb":"flpclb","clm":"flpclm","clw":"flpclw","cm1":"flpchm1","cm1p":"flpchm1","cm2":"flpchm2","cm2f":"flptrch","cm2p":"flpchm2","cm3":"flpchm3","cm3p":"flpchm3","cqv":"flpqvr","cqv2":"flpqvr","cqv3":"flpqvr","crfb":"flpbox","crfc":"flpbox","crfh":"flpbox","crfp":"flpbox","crfs":"flpbox","crfu":"flpbox","crfv":"flpbox","crn":"flpcrn","crs":"flpcrs","cst":"flpcst","cwss":"flpwss","d33":"flpd33","dcbl":"flpgsb","dcho":"flpwss","dcma":"flpgsr","dcso":"flprps","dgr":"flpdgr","dhn":"flpfang","dir":"flpdir","dr1":"flpdr1","dr2":"flpdr4","dr3":"flpdr3","dr4":"flpdr4","dr5":"flpdr1","dr6":"flpdr1","dr7":"flpdr4","dr8":"flpdr3","dr9":"flpdr4","dra":"flpdr1","drb":"flpdr1","drc":"flpdr4","drd":"flpdr3","dre":"flpdr4","drf":"flpdr1","ear":"flpear","elx":"flppot","eyz":"flpeye","fed":"flpgsg","fhl":"flpfhl","fla":"flpfla","flb":"flpflb","flc":"flpflc","fld":"flpfld","flg":"flpflag","fng":"flpfang","fort":"flpgsw","ful":"flpful","g33":"flpg33","g34":"flpgbi","gax":"flpgax","gcb":"flpgsb","gcg":"flpgsg","gcr":"flpgsr","gcv":"flpgsv","gcw":"flpgsw","gcy":"flpgsy","gfb":"flpgsb","gfg":"flpgsg","gfr":"flpgsr","gfv":"flpgsv","gfw":"flpgsw","gfy":"flpgsy","ghm":"flpghm","gis":"flpgis","gix":"flpgix","glb":"flpgsb","glbs":"flpgsb","gld":"flpgld","glg":"flpgsg","glgs":"flpgsg","glr":"flpgsr","glrs":"flpgsr","glv":"flpglv","glw":"flpgsw","glws":"flpgsw","gly":"flpgsy","glys":"flpgsy","gma":"flpgma","gpb":"flpgsb","gpbs":"flpgsb","gpg":"flpgsg","gpgs":"flpgsg","gpl":"flpgps","gpm":"flpgps","gpr":"flpgsr","gprs":"flpgsr","gps":"flpgpl","gpv":"flpgsv","gpvs":"flpgsv","gpw":"flpgsw","gpws":"flpgsw","gpy":"flpgsy","gpys":"flpgsy","gsb":"flpgsb","gsc":"flpgsc","gsd":"flpgsd","gsg":"flpgsg","gsr":"flpgsr","gsv":"flpgsv","gsw":"flpgsw","gsy":"flpgsy","gth":"flpgth","gts":"flpgts","gwn":"flpgwn","gzv":"flpgsv","gzvs":"flpgsv","hal":"flphal","hax":"flphax","hbl":"flphbl","hbt":"flphbt","hbw":"flphbw","hdm":"flphmr","hfh":"flphmr","hgl":"flphgl","hla":"flphla","hlm":"flphlm","hp1":"flprps","hp2":"flprps","hp3":"flprps","hp4":"flprpl","hp5":"flprpl","hpf":"flprpl","hpo":"flprps","hrb":"flphrb","hrn":"flphorn","hrt":"flphrt","hst":"flphst","hxb":"flphxb","ibk":"flprbk","ice":"flpwps","imma":"flpgsb","imra":"flpgsy","imrn":"flpwss","irma":"flpgsb","irra":"flpgsy","irrn":"flpwss","isc":"flprsc","ivea":"flpear","iveb":"flpear","ived":"flpear","iven":"flpear","ivep":"flpear","ives":"flpear","ivez":"flpear","iwss":"flpwss","j34":"flpjbi","jav":"flpjav","jaw":"flpjaw","jew":"flpgsw","jewf":"flpgsw","key":"flpkey","kit":"flpkit","kri":"flpkrs","ktr":"flpktr","lax":"flplax","lbb":"flplbb","lbl":"flplbl","lbox":"flpbox","lbt":"flplbt","lbw":"flplbw","lea":"flplea","leg":"flpleg","lgl":"flplgl","llmr":"flpmph","lmal":"flphmr","lpp":"flpbox","lrg":"flplrg","lsd":"flplsd","lst":"flplst","lsvl":"flpmph","ltp":"flpltp","luca":"flpmss","lucb":"flpgsr","lucc":"flpbox","lucd":"flpbrnz","luv":"flpmph","lwb":"flplwb","lxb":"flplxb","mac":"flpmac","mau":"flpmau","mbl":"flpmbl","mbr":"flpbrnz","mbt":"flpmbt","mgl":"flpmgl","mp1":"flpbps","mp2":"flpbps","mp3":"flpbps","mp4":"flpbpl","mp5":"flpbpl","mpf":"flpbpl","mpi":"flpmpi","mpo":"flpbps","msf":"flpmsf","msk":"flpmsk","mss":"flpmss","mst":"flpmst","mxb":"flpmxb","ne1":"flpne1","ne2":"flpne2","ne3":"flpne3","ne4":"flpne3","ne5":"flpne2","ne6":"flpne1","ne7":"flpne2","ne8":"flpne3","ne9":"flpne3","nea":"flpne2","neb":"flpne1","ned":"flpne3","nee":"flpne3","nef":"flpne2","neg":"flpne2","ob1":"flpob1","ob2":"flpob1","ob3":"flpob3","ob4":"flpob4","ob5":"flpob5","ob6":"flpob1","ob7":"flpob1","ob8":"flpob3","ob9":"flpob4","oba":"flpob5","obb":"flpob1","obc":"flpob1","obd":"flpob3","obe":"flpob4","obf":"flpob5","opl":"flpops","opm":"flpops","ops":"flpopl","pa1":"flppa1","pa2":"flppa1","pa3":"flppa3","pa4":"flppa3","pa5":"flppa5","pa6":"flppa1","pa7":"flppa1","pa8":"flppa3","pa9":"flppa3","paa":"flppa5","pab":"flppa1","pac":"flppa1","pad":"flppa3","pae":"flppa3","paf":"flppa5","pax":"flppax","pik":"flppik","pil":"flppil","pk1":"flpmph","pk2":"flpmph","pk3":"flpmph","plt":"flpplt","pvpp":"flpbpl","qbr":"flpbrnz","qey":"flpeye","qf1":"flpfla","qf2":"flpfla","qhr":"flphrt","qll":"flpquil","qui":"flpqlt","r01":"flprun","r01s":"flprun","r02":"flprun","r02s":"flprun","r03":"flprun","r03s":"flprun","r04":"flprun","r04s":"flprun","r05":"flprun","r05s":"flprun","r06":"flprun","r06s":"flprun","r07":"flprun","r07s":"flprun","r08":"flprun","r08s":"flprun","r09":"flprun","r09s":"flprun","r10":"flprun","r10s":"flprun","r11":"flprun","r11s":"flprun","r12":"flprun","r12s":"flprun","r13":"flprun","r13s":"flprun","r14":"flprun","r14s":"flprun","r15":"flprun","r15s":"flprun","r16":"flprun","r16s":"flprun","r17":"flprun","r17s":"flprun","r18":"flprun","r18s":"flprun","r19":"flprun","r19s":"flprun","r20":"flprun","r20s":"flprun","r21":"flprun","r21s":"flprun","r22":"flprun","r22s":"flprun","r23":"flprun","r23s":"flprun","r24":"flprun","r24s":"flprun","r25":"flprun","r25s":"flprun","r26":"flprun","r26s":"flprun","r27":"flprun","r27s":"flprun","r28":"flprun","r28s":"flprun","r29":"flprun","r29s":"flprun","r30":"flprun","r30s":"flprun","r31":"flprun","r31s":"flprun","r32":"flprun","r32s":"flprun","r33":"flprun","r33s":"flprun","ram":"flpamu","rar":"flpchn","rbe":"flptbl","rera":"flpgsw","rid":"flprbk","rin":"flprin","rkey":"flpkey","rng":"flprng","rpl":"flprpl","rps":"flprps","rrra":"flpgsw","rtma":"flpmss","rtmf":"flpfang","rtmo":"flpjaw","rtmv":"flpmss","rtp":"flpbbk","rvl":"flpvpl","rvs":"flpvps","rxb":"flprxb","sbb":"flpsbb","sbr":"flpsbr","sbw":"flpsbw","scl":"flpscl","scm":"flpscm","scou":"flpgsr","scp":"flpscp","scrb":"flpgsy","scy":"flpscy","scz":"flpscp","skc":"flpskl","skf":"flpskl","skl":"flpskl","skls":"flpskl","skp":"flpskp","skr":"flpskr","sku":"flpskl","skz":"flpskl","skzs":"flpskl","sml":"flpsml","sol":"flpsple","spc":"flpspc","spe":"flpsple","spk":"flpspk","spl":"flpspl","spr":"flpspr","spt":"flpspt","ssd":"flpssd","ssp":"flpssp","sst":"flpsst","std":"flpflag","stu":"flpstu","swb":"flpswb","t11":"flprsc","t12":"flprsc","t13":"flprsc","t14":"flprsc","t15":"flprsc","t16":"flprsc","t17":"flprsc","t18":"flprsc","t21":"flprsc","t22":"flprsc","t23":"flprsc","t24":"flprsc","t25":"flprsc","t26":"flprsc","t27":"flprsc","t28":"flprsc","t29":"flprsc","t2a":"flprsc","t31":"flprsc","t32":"flprsc","t33":"flprsc","t34":"flprsc","t35":"flprsc","t36":"flprsc","t37":"flprsc","t38":"flprsc","t39":"flprsc","t3a":"flprsc","t3b":"flprsc","t41":"flprsc","t42":"flprsc","t43":"flprsc","t44":"flprsc","t51":"flprsc","t52":"flprsc","t53":"flprsc","t54":"flprsc","t55":"flprsc","t56":"flprsc","t57":"flprsc","t58":"flprsc","t61":"flprsc","t62":"flprsc","t69":"flprsc","t99":"flprsc","tax":"flptax","tbk":"flpbbk","tbl":"flptbl","tbt":"flptbt","tch":"flptrch","tes":"flpgsb","tgl":"flptgl","tkf":"flptkn","toa":"flprun","tow":"flptow","tpcl":"flpcpl","tpcm":"flpcps","tpcs":"flpcps","tpfl":"flpopl","tpfm":"flpops","tpfs":"flpops","tpgl":"flpgpl","tpgm":"flpgps","tpgs":"flpgps","tpll":"flplpl","tplm":"flplps","tpls":"flplps","tr1":"flphscr","tr2":"flpscr","tri":"flptri","tsc":"flpbsc","tsp":"flptsp","uap":"flpcap","uar":"flpaar","uba":"flpbox","ubaa":"flpfang","ubab":"flpfang","ubac":"flpfang","ubtm":"flpamu","ucl":"flpscl","uea":"flplea","uh9":"flpbhm","uhb":"flphbt","uhc":"flphbl","uhg":"flphgl","uhl":"flpfhl","uhm":"flpghm","uhn":"flpchn","uit":"flpkit","ukp":"flpskp","ula":"flphla","ulb":"flplbt","ulc":"flplbl","uld":"flpfld","ulg":"flplgl","ulm":"flphlm","ult":"flpplt","umb":"flpmbt","umc":"flpmbl","umg":"flpmgl","uml":"flpsml","ung":"flprng","uow":"flptow","upk":"flpspk","upl":"flpspl","upma":"flpgsb","upmp":"flpgsw","urg":"flplrg","urma":"flpgsb","urn":"flpcrn","urs":"flpbrs","ush":"flpbsh","usk":"flpmsk","utb":"flptbt","utc":"flptbl","utg":"flptgl","uth":"flpgth","utp":"flpltp","uts":"flpgts","utu":"flpstu","uuc":"flpbuc","uui":"flpqlt","uul":"flpful","uvb":"flpvbt","uvc":"flpvbl","uvg":"flpvgl","vbl":"flpvbl","vbt":"flpvbt","vgl":"flpvgl","vip":"flpamu","vou":"flpvou","vps":"flpwps","wax":"flpwax","whm":"flpwhm","wms":"flpyps","wnd":"flpwnd","wrb":"flpktr","wsc":"flpwsc","wsd":"flpwsd","wsp":"flpwsp","wss":"flpwss","wst":"flpwst","xap":"flpcap","xar":"flpaar","xcl":"flpscl","xea":"flplea","xh9":"flpbhm","xhb":"flphbt","xhg":"flphgl","xhl":"flpfhl","xhm":"flpghm","xhn":"flpchn","xit":"flpkit","xkp":"flpskp","xla":"flphla","xlb":"flplbt","xld":"flpfld","xlg":"flplgl","xlm":"flphlm","xlt":"flpplt","xmb":"flpmbt","xmg":"flpmgl","xml":"flpsml","xng":"flprng","xow":"flptow","xpk":"flpspk","xpl":"flpspl","xrg":"flplrg","xrn":"flpcrn","xrs":"flpbrs","xsh":"flpbsh","xsk":"flpmsk","xtb":"flptbt","xtg":"flptgl","xth":"flpgth","xtp":"flpltp","xts":"flpgts","xtu":"flpstu","xuc":"flpbuc","xui":"flpqlt","xul":"flpful","xvb":"flpvbt","xvg":"flpvgl","xyz":"flpwps","yps":"flpnps","ywn":"flpywn","zhb":"flphbl","zlb":"flplbl","zmb":"flpmbl","ztb":"flptbl","zvb":"flpvbl"},"v":"a8ae29d1"},"sounds":{"31":{"file":"sounds/31.adpcm","rate":22050,"n":16415,"v":"bcaa19f2"},"34":{"file":"sounds/34.adpcm","rate":22050,"n":100607,"v":"adf00b14"},"35":{"file":"sounds/35.adpcm","rate":22050,"n":41146,"v":"fe71440f"},"40":{"file":"sounds/40.adpcm","rate":22050,"n":53515,"v":"c92d8c88"},"259":{"file":"sounds/259.adpcm","rate":22050,"n":9360,"v":"5347696"},"309":{"file":"sounds/309.adpcm","rate":22050,"n":12874,"v":"229c3a61"},"317":{"file":"sounds/317.adpcm","rate":22050,"n":13953,"v":"dd95803d"},"329":{"file":"sounds/329.adpcm","rate":22050,"n":7071,"v":"213d961d"},"418":{"file":"sounds/418.adpcm","rate":22050,"n":58496,"v":"a35f2f68"},"422":{"file":"sounds/422.adpcm","rate":22050,"n":22312,"v":"a0782c2c"},"619":{"file":"sounds/619.adpcm","rate":22050,"n":184305,"v":"81062ace"},"705":{"file":"sounds/705.adpcm","rate":22050,"n":78385,"v":"4aac621c"},"770":{"file":"sounds/770.adpcm","rate":22050,"n":15656,"v":"a35754f7"},"869":{"file":"sounds/869.adpcm","rate":22050,"n":12202,"v":"f961632e"},"1123":{"file":"sounds/1123.adpcm","rate":22050,"n":20950,"v":"178d5767"},"1166":{"file":"sounds/1166.adpcm","rate":22050,"n":10203,"v":"af9f8c1c"},"1257":{"file":"sounds/1257.adpcm","rate":22050,"n":18502,"v":"6aa59ad1"},"1349":{"file":"sounds/1349.adpcm","rate":22050,"n":21444,"v":"497ee183"},"1352":{"file":"sounds/1352.adpcm","rate":22050,"n":70795,"v":"c430e9bc"},"1802":{"file":"sounds/1802.adpcm","rate":22050,"n":19839,"v":"ec62a067"},"2232":{"file":"sounds/2232.adpcm","rate":22050,"n":21715,"v":"ff93cb9c"},"2246":{"file":"sounds/2246.adpcm","rate":22050,"n":29568,"v":"ea648bc7"},"2261":{"file":"sounds/2261.adpcm","rate":22050,"n":11585,"v":"a39ea36a"},"2301":{"file":"sounds/2301.adpcm","rate":22050,"n":21184,"v":"a1df6404"},"2302":{"file":"sounds/2302.adpcm","rate":22050,"n":11871,"v":"353fee75"},"2324":{"file":"sounds/2324.adpcm","rate":22050,"n":28992,"v":"90bfb1ef"},"2332":{"file":"sounds/2332.adpcm","rate":22050,"n":35481,"v":"6d6615ff"},"2333":{"file":"sounds/2333.adpcm","rate":22050,"n":29056,"v":"26b019dd"},"2346":{"file":"sounds/2346.adpcm","rate":22050,"n":33645,"v":"adaf07b0"},"2348":{"file":"sounds/2348.adpcm","rate":22050,"n":31488,"v":"ec1aabf"},"2387":{"file":"sounds/2387.adpcm","rate":22050,"n":25984,"v":"34aa27d6"},"2399":{"file":"sounds/2399.adpcm","rate":22050,"n":22312,"v":"a0782c2c"},"2403":{"file":"sounds/2403.adpcm","rate":22050,"n":21369,"v":"ff424d14"},"2437":{"file":"sounds/2437.adpcm","rate":22050,"n":77056,"v":"a75bc62c"},"2440":{"file":"sounds/2440.adpcm","rate":22050,"n":18368,"v":"38638b19"},"2443":{"file":"sounds/2443.adpcm","rate":22050,"n":46720,"v":"ef1979f3"},"2446":{"file":"sounds/2446.adpcm","rate":22050,"n":34848,"v":"d4e19b1d"},"2447":{"file":"sounds/2447.adpcm","rate":22050,"n":17518,"v":"8ca5726f"},"2448":{"file":"sounds/2448.adpcm","rate":22050,"n":60160,"v":"77249d09"},"2464":{"file":"sounds/2464.adpcm","rate":22050,"n":32576,"v":"5583a30b"},"2465":{"file":"sounds/2465.adpcm","rate":22050,"n":38955,"v":"69f2fcc7"},"2472":{"file":"sounds/2472.adpcm","rate":22050,"n":13689,"v":"cfafd120"},"2473":{"file":"sounds/2473.adpcm","rate":22050,"n":39183,"v":"c208846"},"2475":{"file":"sounds/2475.adpcm","rate":22050,"n":16640,"v":"432a3b49"},"2585":{"file":"sounds/2585.adpcm","rate":22050,"n":17040,"v":"8b2757b0"},"2594":{"file":"sounds/2594.adpcm","rate":22050,"n":11988,"v":"67fdca3b"},"2679":{"file":"sounds/2679.adpcm","rate":22050,"n":40064,"v":"7724ddcb"},"3915":{"file":"sounds/3915.adpcm","rate":22050,"n":22212,"v":"84c47f68"},"3925":{"file":"sounds/3925.adpcm","rate":22050,"n":228473,"v":"8c05b142"},"4249":{"file":"sounds/4249.adpcm","rate":22050,"n":21632,"v":"a24fecfe"},"4304":{"file":"sounds/4304.adpcm","rate":22050,"n":27071,"v":"bae694db"},"4609":{"file":"sounds/4609.adpcm","rate":22050,"n":19072,"v":"d0985986"},"4629":{"file":"sounds/4629.adpcm","rate":22050,"n":42233,"v":"63eca14f"},"4632":{"file":"sounds/4632.adpcm","rate":22050,"n":162159,"v":"6e5432be"},"4633":{"file":"sounds/4633.adpcm","rate":22050,"n":104704,"v":"fa4df26d"},"4639":{"file":"sounds/4639.adpcm","rate":22050,"n":126889,"v":"31a2bae3"},"4651":{"file":"sounds/4651.adpcm","rate":22050,"n":255232,"v":"679d2c4c"},"4707":{"file":"sounds/4707.adpcm","rate":22050,"n":60801,"v":"5ca62d23"},"4714":{"file":"sounds/4714.adpcm","rate":22050,"n":51840,"v":"2d1898e3"},"4715":{"file":"sounds/4715.adpcm","rate":22050,"n":44352,"v":"9ac98270"},"4716":{"file":"sounds/4716.adpcm","rate":22050,"n":24768,"v":"c83cbd57"},"4717":{"file":"sounds/4717.adpcm","rate":22050,"n":45504,"v":"daf61d02"},"4718":{"file":"sounds/4718.adpcm","rate":22050,"n":44928,"v":"d57949b6"},"4719":{"file":"sounds/4719.adpcm","rate":22050,"n":47232,"v":"88624646"},"4720":{"file":"sounds/4720.adpcm","rate":22050,"n":57024,"v":"64c7c91b"},"4721":{"file":"sounds/4721.adpcm","rate":22050,"n":47759,"v":"fc7fbc26"},"4722":{"file":"sounds/4722.adpcm","rate":22050,"n":49536,"v":"e7f1a3f2"},"4723":{"file":"sounds/4723.adpcm","rate":22050,"n":43563,"v":"28336731"},"4724":{"file":"sounds/4724.adpcm","rate":22050,"n":37364,"v":"50eacc25"},"4725":{"file":"sounds/4725.adpcm","rate":22050,"n":37996,"v":"c977fb0f"},"4726":{"file":"sounds/4726.adpcm","rate":22050,"n":32199,"v":"bd0b0d17"},"4727":{"file":"sounds/4727.adpcm","rate":22050,"n":33863,"v":"2eb21ea0"},"4728":{"file":"sounds/4728.adpcm","rate":22050,"n":43276,"v":"cf15e1ff"},"4729":{"file":"sounds/4729.adpcm","rate":22050,"n":38914,"v":"b727121"}}}};
  const SCRIPT_SRC = document.currentScript && document.currentScript.src || "";
  const SOURCE_V = "be0a82f9";  /* website/hooks.py puts the source's CRC here (a new name when it changes) */
/* ---- tools/editor/core.js ---- */
/* The Filter Editor's core: builds any of the launcher's versions from Erazure-Filter-Editor-Source.js (written by
   tools/build.py) exactly as tools/build.py builds it, so that a version with no edits comes out byte for byte as the
   launcher's file. Ports of build.py's render (the toggle blocks), apply_style (Minimal's aliases), the Corrlorized
   patch (styles/corrlorized.edits as applied by style_edits.py, stored by build.py as the lines it replaced and
   inserted) and write_out_aliases / bh_entries / bh_aliases / bh_substitute (every alias but the three toggles written
   into the rules as BH writes them when it loads a filter, TOWN as one formula word), merge_stop_rules
   (neighboring rules that stop with the same output as one rule) and merge_continue_rules (neighboring %CONTINUE%
   rules that put lines on top of the description as one rule).

   Loaded by the page (the generator puts every module of tools/editor/ into one script) and by tools/editor_selftest.py
   (a test page in headless Chromium). No DOM here. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.core = (function () {
  "use strict";

  const ALIAS_DEF_RE = /^Alias\[([A-Za-z0-9_]+)\]:/;
  const SWITCHED_OFF_RULE = /^([ \t]*\/\/+[ \t]*)(ItemDisplay\[.*)$/;
  const RULE_KEY = "ItemDisplay[";

  /* BH's Trim (Config.cpp), as build.py's bh_trim: spaces off both ends, then tabs. */
  function bhTrim(s) {
    let a = 0, b = s.length;
    while (a < b && s.charCodeAt(a) === 32) a++;
    while (b > a && s.charCodeAt(b - 1) === 32) b--;
    if (a || b < s.length) s = s.slice(a, b);
    a = 0; b = s.length;
    while (a < b && s.charCodeAt(a) === 9) a++;
    while (b > a && s.charCodeAt(b - 1) === 9) b--;
    return a || b < s.length ? s.slice(a, b) : s;
  }

  /* [{i, key, value}] of the lines BH's Config::Parse keeps: cut at the first //, key and value split at the first ':'
     and trimmed (build.py's bh_entries). */
  function bhEntries(lines, first) {
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const c = line.indexOf("//");
      const code = c < 0 ? line : line.slice(0, c);
      if (!code) continue;
      const j = code.indexOf(":");
      if (j < 0) {
        const t = bhTrim(code);
        out.push({i: i + (first || 0), key: t, value: t});
      } else {
        out.push({i: i + (first || 0), key: bhTrim(code.slice(0, j)), value: bhTrim(code.slice(j + 1))});
      }
    }
    return out;
  }

  /* [{i, name, value}] as InitializeItemRules has them: ReadMapList("Alias"), the name cut at a space. */
  function bhAliases(entries) {
    const out = [];
    for (const e of entries) {
      if (e.key.startsWith("Alias[")) {
        const name = bhTrim(e.key.slice(e.key.indexOf("[") + 1, e.key.length - 1)).split(" ")[0];
        out.push({i: e.i, name: name, value: e.value});
      }
    }
    return out;
  }

  /* ASCII upper case only, as BH's output key (build.py: chr(ord(c) - 32) for a-z). */
  function upperAscii(s) {
    return s.replace(/[a-z]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 32));
  }

  function replaceLeftmost(rule, key, value, name) {
    for (let n = 0; n < 10000; n++) {
      const p = rule.indexOf(key);
      if (p < 0) return rule;
      rule = rule.slice(0, p) + value + rule.slice(p + key.length);
    }
    throw new Error(`Alias[${name}] keeps finding its name in what it writes (the game would hang)`);
  }

  /* BH's alias loop over every rule (build.py's bh_substitute): texts = [conditions[], outputs[]], changed in place.
     For each alias in order: in conditions the name, in outputs %NAME% (ASCII upper case), every occurrence replaced,
     searching again from the start until none is left. As build.py: all at once, unless that leaves the key in some
     rule's text; then every rule goes BH's way, leftmost first.

     This loop tries every alias on every rule (about 8 million searches for a version: most of a second). So
     substitute() below takes each text on its own, only through the aliases its words can hold, and keeps what it
     wrote per alias table: after an edit only the lines it changed are new. That is the same result as long as no
     alias leaves its own key behind (then the rules aren't independent: every rule goes leftmost first); a text where
     one does sends the whole call here. */
  function substituteAll(texts, aliases) {
    for (const a of aliases) {
      if (!a.name) continue;
      const keys = [a.name, "%" + upperAscii(a.name) + "%"];
      for (let k = 0; k < 2; k++) {
        const key = keys[k], list = texts[k];
        let hit = null, again = false;
        for (let r = 0; r < list.length; r++) {
          const s = list[r];
          if (s.indexOf(key) < 0) continue;
          const n = s.split(key).join(a.value);
          if (n.indexOf(key) >= 0) again = true;
          (hit || (hit = [])).push(r, n);
        }
        if (!hit) continue;
        if (!again) {
          for (let h = 0; h < hit.length; h += 2) list[hit[h]] = hit[h + 1];
        } else {
          for (let r = 0; r < list.length; r++) {
            if (list[r].indexOf(key) >= 0) list[r] = replaceLeftmost(list[r], key, a.value, a.name);
          }
        }
      }
    }
    return texts;
  }

  /* An alias table as substitute() reads it, kept for the last few tables (a look edited makes a new one):
     keys[0] the names (conditions), keys[1] the %NAME% keys (outputs); the names by text, their lengths; the aliases
     whose names a word can't hold (odd: searched for in every text); per text what it became (null: it left an
     alias's key behind). A list of aliases is read once (callers pass the list bhAliases made and never change it):
     the item changes and lint call substitute() once per rule with the same list. */
  const WORD_NAME = /^[A-Za-z0-9_]+$/;
  const tables = new Map(), byList = new WeakMap();
  const TABLES_KEPT = 6;
  const keepRecent = (t) => {
    tables.delete(t.sig);
    tables.set(t.sig, t);  // the most recently used last
    while (tables.size > TABLES_KEPT) tables.delete(tables.keys().next().value);
    return t;
  };
  function tableOf(aliases) {
    let t = byList.get(aliases);
    if (t) return keepRecent(t);  // (the same string: its hash is kept)
    let sig = "";
    for (const a of aliases) sig += a.name + "\u0000" + a.value + "\u0001";
    t = tables.get(sig);
    if (t) {
      byList.set(aliases, t);
      return keepRecent(t);
    }
    t = {sig, aliases, keys: [[], []], names: new Map(), outNames: new Map(), lens: [], odd: [[], []], runs: new Map(),
         memo: [new Map(), new Map()]};
    const lens = new Set();
    aliases.forEach((a, k) => {
      if (!a.name) { t.keys[0].push(null); t.keys[1].push(null); return; }
      const up = upperAscii(a.name);
      t.keys[0].push(a.name);
      t.keys[1].push("%" + up + "%");
      if (WORD_NAME.test(a.name)) {
        if (!t.names.has(a.name)) t.names.set(a.name, []);
        t.names.get(a.name).push(k);
        lens.add(a.name.length);
      } else t.odd[0].push(k);
      if (up.indexOf("%") < 0) {
        if (!t.outNames.has(up)) t.outNames.set(up, []);
        t.outNames.get(up).push(k);
      } else t.odd[1].push(k);
    });
    t.lens = [...lens].sort((x, y) => x - y);
    byList.set(aliases, t);
    return keepRecent(t);
  }

  const isWordCode = (c) => (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95;

  /* The aliases whose key a text holds (some may be listed twice): in a condition a name lies inside one run of
     letters, digits and _, so each run is looked up (and kept) once; in an output %NAME% lies between two '%' in a
     row (a name has none). The odd ones are searched for. */
  function keysIn(t, s, k) {
    const out = [];
    if (k === 0) {
      for (let i = 0, n = s.length; i < n;) {
        while (i < n && !isWordCode(s.charCodeAt(i))) i++;
        let j = i;
        while (j < n && isWordCode(s.charCodeAt(j))) j++;
        if (j > i) {
          const run = s.slice(i, j);
          let c = t.runs.get(run);
          if (c === undefined) {
            c = [];
            for (let p = 0; p < run.length; p++) {
              for (const len of t.lens) {
                if (p + len > run.length) break;
                const ks = t.names.get(run.substr(p, len));
                if (ks) for (const x of ks) c.push(x);
              }
            }
            t.runs.set(run, c);
          }
          for (const x of c) out.push(x);
        }
        i = j;
      }
    } else {
      for (let p = s.indexOf("%"); p >= 0;) {
        const q = s.indexOf("%", p + 1);
        if (q < 0) break;
        const ks = t.outNames.get(s.slice(p + 1, q));
        if (ks) for (const x of ks) out.push(x);
        p = q;
      }
    }
    for (const x of t.odd[k]) if (s.indexOf(t.keys[k][x]) >= 0) out.push(x);
    return out;
  }

  /* One text through the alias loop on its own: the aliases it holds, in order, each all at once; null when one
     leaves its key behind. */
  function oneText(t, s, k) {
    let last = -1;
    for (;;) {
      let next = Infinity;
      for (const x of keysIn(t, s, k)) if (x > last && x < next) next = x;
      if (next === Infinity) return s;
      const key = t.keys[k][next];
      const n = s.split(key).join(t.aliases[next].value);
      if (n.indexOf(key) >= 0) return null;
      s = n;
      last = next;
    }
  }

  function substitute(texts, aliases) {
    const t = tableOf(aliases);
    const done = [];
    for (let k = 0; k < 2; k++) {
      const list = texts[k], memo = t.memo[k], out = new Array(list.length);
      for (let r = 0; r < list.length; r++) {
        let n = memo.get(list[r]);
        if (n === undefined) {
          n = oneText(t, list[r], k);
          memo.set(list[r], n);
        }
        if (n === null) return substituteAll(texts, aliases);
        out[r] = n;
      }
      done.push(out);
    }
    for (let k = 0; k < 2; k++) for (let r = 0; r < done[k].length; r++) texts[k][r] = done[k][r];
    return texts;
  }

  /* The rules of a filter's lines, each {i, prefix, text, cond, out}: the active ItemDisplay entries and every
     switched-off one (//ItemDisplay[...], the options of 050, Corr's x entries), by line. */
  function ruleEntries(lines, entries) {
    const rules = [];
    for (const e of entries) {
      if (e.key.startsWith(RULE_KEY)) {
        rules.push({i: e.i, prefix: "", text: lines[e.i], cond: e.key.slice(RULE_KEY.length, e.key.length - 1),
                    out: e.value});
      }
    }
    for (let i = 0; i < lines.length; i++) {
      const m = SWITCHED_OFF_RULE.exec(lines[i]);
      if (!m) continue;
      for (const e of bhEntries([m[2]])) {
        if (e.key.startsWith(RULE_KEY)) {
          rules.push({i: i, prefix: m[1], text: m[2], cond: e.key.slice(RULE_KEY.length, e.key.length - 1),
                      out: e.value});
        }
      }
    }
    rules.sort((x, y) => x.i - y.i);
    return rules;
  }

  function leadingBlank(s) {
    let n = 0;
    while (n < s.length && (s.charCodeAt(n) === 32 || s.charCodeAt(n) === 9)) n++;
    return s.slice(0, n);
  }

  function trailingBlank(s) {
    let n = s.length;
    while (n > 0 && (s.charCodeAt(n - 1) === 32 || s.charCodeAt(n - 1) === 9)) n--;
    return s.slice(n);
  }

  /* The condition word BH gives Formula[name] (build.py's formula_word). */
  const formulaWord = (name) => "FORMULA" + upperAscii(name);

  /* The lines with every alias but `keep` written into the rules, the switched-off ones too, and each definition
     turned into a comment (build.py's write_out_aliases, without its --check verification, which
     tools/editor_selftest.py does for the page). An alias of `formulas` ({name: {value, formula}}, build.py's
     FORMULA_ALIASES as it wrote them) whose text is still `value` goes into conditions as one word, FORMULA<NAME>
     (outputs keep its text), and its definition becomes Formula[NAME]:formula with `formulaWritten`. Throws where an
     alias writes ':' or '//' into a rule. */
  function writeOut(lines, keep, prefix, formulas, formulaWritten) {
    lines = lines.slice();
    const entries = bhEntries(lines);
    const gone = bhAliases(entries).filter((a) => !keep.has(a.name));
    const asWord = {};
    for (const a of gone) {
      const f = formulas && Object.prototype.hasOwnProperty.call(formulas, a.name) ? formulas[a.name] : null;
      if (f && f.value === a.value) asWord[a.name] = f;
    }
    const names = Object.keys(asWord).sort();
    const marks = {};  // through the alias loop as a mark without letters (the word holds the alias's name)
    names.forEach((n, k) => { marks[n] = "\u0001" + "\u0002".repeat(k) + "\u0001"; });
    const condAliases = names.length ? gone.map((a) => marks[a.name] ? {i: a.i, name: a.name, value: marks[a.name]} : a)
                                     : gone;
    const rules = ruleEntries(lines, entries);
    const texts = [substitute([rules.map((r) => r.cond), []], condAliases)[0],
                   substitute([[], rules.map((r) => r.out)], gone)[1]];
    if (names.length) {
      for (let n = 0; n < texts[0].length; n++) {
        let s = texts[0][n];
        for (const name of names) if (s.indexOf(marks[name]) >= 0) s = s.split(marks[name]).join(formulaWord(name));
        texts[0][n] = s;
      }
    }
    for (let n = 0; n < rules.length; n++) {
      const r = rules[n], cond = texts[0][n], out = texts[1][n];
      if (cond === r.cond && out === r.out) continue;
      if (cond.indexOf(":") >= 0 || cond.indexOf("//") >= 0 || out.indexOf("//") >= 0) {
        const err = new Error("an alias writes ':' or '//' into a rule; the game would read the line differently");
        err.line = r.i;
        throw err;
      }
      const c = r.text.indexOf("//");
      const comment = c < 0 ? "" : r.text.slice(c);
      const code = c < 0 ? r.text : r.text.slice(0, c);
      const j = code.indexOf(":");
      const lead = leadingBlank(code);
      const space = leadingBlank(code.slice(j + 1));
      const tail = out ? trailingBlank(code) : "";
      lines[r.i] = `${r.prefix}${lead}${RULE_KEY}${cond}]:${space}${out}${tail}${comment}`;
    }
    for (const a of gone) {
      const f = asWord[a.name];
      lines[a.i] = (f ? `Formula[${a.name}]:${f.formula}` + formulaWritten.split("{word}").join(formulaWord(a.name))
                      : prefix) + lines[a.i];
    }
    return lines;
  }

  /* ---------------------------------------------------------------- neighboring stop rules merged */

  /* BH's condition words (condition_map, ItemDisplay.cpp) and the prefixes it reads with a number: build.py's
     BH_WORDS and BH_PREFIXES. */
  const BH_WORDS = new Set(("AND && OR || TRUE FALSE ETH SOCK SOCKETS SET MAG RARE UNI AMAZON SORCERESS NECROMANCER " +
    "PALADIN BARBARIAN DRUID ASSASSIN CRAFTALVL REROLLALVL PREFIX SUFFIX AUTOMOD MAPID MAPTIER CRAFT RW NMAG SUP INF " +
    "NORM EXC ELT CLASS ID ILVL QLVL ALVL CLVL FILTLVL DIFF RUNE GOLD GEMMED GEMTYPE GEM GEMLEVEL ED EDEF EDAM DEF " +
    "MAXDUR RES FRES CRES LRES PRES IAS FCR FHR FBR LIFE MANA QTY GOODSK GOODTBSK FOOLS LVLREQ ARPER MFIND GFIND STR " +
    "DEX FRW MINDMG MAXDMG AR DTM MAEK REPLIFE REPQUANT REPAIR ARMOR BELT CHEST HELM SHIELD GLOVES BOOTS CIRC DRU BAR " +
    "DIN NEC SIN SOR ZON MISC JEWELRY CHARM QUIVER SHOP EQUIPPED MERC CUBE INVENTORY STASH GROUND COMPENDIUM PREVIEW " +
    "GUILDVAULT TROPHYCASE 1H 2H AXE MACE CLUB TMACE HAMMER SWORD DAGGER THROWING JAV SPEAR POLEARM BOW XBOW STAFF " +
    "WAND SCEPTER EQ1 EQ2 EQ3 EQ4 EQ5 EQ6 EQ7 CL1 CL2 CL3 CL4 CL5 CL6 CL7 WEAPON WP1 WP2 WP3 WP4 WP5 WP6 WP7 WP8 WP9 " +
    "WP10 WP11 WP12 WP13 ALLSK BUYPRICE SELLPRICE PRICE REQSTR REQDEX REQLVL BASEMINONEH BASEMINTWOH BASEMINTHROW " +
    "BASEMINKICK BASEMINSMITE BASEMAXONEH BASEMAXTWOH BASEMAXTHROW BASEMAXKICK BASEMAXSMITE BASEBLOCK ALLATTRIB MAXRES " +
    "PLUSDEF UPSTR UPDEX UPLVL MAXSOCKETS WIDTH HEIGHT AREA ANYDISCOVERED ALLDISCOVERED ANYOWNED ALLOWNED").split(" "));
  const BH_PREFIXES = ["SK", "OS", "CHSK", "CLSK", "TABSK", "STAT", "CHARSTAT", "MULTI"];
  const BH_INT = /^[+-]?[0-9]+/;
  const BH_OTHER_SPACE = /[\t\n\v\f\r]/;
  const SYNTAX = "!()";
  const isOperand = (t) => t !== null && typeof t === "object";

  function bhNumber(s) {
    const m = BH_INT.exec(s);
    if (!m) return false;
    const v = Number(m[0]);
    return v >= -2147483648 && v < 2147483648;
  }

  /* A condition's tokens as BH's BuildConditions makes them, or null unless every word reads cleanly (build.py's
     bh_tokens, the same rules): "(", ")", "!", "AND", "OR" and {w: word}, with the implicit ANDs. */
  function bhTokens(cond, words) {
    if (cond.indexOf("$f(") >= 0 || BH_OTHER_SPACE.test(cond)) return null;
    const out = [];
    let last = null;
    const add = (t) => {
      if ((t === "!" || t === "(" || isOperand(t)) && (last === ")" || isOperand(last))) out.push("AND");
      out.push(t);
      last = t;
    };
    for (const tok of cond.split(" ")) {
      let i = 0;
      while (i < tok.length && SYNTAX.indexOf(tok[i]) >= 0) add(tok[i++]);
      let j = tok.length;
      while (j > i && SYNTAX.indexOf(tok[j - 1]) >= 0) j--;
      const core = tok.slice(i, j);
      if (core) {
        for (const ch of SYNTAX) if (core.indexOf(ch) >= 0) return null;
        const m = /[<=>~]/.exec(core);
        const key = m ? core.slice(0, m.index) : core;
        const val = m ? core.slice(m.index + 1) : "";
        if (val) {
          const dash = val.indexOf("-");
          const ok = m[0] === "~" && dash >= 0 ? bhNumber(val.slice(0, dash)) && bhNumber(val.slice(dash + 1))
                                               : bhNumber(val);
          if (!ok) return null;
        }
        if (key === "AND" || key === "&&" || key === "OR" || key === "||") {
          if (m) return null;
          add(key === "AND" || key === "&&" ? "AND" : "OR");
        } else if (BH_WORDS.has(key) || (key.length >= 3 && !/[A-Z]/.test(key.slice(0, 3))) || key.indexOf("+") >= 0 ||
                   BH_PREFIXES.some((p) => key.startsWith(p)) || words.has(key)) {
          add({w: core});
        } else {
          return null;
        }
      }
      for (const ch of tok.slice(j)) add(ch);
    }
    return out;
  }

  /* True if the tokens are one expression (build.py's bh_well_formed). */
  function bhWellFormed(toks) {
    let pos = 0;
    const primary = () => {
      while (pos < toks.length && toks[pos] === "!") pos++;
      if (pos < toks.length && isOperand(toks[pos])) { pos++; return true; }
      if (pos < toks.length && toks[pos] === "(") {
        pos++;
        if (!expression() || pos >= toks.length || toks[pos] !== ")") return false;
        pos++;
        return true;
      }
      return false;
    };
    const expression = () => {
      if (!primary()) return false;
      while (pos < toks.length && (toks[pos] === "AND" || toks[pos] === "OR")) {
        pos++;
        if (!primary()) return false;
      }
      return true;
    };
    return toks.length > 0 && expression() && pos === toks.length;
  }

  /* The written lines with each run of neighboring rules that stop and show the same output made one rule,
     (A) OR (B) OR ..., on the first rule's line, the others' lines `note` and their comment (build.py's
     merge_stop_rules, without the check that BH reads the merged rule as the OR of its rules, which
     tools/editor_selftest.py's reference makes): not across a switched-off rule, not a rule with %CONTINUE%, with no
     condition, or with a condition bhTokens doesn't read cleanly. */
  function mergeStops(lines, note) {
    const entries = bhEntries(lines);
    const kept = bhAliases(entries);
    const words = new Set();
    for (const e of entries) if (e.key.startsWith("Formula[")) words.add(formulaWord(e.key.slice(8, e.key.length - 1)));
    const oneWord = kept.every((a) => a.value === "TRUE" || a.value === "FALSE");
    if (oneWord) for (const a of kept) words.add(a.name);
    const at = new Map();
    for (const e of entries) at.set(e.i, e);
    const clean = (cond) => {
      const toks = bhTokens(oneWord ? cond : substitute([[cond], []], kept)[0][0], words);
      return !!toks && bhWellFormed(toks);
    };
    const runs = [];
    let run = [];
    for (let i = 0; i < lines.length; i++) {
      if (SWITCHED_OFF_RULE.test(lines[i])) { runs.push(run); run = []; continue; }
      const e = at.get(i);
      if (!e || !e.key.startsWith(RULE_KEY)) continue;
      const cond = e.key.slice(RULE_KEY.length, e.key.length - 1), out = e.value;
      const ok = !!cond && out.toLowerCase().indexOf("continue") < 0 && clean(cond);
      if (ok && run.length && run[run.length - 1].out === out) run.push({i, cond, out});
      else {
        runs.push(run);
        run = ok ? [{i, cond, out}] : [];
      }
    }
    runs.push(run);
    lines = lines.slice();
    for (const r of runs) {
      if (r.length < 2) continue;
      const cond = r.map((x) => "(" + x.cond + ")").join(" OR ");
      const text = lines[r[0].i], c = text.indexOf("//");
      const comment = c < 0 ? "" : text.slice(c);
      const code = c < 0 ? text : text.slice(0, c);
      const j = code.indexOf(":");
      const tail = r[0].out ? trailingBlank(code) : "";
      lines[r[0].i] = `${leadingBlank(code)}${RULE_KEY}${cond}]:${leadingBlank(code.slice(j + 1))}${r[0].out}${tail}` +
                      comment;
      for (const x of r.slice(1)) {
        const k = lines[x.i].indexOf("//");
        const own = k >= 0 && lines[x.i].slice(k).replace(/^[\/ \t]+|[\/ \t]+$/g, "") ? lines[x.i].slice(k) : "";
        lines[x.i] = note + (own ? " " + own : "");
      }
    }
    return lines;
  }

  /* BH's output keywords and the numbers each takes (build.py's BH_OUTPUT_WORDS: ReplacementMap, ItemDisplay.cpp). */
  const OUTPUT_WORDS = (function () {
    const out = Object.create(null);
    for (const w of ("NAME BASENAME SOCKETS RUNENUM RUNENAME GEMLEVEL GEMTYPE ILVL ALVL CRAFTALVL REROLLALVL LVLREQ " +
                     "WPNSPD RANGE CODE LBRACE RBRACE PERCENT BUYPRICE SELLPRICE PRICE QTY RES ED CS CL NL REQSTR REQDEX " +
                     "REQLVL BASEMINONEH BASEMAXONEH BASEMINTWOH BASEMAXTWOH BASEMINTHROW BASEMAXTHROW BASEMINKICK " +
                     "BASEMAXKICK BASEMINSMITE BASEMAXSMITE BASEBLOCK ALLATTRIB MAXRES PLUSDEF UPSTR UPDEX UPLVL MAXSOCKETS " +
                     "MINDMG MAXDMG EDEF EDAM DEF FRES CRES LRES PRES IAS FCR FHR FBR LIFE MANA ARPER MFIND GFIND STR DEX " +
                     "FRW AR DTM MAEK REPLIFE REPQUANT REPAIR BLACK CORAL SAGE TEAL LIGHT_GRAY FULL_TRANS " +
                     "THREE_FOURTHS_TRANS HALF_TRANS QUARTER_TRANS WHITE RED GREEN BLUE GOLD GRAY TAN ORANGE YELLOW PURPLE " +
                     "DARK_GREEN").split(" ")) out[w] = 0;
    for (const w of ["STAT", "SK", "OS", "CLSK", "TABSK", "CHARSTAT"]) out[w] = 1;
    out.MULTI = 2;
    return out;
  })();
  const OUTPUT_RE = /%([A-Z_]+)(?:([0-9]{1,9})(?:,([0-9]{1,9}))?)?%/g;
  const UPCASE_RE = /^(?:(?:%[^%]*%)|[^%])*%((?:\w|_|-)*?[a-z]+?(?:\w|_|-)*?)%/;
  const NOTIFY_RE = /%(?:(?:BORDER|MAP|DOT|PX|LINE|NOTIFY)-[a-f0-9]{1,4}|TIER-[0-9]|SOUNDID-[0-9]{1,4})%/i;
  const LAYER_RE = /^%NAME%\{([^{}]*)%NAME%\}%CONTINUE%$/;

  /* A name or description as BH's BuildReplacementActions cuts it, neighboring texts joined: [["text", s] |
     ["word", WORD, a, b]], or null where a %WORD% isn't one of OUTPUT_WORDS (build.py's bh_output_tokens). */
  function outputTokens(text) {
    const out = [];
    let last = 0;
    while (last < text.length) {
      OUTPUT_RE.lastIndex = last;
      const m = OUTPUT_RE.exec(text);
      if (!m) break;
      if (!Object.prototype.hasOwnProperty.call(OUTPUT_WORDS, m[1])) return null;
      if (last !== m.index) out.push(["text", text.slice(last, m.index)]);
      if ((m[2] !== undefined) + (m[3] !== undefined) !== OUTPUT_WORDS[m[1]]) out.push(["text", m[0]]);
      else out.push(["word", m[1], m[2] !== undefined ? +m[2] : 0, m[3] !== undefined ? +m[3] : 0]);
      last = m.index + m[0].length;
    }
    if (last !== text.length) out.push(["text", text.slice(last)]);
    return joinedTexts(out);
  }

  function joinedTexts(toks) {
    const out = [];
    for (const t of toks) {
      if (t[0] === "text" && out.length && out[out.length - 1][0] === "text") {
        out[out.length - 1] = ["text", out[out.length - 1][1] + t[1]];
      } else out.push(t);
    }
    return out;
  }

  const isName = (t) => t[0] === "word" && t[1] === "NAME" && t[2] === 0 && t[3] === 0;

  /* {x, toks}: the lines a %CONTINUE% rule of the form %NAME%{X%NAME%}%CONTINUE% puts on top of the description and
     BH's reading of them, or null (build.py's continue_layer). */
  function continueLayer(out) {
    const m = LAYER_RE.exec(out);
    if (!m || NOTIFY_RE.test(out) || UPCASE_RE.test(out)) return null;
    const toks = outputTokens(m[1] + "%NAME%");
    if (!toks || !isName(toks[toks.length - 1]) || toks.slice(0, -1).some(isName)) return null;
    return {x: m[1], toks: toks.slice(0, -1)};
  }

  /* The written lines with each run of neighboring %CONTINUE% rules that have the same condition and put lines on top
     of the description made one rule on the first rule's line, the last rule's lines first, the others' lines `note`
     and their comment (build.py's merge_continue_rules, without the check that BH reads the lines it wrote as that
     rule, which tools/editor_selftest.py's reference makes): not across a switched-off rule or another kind of entry,
     not where BH would read the merged text's keywords otherwise, and only with the catch-all as the last rule. */
  function mergeContinues(lines, note) {
    const entries = bhEntries(lines);
    const rules = entries.filter((e) => e.key.startsWith(RULE_KEY));
    if (!rules.length || rules[rules.length - 1].key !== RULE_KEY + "]") return lines;
    const at = new Map();
    for (const e of entries) at.set(e.i, e);
    const runs = [];
    let run = [];
    for (let i = 0; i < lines.length; i++) {
      if (SWITCHED_OFF_RULE.test(lines[i])) { runs.push(run); run = []; continue; }
      const e = at.get(i);
      if (!e) continue;
      const layer = e.key.startsWith(RULE_KEY) ? continueLayer(e.value) : null;
      const cond = layer ? e.key.slice(RULE_KEY.length, e.key.length - 1) : "";
      if (layer && cond && run.length && run[run.length - 1].cond === cond) run.push({i, cond, layer});
      else {
        runs.push(run);
        run = layer && cond ? [{i, cond, layer}] : [];
      }
    }
    runs.push(run);
    lines = lines.slice();
    for (const r of runs) {
      if (r.length < 2) continue;
      const back = r.slice().reverse();
      const desc = back.map((x) => x.layer.x).join("") + "%NAME%";
      const out = "%NAME%{" + desc + "}%CONTINUE%";
      const want = joinedTexts([].concat(...back.map((x) => x.layer.toks), [["word", "NAME", 0, 0]]));
      if (!continueLayer(out) || JSON.stringify(outputTokens(desc)) !== JSON.stringify(want)) continue;
      const text = lines[r[0].i], c = text.indexOf("//");
      const comment = c < 0 ? "" : text.slice(c);
      const code = c < 0 ? text : text.slice(0, c);
      const j = code.indexOf(":");
      lines[r[0].i] = `${leadingBlank(code)}${RULE_KEY}${r[0].cond}]:${leadingBlank(code.slice(j + 1))}${out}` +
                      `${trailingBlank(code)}${comment}`;
      for (const x of r.slice(1)) {
        const k = lines[x.i].indexOf("//");
        const own = k >= 0 && lines[x.i].slice(k).replace(/^[\/ \t]+|[\/ \t]+$/g, "") ? lines[x.i].slice(k) : "";
        lines[x.i] = note + (own ? " " + own : "");
      }
    }
    return lines;
  }

  /* The filter's lines with only `active`'s toggle block switched on (build.py's render): toggles =
     {block name: [[line index, its Alias line without // or trailing blanks], ...]}. */
  function render(lines, toggles, active) {
    const out = lines.slice();
    for (const name of Object.keys(toggles)) {
      for (const [i, body] of toggles[name]) out[i] = name === active ? body : "//" + body;
    }
    return out;
  }

  /* A style file's aliases ({name: its line}) in place of the same aliases' lines (build.py's apply_style). */
  function applyStyleLines(lines, style) {
    const out = lines.slice();
    for (let i = 0; i < out.length; i++) {
      const m = ALIAS_DEF_RE.exec(out[i]);
      if (m && Object.prototype.hasOwnProperty.call(style, m[1])) out[i] = style[m[1]];
    }
    return out;
  }

  /* A style edits file as build.py stores it: {replaced: {line index: its line}, inserted: [[after line index,
     line], ...]} (style_edits.apply's output by its origin). */
  function applyPatch(lines, patch) {
    const after = new Map();
    for (const [i, line] of patch.inserted) {
      if (!after.has(i)) after.set(i, []);
      after.get(i).push(line);
    }
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      out.push(Object.prototype.hasOwnProperty.call(patch.replaced, i) ? patch.replaced[i] : lines[i]);
      const more = after.get(i);
      if (more) for (const line of more) out.push(line);
    }
    return out;
  }

  /* The alias-form lines of a version (one of src.variants), before any edit. */
  function variantLines(src, variant) {
    let lines = render(src.lines, src.toggles, variant.toggle);
    if (variant.style) {
      const style = src.styles[variant.style];
      lines = style.kind === "aliases" ? applyStyleLines(lines, style.lines) : applyPatch(lines, style.patch);
    }
    return lines;
  }

  /* The written file's lines as build.py's write_out writes them: the aliases written out (the source's formulas as
     one word), neighboring stop rules merged and neighboring %CONTINUE% description lines merged, each when the
     source says the build does. */
  function written(src, lines) {
    if (src.writeOut) lines = writeOut(lines, new Set(src.keep), src.writtenOut, src.formulas, src.formulaWritten);
    if (src.merge) lines = mergeStops(lines, src.mergedNote);
    return src.mergeContinue ? mergeContinues(lines, src.mergedNote) : lines;
  }

  /* CRLF between lines (the last line is the empty one after the final line break), UTF-8 without BOM. */
  function encode(lines) {
    return new TextEncoder().encode(lines.join("\r\n"));
  }

  let crcTable = null;
  function crc32(bytes) {
    if (!crcTable) {
      crcTable = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        crcTable[n] = c >>> 0;
      }
    }
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  /* A launcher version's file as the build writes it: {lines, bytes}. */
  function buildVariant(src, variant) {
    const lines = written(src, variantLines(src, variant));
    return {lines: lines, bytes: encode(lines)};
  }

  return {bhTrim, bhEntries, bhAliases, substitute, substituteAll, ruleEntries, writeOut, bhTokens, bhWellFormed,
          mergeStops, mergeContinues, outputTokens, render, applyStyleLines, applyPatch, variantLines, written, encode,
          crc32, buildVariant,
          ALIAS_DEF_RE, SWITCHED_OFF_RULE};
})();

/* ---- tools/editor/ui.js ---- */
/* The Filter Editor's small UI kit: DOM building (text only, never HTML from data), toasts, dialogs, menus and the
   common controls (segmented choices, switches, option cards). */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.ui = (function () {
  "use strict";

  /* h("button.fe-btn.primary", {onclick, title, ...}, "text", child, [children]) */
  function h(spec, attrs, ...kids) {
    const m = /^([a-z0-9]+)?((?:\.[\w-]+)*)$/i.exec(spec) || [];
    const el = document.createElement(m[1] || "div");
    if (m[2]) el.className = m[2].slice(1).split(".").join(" ");
    if (attrs && (typeof attrs !== "object" || attrs instanceof Node || Array.isArray(attrs))) {
      kids.unshift(attrs);
      attrs = null;
    }
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v === undefined || v === null || v === false) continue;
        if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (k === "class") el.className += (el.className ? " " : "") + v;
        else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
        else if (k === "dataset") Object.assign(el.dataset, v);
        else if (k === "text") el.textContent = v;
        else if (k in el && k !== "list" && typeof v !== "string") el[k] = v;
        else el.setAttribute(k, v === true ? "" : String(v));
      }
    }
    add(el, kids);
    return el;
  }

  function add(el, kids) {
    for (const k of kids) {
      if (k === null || k === undefined || k === false) continue;
      if (Array.isArray(k)) add(el, k);
      else el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return el;
  }

  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  function fill(el, ...kids) {
    return add(clear(el), kids);
  }

  /* The editor's root, for toasts, menus and dialogs to live in (so the page's own styles apply). */
  let host = null;
  function setHost(el) { host = el; }

  let toastBox = null;
  function toast(text, kind, opts) {
    opts = opts || {};
    if (!toastBox || !toastBox.isConnected) {
      toastBox = h("div.fe-toasts", {role: "status", "aria-live": "polite"});
      (host || document.body).appendChild(toastBox);
    }
    const close = h("button.fe-btn.ghost.small.x", {type: "button", "aria-label": "Close", text: "✕"});
    const t = h("div.fe-toast" + (kind ? "." + kind : ""), h("div", text, opts.action || null), close);
    const done = () => { if (t.isConnected) t.remove(); };
    close.addEventListener("click", done);
    toastBox.appendChild(t);
    if (!opts.sticky) setTimeout(done, opts.ms || 5000);
    return done;
  }

  /* A modal dialog: dialog({title, body: [nodes], buttons: [{text, primary, danger, onclick: () => keepOpen?}],
     guard: () => message or null, className: the box's own class, top: at the top of the screen, not in the middle
     (a phone's keyboard can't cover it)}). With a guard, Escape, a click outside and a button with no action of its
     own ask first while the guard has a message (lines typed and not kept yet). Dialogs stack: keys go to the top one. */
  const open = [];
  function dialog(opts) {
    const before = document.activeElement;
    const box = h("div.fe-dialog", {role: "dialog", "aria-modal": "true", class: opts.className || null});
    const back = h("div.fe-dialog-back" + (opts.top ? ".is-top" : ""), box);
    const close = () => {
      back.remove();
      const k = open.indexOf(box);
      if (k >= 0) open.splice(k, 1);
      document.removeEventListener("keydown", onkey, true);
      if (before && before.focus) before.focus();
      if (opts.onclose) opts.onclose();
    };
    const ask = () => {
      const msg = opts.guard && opts.guard();
      if (!msg) { close(); return; }
      dialog({title: "Discard what you typed?", body: [h("p", msg)],
        buttons: [{text: "Keep editing"}, {text: "Discard", danger: true, onclick: () => { close(); }}]});
    };
    const onkey = (e) => {
      if (open[open.length - 1] !== box) return;
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); ask(); }
      else if (e.key === "Tab") trapTab(e, box);
    };
    const title = h("h3", {id: "fe-dlg-" + Math.random().toString(36).slice(2)}, opts.title);
    box.setAttribute("aria-labelledby", title.id);
    const foot = h("div.fe-dialog-foot");
    for (const b of opts.buttons || [{text: "Close"}]) {
      foot.appendChild(h("button.fe-btn" + (b.primary ? ".primary" : "") + (b.danger ? ".danger" : ""),
        {type: "button", onclick: () => {
          if (!b.onclick) { ask(); return; }
          if (b.onclick(close) !== true) close();
        }}, b.text));
    }
    add(box, [title, opts.body || [], foot]);
    back.addEventListener("mousedown", (e) => { if (e.target === back && !opts.modal) ask(); });
    document.addEventListener("keydown", onkey, true);
    open.push(box);
    (host || document.body).appendChild(back);
    // the focus: what the dialog names (opts.focus: "title", or an element), else the first field, else its main
    // button (Enter does what the dialog is for), else the first button
    let first = null;
    if (opts.focus === "title") { title.tabIndex = -1; first = title; }
    else if (opts.focus === "first") first = foot.querySelector("button");  // a question whose main button undoes
    else if (opts.focus && opts.focus.focus) first = opts.focus;
    else first = box.querySelector("input:not([type=checkbox]):not([type=radio]), select, textarea") ||
      foot.querySelector("button.primary") || box.querySelector("button");
    if (first) first.focus();
    return close;
  }

  /* A toast for a change that replaced the player's own choices: it says what happened, with Undo. */
  function undoToast(text) {
    const done = toast(text, "good", {ms: 9000, action: h("button.fe-btn.small", {type: "button", style: {marginLeft: ".6em"},
      onclick: () => { if (EZ.store && EZ.store.undoStep()) done(); }}, "Undo")});
    return done;
  }

  function trapTab(e, box) {
    const els = [...box.querySelectorAll("button, input, select, textarea, a[href], [tabindex='0']")]
      .filter((x) => !x.disabled && x.offsetParent !== null);
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function confirmBox(title, text, yes, onyes) {
    // Enter means Cancel here: the main button deletes, clears or replaces something
    dialog({title, body: [h("p", text)], buttons: [{text: "Cancel"}, {text: yes, primary: true, onclick: onyes}],
      focus: "first"});
  }

  /* A menu under an anchor: menu(anchor, [{text, sub, onclick, disabled} or {heading}]) */
  let openMenu = null;
  function menu(anchor, items) {
    if (openMenu) openMenu();
    const box = h("div.fe-menu", {role: "menu"});
    let n = 0;
    for (const it of items) {
      if (!it) continue;
      if (it.heading) {
        box.appendChild(h("div.fe-menu-h" + (n ? "" : ".first"), {role: "presentation"}, it.heading));
        continue;
      }
      n++;
      box.appendChild(h("button", {type: "button", role: "menuitem", disabled: !!it.disabled, onclick: () => {
        close();
        it.onclick();
      }}, h("span", h("span", it.text), it.sub ? h("small", it.sub) : null)));
    }
    anchor.setAttribute("aria-expanded", "true");
    const root = host || document.body;
    root.appendChild(box);
    const r = anchor.getBoundingClientRect(), rr = root.getBoundingClientRect();
    const w = box.offsetWidth;
    let left = r.right - rr.left - w;
    if (left < 4) left = 4;
    box.style.left = left + "px";
    box.style.top = (r.bottom - rr.top + 4) + "px";
    const away = (e) => { if (!box.contains(e.target) && e.target !== anchor) close(); };
    const key = (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(); anchor.focus(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const bs = [...box.querySelectorAll("button:not(:disabled)")];
        const i = bs.indexOf(document.activeElement);
        const n = e.key === "ArrowDown" ? (i + 1) % bs.length : (i - 1 + bs.length) % bs.length;
        if (bs[n]) bs[n].focus();
        e.preventDefault();
      }
    };
    function close() {
      box.remove();
      document.removeEventListener("mousedown", away, true);
      document.removeEventListener("keydown", key, true);
      if (anchor.isConnected) anchor.setAttribute("aria-expanded", "false");
      openMenu = null;
    }
    document.addEventListener("mousedown", away, true);
    document.addEventListener("keydown", key, true);
    openMenu = close;
    const first = box.querySelector("button:not(:disabled)");
    if (first) first.focus();
    return close;
  }

  /* A search box with its results under it, the same everywhere (items, bases, stats): the arrows move through the
     results, Enter picks the highlighted one (the first at first), Escape closes them, and they stay while the focus
     is in the box. combo({placeholder, label, find: (q) -> [{label, sub, pick}], empty: (q) -> text, all: show the
     whole list for an empty box, onfocus too}) -> {box, input, close}. */
  let comboN = 0;
  function combo(opts) {
    const id = "fe-combo-" + (++comboN);
    const input = h("input.fe-pv-search", {type: "search", placeholder: opts.placeholder || "", "aria-label": opts.label,
      role: "combobox", "aria-expanded": "false", "aria-autocomplete": "list", "aria-controls": id, autocomplete: "off",
      spellcheck: "false"});
    const list = h("div.fe-pv-picks", {hidden: true, role: "listbox", id});
    let found = [], at = -1;
    const close = () => {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      at = -1;
    };
    const mark = () => {
      [...list.querySelectorAll("[role=option]")].forEach((el, k) => {
        el.setAttribute("aria-selected", String(k === at));
        if (k === at) {
          input.setAttribute("aria-activedescendant", el.id);
          if (el.scrollIntoView) el.scrollIntoView({block: "nearest"});
        }
      });
    };
    const pick = (k) => {
      const f = found[k];
      if (!f) return;
      close();
      input.value = "";
      f.pick();
    };
    // the options, in found's order; those with a group under its heading (an ARIA group named by it), so the
    // caller keeps a group's options together
    const options = () => {
      const out = [];
      let cur;
      found.forEach((f, k) => {
        const b = h("button", {type: "button", role: "option", id: id + "-" + k, tabindex: "-1",
          onmousedown: (e) => e.preventDefault(), onclick: () => pick(k)}, h("span", f.label), f.sub ? h("small", f.sub) : null);
        if (!f.group) { cur = null; out.push(b); return; }
        if (!cur || cur.name !== f.group) {
          cur = {name: f.group, el: h("div.fe-pick-group", {role: "group", "aria-label": f.group},
            h("div.fe-pick-head", {"aria-hidden": "true"}, f.group))};
          out.push(cur.el);
        }
        cur.el.appendChild(b);
      });
      return out;
    };
    const show = () => {
      const q = input.value.trim();
      found = q || opts.all ? opts.find(q) : [];
      at = found.length && q ? 0 : -1;
      fill(list, found.length ? options()
        : q ? h("p.fe-sub.fe-small", {style: {margin: ".45em .7em"}}, opts.empty ? opts.empty(q) : `Nothing matches "${q}".`)
        : null);
      const open = !!(q || (opts.all && found.length));
      list.hidden = !open;
      input.setAttribute("aria-expanded", String(open));
      // a list wider than its box (the skill list) stays inside the window: moved left as far as it sticks out
      list.style.left = "";
      if (open) {
        const r = list.getBoundingClientRect(), vw = document.documentElement.clientWidth;
        if (r.right > vw - 8) list.style.left = Math.round(Math.max(8 - r.left, vw - 8 - r.right)) + "px";
      }
      mark();
    };
    input.addEventListener("input", show);
    if (opts.all) {
      input.addEventListener("focus", show);
      // a click on the box while it has the focus (the list closed after a pick or Escape) opens it again
      input.addEventListener("click", () => { if (list.hidden) show(); });
    }
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (list.hidden) show();
        if (!found.length) return;
        e.preventDefault();
        at = at < 0 ? (e.key === "ArrowDown" ? 0 : found.length - 1)
          : (at + (e.key === "ArrowDown" ? 1 : found.length - 1)) % found.length;
        mark();
      } else if (e.key === "Enter") {
        if (!list.hidden && found.length) { e.preventDefault(); pick(at < 0 ? 0 : at); }
      } else if (e.key === "Escape") {
        if (!list.hidden) { e.preventDefault(); e.stopPropagation(); close(); }
      }
    });
    input.addEventListener("blur", () => setTimeout(() => {
      if (document.activeElement !== input && !list.contains(document.activeElement)) close();
    }, 150));
    return {box: h("div.fe-pv-pick", input, list), input, list, close, show};
  }

  /* A segmented choice: seg([{value, text, title}], current, onchange, {label}) */
  function seg(options, current, onchange, opts) {
    const box = h("div.fe-seg", {role: "group", "aria-label": opts && opts.label || null});
    for (const o of options) {
      box.appendChild(h("button", {type: "button", "aria-pressed": String(o.value === current), title: o.title || null,
        disabled: !!o.disabled, onclick: () => { if (o.value !== current) onchange(o.value); }}, o.text));
    }
    return box;
  }

  /* A switch: toggle(label, checked, onchange, {disabled, title, sub}) */
  function toggle(label, checked, onchange, opts) {
    opts = opts || {};
    const input = h("input", {type: "checkbox", checked: !!checked, disabled: !!opts.disabled,
      onchange: (e) => onchange(e.target.checked)});
    return h("label.fe-switch", {title: opts.title || null}, input, h("span.track"),
      h("span", h("span", label), opts.sub ? h("small.fe-sub", {style: {display: "block"}}, opts.sub) : null));
  }

  /* An option card in a choice: option(title, sub, pressed, onclick) */
  function option(title, sub, pressed, onclick, extra) {
    return h("button.fe-option", {type: "button", "aria-pressed": String(!!pressed), onclick},
      h("b", title), sub ? h("small", sub) : null, extra || null);
  }

  function pill(text, kind) {
    return h("span.fe-pill" + (kind ? "." + kind : ""), text);
  }

  function debounce(fn, ms) {
    let t = null;
    const d = (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    d.flush = (...args) => { clearTimeout(t); fn(...args); };
    return d;
  }

  /* "2 minutes ago", "yesterday", "Nov 9" */
  function ago(ms) {
    if (!ms) return "";
    const s = Math.round((Date.now() - ms) / 1000);
    if (s < 45) return "just now";
    if (s < 90) return "a minute ago";
    const m = Math.round(s / 60);
    if (m < 60) return `${m} minutes ago`;
    const hrs = Math.round(m / 60);
    if (hrs < 24) return hrs === 1 ? "an hour ago" : `${hrs} hours ago`;
    const d = new Date(ms);
    return d.toLocaleDateString(undefined, {month: "short", day: "numeric", year:
      d.getFullYear() === new Date().getFullYear() ? undefined : "numeric"});
  }

  function plural(n, one, many) {
    return `${n.toLocaleString()} ${n === 1 ? one : (many || one + "s")}`;
  }

  /* A list in words, with the Oxford comma from three on: "a", "a and b", "a, b, and c" (word: "or" for "a, b, or c"). */
  function joinAnd(list, word) {
    const xs = (list || []).filter((x) => x !== null && x !== undefined && x !== "").map(String);
    const w = " " + (word || "and") + " ";
    return xs.length < 3 ? xs.join(w) : xs.slice(0, -1).join(", ") + "," + w + xs[xs.length - 1];
  }

  return {h, add, clear, fill, setHost, toast, undoToast, dialog, confirmBox, menu, combo, seg, toggle, option, pill,
          debounce, ago, plural, joinAnd};
})();

/* ---- tools/editor/filter.js ---- */
/* The Filter Editor's reading of Erazure's lines (alias form, from the source): sections, rules, aliases, the
   filter level names, Erazure's own player options (050) and the cards of the aliases that draw something (the
   alias editor's: 040's symbol aliases and 020's version names). Everything here is read from the lines, never from
   the page's own data, so it follows each new Erazure. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.filter = (function () {
  "use strict";

  const OPTIONS_SECTION = "050-customization.filter";
  const SYMBOLS_SECTION = "040-aliases.filter";
  const CUBE_SECTION = "020-horadric-cube.filter";
  const RULE_RE = /^(\s*\/\/+\s*)?(ItemDisplay\[)/;
  const ALIAS_RE = /^Alias\[([A-Za-z0-9_]+)\]:(.*)$/;
  const NOTIFY_RE = /%(?:BORDER|MAP|DOT|PX|LINE)-[0-9a-f]{1,4}%|%SOUNDID-\d{1,4}%/i;
  const ICON_RE = /%(BORDER|MAP|DOT|PX)-([0-9a-f]{1,4})%/gi;
  const SOUND_RE = /%SOUNDID-(\d{1,4})%/gi;
  const TIER_RE = /%TIER-(\d)%/i;
  const LEVEL_RE = /^ItemDisplayFilterName\[\]:/;

  /* {name: [first line, one past the last]} of the source's sections, for the lines of a version (a style edits
     patch adds lines: their places come from the version's own lines). Each section is found by its anchor, its
     first line that appears once in the source (a section's first lines are often the same row of dashes as the
     next one's), counted back to the section's start. */
  function anchors(src) {
    if (src.sectionAnchors) return src.sectionAnchors;
    const seen = new Map();
    for (const line of src.lines) seen.set(line, (seen.get(line) || 0) + 1);
    const list = src.sections;
    src.sectionAnchors = list.map((sec, k) => {
      const end = k + 1 < list.length ? list[k + 1][1] : src.lines.length;
      let a = sec[1];
      while (a < end && seen.get(src.lines[a]) !== 1) a++;
      return a < end ? a : sec[1];
    });
    return src.sectionAnchors;
  }
  function sections(src, lines) {
    const out = {}, list = src.sections;
    if (lines === src.lines || lines.length === src.lines.length) {
      for (let k = 0; k < list.length; k++) {
        out[list[k][0]] = [list[k][1], k + 1 < list.length ? list[k + 1][1] : lines.length];
      }
      return out;
    }
    const anchor = anchors(src);
    let at = 0;
    for (let k = 0; k < list.length; k++) {
      const first = src.lines[anchor[k]];
      let j = at;
      while (j < lines.length && lines[j] !== first) j++;
      const start = Math.max(0, j - (anchor[k] - list[k][1]));
      out[list[k][0]] = [start, lines.length];
      if (k) out[list[k - 1][0]][1] = start;
      if (j < lines.length) at = j + 1;
    }
    return out;
  }

  function sectionOf(secs, i) {
    for (const name of Object.keys(secs)) {
      const [a, b] = secs[name];
      if (i >= a && i < b) return name;
    }
    return null;
  }

  /* A section in players' words (the editor's search: "Gold, potions, and tomes (rules 060)", the additions audit's
     GE-06, 2026-11-23), where its file's name says it in short or in the filter's own words; any other is its file's
     name ("235-brick-bases" -> "Brick bases"). */
  const SECTION_WORDS = {"010": "Filter level names", "020": "Horadric Cube", "030": "Version switches",
    "040": "Aliases: colors, symbols, and looks",
    "045": "Unique and set roll tags", "050": "Quick Edits options", "060": "Gold, potions, and tomes", "100": "Drop sounds",
    "120": "PD2 items", "140": "Map resistance lines", "146": "Map experience lines", "147": "Map icons and the end of map lines",
    "150": "Unique items", "160": "Unique items' value tiers", "170": "Set items", "180": "Crafted items", "190": "Rare items",
    "200": "Magic items", "205": "Non-magical runeword bases", "210": "Non-magical armor", "220": "Non-magical weapons",
    "230": "Item notes", "260": "Arrow and bolt tags", "280": "Skill and shop highlights", "285": "Resistance lines",
    "290": "Low-level rare tags", "305": "Runeword roll tags", "312": "Tag count of rares",
    "320": "Enhanced damage, Amplify, and Lower Resist highlights", "330": "Weapon speed, range, and tier lines",
    "340": "Crafting base notes", "350": "Enhanced damage and damage reduction highlights", "355": "One-skill highlights",
    "360": "Max resistance and Cannot Be Frozen lines", "365": "Special edition skins", "370": "Every other item"};
  function sectionWords(name) {
    const n = String(name).slice(0, 3);
    if (SECTION_WORDS[n]) return SECTION_WORDS[n];
    const w = String(name).replace(/\.filter$/, "").slice(4).replace(/-/g, " ");
    return w.charAt(0).toUpperCase() + w.slice(1);
  }

  /* A rule line's parts as BH reads it: {off: the // prefix of a switched-off rule or "", cond, out, comment,
     head: the text up to the output}, or null for a line that isn't a rule. */
  function rule(line) {
    const m = RULE_RE.exec(line);
    if (!m) return null;
    const off = m[1] || "";
    const text = line.slice(off.length);
    const c = text.indexOf("//");
    const code = c < 0 ? text : text.slice(0, c);
    const j = code.indexOf(":");
    if (j < 0) return null;
    const key = code.slice(0, j).trim();
    if (!key.endsWith("]")) return null;
    return {off, cond: key.slice("ItemDisplay[".length, key.length - 1), out: code.slice(j + 1),
            comment: c < 0 ? "" : text.slice(c), head: off + code.slice(0, j + 1)};
  }

  const notifies = (out) => NOTIFY_RE.test(out);
  const continues = (out) => out.indexOf("%CONTINUE%") >= 0;

  /* The icon keywords of an output, in order ("BORDER-91 MAP-9B DOT-62 PX-68"), "" for none. */
  function icons(out) {
    const found = [];
    ICON_RE.lastIndex = 0;
    let m;
    while ((m = ICON_RE.exec(out))) found.push(m[1].toUpperCase() + "-" + m[2].toUpperCase());
    return found.join(" ");
  }

  function sounds(out) {
    const found = [];
    SOUND_RE.lastIndex = 0;
    let m;
    while ((m = SOUND_RE.exec(out))) found.push(+m[1]);
    return found;
  }

  /* {name: {i, value}} of the alias definitions (the first of a name, as BH reads them all). */
  function aliases(lines) {
    const out = {};
    for (let i = 0; i < lines.length; i++) {
      const m = ALIAS_RE.exec(lines[i]);
      if (m && !out[m[1]]) out[m[1]] = {i, value: EZ.core.bhTrim(m[2].split("//")[0])};
    }
    return out;
  }

  /* The values a rule's condition holds for, to draw the rule with sample numbers (Features' examples): the
     condition read as BH reads it (aliases filled in; implicit AND; AND and OR of equal precedence, left to right) as
     alternatives of number comparisons, and the first alternative whose comparisons can all hold, as {WORD: {lo, hi,
     eq}} ({} when it asks no number); null when none can (a rule that never matches, such as 146's twin of a band
     whose hundredths can't be under 10). A word with no comparison (an item code, ID, RARE) and a $f(...) island
     count as true, FALSE as false; a ! before a comparison turns it round, a ! before a group is left out (true).
     aliasMap: {name: {value} or value}. */
  const SOLVE_CAP = 256;
  function dropIslands(text) {
    let out = "", i = 0;
    while (i < text.length) {
      const k = text.indexOf("$f(", i);
      if (k < 0) { out += text.slice(i); break; }
      out += text.slice(i, k) + "fisland";  // a word with no comparison (as an item code): true, ! or not
      let depth = 0, j = k + 2;
      for (; j < text.length; j++) {
        if (text[j] === "(") depth++;
        else if (text[j] === ")" && --depth === 0) break;
      }
      i = j + 1;
    }
    return out;
  }
  function solve(cond, aliasMap) {
    let text = dropIslands(String(cond || ""));
    for (let round = 0; aliasMap && round < 6; round++) {
      let changed = false;
      text = text.replace(/\b[A-Z][A-Z0-9_]*\b/g, (w) => {
        const a = Object.prototype.hasOwnProperty.call(aliasMap, w) ? aliasMap[w] : null;
        if (a === null || a === undefined) return w;
        changed = true;
        return "(" + dropIslands(typeof a === "string" ? a : String(a.value)) + ")";
      });
      if (!changed) break;
    }
    const toks = text.match(/!?\(|\)|[^\s()]+/g) || [];
    const TRUE = {t: 1}, FALSE = {f: 1};
    const turned = (c) => c[1] === ">" ? {c: [c[0], "<", c[2] + 1, c[2] + 1]} :
      c[1] === "<" ? {c: [c[0], ">", c[2] - 1, c[2] - 1]} : TRUE;  // !W>a: W<a+1; !W<a: W>a-1; else most values hold
    const lit = (t) => {
      const neg = t[0] === "!", w = neg ? t.slice(1) : t;
      if (w === "TRUE" || w === "FALSE") return (w === "TRUE") !== neg ? TRUE : FALSE;
      const m = /^([A-Za-z_][A-Za-z0-9_,]*?)([<>=~])(-?\d+)(?:-(-?\d+))?$/.exec(w);
      if (!m) return TRUE;
      const c = [m[1], m[2], +m[3], m[4] === undefined ? +m[3] : +m[4]];
      return neg ? turned(c) : {c};
    };
    let pos = 0;
    const seq = () => {
      let acc = null, op = "AND";
      while (pos < toks.length) {
        const t = toks[pos++];
        if (t === ")") break;
        if (t === "AND" || t === "OR") { op = t; continue; }
        let node;
        if (t === "(" || t === "!(") {
          node = seq();
          if (t === "!(") node = node.c ? turned(node.c) : TRUE;  // a group's numbers can't be told apart: left out
        } else node = lit(t);
        acc = acc ? {op, a: acc, b: node} : node;
        op = "AND";
      }
      return acc || TRUE;
    };
    const dnf = (n) => {
      if (n === TRUE) return [[]];
      if (n === FALSE) return [];
      if (n.c) return [[n.c]];
      const A = dnf(n.a), B = dnf(n.b);
      if (n.op === "OR") return A.some((x) => !x.length) || B.some((x) => !x.length) ? [[]] : A.concat(B).slice(0, SOLVE_CAP);
      const out = [];
      for (const x of A) for (const y of B) if (out.length < SOLVE_CAP) out.push(x.concat(y));
      return out;
    };
    const boundsOf = (alt) => {
      const b = {};
      for (const [name, op, a, z] of alt) {
        const x = b[name] || (b[name] = {lo: -Infinity, hi: Infinity, eq: null});
        if (op === ">") x.lo = Math.max(x.lo, a + 1);
        else if (op === "<") x.hi = Math.min(x.hi, a - 1);
        else if (op === "=") { if (x.eq !== null && x.eq !== a) return null; x.eq = a; }
        else { x.lo = Math.max(x.lo, Math.min(a, z)); x.hi = Math.min(x.hi, Math.max(a, z)); }
      }
      for (const k of Object.keys(b)) {
        const x = b[k];
        if (x.lo > x.hi || (x.eq !== null && (x.eq < x.lo || x.eq > x.hi))) return null;
      }
      return b;
    };
    for (const alt of dnf(seq())) {
      const b = boundsOf(alt);
      if (b) return b;
    }
    return null;
  }

  /* A sample number for a word of a rule's output, inside its condition's bounds (solve): opts.range(word) ->
     [lowest, highest] for a map stat (its rolls: the far end on the side the bounds allow, the larger one when they
     allow both), a named formula's lower bound (146's whole part and hundredths), else opts.typical's or 10. */
  function sampleValue(word, bounds, opts) {
    opts = opts || {};
    const b = (bounds && bounds[word]) || {lo: -Infinity, hi: Infinity, eq: null};
    if (b.eq !== null && b.eq !== undefined) return b.eq;
    const r = opts.range ? opts.range(word) : null;
    let t;
    if (r) t = b.hi < 0 ? r[0] : b.lo > 0 ? r[1] : (Math.abs(r[1]) >= Math.abs(r[0]) ? r[1] : r[0]);
    else if (/^FORMULA/.test(word)) t = isFinite(b.lo) ? b.lo : isFinite(b.hi) ? b.hi : 1;
    else t = opts.typical && opts.typical[word] !== undefined ? opts.typical[word] : 10;
    return Math.max(b.lo, Math.min(b.hi, t));
  }

  /* The filter level names: [{i, text}] (BH reads 12 at most; level 0 is BH's own "Show All Items"). */
  function levels(lines) {
    const out = [];
    for (let i = 0; i < lines.length && out.length < 12; i++) {
      if (LEVEL_RE.test(lines[i])) {
        const v = lines[i].slice(lines[i].indexOf(":") + 1);
        const c = v.indexOf("//");
        out.push({i, text: c < 0 ? v : v.slice(0, c)});
      }
    }
    return out;
  }

  /* Erazure's own player options (050): [{title, options: [{id, label, lines: [line index], conds}]}], each
     option's rules switched off in the filter until the player switches it on. Options of one group whose rules
     test the same items (the same conditions) are one choice: choice = the option ids that compete. */
  function options(src, lines) {
    const secs = sections(src, lines);
    const range = secs[OPTIONS_SECTION];
    if (!range) return [];
    const groups = [];
    let group = null, opt = null;
    for (let i = range[0]; i < range[1]; i++) {
      const line = lines[i];
      const g = /^\/\/\s+=+\s+(.+?)\s+=+\s*$/.exec(line);
      if (g) {
        group = {title: g[1], options: []};
        groups.push(group);
        opt = null;
        continue;
      }
      if (!group) continue;
      if (!line.trim()) { opt = null; continue; }
      const r = rule(line);
      if (r && r.off) {
        if (opt) {
          opt.lines.push(i);
          opt.conds.push(r.cond.replace(/\s+/g, " ").trim());
        }
        continue;
      }
      const l = /^\/\/\s+(\S.*?)\s*$/.exec(line);  // one space or more (050's charm options have one)
      if (l && !l[1].startsWith("=")) {
        opt = {id: group.title + " / " + l[1], label: l[1], group: group.title, lines: [], conds: []};
        group.options.push(opt);
      }
    }
    for (const gr of groups) {
      gr.options = gr.options.filter((o) => o.lines.length);
      const byConds = new Map();
      for (const o of gr.options) {
        const key = o.conds.slice().sort().join("\n");
        if (!byConds.has(key)) byConds.set(key, []);
        byConds.get(key).push(o);
      }
      for (const set of byConds.values()) for (const o of set) o.choice = set.map((x) => x.id);
    }
    return groups.filter((gr) => gr.options.length);
  }

  /* ---------------------------------------------------------------- look cards (tools/alias_editor.py's) */

  const GROUPS = [  // (id, title, note, which cards: by their first alias's name), in the page's order
    ["uniques", "Unique items", "Unidentified uniques, by tier.", (n) => n.startsWith("UNI_") || n.startsWith("FACET")],
    ["sets", "Set items", "Unidentified set items, by tier.", (n) => n.startsWith("SET")],
    ["rares", "Rare and magic items", "Unidentified rares, jewels, rings, charms, and magic crafting bases.",
     (n) => n.startsWith("RARE_") || n.startsWith("MAGIC_")],
    ["runes", "Runes", "Single runes and stacks.", (n) => n.indexOf("RUNE") >= 0 || n.endsWith("BIG_GG")],
    ["pd2", "PD2 items and keys", "Shards, Puzzle items, the Cube, the Vial, the Mirror, keys, tokens, uber items, and " +
     "Craft Infusions.", (n) => !n.endsWith("VERSION_NAME") && !/^(HIGHLIGHT|AMPLIFY|LOWER_RES)/.test(n)],
    ["highlights", "Description highlights", "Lines in item descriptions.",
     (n) => /^(HIGHLIGHT|AMPLIFY|LOWER_RES)/.test(n)],
    ["cube", "Horadric Cube", "Each version's name in the Horadric Cube's description.",
     (n) => n.endsWith("VERSION_NAME")],
  ];
  const keyOf = (name) => name.replace(/_(LEFT|RIGHT)$/, "");
  const OFF_TOGGLES = ["BIG_GG", "POE_SOUNDS", "REVEALED"];
  /* Cards named for what they draw (the Alerts area's kinds by the same words), where 040's own comment is a short
     name, or names several cards alike (two looks per rune group: a few and a stack). */
  const RUNES = (from, to, n) => `Runes ${from} to ${to}: ${n}`;
  const INFUSION = "Craft Infusion: ";
  const CARD_TITLES = {
    UNI_HIGH_VALUE: "Unique items: High value", UNI_MEDIUM_VALUE: "Unique items: Medium value",
    UNI_MINIMAL_VALUE: "Unique items: Minimal value",
    UNI_MINIMAL_GRAIL: "Unique items you haven't discovered: Minimal value ones",
    UNI_GRAIL: "Unique items you haven't discovered: the others",
    UNI_NORMAL: "Other unique items (levels 0-7)",
    UNI_LLD: "Unique items for low-level dueling", UNI_DCLONE_RATHMA: "Unique items from Diablo Clone and Rathma",
    SET_HIGH_VALUE: "Set items: High value", SET_MEDIUM_VALUE: "Set items: Medium value",
    SET_MEDIUM_GRAIL: "Set items you haven't discovered: Medium value ones",
    SET_GRAIL: "Set items you haven't discovered: the others", SET_LLD: "Set items for low-level dueling", SET: "Set items",
    SET_NORMAL: "Normal set items",
    RARE_HIGH_VALUE: "Rare items: High value", RARE_MEDIUM_VALUE: "Rare items: Medium value",
    RARE_LOW_VALUE: "Rare items: Low value", RARE_ETH_CRAFT: "Ethereal rare crafting bases",
    MAGIC_ETH_CRAFT: "Ethereal magic crafting bases",
    LOWEST_RUNE_LOW_QTY: RUNES("El", "Tal", "fewer than 10"), LOWEST_RUNE_HIGH_QTY: RUNES("El", "Tal", "a stack of 10 or more"),
    LOW_RUNE_LOW_QTY: RUNES("Ral", "Io", "fewer than 10"), LOW_RUNE_HIGH_QTY: RUNES("Ral", "Io", "a stack of 10 or more"),
    MID_RUNE_LOW_QTY: RUNES("Lum", "Fal", "fewer than 10"), MID_RUNE_HIGH_QTY: RUNES("Lum", "Fal", "a stack of 10 or more"),
    LEM_RUNE_LOW_QTY: "Lem Rune: one", PUL_RUNE_LOW_QTY: "Pul Rune: one",
    LEM_PUL_RUNE_HIGH_QTY: "Lem and Pul Runes: a stack of 2 or more", UM_RUNE: "Um Rune", MAL_RUNE: "Mal Rune",
    IST_GUL_RUNE: "Ist and Gul Runes", VEX_OHM_LO_RUNE: "Vex, Ohm, and Lo Runes",
    SUR_BER_JAH_CHAM_ZOD_BIG_GG: "Runes Sur to Zod",
    WORLDSTONE_LOW_QTY: "Worldstone Shards: fewer than 10", WORLDSTONE_HIGH_QTY: "Worldstone Shards: a stack of 10 or more",
    INFUSION_BLOOD: INFUSION + "Blood", INFUSION_CASTER: INFUSION + "Caster", INFUSION_SAFETY: INFUSION + "Safety",
    INFUSION_HITPOWER: INFUSION + "Hitpower", INFUSION_VAMPIRIC: INFUSION + "Vampiric",
    INFUSION_BOUNTIFUL: INFUSION + "Bountiful", INFUSION_BRILLIANT: INFUSION + "Brilliant",
    FACET_NAME: "Rainbow Facet: its name", HIGHLIGHT_1: "Highlights: blue and teal",
    HIGHLIGHT_2: "Highlights: blue, purple, red, and orange",
  };
  /* What a card is for, in a line under its title: 040's comment after its first colon, without its codes. */
  const CARD_NOTES = {
    INFUSION_BLOOD: "In a stack, in town, and in the inventory: one look for both sides of the name.",
  };
  const noteOf = (comment) => comment.replace(/\s*\((?:[A-Z][A-Z0-9_]*(?:,\s*)?)+(?:\s*\d+)?\)/g, "")
    .replace(/\s*\([^()]*'s [A-Z_]+ [a-z]+\)/g, "")  // "(150's REVEALED rename)": where Erazure does it
    .replace(/%NAME%/g, "the name").replace(/\s+/g, " ").trim()
    .replace(/(^|[.:] )([a-z])/g, (m, a, b) => a + b.toUpperCase());

  function lookAliases(src, lines) {
    const secs = sections(src, lines), out = [];
    const [a0, a1] = secs[SYMBOLS_SECTION] || [0, 0];
    let title = "", note = "", raw = "", inComment = false;
    for (let i = a0; i < a1; i++) {
      const line = lines[i];
      if (line.startsWith("// ") && !inComment) {
        const text = line.slice(3), colon = text.indexOf(":");
        title = (colon >= 0 ? text.slice(0, colon) : text).trim();
        raw = colon >= 0 ? text.slice(colon + 1) : "";
        note = noteOf(raw);
      } else if (line.startsWith("// ") && inComment && raw) {  // the comment goes on: the note too
        raw += " " + line.slice(3);
        note = noteOf(raw);
      }
      inComment = line.startsWith("//");
      const m = ALIAS_RE.exec(line);
      if (m && m[2].indexOf("%") >= 0 && !m[2].startsWith("(")) out.push({name: m[1], i, value: m[2], title, note});
    }
    const [c0, c1] = secs[CUBE_SECTION] || [0, 0];
    for (let i = c0; i < c1; i++) {
      const m = ALIAS_RE.exec(lines[i]);
      if (m && m[1].endsWith("VERSION_NAME")) out.push({name: m[1], i, value: m[2], title: m[2]});
    }
    return out;
  }

  /* A rule's output as the label it draws with this card's aliases: aliases and %NAME% left in, the description
     where the alias sits in it (alias_editor.template). */
  function template(names, line) {
    const r = rule(line);
    let out = r.out;
    const body = /\{(.*)\}/.exec(out);
    if (body && body[1].indexOf("%" + names[0] + "%") >= 0) {
      out = body[1].split(/%CL%|%NL%/).find((p) => p.indexOf("%" + names[0] + "%") >= 0);
    } else {
      out = out.replace(/\{.*\}/, "");
    }
    out = out.replace(/%(CONTINUE|(BORDER|MAP|DOT|PX)-[0-9A-Fa-f]+|SOUNDID-\d+|TIER-\d)%/g, "");
    const band = /\bED(?:>(\d+)|~(\d+)-)/.exec(r.cond);
    const ed = String((band ? (band[1] ? +band[1] + 1 : +band[2]) : 500) + 12);
    return out.replace(/%QTY%/g, "12").replace(/%ILVL%/g, "92").replace(/%ED%/g, ed).replace(/%EDAM%/g, ed)
      .replace(/\s+$/, "");
  }

  /* The look cards: [{key, title, group, aliases: [{name, i, value}], tpls: [{tpl, at}]}] (alias_editor.page_data,
     its looks(): the different labels the card's aliases decide, at most 3, one item before a stack). */
  const cardCache = new WeakMap();  // a version's lines (app.versionLines keeps them) -> its cards
  function lookCards(src, lines) {
    if (cardCache.has(lines)) return cardCache.get(lines);
    const list = lookAliases(src, lines);
    const names = new Set(list.map((a) => a.name));
    const order = new Map(list.map((a, k) => [a.name, k]));
    const rules = [];
    for (let i = 0; i < lines.length; i++) if (lines[i].startsWith("ItemDisplay[")) rules.push(i);
    /* Each rule once: the card alias it uses last (a card's rules are those whose last one is the card's). A %NAME%
       lies between two '%' in a row (a name has none). */
    const lastOf = [];
    for (const i of rules) {
      const line = lines[i];
      const r = rule(line);
      if (!r) continue;
      const words = r.cond.replace(/[()]/g, " ").split(/\s+/);
      if (OFF_TOGGLES.some((t) => words.indexOf(t) >= 0)) continue;
      let last = null;
      for (let p = line.indexOf("%"); p >= 0;) {
        const q = line.indexOf("%", p + 1);
        if (q < 0) break;
        const n = line.slice(p + 1, q);
        if (names.has(n) && (last === null || order.get(n) > order.get(last))) last = n;
        p = q;
      }
      if (last !== null) lastOf.push([i, last]);
    }
    const cards = [], seen = new Set();
    for (const a of list) {
      if (seen.has(a.name)) continue;
      const key = keyOf(a.name);
      const group = list.filter((b) => keyOf(b.name) === key);
      for (const b of group) seen.add(b.name);
      const gnames = group.map((b) => b.name);
      const found = [];
      for (const [i, last] of lastOf) {
        if (gnames.indexOf(last) < 0) continue;
        const line = lines[i];
        const r = rule(line);
        const tpl = template(gnames, line);
        const same = (t) => t.replace(/(%[A-Z_]+%)+(?=%NAME%)/g, "");
        if (!found.some((f) => same(f.tpl) === same(tpl))) found.push({tpl, at: i, stack: r.cond.indexOf("QTY>") >= 0});
      }
      found.sort((x, y) => x.stack - y.stack);
      let tpls = found.slice(0, 3).map((f) => ({tpl: f.tpl, at: f.at}));
      let used = found.length > 0;  // a card no rule uses changes nothing in game (040 keeps some on purpose)
      if (!tpls.length) {
        const fallback = rules.find((i) => gnames.every((n) => lines[i].indexOf("%" + n + "%") >= 0));
        used = fallback !== undefined;
        tpls = [fallback !== undefined ? {tpl: template(gnames, lines[fallback]), at: fallback}
                                       : {tpl: "%" + gnames[0] + "%  %NAME%  " + gnames.slice(1).map((n) => "%" + n + "%").join(""),
                                          at: null}];
      }
      const g = GROUPS.find((gr) => gr[3](a.name));
      const note = CARD_NOTES[key] || (/^INFUSION_/.test(key) ? CARD_NOTES.INFUSION_BLOOD : a.note || "");
      cards.push({key, title: CARD_TITLES[key] || a.title, note: note ? note[0].toUpperCase() + note.slice(1) : "",
                  group: g ? g[0] : "pd2", aliases: group, tpls, used});
    }
    cardCache.set(lines, cards);
    return cards;
  }

  /* Every distinct drop sound and icon combination of the rules: {sounds: {id: [line]}, icons: {combo: [line]}}. */
  function notifications(lines) {
    const out = {sounds: {}, icons: {}};
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].startsWith("ItemDisplay[")) continue;
      const r = rule(lines[i]);
      if (!r) continue;
      for (const s of sounds(r.out)) (out.sounds[s] || (out.sounds[s] = [])).push(i);
      const ic = icons(r.out);
      if (ic) (out.icons[ic] || (out.icons[ic] = [])).push(i);
    }
    return out;
  }

  return {sections, sectionOf, sectionWords, rule, notifies, continues, icons, sounds, aliases, levels, options, solve, sampleValue,
          dropIslands, lookCards,
          lookAliases, notifications, GROUPS: GROUPS.map((g) => ({id: g[0], title: g[1], note: g[2]})), keyOf,
          ICON_RE, SOUND_RE, TIER_RE, NOTIFY_RE, ALIAS_RE, OPTIONS_SECTION};
})();

/* ---- tools/editor/maps.js ---- */
/* Maps (the Maps area): a line on identified maps that roll the mods the player picks, in Erazure's own words (red for
   a mod to avoid, gold for a bonus to look for), identified maps hidden on the ground when they roll a mod the player
   won't run, and the T1-T3 maps the player never picks up: their non-magical ones (what monsters drop) hidden on the
   ground outside town, on the filter levels the player picks (2026-11-12, the author: instead of hiding maps below an
   experience multiplier; T4 dungeons come from rare T3 maps in the cube, always identified and rare, so they are never
   in the list). The hides are item overrides (EZ.overrides), so BH draws nothing for such a map, not even its icon,
   and the map looks as always in town, the inventory and the stash. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.maps = (function () {
  "use strict";
  const MODS_SECTION = "145-map-rolls-and-notifications.filter";
  const EXP_SECTION = "146-map-experience.filter";
  const SECTION = "147-map-display-end.filter";
  const MAPS = "(MAPTIER>0 OR UNIQUE_MAPS)";
  const WHITE = ["INF", "NORM", "SUP"];
  const COLOR_RE = /%(?:WHITE|RED|GREEN|BLUE|GOLD|GRAY|BLACK|TAN|ORANGE|YELLOW|PURPLE|DARK_GREEN|CORAL|SAGE|TEAL|LIGHT_GRAY)%/g;
  // a map description line of Erazure's (145, 147): a rule that writes a line under the ones before it
  const LINE_OUT = /^%NAME%\{(.*)%CL%%NAME%\}%CONTINUE%$/;

  /* The character hovering a map (the preview's "Your character"), for Erazure's map lines that follow it: 145's
     Drain Life, Player Defense, Attack Rating, Chance to Block, Hit Recovery and All Resistances ask its stats (BH's
     CHARSTAT), 146's experience line its +% experience. {field: [default, lowest, highest]}; the defaults an endgame
     character (2026-11-18, the author: "Fields, endgame defaults"). Level and class are the context's own.
     Since 2026-11-20 (the author: the preview's Monster Defense line went by dexterity and class alone) also what 145's
     Monster Defense line asks besides dexterity: attack rating and +% attack rating on gear, IAS and FCR on gear, Ignore
     Target's Defense (0 / 1). The default is a caster, as the default class is a Sorceress (105 FCR, no IAS): the line
     shows once the player says they attack. */
  const CHAR = {life: [1500, 1, 30000], rep: [0, 0, 5000], def: [3000, 0, 300000], dex: [100, 0, 3000],
                block: [0, 0, 200], fhr: [42, 0, 1000], res: [95, -100, 400], maxres: [0, 0, 30], xp: [0, 0, 500],
                ar: [0, 0, 30000], arp: [0, 0, 3000], ias: [0, 0, 800], fcr: [105, 0, 800], itd: [0, 0, 1]};
  const charDefaults = () => Object.fromEntries(Object.keys(CHAR).map((k) => [k, CHAR[k][0]]));
  /* A field's value: the character's, kept within its range, else the default. */
  function charValue(c, key) {
    const f = CHAR[key];
    if (!f) return 0;
    const v = Math.round(Number(c && c[key]));
    return Number.isFinite(v) ? Math.max(f[1], Math.min(f[2], v)) : f[0];
  }
  /* The character's stats as BH's CHARSTAT reads them (12, the level, is the context's clvl too): life (7) in 256ths
     of a point, replenish life (74), defense (31), dexterity (2), the shield's block (20), FHR (99), fire / lightning /
     cold resistance (39 / 41 / 43: BH's leave out Hell's -100, so 100 more than the screen shows) and their maximum
     (40 / 42 / 44), +% experience (85), attack rating (19) and +% attack rating (119) on gear, IAS (93) and FCR (105) on
     gear, Ignore Target's Defense (115). */
  function charstats(c, clvl) {
    const v = (k) => charValue(c, k);
    const res = v("res") + 100, max = v("maxres");
    return {12: clvl, 7: v("life") * 256, 74: v("rep"), 31: v("def"), 2: v("dex"), 20: v("block"), 99: v("fhr"),
            39: res, 41: res, 43: res, 40: max, 42: max, 44: max, 85: v("xp"),
            19: v("ar"), 119: v("arp"), 93: v("ias"), 105: v("fcr"), 115: v("itd")};
  }

  /* The page's map stats ([stat, property, lowest, highest, parameters]: the affixes' and corruptions' rolls); a roll
     of each (the highest), so a stat's text reads as on a map ("-38% Fire Resist" is "less Fire Resist"); signs: 1
     when it rolls below 0, 2 above, 3 both (players' attack and cast speed: a corruption lowers them, another raises
     them; the page's data has a line for each). */
  let rows = [];
  const samples = new Map(), signs = new Map(), ranges = new Map(), params = new Map();
  function init(data) {
    rows = (data && data.mapStats) || [];
    for (const [sid, , lo, hi, par] of rows) {
      samples.set(sid, Math.abs(hi) >= Math.abs(lo) ? hi : lo);
      signs.set(sid, (signs.get(sid) || 0) | (Math.max(lo, hi) < 0 ? 1 : 2));
      const r = ranges.get(sid);
      ranges.set(sid, [Math.min(lo, hi, r ? r[0] : Infinity), Math.max(lo, hi, r ? r[1] : -Infinity)]);
      for (const p of par || []) params.set(sid, [...new Set((params.get(sid) || []).concat(p))]);
    }
    modsCache = null;
  }
  /* A map stat's rolls, [lowest, highest] over its affixes and corruptions (both sides of a mixed one), or null. */
  const statRange = (sid) => ranges.get(sid) || null;
  /* Whether a map stat rolls both below and above 0: a warning (or a hide) is for the lower, a mark for the higher. */
  const mixed = (sid) => signs.get(sid) === 3;
  /* The condition of a warning or hide (bad) or a mark: the map rolls the mod (for a mixed one, on that side; a stat
     the game keeps with a parameter by its parameters: BH's STATn reads parameter 0, so the monsters' melee splash,
     stat 427 with 22913 or 22914, is MULTI). */
  function rolls(sid, bad) {
    const par = params.get(sid);
    if (par && par.length) return "(" + par.map((p) => "MULTI" + sid + "," + p + ">0").join(" OR ") + ")";
    return mixed(sid) ? "STAT" + sid + (bad ? "<0" : ">0") : "!STAT" + sid + "=0";
  }

  const ids = (list) => [...new Set((Array.isArray(list) ? list : []).map((x) => parseInt(x, 10)).filter((n) => n > 0 && n < 4096))];
  /* The map codes the player hides (item codes, as the edit set keeps them). */
  const mapCodes = (list) => [...new Set((Array.isArray(list) ? list : []).filter((c) => typeof c === "string" &&
    /^[a-z0-9]{2,4}$/.test(c)))];
  const levelsOf = (list) => [...new Set((Array.isArray(list) ? list : []).map((x) => parseInt(x, 10))
    .filter((n) => n >= 1 && n <= 12))].sort((a, b) => a - b);

  /* A mod's name as the game words it on a map, its rolled value as X ("Monsters have X% of Physical Damage as Extra
     Poison Damage over 5 Seconds", "Players have -X Drain Life"): the stat's own text with a stand-in value of the
     roll's sign (sign: -1 or 1 for a side of a mixed one), so fixed numbers and the minus sign stay; group: the line
     the game writes for the stats of the mod's group ("Players have -X% to All Resistances"). */
  function name(sid, sign, group) {
    const roll = sign || samples.get(sid) || 1;
    const v = roll < 0 ? -7777 : 7777;
    const line = !EZ.items.catalog() ? "" : (group && EZ.items.groupLine ? EZ.items.groupLine(sid, v) : null) ||
      EZ.items.statLine(sid, 0, v);
    const plain = String(line || "").replace(/ÿc./g, "").replace(/7777/g, "X").replace(/\s+/g, " ")
      .replace(/:\s*$/, "").trim();
    return plain || "stat " + sid;
  }

  /* The map item codes (the catalog's map bases) and those with an experience line (146's rules for it name the map's
     code first and test its line's formulas, FORMULAMXLW_ / FORMULAMXLM_). */
  function codes(lines) {
    const cat = EZ.items.catalog();
    const all = [...cat.bases.values()].filter((b) => b.map).map((b) => b.code);
    const xp = new Set();
    for (const l of lines || []) {
      const m = /^ItemDisplay\[(\w+) ID CLVL>79 CLVL<99 FORMULAMXL/.exec(l);
      if (m) xp.add(m[1]);
    }
    return {all, xp: all.filter((c) => xp.has(c))};
  }

  /* The maps a player can choose to hide: T1, T2 and T3 maps that drop, by tier: [{tier, maps: [{code, name}]}]. */
  function choices() {
    const cat = EZ.items.catalog();
    return [1, 2, 3].map((tier) => ({tier, maps: [...cat.bases.values()]
      .filter((b) => b.map && b.maptier === tier && b.spawnable)
      .map((b) => ({code: b.code, name: String(b.name).replace(/ÿc./g, "").replace(/\s+Map$/, "")}))
      .sort((a, b) => a.name.localeCompare(b.name))}));
  }

  /* The bonuses a map rolls (more magic find, gold, experience, density, rarity, an area level, more drops, an extra
     boss, players' faster movement): good for the player, and most maps roll one, so the Maps area offers them a gold
     line only; a mixed stat's higher side (players' faster attacks and casts) is a bonus too. */
  const BONUS = new Set([370, 371, 372, 373, 374, 375, 457, 494, 495, 496, 497, 498]);
  /* The mods Erazure shows on every identified T1-T3 and unique map that rolls them, as a tag on its label (145:
     "64den", "62rar", colored by band), with starred lines from the gold cut: they take no Mark (2026-11-18, the author:
     "indicate that map density and rarity are already highlighted ... allow players to turn off these highlights but
     not show them differently"); the Maps area offers a switch for Erazure's own lines instead (densityParts). A Mark
     kept from before is dropped (EZ.store.normalize). */
  const SHOWN = new Set([372, 375]);
  /* The map-mods parts of Erazure's density and rarity lines: the parts whose rules ask MAPDEN_ / MAPRAR_ (the
     starred and plain density, rarity and Rarity + Density lines, Low Monster Density). -> [part key] */
  function densityParts(src, lines) {
    const f = EZ.features.find((x) => x.id === "map-mods");
    if (!f) return [];
    return EZ.edits.featureParts(src, lines, f).filter((p) => (p.lines || []).some((i) => {
      const r = EZ.filter.rule(lines[i]);
      return r && /MAPDEN_|MAPRAR_/.test(r.cond);
    })).map((p) => p.key);
  }

  /* ---------------------------------------------------------------- the preview's stat picker, on a map

     The sections a map's stats are listed under (2026-11-18, the author: "experience, density, rarity, area level,
     magic/gold find in one section, player bonuses in another section, map contains X Y Z in another section, player
     debuffs in another section, monsters buffs in another section"), read from the game's own words: "Map contains
     ...", "... chance to drop ...", "Players have ..." by the side of 0 it rolls on (players' attack and cast speed
     roll on both: in both sections, each with that side's rolls), the map's own bonuses (BONUS: density, rarity,
     experience, area level, magic and gold find), "Monsters have / take ...". */
  const PICK_GROUPS = ["Map bonuses", "Extra drops", "Player bonuses", "Map contains", "Player debuffs", "Monster buffs"];
  /* A stat's rolls on one side of 0 ([lowest, highest] of the page data's rows for it on that side), or null. */
  function sideRange(sid, side) {
    let lo = Infinity, hi = -Infinity;
    for (const [s, , a, z] of rows) {
      if (s !== sid || (Math.max(a, z) < 0 ? -1 : 1) !== side) continue;
      lo = Math.min(lo, a, z);
      hi = Math.max(hi, a, z);
    }
    return lo <= hi ? [lo, hi] : null;
  }
  /* A stat's sections on a map's picker (text: its name as the picker words it, range: its rolls on the item):
     [{group, side, name, range}], side, name and range only for a side of a mixed stat; group null for a stat no
     section takes (the picker's "Other stats"). */
  function pickGroups(sid, text, range) {
    const t = String(text || "");
    if (/^Map contains/i.test(t)) return [{group: "Map contains"}];
    if (/chance to drop/i.test(t)) return [{group: "Extra drops"}];
    if (/^Players have/i.test(t)) {
      if (!mixed(sid)) {
        const neg = range ? Math.max(range[0], range[1]) < 0 : (samples.get(sid) || 0) < 0;
        return [{group: neg ? "Player debuffs" : "Player bonuses"}];
      }
      return [-1, 1].map((side) => {
        const r = sideRange(sid, side);
        const within = r && range ? [Math.max(r[0], range[0]), Math.min(r[1], range[1])] : null;
        return {group: side < 0 ? "Player debuffs" : "Player bonuses", side, name: name(sid, side),
                range: within && within[0] <= within[1] ? within : r};
      });
    }
    if (BONUS.has(sid)) return [{group: "Map bonuses"}];
    if (/^Monsters? (?:have|take)\b|^Monster's\b/i.test(t)) return [{group: "Monster buffs"}];
    return [{group: null}];
  }

  /* ---------------------------------------------------------------- the mods: the Maps area's rows

     Stats the game writes as one line (ItemStatCost's dgrp: all resistances, maximum resistances, the monsters' and
     the players' cast and attack speed, magic and gold find) are one mod; attack rating and pierce stay two (one
     affix, but Erazure words them apart, and the pierce is held at 127 where the attack rating goes on). A mixed
     stat's two sides are two mods. -> [{key, sids, side (-1, 1, 0), prop, lo, hi, bonus}], in the page data's order;
     an edit set's warn / hide / mark name a mod by any of its stats. */
  const APART = [394, 406];
  let modsCache = null;
  function mods() {
    if (modsCache) return modsCache;
    const cat = EZ.items.catalog();
    const out = [], byKey = new Map();
    for (const [sid, prop, lo, hi] of rows) {
      const side = mixed(sid) ? (Math.max(lo, hi) < 0 ? -1 : 1) : 0;
      const st = cat && cat.stats ? cat.stats.get(sid) : null;
      const key = (st && st.dgrp && APART.indexOf(sid) < 0 ? "g" + st.dgrp : "s" + sid) + (side < 0 ? "-" : side > 0 ? "+" : "");
      let m = byKey.get(key);
      if (!m) {
        m = {key, sids: [], side, prop, lo, hi, bonus: side ? side > 0 : BONUS.has(sid)};
        byKey.set(key, m);
        out.push(m);
      }
      if (m.sids.indexOf(sid) < 0) m.sids.push(sid);
      m.lo = Math.min(m.lo, lo, hi);
      m.hi = Math.max(m.hi, lo, hi);
    }
    if (cat) modsCache = out;
    return out;
  }
  /* The mod a stat of an edit set's list names (bad: the warn / hide side of a mixed one), or null. */
  const modOf = (sid, bad) => mods().find((m) => m.sids.indexOf(sid) >= 0 && (!m.side || (m.side < 0) === !!bad)) || null;
  /* The mod's name as the game words it (a group's own line). */
  const modName = (m) => name(m.sids[0], m.side, m.sids.length > 1);

  /* ---------------------------------------------------------------- the player's lines, in Erazure's words

     A ticked mod writes its line as Erazure writes its own map lines (2026-11-18, the author: "I don't like the format
     '! Players have drain life'. If they choose to warn, display it just like I do '-X Drain Life'"), red for a mod to
     avoid (Warn), gold for a bonus to look for (Mark):
     - a mod Erazure has a line for (145 / 147: a rule that shows the mod's number; for a mod with no number, one that
       asks for it alone; any rule that writes the same words): its words; the player's rule sits right after Erazure's
       rules for that line and shows where none of them does (each one that is on, as !(...)), so a map gets the line
       once: Erazure's where it shows (its red, purple, teal), the player's elsewhere. Erazure's gray rules for it are
       switched off (a mod the player asks about is never gray). Players' attack rating and pierce: Erazure's
       "Attk.Rating/Pierce" speaks for the pierce too (one affix, one number while the pierce isn't held at 127).
     - any other mod: Erazure-style words of its own (WORDS), the player's lines just above 145's density and rarity
       lines (its first rule that asks MAPDEN_ / MAPRAR_: Low Monster Density's), so the mod lines stay together and
       146's experience lines and Catalyzed stay last (2026-11-18, the author: "Just above the low monster density tag
       and the density and rarity highlight lines"). */
  const SPEAKS = [[406, 394, /pierce/i]];
  // the words of the mods Erazure writes no line for (X: the mod's number, as %STATn% of its first stat)
  const WORDS = {
    370: "+X% Magic/Gold Find", 371: "+X% Gold Find", 373: "+X% Experience", 374: "+X Area Level",
    395: "+X% Monster Defense", 396: "+X% Cold Absorb", 397: "+X% Magic Absorb", 398: "+X% Light Absorb",
    399: "+X% Fire Absorb", 400: "+X Monster Damage Reduced", 402: "+X Monster Replife", 403: "+X% Monster Life Steal",
    404: "+X% Monster Hit Recovery", 407: "+X% Open Wounds", 409: "+X% Curse Resist",
    432: "X% Phys as Light", 433: "X% Phys as Cold", 434: "X% Phys as Fire", 435: "X% Phys as Poison",
    436: "X% Phys as Magic", 450: "Cannot Be Frozen", "451+": "+X% Attack/Cast Speed", 457: "+X% Player Velocity",
    494: "+X% Jewelry/Charms",
  };
  const plainWords = (t) => String(t).replace(COLOR_RE, "").replace(/\*+/g, " ").replace(/\s+/g, " ").trim();

  /* The stats a condition asks for as > or = (STATn, MULTIn,p), not under a ! (nor inside a !( ... )). */
  function positiveTests(cond) {
    const out = new Set(), neg = [false], re = /(!?)\(|\)|(!?)([^\s()]+)/g;
    let m;
    while ((m = re.exec(cond))) {
      if (m[0].endsWith("(")) neg.push(neg[neg.length - 1] || m[1] === "!");
      else if (m[0] === ")") { if (neg.length > 1) neg.pop(); }
      else if (!neg[neg.length - 1] && !m[2]) {
        const t = /^(?:STAT|MULTI)(\d+)(?:,\d+)?[>=]\d/.exec(m[3]);
        if (t) out.add(+t[1]);
      }
    }
    return out;
  }

  /* Erazure's map description lines (145, 147, on or switched off): [{i, on, cond, text, shows (the stats its text
     shows), tests (the stats its condition asks for: positiveTests), color (its first)}]. */
  function erazureLines(lines, secs) {
    const out = [];
    for (const name of [MODS_SECTION, SECTION]) {
      const r0 = secs[name];
      if (!r0) continue;
      for (let i = r0[0]; i < r0[1]; i++) {
        const r = EZ.filter.rule(lines[i]);
        if (!r) continue;
        const m = LINE_OUT.exec(r.out.trim());
        if (!m) continue;
        const shows = new Set();
        for (const x of m[1].matchAll(/STAT(\d+)/g)) shows.add(+x[1]);
        out.push({i, on: !r.off, cond: r.cond, text: m[1], shows, tests: positiveTests(r.cond),
                  color: (/^%([A-Z_]+)%/.exec(m[1]) || [])[1] || ""});
      }
    }
    return out;
  }

  /* Erazure's line for a mod: {covering (its rules), words (the player's line: Erazure's text without its colors and
     stars), after (the last rule of that line), stat (the one it shows)}, or null. */
  function lineFor(mod, elines, al) {
    const onSide = (l, s) => {
      if (!mod.side) return true;
      const b = EZ.filter.solve(l.cond, al), x = b && b["STAT" + s];
      return !!x && (mod.side < 0 ? x.hi < 0 : x.lo > 0);
    };
    // (a line with no number is a mod's when it asks for that one stat alone: "Dual Extra Damage" is no single kind's)
    const own = elines.filter((l) => mod.sids.some((s) => l.shows.has(s) && onSide(l, s)) ||
      (!l.shows.size && l.tests.size === 1 && mod.sids.some((s) => l.tests.has(s))));
    if (!own.length) return null;
    const main = own.find((l) => l.text.indexOf("*") < 0) || own[0];
    const words = plainWords(main.text);
    const covering = elines.filter((l) => own.indexOf(l) >= 0 || plainWords(l.text) === words ||
      SPEAKS.some(([s, other, re]) => mod.sids.indexOf(s) >= 0 && l.shows.has(other) && re.test(l.text)));
    const block = covering.filter((l) => plainWords(l.text) === words);
    const stat = [...main.shows].find((s) => mod.sids.indexOf(s) >= 0);
    return {covering, words, after: Math.max(...block.map((l) => l.i)), stat: stat === undefined ? mod.sids[0] : stat};
  }

  /* Each mod's line as the player's tick writes it, for a version's lines (kept for the last lines asked for):
     Map(mod key -> {words (BH text, its numbers %STATn% or a $f(...)), stat (the mod's stat it shows), erazure
     (Erazure has the line: it writes it itself where its rules say)}). */
  const lineTables = {lines: null, val: null};
  function lineTable(lines, src) {
    if (lineTables.lines === lines && lineTables.val) return lineTables.val;
    const secs = EZ.filter.sections(src, lines), al = EZ.filter.aliases(lines), elines = erazureLines(lines, secs);
    const out = new Map();
    for (const mod of mods()) {
      const e = lineFor(mod, elines, al);
      out.set(mod.key, e ? {words: e.words, stat: e.stat, erazure: true} :
        {words: ownWords(mod), stat: mod.sids[0], erazure: false});
    }
    lineTables.lines = lines;
    lineTables.val = out;
    return out;
  }
  /* The words of a mod Erazure has no line for: WORDS, else the game's name without "Monsters have" / "Players have",
     its number first. */
  function ownWords(mod) {
    const sid = mod.sids[0], key = mod.side > 0 && WORDS[sid + "+"] ? sid + "+" : sid;
    const x = "%STAT" + sid + "%";
    if (WORDS[key]) return WORDS[key].replace("X", x);
    const n = modName(mod).replace(/^(?:Monsters|Players) (?:have|take) /, "");
    return /X/.test(n) ? n.replace(/([+-]?)X/, "$1" + x) : n;
  }

  /* A line's words with its numbers filled in (valueOf(sid) -> a number): the Maps area draws it so. */
  function fill(words, valueOf) {
    let out = "", i = 0;
    while (i < words.length) {
      const k = words.indexOf("$f(", i);
      if (k < 0) { out += words.slice(i); break; }
      out += words.slice(i, k);
      let depth = 0, j = k + 2;
      for (; j < words.length; j++) {
        if (words[j] === "(") depth++;
        else if (words[j] === ")" && --depth === 0) break;
      }
      const body = words.slice(k + 3, j).replace(/\bSTAT(\d+)\b/g, (m, s) => String(valueOf(+s)));
      let v = "X";
      try {
        const node = EZ.engine.compileFormula(body);
        const r = node ? EZ.engine.runFormula(node, {}, {}, {formulas: {}}) : null;
        if (r && !r.err && !r.unknown && r.v !== undefined) v = EZ.engine.formatNumber(r.v);
      } catch (err) { /* X */ }
      out += v;
      i = j + 1;
    }
    return out.replace(/%STAT(\d+)%/g, (m, s) => String(valueOf(+s))).replace(/%PERCENT%/g, "%");
  }

  /* A mod's roll at its far end (a bad side's lowest, a bonus's highest, else the larger): its line's sample number. */
  const topRoll = (mod) => mod.side < 0 ? mod.lo : mod.side > 0 ? mod.hi :
    Math.abs(mod.hi) >= Math.abs(mod.lo) ? mod.hi : mod.lo;
  /* The stats ([stat, parameter, value], as EZ.items.make takes them) of a map that rolls these mods at their far
     end. */
  function sampleStats(list) {
    const out = [];
    for (const mod of list) {
      for (const sid of mod.sids) {
        const par = params.get(sid);
        out.push(par && par.length ? [sid, par[0], mod.lo] : [sid, 0, topRoll(mod)]);
      }
    }
    return out;
  }

  /* A label for the player's line's comment: its words, X for the numbers. */
  const label = (words) => fill(words, () => "X").replace(/[{}]/g, "").replace(/\/\/+/g, "/");

  function hides(edits, ctx) {
    const m = edits.maps;
    if (!m || typeof m !== "object" || !ctx) return [];
    const out = [];
    const hide = ids(m.hide);
    if (hide.length) {
      const c = codes(ctx.lines);
      for (const sid of hide) out.push({action: "hide", tag: "maps", scope: {codes: c.all, id: "yes", extra: rolls(sid, true)}});
    }
    const cat = EZ.items.catalog();
    const skip = mapCodes(m.hideMaps).filter((c) => { const b = cat.bases.get(c); return b && b.map; });
    if (skip.length) out.push({action: "hide", tag: "maps", scope: {codes: skip, quals: WHITE, levels: levelsOf(m.hideMapsLevels)}});
    return out;
  }

  /* The player's lines under an identified map's name (see above). */
  function apply(ctx) {
    const m = ctx.edits.maps;
    const warn = ids(m && m.warn), mark = ids(m && m.mark);
    if (!warn.length && !mark.length) return;
    const secs = EZ.filter.sections(ctx.src, ctx.lines);
    if (!secs[MODS_SECTION] || !secs[EXP_SECTION]) {
      ctx.unplaced("maps", "Your map lines", "Erazure moved its map lines");
      return;
    }
    const al = EZ.filter.aliases(ctx.lines);
    const elines = erazureLines(ctx.lines, secs);
    // the place of the lines of the mods Erazure has none for: the heading of 145's first density / rarity rule
    let own = -1;
    for (let i = secs[MODS_SECTION][0]; i < secs[MODS_SECTION][1] && own < 0; i++) {
      const r = EZ.filter.rule(ctx.lines[i]);
      if (!r || !/MAPDEN_|MAPRAR_/.test(r.cond)) continue;
      own = i;
      while (own > secs[MODS_SECTION][0] && /^\s*\/\//.test(ctx.lines[own - 1]) && !EZ.filter.rule(ctx.lines[own - 1])) own--;
    }
    if (own < 0) {
      own = secs[EXP_SECTION][0];
      ctx.unplaced("maps", "Your map lines", "Erazure moved its density and rarity lines: yours are under its other map " +
        "lines");
    }
    const inserts = new Map();  // line index -> the player's lines that go before it
    const put = (at, line) => { if (!inserts.has(at)) inserts.set(at, []); inserts.get(at).push(line); };
    const off = new Set();
    for (const mod of mods()) {
      const bad = mod.side ? mod.side < 0 : !mod.bonus;
      if (!mod.sids.some((s) => (bad ? warn : mark).indexOf(s) >= 0) || mod.sids.some((s) => SHOWN.has(s))) continue;
      const e = lineFor(mod, elines, al);
      const stat = e ? e.stat : mod.sids[0];
      const words = (e ? e.words : ownWords(mod)).replace(/[{}]/g, "").replace(/\/\/+/g, "/");
      const negs = [];
      if (e) {
        for (const l of e.covering) {
          if (!l.on) continue;
          if (l.color === "GRAY") off.add(l.i); else negs.push("!(" + l.cond + ")");
        }
      }
      const cond = ["ID", MAPS, rolls(stat, bad)].concat(negs).join(" ");
      put(e ? e.after + 1 : own, "ItemDisplay[" + cond + "]:%NAME%{" + (bad ? "%RED%" : "%GOLD%") + words +
        "%CL%%NAME%}%CONTINUE%// Your map " + (bad ? "warning: " : "mark: ") + label(words));
    }
    for (const i of off) if (!/^\s*\/\//.test(ctx.lines[i])) ctx.lines[i] = "//" + ctx.lines[i];
    for (const at of [...inserts.keys()].sort((a, b) => b - a)) ctx.lines.splice(at, 0, ...inserts.get(at));
  }

  /* The Maps area's changes: its warnings and hides, and Erazure's map lines switched (Features lists them too, and
     counts them here). */
  function count(e) {
    const lines = EZ.features.filter((f) => f.group === "Maps").reduce((n, f) => n + EZ.edits.featureChanges(e, f), 0);
    const m = e.maps;
    if (!m || typeof m !== "object") return lines;
    return lines + ids(m.warn).length + ids(m.hide).length + ids(m.mark).length + mapCodes(m.hideMaps).length;
  }

  /* Whether a mod's text shows its value (a guest monster or splash damage shows none: no roll to read). */
  const hasValue = (sid) => /X/.test(name(sid));

  return {init, apply, hides, count, name, codes, choices, ids, mapCodes, levelsOf, hasValue, mixed, BONUS, MAPS,
          SECTION, rollOf: (sid) => samples.get(sid), statRange, mods, modOf, modName, lineTable, fill, topRoll,
          sampleStats, WORDS, SHOWN, densityParts, pickGroups, PICK_GROUPS,
          CHAR, charDefaults, charValue, charstats};
})();

if (EZ.edits) {
  EZ.edits.step(650, (ctx) => EZ.maps.apply(ctx));
  EZ.edits.counter("maps", (e) => EZ.maps.count(e));
}
if (EZ.overrides) EZ.overrides.generators.push((edits, ctx) => EZ.maps.hides(edits, ctx));

/* ---- tools/editor/render.js ---- */
/* The Filter Editor's drawing of what the game draws. Text is in BH's color codes (ÿc + a character, looked up in
   D2GL's g_text_colors: the PD2 fork's d2gl/src/modules/hd_text/variables.h), its lines in the game's order (the
   string's first line drawn at the bottom, each line centred, a color carrying on to the line above).

   This module draws labels as styled HTML in D2GL's colors on the game's 60% black box with faded ends; the game-font
   canvas renderer (fonts from d2gl.mpq, the MSDF math of D2GL's shader) replaces the text drawing behind the same calls
   once the assets are there (EZ.glyphs). */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.render = (function () {
  "use strict";
  const {h} = EZ.ui;

  /* D2GL's g_text_colors: code character -> RRGGBBAA. */
  const CODES = {
    "\x01": "DFB679FF", "\x02": "000000FF", "\x03": "DFB67966", "\x04": "C22121FF", "\x05": "959595FF",
    "\x06": "E09595FF", "\x07": "B6E12EFF", "\x08": "9EA0A0FF", "\x09": "5CA6A4FF", "\x0A": "A2AAA5FF",
    "\x0B": "A6E0A7FF", "\x0C": "A9A9B0FF", "\x0D": "A9B1B1FF", "\x0E": "E2ABE2FF", "\x0F": "EB2EAEFF",
    "\x10": "B0B2E2FF", "\x11": "EBEBE1FF", "\x12": "E22EB8FF", "\x13": "EBEBEBFF", "\x14": "21C7CAFF",
    "\x15": "CB21CDFF", "\x16": "CED126FF", "\x17": "D2D328FF", "\x18": "D5D6D8FF", "\x19": "D9D965FF",
    "\x1A": "DA29DAFF", "\x1B": "DC68DBFF", "\x1C": "DCAD2BFF", "\x1D": "2BDFDFFF", "\x1E": "DFADDFFF",
    "\x1F": "2CE02CFF", "!": "E0B3B3FF", "\"": "2C2CE1FF", "#": "E1E1E2FF", "$": "E2EBEBFF", "%": "EBEB77FF",
    "&": "898D8BFF", "'": "8D8D8BFF", "(": "8EA1A0FF", ")": "0DCCE9FF", "*": "2325CEFF", "+": "8DEAD3FF",
    ",": "D5D3EAFF", "-": "EAD8D9FF", ".": "29DCDCFF", "/": "DFDFEBFF", "0": "FEFEFEFF", "1": "FE6950FF",
    "2": "25FE00FF", "3": "7B7BFEFF", "4": "DFB679FF", "5": "7B7B7BFF", "6": "00000000", "7": "D9CD8EFF",
    "8": "FFB200FF", "9": "EBEB75FF", ":": "008C00FF", ";": "B700FFFF", "<": "00D200FF", "=": "EBEBEBFF",
  };
  /* PD2's own: the rest of the text at this alpha (BH's FULL / THREE_FOURTHS / HALF / QUARTER_TRANS). */
  const ALPHA = {"@": 1, "A": 0x99 / 255, "B": 0x66 / 255, "C": 0x33 / 255};

  /* BH's color words as it writes them under Glide (BH ItemDisplay.cpp's ReplacementMap). */
  const WORDS = {WHITE: "0", RED: "1", GREEN: "2", BLUE: "3", GOLD: "4", GRAY: "5", BLACK: "\x02", TAN: "7",
                 ORANGE: "8", YELLOW: "9", PURPLE: ";", DARK_GREEN: ":", CORAL: "\x06", SAGE: "\x07", TEAL: "\x09",
                 LIGHT_GRAY: "\x0C", FULL_TRANS: "@", THREE_FOURTHS_TRANS: "A", HALF_TRANS: "B", QUARTER_TRANS: "C"};
  const WORD_RE = new RegExp("%(" + Object.keys(WORDS).join("|") + ")%", "g");
  /* The color a dropped item's name starts in (the game puts it in front), by quality. */
  const QUALITY = {NMAG: "0", MAG: "3", SET: "2", RARE: "9", UNI: "4", CRAFT: "8", SOCKETED: "5", ETH: "5"};

  function codes(text) { return text.replace(WORD_RE, (m, w) => "ÿc" + WORDS[w]); }

  function rgb(code) {
    const c = CODES[code];
    return c ? "#" + c.slice(0, 6) : null;
  }

  /* The text's lines in the game's drawing order, top first: [[{color, alpha, text}]]. The string's lines are split
     at \n (BH's %NL%); its first line is drawn at the bottom, and the colors carry on in string order. */
  function lines(text, start) {
    const parts = text.split("\n");
    let color = start || "0", alpha = 1;
    const out = parts.map((part) => {
      const segs = [];
      let buf = "";
      for (let i = 0; i < part.length; i++) {
        if (part[i] === "ÿ" && part[i + 1] === "c" && i + 2 < part.length) {
          const k = part[i + 2];
          if (k in CODES || k in ALPHA) {
            if (buf) segs.push({color, alpha, text: buf});
            buf = "";
            if (k in ALPHA) alpha = ALPHA[k]; else color = k;
            i += 2;
            continue;
          }
        }
        buf += part[i];
      }
      if (buf) segs.push({color, alpha, text: buf});
      return segs;
    });
    return out.reverse();
  }

  /* A label as the game draws a dropped item's name: the box (rgba 0,0,0,.6, both ends fading), the lines centred.
     opts: {start: the quality's color code, state: "ground" | "alt" (hovered with Alt: blue) | "hover" (no Alt:
     solid black, no fade), cut: [visible characters cut off] (drawn ghosted), zoom}. */
  function label(text, opts) {
    opts = opts || {};
    const box = h("span.fe-label" + (opts.state ? ".is-" + opts.state : ""));
    if (opts.zoom) box.style.fontSize = (13.5 * opts.zoom) + "px";
    for (const segs of lines(text, opts.start)) {
      const row = h("span.fe-label-line");
      if (!segs.length) row.appendChild(document.createTextNode(" "));
      for (const s of segs) {
        const c = rgb(s.color);
        const span = h("span", s.text);
        if (c) span.style.color = c;
        if (CODES[s.color] && CODES[s.color].slice(6) === "00") span.style.color = "transparent";
        if (s.alpha < 1) span.style.opacity = String(s.alpha);
        row.appendChild(span);
      }
      box.appendChild(row);
    }
    box.setAttribute("aria-label", plain(text));
    return box;
  }

  /* The text without its color codes, lines top first joined by " / " (for screen readers and copying). */
  function plain(text) {
    return lines(text).map((segs) => segs.map((s) => s.text).join("")).join(" / ");
  }

  /* A filter level name as the launcher and BH's menu show it (its own codes in its own colors, on no box). */
  function levelName(text) {
    const out = h("span.fe-levelname");
    for (const segs of lines(text, "0")) {
      for (const s of segs) {
        const span = h("span", s.text);
        const c = rgb(s.color);
        if (c) span.style.color = c;
        out.appendChild(span);
      }
    }
    return out;
  }

  /* Text with color codes as lines of colored spans, in the game's order (a chat notification, a description). */
  function coded(text, start, cls) {
    const out = h("span." + (cls || "fe-coded"));
    lines(text, start).forEach((segs, i) => {
      if (i) out.appendChild(h("br"));
      for (const s of segs) {
        const span = h("span", s.text);
        const c = rgb(s.color);
        if (c) span.style.color = c;
        out.appendChild(span);
      }
    });
    return out;
  }

  /* The hover-box lines a rule's output writes of its own ({…}: %NAME% is what earlier rules wrote, %CL% a new
     line), in the game's codes, or "" when it writes none. vals: the alias values (its looks). */
  function descOf(out, vals) {
    const l = out.indexOf("{"), r = out.indexOf("}", l + 1);
    if (l < 0 || r < 0) return "";
    let t = out.slice(l + 1, r);
    for (let n = 0; n < 4 && /%[A-Z0-9_]+%/.test(t); n++) {
      t = t.replace(/%([A-Z0-9_]+)%/g, (m, k) => k === "NAME" || !vals || !(k in vals) ? m : vals[k]);
    }
    t = codes(t.replace(/%(?:CL|NL)%/g, "\n").replace(/%PERCENT%/g, "%").replace(/%CS%/g, " "));
    return t.split("\n").filter((x) => x.replace(/ÿc./g, "").replace(/%NAME%/g, "").trim())
      .map((x) => x.replace(/%NAME%/g, "…")).join("\n");
  }

  /* What a hidden item shows, in the same words everywhere (an engine result: invisible, hidden, icons): "Hidden"
     (nothing on the ground: no label, no picture, no alert) or "Hidden, icon only" (no label; the item lies there
     with its minimap icon); null while it shows. hiddenNode: those words in the hidden style, with the long form
     as its tooltip. */
  function hiddenWords(r) {
    if (!r || !(r.hidden || r.invisible)) return null;
    if (r.invisible) return "Hidden";
    return r.icons && r.icons.length ? "Hidden, icon only" : "Hidden, alert only";
  }
  const HIDDEN_LONG = {
    "Hidden": "Nothing on the ground: no label, no picture, no minimap icon, no chat notification, no sound.",
    "Hidden, icon only": "No label, but the item lies on the ground and its minimap icon shows (and its alert, if it has one).",
    "Hidden, alert only": "No label and no minimap icon, but the item lies on the ground and its chat notification or sound comes.",
  };
  function hiddenNode(r) {
    const w = hiddenWords(r);
    return w ? h("span.fe-pv-hidden", {title: HIDDEN_LONG[w]}, w) : null;
  }

  return {CODES, WORDS, QUALITY, codes, rgb, lines, label, plain, levelName, coded, descOf, hiddenWords, hiddenNode,
          HIDDEN_LONG};
})();

/* ---- tools/editor/glyphs.js ---- */
/* The Filter Editor's game text: labels, chat notifications and hover boxes drawn the way PD2's HD text (D2GL,
   github.com/bayaraa/d2gl, modules/hd_text) draws them, from D2GL's own MTSDF atlases (tools/editor_assets.py cuts them
   out of d2gl.mpq): each glyph's shadow (the atlas's alpha distance, 0.356 of black, or light grey behind dark text),
   then the glyph (the median of its three distances against the font's weight, sharpened by the font's size), on the
   label's 60% black box that fades out at both ends; lines centred, the string's first line at the bottom, a color
   carrying on to the line above (tools/example_shots.py draws the website's Examples the same way).

   Drawn per pixel into a canvas at the zoom asked for times the screen's pixel ratio. Until the atlases are loaded
   (or where the browser won't let a page read them: a page opened as a file), EZ.render's HTML labels stand in. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.glyphs = (function () {
  "use strict";
  let info = null, baseUrl = "", failed = false;
  const sheets = {}, loading = {}, waiters = [];
  const smoothstep = (e0, e1, x) => { const t = Math.min(Math.max((x - e0) / (e1 - e0), 0), 1); return t * t * (3 - 2 * t); };

  function init(assets, base) {
    info = assets && assets.fonts && assets.atlases ? assets : null;
    baseUrl = base || "";
  }

  function available() { return !!info && !failed; }

  /* Load the atlases a font needs; resolves true when they're there, false where they can't be read. */
  function load(names) {
    if (!info || failed) return Promise.resolve(false);
    return Promise.all(names.map((name) => {
      if (sheets[name]) return Promise.resolve(true);
      if (!loading[name]) {
        const a = info.atlases[name];
        loading[name] = new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            try {
              const c = document.createElement("canvas");
              c.width = a.w; c.height = a.h;
              const g = c.getContext("2d", {willReadFrequently: true});
              g.drawImage(img, 0, 0);
              sheets[name] = {w: a.w, h: a.h, px: g.getImageData(0, 0, a.w, a.h).data, glyphs: a.glyphs};
              resolve(true);
            } catch (e) {
              failed = true;  // a page opened as a file: the browser won't let it read the pixels
              resolve(false);
            }
          };
          img.onerror = () => { failed = true; resolve(false); };
          img.src = baseUrl + a.file + (a.v ? "?v=" + a.v : "");
        });
      }
      return loading[name];
    })).then((oks) => oks.every(Boolean));
  }

  function ready(use) {
    if (!available()) return false;
    const f = info.fonts[use];
    return !!(f && sheets[f.atlas] && sheets.NotoSymbol);
  }

  /* Ask for a font; fn runs once it's there (the preview redraws). */
  function want(use, fn) {
    if (!available()) return;
    const f = info.fonts[use];
    if (!f) return;
    load([f.atlas, "NotoSymbol"]).then((ok) => { if (ok && fn) fn(); });
  }

  /* (sheet, glyph [adv, pl, pb, pr, pt, left, top, right, bottom], symbol?) as D2GL's GlyphSet::getGlyph finds it. */
  function glyph(font, ch) {
    const cp = ch === " " ? 32 : ch.codePointAt(0);
    const main = sheets[font.atlas];
    let g = main.glyphs[cp];
    if (g) return [main, g, false];
    const sym = sheets.NotoSymbol;
    g = sym.glyphs[cp] || sym.glyphs[0x2639];
    return [sym, g, true];
  }

  /* D2GL's colors: code character -> [r, g, b] (EZ.render's table), alpha codes @ABC. */
  function rgbOf(code) {
    const c = EZ.render.CODES[code];
    return c ? [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16),
                parseInt(c.slice(6, 8), 16) / 255] : null;
  }
  const ALPHA = {"@": 1, "A": 0x99 / 255, "B": 0x66 / 255, "C": 0x33 / 255};

  /* The text's lines top first, each [{rgb, alpha, text}]; colors carry on in the string's order. */
  function lines(text, start) {
    let color = rgbOf(start || "0") || [254, 254, 254, 1], alpha = 1;
    const parts = text.split("\n").map((part) => {
      const segs = [];
      let buf = "";
      const flush = () => { if (buf) segs.push({rgb: color, alpha, text: buf}); buf = ""; };
      for (let i = 0; i < part.length; i++) {
        if (part[i] === "ÿ" && part[i + 1] === "c" && i + 2 < part.length) {
          const k = part[i + 2];
          if (k in ALPHA) { flush(); alpha = ALPHA[k]; i += 2; continue; }
          const c = rgbOf(k);
          if (c) { flush(); color = c; i += 2; continue; }
        }
        buf += part[i];
      }
      flush();
      return segs;
    });
    return parts.reverse();
  }

  function lineWidth(font, segs) {
    let n = 0, w = 0;
    for (const s of segs) for (const ch of s.text) { w += glyph(font, ch)[1][0]; n++; }
    return n ? w * font.size + font.spacing * font.size * (n - 1) : 0;
  }

  /* A premultiplied RGBA float buffer with the blends D2GL draws (source alpha over). */
  function Buffer(w, h) {
    this.w = w; this.h = h; this.px = new Float32Array(w * h * 4);
  }
  Buffer.prototype.blend = function (x, y, r, g, b, a) {
    if (a <= 0 || x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const p = (y * this.w + x) * 4, px = this.px, k = 1 - a;
    px[p] = r * a + px[p] * k;
    px[p + 1] = g * a + px[p + 1] * k;
    px[p + 2] = b * a + px[p + 2] * k;
    px[p + 3] = a + px[p + 3] * k;
  };
  Buffer.prototype.toCanvas = function (cssW, cssH) {
    const c = document.createElement("canvas");
    c.width = this.w; c.height = this.h;
    c.style.width = cssW + "px";
    const g = c.getContext("2d");
    const img = g.createImageData(this.w, this.h), d = img.data, px = this.px;
    for (let i = 0; i < px.length; i += 4) {
      const a = px[i + 3];
      if (a <= 0) continue;
      d[i] = px[i] / a; d[i + 1] = px[i + 1] / a; d[i + 2] = px[i + 2] / a; d[i + 3] = a * 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  };

  /* Bilinear RGBA (0..1) at sheet point (u, v) from the top left. */
  function sample(s, u, v, out) {
    u -= 0.5; v -= 0.5;
    const x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0;
    out[0] = out[1] = out[2] = out[3] = 0;
    const px = s.px, w = s.w;
    for (let j = 0; j < 2; j++) {
      const yy = Math.min(Math.max(y0 + j, 0), s.h - 1), wy = j ? fy : 1 - fy;
      for (let i = 0; i < 2; i++) {
        const xx = Math.min(Math.max(x0 + i, 0), w - 1), f = wy * (i ? fx : 1 - fx);
        const p = (yy * w + xx) * 4;
        out[0] += px[p] * f; out[1] += px[p + 1] * f; out[2] += px[p + 2] * f; out[3] += px[p + 3] * f;
      }
    }
    out[0] /= 255; out[1] /= 255; out[2] /= 255; out[3] /= 255;
  }

  /* One glyph at pen (x, baseline y) in buffer pixels, size: the font's size in buffer pixels. shadow: its strength
     (the font's, or a share of it), 0 for none. */
  const tap = [0, 0, 0, 0];
  function drawGlyph(buf, font, ch, x, y, size, seg, shadow) {
    const [s, g, symbol] = glyph(font, ch);
    const [, pl, , , pt, left, top, right, bottom] = g;
    if (right <= left) return;
    const scale = size / 32;
    const qx = x + pl * size, qy = y - pt * size + (symbol ? size * font.symbolOff : 0);
    const qw = (right - left) * scale, qh = (bottom - top) * scale;
    const weight = symbol ? 1 + (font.weight - 1) * 0.5 : font.weight;
    const [r, gg, b, ca] = seg.rgb;
    const alpha = seg.alpha * ca;
    const shade = r + gg + b < 0.1 * 255 * 3 ? 0.8 * 255 : 0;
    const smooth = Math.max(font.size, 1);
    const y0 = Math.round(qy), y1 = Math.round(qy + qh), x0 = Math.round(qx), x1 = Math.round(qx + qw);
    for (let py = y0; py < y1; py++) {
      const v = top + (py + 0.5 - qy) / scale;
      for (let px = x0; px < x1; px++) {
        sample(s, left + (px + 0.5 - qx) / scale, v, tap);
        if (shadow) {
          const sa = tap[3] < 0.26 ? 0 : smoothstep(0, 1, tap[3]) * shadow;
          buf.blend(px, py, shade, shade, shade, sa * alpha);
        }
        const msd = Math.max(Math.min(tap[0], tap[1]), Math.min(Math.max(tap[0], tap[1]), tap[2]));
        const op = Math.min(Math.max(smooth * (msd - (1 - 0.5 * weight)) + 0.5, 0), 1);
        buf.blend(px, py, r, gg, b, op * alpha);
      }
    }
  }

  function drawLine(buf, font, segs, x, y, size, k, shadow) {
    for (const seg of segs) {
      for (const ch of seg.text) {
        const g = glyph(font, ch)[1];
        if (ch !== " ") drawGlyph(buf, font, ch, x, y, size, seg, shadow);
        x += (g[0] * font.size + font.spacing * font.size) * k;
      }
    }
  }

  /* A dropped item's label (D2GL's drawRectangledText): a canvas, or null until the font is there.
     opts: {start: the game's color code, zoom: CSS pixels per game pixel, state: "ground" | "alt" (hovered with Alt:
     blue) | "hover" (hovered without Alt: solid black, no fade, no shadow)}. */
  const cache = new Map();
  function cached(key, make) {
    let c = cache.get(key);
    if (!c) {
      c = make();
      cache.set(key, c);
      if (cache.size > 400) cache.delete(cache.keys().next().value);
    }
    const copy = document.createElement("canvas");
    copy.width = c.width; copy.height = c.height;
    copy.style.width = c.style.width;
    copy.className = c.className;
    for (const a of ["role", "aria-label"]) copy.setAttribute(a, c.getAttribute(a));
    copy.getContext("2d").drawImage(c, 0, 0);
    return copy;
  }

  function label(text, opts) {
    opts = opts || {};
    if (!ready("label")) return null;
    return cached(["l", text, opts.start, opts.zoom, opts.state, window.devicePixelRatio].join("|"), () => drawLabel(text, opts));
  }

  function drawLabel(text, opts) {
    const font = info.fonts.label;
    const ls = lines(text, opts.start);
    const widths = ls.map((segs) => lineWidth(font, segs));
    const tw = Math.max(0, ...widths);
    const th = (ls.length - 1) * font.size * font.lineHeight + font.size;
    const padX = 3.4, padY = Math.max(1.4, (18 - font.size) / 2);
    const ext = Math.max(Math.min(tw * 0.1, 15), 10);
    const w = tw + 2 * (padX + ext), h = th + 2 * padY;
    const zoom = opts.zoom || 1.5;
    const k = zoom * (window.devicePixelRatio || 1);
    const buf = new Buffer(Math.ceil(w * k), Math.ceil(h * k));
    const state = opts.state || "ground";
    const fade = state === "hover" ? 0 : ext / (tw + 10);
    const [br, bg, bb, ba] = state === "alt" ? [33, 63, 152, 0.867] : state === "hover" ? [0, 0, 0, 0.8] : [0, 0, 0, 0.6];
    for (let py = 0; py < buf.h; py++) {
      for (let px = 0; px < buf.w; px++) {
        const u = (px + 0.5) / buf.w;
        const f = !fade ? 1 : u < 0.5 ? smoothstep(0, fade, u) : smoothstep(1, 1 - fade, u);
        buf.blend(px, py, br, bg, bb, ba * f);
      }
    }
    const shadow = state === "hover" ? 0 : font.shadow;
    const base = font.size + padY + font.size * font.offY;
    ls.forEach((segs, n) => {
      const x = (w - widths[n]) / 2;
      drawLine(buf, font, segs, x * k, (base + n * font.size * font.lineHeight) * k, font.size * k, k, shadow);
    });
    const c = buf.toCanvas(w * zoom, h * zoom);
    c.className = "fe-glabel";
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", EZ.render.plain(text));
    return c;
  }

  /* A chat notification (D2GL's chat: font 13, left aligned, each line on its own 60% black box, half the shadow). */
  function chat(text, opts) {
    opts = opts || {};
    if (!ready("chat")) return null;
    return cached(["c", text, opts.start, opts.zoom, window.devicePixelRatio].join("|"), () => drawChat(text, opts));
  }

  function drawChat(text, opts) {
    const font = info.fonts.chat;
    const segs = lines(text.replace(/\n/g, " "), opts.start)[0] || [];
    const tw = lineWidth(font, segs);
    const padX = 3, padY = 2;
    const w = tw + 2 * padX, h = font.size * 1.25 + 2 * padY;
    const zoom = opts.zoom || 1.5;
    const k = zoom * (window.devicePixelRatio || 1);
    const buf = new Buffer(Math.ceil(w * k), Math.ceil(h * k));
    for (let py = 0; py < buf.h; py++) for (let px = 0; px < buf.w; px++) buf.blend(px, py, 0, 0, 0, 0.6);
    drawLine(buf, font, segs, padX * k, (padY + font.size + font.size * font.offY) * k, font.size * k, k,
             font.shadow * 0.5);
    const c = buf.toCanvas(w * zoom, h * zoom);
    c.className = "fe-gchat";
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", EZ.render.plain(text));
    return c;
  }

  /* The hover box (D2GL: font 14, no shadow, padding 10 x 5, the lines centred, a 0.8 fill tinted at the top by the
     item's quality, a fine inner edge). text: one string, bottom line first. */
  function hover(text, opts) {
    opts = opts || {};
    if (!ready("hover")) return null;
    return cached(["h", text, opts.start, opts.zoom, opts.tint, window.devicePixelRatio].join("|"), () => drawHover(text, opts));
  }

  function drawHover(text, opts) {
    const font = info.fonts.hover;
    const ls = lines(text, opts.start || "3");
    const widths = ls.map((segs) => lineWidth(font, segs));
    const padX = 10, padY = 5, pitch = font.size * font.lineHeight;
    const w = Math.max(...widths, 40) + 2 * padX, h = (ls.length - 1) * pitch + font.size + 2 * padY + 2;
    const zoom = opts.zoom || 1.3;
    const k = zoom * (window.devicePixelRatio || 1);
    const buf = new Buffer(Math.ceil(w * k), Math.ceil(h * k));
    const tint = opts.tint ? [parseInt(opts.tint.slice(0, 2), 16), parseInt(opts.tint.slice(2, 4), 16),
                              parseInt(opts.tint.slice(4, 6), 16)] : [34, 34, 34];
    for (let py = 0; py < buf.h; py++) {
      const f = Math.max(0, 1 - py / (buf.h * 0.6));
      for (let px = 0; px < buf.w; px++) {
        buf.blend(px, py, 0, 0, 0, 0.8);
        buf.blend(px, py, tint[0], tint[1], tint[2], 0.8 * f);
        const edge = px < k || py < k || px >= buf.w - k || py >= buf.h - k;
        if (edge) buf.blend(px, py, 90, 84, 74, 0.6);
      }
    }
    const base = padY + font.size + font.size * font.offY;
    ls.forEach((segs, n) => {
      const x = (w - widths[n]) / 2;
      drawLine(buf, font, segs, x * k, (base + n * pitch) * k, font.size * k, k, 0);
    });
    const c = buf.toCanvas(w * zoom, h * zoom);
    c.className = "fe-ghover";
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", EZ.render.plain(text));
    return c;
  }

  return {init, available, load, ready, want, label, chat, hover, lines, info: () => info};
})();

/* ---- tools/editor/scene.js ---- */
/* The Filter Editor's drop scene: items on a floor of the game's own tiles with the labels the filter gives them, as
   the website's Examples are drawn (tools/example_shots.py): the area's floor tiles in the game's diamond grid, each
   picked by its rarity (the same tiles every time: a seeded pick), a dungeon's light falling off round the middle,
   each item's picture on the ground under its label, the labels in tidy columns (the game's own stacking isn't
   known, so this is a stand-in for a pile). Pictures and floors: Erazure-Filter-Editor-Assets (tools/editor_assets.py). */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.scene = (function () {
  "use strict";
  let info = null, baseUrl = "";
  const images = {};
  const ROW = 46, GAP = 44, MARGIN = [40, 34];  // game pixels (tools/example_shots.py)
  const smoothstep = (e0, e1, x) => { const t = Math.min(Math.max((x - e0) / (e1 - e0), 0), 1); return t * t * (3 - 2 * t); };

  function init(assets, base) {
    info = assets && assets.floors && assets.ground ? assets : null;
    baseUrl = base || "";
  }
  function available() { return !!info; }

  function image(file) {
    if (!images[file]) {
      images[file] = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = baseUrl + file;
      });
    }
    return images[file];
  }

  /* Both pictures a scene needs: resolves {floor, ground} (null where one didn't load). */
  function load(floorName) {
    if (!info) return Promise.resolve(null);
    const f = info.floors[floorName] || Object.values(info.floors)[0];
    return Promise.all([image(f.file), image(info.ground.file)]).then(([floor, ground]) => ({floor, ground, def: f}));
  }

  function rng(seed) {  // mulberry32
    let a = 0;
    for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) | 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* The ground picture of an item code: [x, y, w, h] on the sheet, or null. */
  function sprite(code) {
    const f = info && info.ground.items[code];
    return f ? info.ground.sprites[f] : null;
  }

  /* Lay the items out in columns: [{cx, top, box: [w, h], item}] and the scene's size, in game pixels. items: [{label
     (a canvas, its size in CSS pixels), zoom, code, hidden, invisible}]. */
  function layout(items, perColumn) {
    const cols = [];
    for (let i = 0; i < items.length; i += perColumn) cols.push(items.slice(i, i + perColumn));
    const boxOf = (it) => it.label ? [parseFloat(it.label.style.width) / it.zoom,
                                      it.label.height / it.label.width * parseFloat(it.label.style.width) / it.zoom] : [90, 18];
    const widths = cols.map((col) => Math.max(...col.map((it) => boxOf(it)[0])));
    const w = Math.ceil(widths.reduce((a, b) => a + b, 0) + GAP * Math.max(cols.length - 1, 0) + 2 * MARGIN[0]);
    const h = Math.ceil(Math.max(...cols.map((c) => c.length)) * ROW + 2 * MARGIN[1]);
    const placed = [];
    let x = MARGIN[0];
    cols.forEach((col, ci) => {
      const cx = x + widths[ci] / 2;
      col.forEach((it, n) => placed.push({cx, top: MARGIN[1] + n * ROW, box: boxOf(it), item: it}));
      x += widths[ci] + GAP;
    });
    return {w, h, placed};
  }

  /* Draw a scene into a new canvas. pics: load()'s; items as layout()'s; zoom: CSS pixels per game pixel. */
  function draw(pics, items, opts) {
    opts = opts || {};
    const zoom = opts.zoom || 1, k = zoom * (window.devicePixelRatio || 1);
    let per = opts.perColumn || 6;
    if (opts.fit) {  // as many columns as fit the width given (game pixels)
      const widest = Math.max(90, ...items.map((it) => it.label ? parseFloat(it.label.style.width) / it.zoom : 90));
      const cols = Math.max(1, Math.floor((opts.fit - 2 * MARGIN[0] + GAP) / (widest + GAP)));
      per = Math.ceil(items.length / cols);
    }
    const {w, h, placed} = layout(items, per);
    const c = document.createElement("canvas");
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.style.width = w * zoom + "px";
    c.className = "fe-scene-canvas";
    const g = c.getContext("2d");
    g.fillStyle = "#0b0a09";
    g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true;
    // the floor: the area's tiles in the diamond grid; cell (0, 0) in the middle
    if (pics && pics.floor) {
      const rarity = pics.def.rarity, n = rarity.length;
      const weights = rarity.some((x) => x > 0) ? rarity : rarity.map(() => 1);
      const total = weights.reduce((a, b) => a + b, 0);
      const pick = rng(opts.seed || "scene");
      const ox = w / 2 - 80, oy = h / 2 - 40, span = Math.ceil((w + h) / 40) + 4;
      for (let cy = -span; cy < span; cy++) {
        for (let cx = -span; cx < span; cx++) {
          const x0 = ox + (cx - cy) * 80, y0 = oy + (cx + cy) * 40;
          let r = pick() * total, t = 0;
          while (t < n - 1 && r >= weights[t]) { r -= weights[t]; t++; }
          if (x0 + 160 <= 0 || x0 >= w || y0 + 80 <= 0 || y0 >= h) continue;
          g.drawImage(pics.floor, t * 160, 0, 160, 80, x0 * k, y0 * k, 160 * k, 80 * k);
        }
      }
    }
    // the items' pictures under their labels
    const where = [];
    for (const p of placed) {
      const it = p.item;
      if (it.invisible) continue;
      const s = sprite(it.code);
      if (!s || !pics || !pics.ground) continue;
      const top = p.top + p.box[1] + 3;
      g.drawImage(pics.ground, s[0], s[1], s[2], s[3], Math.round(p.cx - s[2] / 2) * k, Math.round(top) * k, s[2] * k, s[3] * k);
    }
    // a dungeon's light, round on the floor
    if (pics && pics.def && pics.def.light) {
      const radius = pics.def.light, img = g.getImageData(0, 0, c.width, c.height), d = img.data;
      for (let y = 0; y < c.height; y++) {
        const dy = (y / k - h / 2) * 2;
        for (let x = 0; x < c.width; x++) {
          const dx = x / k - w / 2, dist = Math.sqrt(dx * dx + dy * dy) / radius;
          if (dist < 0.55) continue;
          const f = Math.max(0, 1 - smoothstep(0.55, 1.15, dist)) * 0.85 + 0.15, p = (y * c.width + x) * 4;
          d[p] *= f; d[p + 1] *= f; d[p + 2] *= f;
        }
      }
      g.putImageData(img, 0, 0);
    }
    // the labels
    for (const p of placed) {
      const it = p.item;
      const x = (p.cx - p.box[0] / 2) * k, y = p.top * k;
      if (it.label && !it.invisible) g.drawImage(it.label, x, y, p.box[0] * k, p.box[1] * k);
      else if (opts.showHidden) {
        g.save();
        g.strokeStyle = "rgba(200,190,170,.35)";
        g.setLineDash([4 * k / 2, 3 * k / 2]);
        g.strokeRect(x, y, p.box[0] * k, p.box[1] * k);
        g.restore();
      }
      where.push({x: x / k, y: p.top, w: p.box[0], h: p.box[1] + 30, item: it});
    }
    return {canvas: c, where, w, h};
  }

  return {init, available, load, draw, sprite};
})();

/* ---- tools/editor/sound.js ---- */
/* The Filter Editor's drop sounds: the game's own clips (Erazure-Filter-Editor-Assets/sounds, written by
   tools/editor_assets.py from the game's MPQs as 4-bit IMA ADPCM: its sample rate, length, first sample and step
   index, then two samples a byte, low nibble first), decoded here when played and played through Web Audio. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.sound = (function () {
  "use strict";
  let info = null, baseUrl = "", ctx = null, playing = null;
  const clips = {};
  const STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80,
    88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796,
    876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358,
    5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086,
    29794, 32767];
  const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8];

  function init(assets, base) {
    info = assets && assets.sounds ? assets : null;
    baseUrl = base || "";
  }
  function has(id) { return !!(info && info.sounds[String(id)]); }

  /* The clip's samples: {rate, samples (Float32Array)}. */
  function decode(buf) {
    const dv = new DataView(buf);
    const rate = dv.getUint32(0, true), n = dv.getUint32(4, true);
    let pred = dv.getInt16(8, true), index = Math.min(dv.getUint16(10, true), 88);
    const out = new Float32Array(n), bytes = new Uint8Array(buf, 12);
    out[0] = pred / 32768;
    for (let i = 1; i < n; i++) {
      const b = bytes[(i - 1) >> 1], code = (i - 1) & 1 ? b >> 4 : b & 15;
      const step = STEPS[index];
      let delta = step >> 3;
      if (code & 4) delta += step;
      if (code & 2) delta += step >> 1;
      if (code & 1) delta += step >> 2;
      pred = code & 8 ? Math.max(-32768, pred - delta) : Math.min(32767, pred + delta);
      index = Math.max(0, Math.min(88, index + INDEX[code]));
      out[i] = pred / 32768;
    }
    return {rate, samples: out};
  }

  function load(id) {
    const s = info.sounds[String(id)];
    if (!clips[id]) {
      clips[id] = fetch(baseUrl + s.file + (s.v ? "?v=" + s.v : "")).then((r) => {
        if (!r.ok) throw new Error("no clip");
        return r.arrayBuffer();
      }).then(decode);
    }
    return clips[id];
  }

  /* Play a drop sound; resolves false when there's no clip or the browser won't play. */
  function play(id) {
    if (!has(id)) return Promise.resolve(false);
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return Promise.resolve(false);
    }
    return load(id).then((pcm) => {
      if (ctx.state === "suspended") ctx.resume();
      if (playing) { try { playing.stop(); } catch (e) { /* done */ } }
      const buf = ctx.createBuffer(1, pcm.samples.length, pcm.rate);
      buf.getChannelData(0).set(pcm.samples);
      const src = ctx.createBufferSource(), gain = ctx.createGain();
      gain.gain.value = 0.8;
      src.buffer = buf;
      src.connect(gain).connect(ctx.destination);
      src.start();
      playing = src;
      return true;
    }).catch(() => false);
  }

  /* A ▶ button that plays the sound, or the game's own test command when the editor has no clip of it. */
  function button(id, name) {
    const {h} = EZ.ui;
    if (!has(id)) return h("span.fe-sub", {title: "Type this in the game's chat to hear it"}, `.playsound ${id}`);
    return h("button.fe-btn.ghost.small.fe-play", {type: "button", title: "Play " + (name || "the sound"),
      "aria-label": "Play " + (name || "the sound " + id), onclick: (e) => {
        e.stopPropagation();
        play(id).then((ok) => { if (!ok) EZ.ui.toast("The browser didn't play the sound."); });
      }}, "▶");
  }

  return {init, has, play, button, decode};
})();

/* ---- tools/editor/engine.js ---- */
/* The Filter Editor's engine: a filter's rules run for an item as PD2's BH runs them. A port of the PD2 BH source
   (github.com/Project-Diablo-2/BH: BH/Modules/Item/ItemDisplay.cpp, Item.cpp, MapNotify.cpp, BH/Formula.h, Common.cpp):

   - InitializeItemRules: every alias written into the rules (EZ.core.substitute), Formula[KEY] entries and $f(...)
     islands compiled (an island that doesn't compile stays text), each rule's condition cut into tokens at white space;
   - BuildConditions: a token's leading and trailing ! ( ) are operators; the rest is a key, a comparison (= < > ~) and a
     number (a token whose number doesn't read is dropped with its trailing operators); the key is a word of BH's
     table, else an item code (3+ characters, none of the first three upper case), else a sum (+), else SK / OS /
     CHSK / CLSK / TABSK / STAT / CHARSTAT / MULTI with a number, else a formula; anything else is dropped. An operand
     after an operand or ) gets an AND first, so does ! or ( (the implicit AND);
   - ProcessConditions and Convert: AND and OR of equal precedence, read left to right, ! binding tightest; a ) without
     its ( ends the condition there; a condition that doesn't make one tree never matches, one with no condition left
     (empty, or only words BH drops) always matches (Rule::Evaluate);
   - each condition word as BH reads it (ItemStatCondition's x256 for life and mana, the affix list for ED, MAXDUR,
     FOOLS and charges, the item + runeword + socket fillers list for enhanced damage, defense and damage);
   - formulas (Formula.h): its lexer and parser, constant folding, float arithmetic, BH's errors, shown with %.2f and
     ".00" or one trailing 0 dropped (f_err on an error, not finite or past 2^31);
   - BuildAction (BORDER MAP DOT PX LINE NOTIFY TIER, the first {...}, SOUNDID, %MAP%, %CONTINUE% taken out in that
     order; %words% with a lower case letter upper-cased first) and BuildReplacementActions (an unknown %WORD% stays
     text, a keyword with the wrong number of numbers stays text);
   - the name and the description: every matching rule up to the first that stops replaces them; %NL% / %CL% in a name
     only where BH allows a line break (identified magic or better, runewords, shop items; one in a non-magical class
     or superior item); TrimItemText (%CL% %CS%, the 56 visible characters, 512 in a shop, 511 in all, 126 on tomes);
     ItemNamePatch's copy of 127 characters (123 for quest items); level 0 keeps the game's name;
   - the game's own options: Hide Healing / Mana Potions first; Force Show Undiscovered / Unowned for a unique or set
     the filter hides (the game's name, the item stays visible);
   - notifications, the model the players' pages use (tested in game 2026-10-18): the first matching notification
     rule its %TIER-n% allows gives the chat notification and the drop sound; minimap icons stack, each matching rule's boxes,
     up to the first matching notification rule that stops, %TIER-n% or not; an item a matching rule hides at a level
     above 0 that no notification rule matches is invisible (BH: no label, no picture, no icon).

   Two ways to run: with a whole item (the preview), or with an item that leaves things out (undefined): a word that
   reads something left out is "maybe" (0.5), which is how the editor finds the rules that can match an item.

   The item: {code, base (EZ.items' catalog row), quality (INF NORM SUP MAG SET RARE UNI CRAFT), id, eth, rw, socketed
   (how many items are in its sockets), ilvl, stats {"sid" or "sid,param": the game's raw value, every list},
   list {sid: the item + runeword + socket fillers value of BH's special stats}, own {key: the item's own affixes},
   prefixes, suffixes, automod, place (GROUND INVENTORY STASH CUBE EQUIPPED MERC SHOP ...), disc {ANYDISCOVERED ...},
   gameName (the game's name for it), lvlreq, reqlvl, sell, buy}. The character: {clvl, cls (0-6), diff (0-2), mapid,
   filtlvl, charstats}. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.engine = (function () {
  "use strict";
  const MAYBE = 0.5;
  const f32 = Math.fround;
  const FLT_MAX = 3.4028234663852886e38;
  const dict = (o) => Object.assign(Object.create(null), o || {});

  /* ================================================================ formulas (BH/Formula.h) */

  const ERR = 1, UNK = 2;  // eval states besides OK
  const ERR_VALUE = {err: true};

  /* The lexer: [{t, v}] or null (LEXICAL_ERROR). Its input is lower case (Compile lowercases it). */
  const NUM_RE = /^(?:0x(?:[0-9a-f]+\.?[0-9a-f]*|\.[0-9a-f]+)(?:p[+-]?\d+)?|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/;
  const isLetter = (ch) => (ch >= "a" && ch <= "z") || ch === "_" || (ch > "\x7f" && /\p{L}/u.test(ch));
  function lex(input) {
    const out = [];
    let i = 0;
    while (i < input.length) {
      const c = input[i];
      if (c === " " || c === "\t" || c === "\n" || c === "\r" || c === "\v" || c === "\f") { i++; continue; }
      const two = input.substr(i, 2);
      if (two === "==" || two === "!=" || two === ">=" || two === "<=") { out.push({t: "op", v: two}); i += 2; continue; }
      if ("+-*/^<>!".indexOf(c) >= 0) { out.push({t: "op", v: c}); i++; continue; }
      if (c === "(" || c === ")" || c === ",") { out.push({t: c, v: c}); i++; continue; }
      if ((c >= "0" && c <= "9") || c === ".") {
        const m = NUM_RE.exec(input.slice(i));
        if (!m) return null;
        out.push({t: "num", v: m[0]});
        i += m[0].length;
        continue;
      }
      if (isLetter(c)) {
        let j = i + 1;
        while (j < input.length && isLetter(input[j])) j++;
        out.push({t: "var", v: input.slice(i, j)});
        i = j;
        continue;
      }
      return null;
    }
    return out;
  }

  /* wcstof of a whole token: the float, or null where BH's parser refuses it (out of range). */
  function readFloat(s) {
    let v;
    if (s.startsWith("0x")) {
      const m = /^0x([0-9a-f]*)\.?([0-9a-f]*)(?:p([+-]?\d+))?$/.exec(s);
      if (!m || (!m[1] && !m[2])) return null;
      v = parseInt(m[1] || "0", 16);
      for (let k = 0; k < m[2].length; k++) v += parseInt(m[2][k], 16) / Math.pow(16, k + 1);
      if (m[3]) v *= Math.pow(2, +m[3]);
    } else v = Number(s);
    const f = f32(v);
    if (!isFinite(f) || (v !== 0 && f === 0) || (f !== 0 && Math.abs(f) < 1.1754943508222875e-38)) return null;
    return f;
  }

  const OPS = dict({"==": ["EQ", 1], ">": ["GT", 1], "<": ["LT", 1], "!=": ["NE", 1], ">=": ["GE", 1],
    "<=": ["LE", 1], "+": ["ADD", 2], "-": ["SUB", 2], "*": ["MUL", 3], "/": ["DIV", 3], "^": ["POW", 4]});
  const FUNCS = dict({if: "IF", and: "AND", or: "OR", ln: "LN", exp: "EXP", floor: "FLOOR", ceil: "CEIL",
    round: "ROUND", min: "MIN", max: "MAX", mod: "MOD", average: "AVERAGE", sqrt: "SQRT", pow: "POW", count: "COUNT",
    countif: "COUNTIF", xor: "XOR", abs: "ABS", sign: "SIGN"});
  const ARITY = {LN: [1, 1], EXP: [1, 1], FLOOR: [1, 1], CEIL: [1, 1], ROUND: [1, 1], SQRT: [1, 1], ABS: [1, 1],
    SIGN: [1, 1], MOD: [2, 2], POW: [2, 2], IF: [3, 3], AND: [1, Infinity], OR: [1, Infinity], MIN: [1, Infinity],
    MAX: [1, Infinity], AVERAGE: [1, Infinity], XOR: [1, Infinity], COUNT: [1, Infinity], COUNTIF: [2, Infinity]};

  /* Formula<T>::Compile: the formula's tree ({op, v, kids, name, ids}), or null. */
  function compileFormula(raw) {
    const toks = lex(raw.toLowerCase());
    if (!toks) return null;
    let pos = 0, err = false;
    const peek = () => toks[pos] || {t: "eof", v: ""};
    const advance = () => { if (pos < toks.length) pos++; };
    function expression(minPrec) {
      let left = unary();
      if (!left) return null;
      let last = -1;
      while (last !== pos) {
        last = pos;
        const t = peek();
        if (t.t !== "op" || !OPS[t.v]) break;
        const [op, prec] = OPS[t.v];
        if (prec < minPrec) break;
        advance();
        const right = expression(prec + (op !== "POW" ? 1 : 0));
        if (!right) { err = true; return null; }
        left = {op, kids: [left, right]};
      }
      return left;
    }
    function unary() {
      const v = peek().v;
      if (v === "-" || v === "!") {
        advance();
        const k = unary();
        if (!k) { err = true; return null; }
        return {op: v === "-" ? "NEG" : "NOT", kids: [k]};
      }
      if (v === "+") { advance(); return unary(); }
      return primary();
    }
    function primary() {
      const t = peek();
      if (t.t === "var") {
        if (FUNCS[t.v]) return fn(FUNCS[t.v]);
        const def = VARS[t.v];
        if (!def) { err = true; return null; }
        advance();
        const ids = [];
        for (let k = 0; k < def[0]; k++) {
          if (k > 0) {
            if (peek().t !== ",") { err = true; return null; }
            advance();
          }
          const n = peek();
          if (n.t !== "num" || !/^\d+$/.test(n.v) || +n.v > 2147483647) { err = true; return null; }
          ids.push(+n.v);
          advance();
        }
        return {op: "VAR", name: t.v, ids};
      }
      if (t.t === "num") {
        const v = readFloat(t.v);
        if (v === null) { err = true; return null; }
        advance();
        return {op: "LIT", v};
      }
      if (t.t === "(") {
        advance();
        const n = expression(0);
        if (peek().t !== ")") { err = true; return null; }
        advance();
        return n;
      }
      err = true;
      return null;
    }
    function fn(code) {
      advance();
      if (peek().t !== "(") { err = true; return null; }
      advance();
      const kids = [];
      if (peek().t !== ")") {
        let last = -1;
        while (last !== pos) {
          last = pos;
          const a = expression(0);
          if (!a) { err = true; return null; }
          kids.push(a);
          if (peek().t !== ",") break;
          advance();
        }
      }
      if (peek().t !== ")") { err = true; return null; }
      advance();
      const [lo, hi] = ARITY[code];
      if (kids.length < lo || kids.length > hi) { err = true; return null; }
      return {op: code, kids};
    }
    const root = expression(0);
    if (pos < toks.length) err = true;
    if (err || !root) return null;
    return optimize(root);
  }

  /* Formula<T>::optimize: a node of literals folded; IF / AND / OR with a deciding literal cut short. */
  function optimize(n) {
    if (!n.kids) return n;
    n.kids = n.kids.map(optimize);
    if (n.kids.length && n.kids.every((k) => k.op === "LIT")) {
      const st = {s: 0};
      const v = evalNode(n, null, null, null, st);
      return st.s === 0 ? {op: "LIT", v} : n;
    }
    if (n.op === "IF" && n.kids[0].op === "LIT") return n.kids[0].v !== 0 ? n.kids[1] : n.kids[2];
    if (n.op === "AND") { for (const c of n.kids) if (c.op === "LIT" && c.v === 0) return {op: "LIT", v: 0}; }
    if (n.op === "OR") { for (const c of n.kids) if (c.op === "LIT" && c.v !== 0) return {op: "LIT", v: 1}; }
    return n;
  }

  /* Formula<T>::eval, in float. st.s: 0 OK, ERR a math error (BH then gives 0 everywhere), UNK a value left out. */
  function evalNode(n, it, c, F, st) {
    if (st.s === ERR) return 0;
    const k = n.kids;
    const ev = (x) => evalNode(x, it, c, F, st);
    switch (n.op) {
      case "LIT": return n.v;
      case "VAR": {
        const r = VARS[n.name][1](it, c, n.ids, F);
        if (r === ERR_VALUE) { st.s = ERR; return 0; }
        if (r === undefined || r === null) { st.s = UNK; return 0; }
        return f32(+r);
      }
      case "NEG": return f32(-ev(k[0]));
      case "NOT": return ev(k[0]) !== 0 ? 0 : 1;
      case "ADD": { const a = ev(k[0]); return f32(a + ev(k[1])); }
      case "SUB": { const a = ev(k[0]); return f32(a - ev(k[1])); }
      case "MUL": { const a = ev(k[0]); return f32(a * ev(k[1])); }
      case "DIV": { const a = ev(k[0]); return f32(a / ev(k[1])); }
      case "POW": { const a = ev(k[0]); return f32(Math.pow(a, ev(k[1]))); }
      case "EQ": { const a = ev(k[0]); return a === ev(k[1]) ? 1 : 0; }
      case "NE": { const a = ev(k[0]); return a !== ev(k[1]) ? 1 : 0; }
      case "GT": { const a = ev(k[0]); return a > ev(k[1]) ? 1 : 0; }
      case "LT": { const a = ev(k[0]); return a < ev(k[1]) ? 1 : 0; }
      case "GE": { const a = ev(k[0]); return a >= ev(k[1]) ? 1 : 0; }
      case "LE": { const a = ev(k[0]); return a <= ev(k[1]) ? 1 : 0; }
      case "IF": return ev(k[0]) !== 0 ? ev(k[1]) : ev(k[2]);
      case "AND": for (const x of k) if (ev(x) === 0) return 0; return 1;
      case "OR": for (const x of k) if (ev(x) !== 0) return 1; return 0;
      case "LN": return f32(Math.log(ev(k[0])));
      case "EXP": return f32(Math.exp(ev(k[0])));
      case "FLOOR": return f32(Math.floor(ev(k[0])));
      case "CEIL": return f32(Math.ceil(ev(k[0])));
      case "ROUND": { const v = ev(k[0]); return f32(v < 0 ? -Math.round(-v) : Math.round(v)); }
      case "MIN": { let r = f32(FLT_MAX); for (const x of k) { const v = ev(x); if (v < r) r = v; } return r; }
      case "MAX": { let r = -f32(FLT_MAX); for (const x of k) { const v = ev(x); if (r < v) r = v; } return r; }
      case "MOD": { const a = ev(k[0]); return f32(a % ev(k[1])); }
      case "AVERAGE": { let r = 0; for (const x of k) r = f32(r + ev(x)); return f32(r / k.length); }
      case "SQRT": return f32(Math.sqrt(ev(k[0])));
      case "XOR": { let r = false; for (const x of k) r = r !== (ev(x) !== 0); return r ? 1 : 0; }
      case "COUNT": { let r = 0; for (const x of k) r += ev(x) !== 0 ? 1 : 0; return r; }
      case "COUNTIF": {
        const last = ev(k[k.length - 1]);
        let r = 0;
        for (let i = 0; i < k.length - 1; i++) r += ev(k[i]) === last ? 1 : 0;
        return r;
      }
      case "ABS": return Math.abs(ev(k[0]));
      case "SIGN": { const v = ev(k[0]); return (0 < v ? 1 : 0) - (v < 0 ? 1 : 0); }
    }
    return 0;
  }

  /* execute(): {v}, {err: true} or {unknown: true}. */
  function runFormula(node, it, c, F) {
    const st = {s: 0};
    const v = evalNode(node, it, c, F, st);
    if (st.s === ERR) return {err: true};
    if (st.s === UNK) return {unknown: true};
    return {v};
  }

  /* BH's number: %.2f (exact ties to even, as the CRT's printf), then ".00" or one trailing 0 dropped. */
  function formatNumber(v) {
    if (!isFinite(v) || Math.abs(v) > 2147483648) return "f_err";
    const neg = v < 0 || Object.is(v, -0);
    const s = Math.abs(v) * 100;  // exact: a float times 100 fits a double
    let n = Math.floor(s);
    const d = s - n;
    if (d > 0.5 || (d === 0.5 && n % 2 === 1)) n += 1;
    let txt = (neg ? "-" : "") + Math.floor(n / 100) + "." + String(n % 100).padStart(2, "0");
    if (txt.endsWith("00")) txt = txt.slice(0, -3);
    else if (txt.endsWith("0")) txt = txt.slice(0, -1);
    return txt;
  }

  /* ================================================================ the item's values (BH's way) */

  const QUALITY_INDEX = {INF: 1, NORM: 2, SUP: 3, MAG: 4, SET: 5, RARE: 6, UNI: 7, CRAFT: 8};
  const NMAG = {INF: 1, NORM: 1, SUP: 1};
  const SPECIAL = new Set([16, 17, 18, 21, 22, 23, 24, 159, 160]);  // read from the item + runeword + sockets list
  const CLASS_ID = {AMAZON: 0, SORCERESS: 1, NECROMANCER: 2, PALADIN: 3, BARBARIAN: 4, DRUID: 5, ASSASSIN: 6};
  const PLACES = ["EQUIPPED", "MERC", "INVENTORY", "CUBE", "STASH", "GROUND", "COMPENDIUM", "PREVIEW", "GUILDVAULT",
                  "TROPHYCASE"];
  const statKey = (sid, p) => p ? sid + "," + p : String(sid);

  /* D2COMMON_GetUnitStat(item, sid, p): undefined when the item's stats are left out. */
  function unitStat(it, sid, p) {
    if (!it.stats) return undefined;
    const v = it.stats[statKey(sid, p)];
    return v === undefined ? 0 : v;
  }
  /* GetStatFromList: the item's own affixes, its runeword and its socket fillers (layer 0). */
  function listStat(it, sid) {
    if (it.list) { const v = it.list[sid]; return v === undefined ? 0 : v; }
    return unitStat(it, sid, 0);
  }
  /* The item's own stat list (0x40): its affixes, not the runeword nor the sockets. */
  function ownStat(it, sid, p) {
    if (it.own) { const v = it.own[statKey(sid, p)]; return v === undefined ? 0 : v; }
    return unitStat(it, sid, p);
  }
  function ownEntries(it) {
    const o = it.own || it.stats;
    return o ? Object.keys(o).map((k) => { const [s, p] = k.split(","); return [+s, +(p || 0), o[k]]; }) : undefined;
  }
  /* GetAdjustedUnitStat: life and mana as shown, the special stats from the list. */
  function adjusted(it, sid, p) {
    if (sid === 7 || sid === 9) { const v = unitStat(it, sid, p); return v === undefined ? undefined : Math.trunc(v / 256); }
    if (SPECIAL.has(sid)) return listStat(it, sid);
    return unitStat(it, sid, p);
  }
  function inGroup(it, g) { return it.base ? it.base.groups.indexOf(g) >= 0 : undefined; }

  function affixLevel(ilvl, qlvl, mlvl) {
    ilvl &= 255; qlvl &= 255;
    if (ilvl > 99) ilvl = 99;
    if (qlvl > ilvl) ilvl = qlvl;
    if (mlvl > 0) return ilvl + mlvl > 99 ? 99 : ilvl + mlvl;
    return ilvl < 99 - Math.floor(qlvl / 2) ? ilvl - Math.floor(qlvl / 2) : ilvl * 2 - 99;
  }
  function alvl(it) {
    return it.base && it.ilvl !== undefined ? affixLevel(it.ilvl, it.base.qlvl, it.base.mlvl) : undefined;
  }
  function craftAlvl(it, c) {
    if (!it.base || it.ilvl === undefined || c.clvl === undefined) return undefined;
    return affixLevel(Math.trunc(0.5 * c.clvl) + Math.trunc(0.5 * it.ilvl), it.base.qlvl, it.base.mlvl);
  }
  function rerollAlvl(it, c) {
    if (!it.base) return undefined;
    if (it.base.map) return 0;
    const cor = unitStat(it, 360, 0);
    if (cor === undefined || it.quality === undefined) return undefined;
    if (cor > 0) return 0;
    let r;
    if (it.quality === "RARE") {
      if (it.ilvl === undefined || c.clvl === undefined) return undefined;
      r = (Math.trunc(0.4 * it.ilvl) + Math.trunc(0.4 * c.clvl)) & 255;
    } else if (it.quality === "MAG") {
      if (it.ilvl === undefined) return undefined;
      r = it.ilvl & 255;
    } else return 0;
    return affixLevel(r, it.base.qlvl, it.base.mlvl);
  }
  function maxSockets(it) {
    const b = it.base;
    if (!b || it.ilvl === undefined) return undefined;
    if (!b.maxsock) return 0;
    return it.ilvl <= 25 ? b.maxsock[0] : it.ilvl <= 40 ? b.maxsock[1] : b.maxsock[2];
  }
  function minMax(it, max) {
    const a = (max ? [22, 24, 160] : [21, 23, 159]).map((s) => listStat(it, s));
    return a.some((x) => x === undefined) ? undefined : Math.max(a[0], a[1], a[2]);
  }
  function minOfAll(it, ids) {  // ALLATTRIB / MAXRES / %RES% / the formula's res: the lowest when all four are there
    const a = ids.map((s) => unitStat(it, s, 0));
    if (a.some((x) => x === undefined)) return undefined;
    return a.every((x) => x) ? Math.min(...a) : 0;
  }
  function eased(it, req) {
    const ease = unitStat(it, 91, 0);
    if (ease === undefined || it.eth === undefined) return undefined;
    let delta = Math.trunc(req * ease / 100);
    if (it.eth) delta -= 10;
    return Math.max(0, req + delta);
  }
  function reqStat(it, which) {  // ReqStatCondition::GetValue
    const b = it.base;
    if (!b) return undefined;
    if (which === "LEVEL") return it.reqlvl !== undefined ? it.reqlvl : it.lvlreq;
    return eased(it, which === "STR" ? b.reqstr || 0 : b.reqdex || 0);
  }
  function upStat(it, which) {  // UpStatCondition::GetValue: the base its cube upgrade makes
    const b = it.base;
    if (!b) return undefined;
    if (!b.up) return 0;
    if (which === "LEVEL") {
      const cur = it.reqlvl !== undefined ? it.reqlvl : it.lvlreq;
      return cur === undefined ? undefined : Math.max(b.up.lvlreq || 0, cur);
    }
    return eased(it, which === "STR" ? b.up.reqstr || 0 : b.up.reqdex || 0);
  }
  function baseDamage(it, kind) {  // BaseWeaponDamageCondition::GetValue
    const b = it.base;
    if (!b) return undefined;
    const shield = b.groups.indexOf("SHIELD") >= 0, boots = b.groups.indexOf("BOOTS") >= 0;
    const withEth = (d) => it.eth === undefined ? undefined : it.eth ? Math.trunc((d + Math.trunc(d / 2)) * 5 / 6) : d;
    switch (kind) {
      case "MINSMITE": return shield ? b.mindam || 0 : 0;
      case "MAXSMITE": return shield ? b.maxdam || 0 : 0;
      case "MINKICK": return boots ? b.mindam || 0 : 0;
      case "MAXKICK": return boots ? b.maxdam || 0 : 0;
      case "MINONEH": return shield || boots ? 0 : withEth(b.mindam || 0);
      case "MAXONEH": return shield || boots ? 0 : withEth(b.maxdam || 0);
      case "MINTWOH": return withEth(b.min2 || 0);
      case "MAXTWOH": return withEth(b.max2 || 0);
      case "MINTHROW": return withEth(b.minmis || 0);
      case "MAXTHROW": return withEth(b.maxmis || 0);
    }
    return 0;
  }
  function charged(it, skill) {  // ChargedCondition: the highest level of the skill's charges (the affix list)
    const e = ownEntries(it);
    if (!e) return undefined;
    let best = 0;
    for (const [s, p] of e) if (s === 204 && (p >> 6) === skill) best = Math.max(best, p & 63);
    return best;
  }
  function fools(it) {  // both per-level stats in the affix list
    const e = ownEntries(it);
    if (!e) return undefined;
    let v = 0;
    for (const [s, p, x] of e) {
      if (s === 218 && p === 0 && x) v += 1;
      if (s === 224 && p === 0 && x) v += 2;
    }
    return v === 3;
  }
  function edValue(it) {  // ED: the affix list's +% defense (armor) or +% damage
    const a = inGroup(it, "ARMOR");
    return a === undefined ? undefined : ownStat(it, a ? 16 : 17, 0);
  }
  function rune(it) { return it.base ? (it.base.rune || null) : undefined; }
  function gem(it, i) { return it.base ? (it.base.gem ? it.base.gem[i] : null) : undefined; }
  function place(it, word) { return it.place === undefined ? undefined : it.place === word; }
  function discovery(it, word) {
    if (!it.disc) return undefined;
    const v = it.disc[word];
    return v === undefined ? undefined : !!v;
  }
  function charStat(c, sid) {
    if (sid === 12) return c.clvl;
    if (!c.charstats) return undefined;
    const v = c.charstats[sid];
    return v === undefined ? 0 : v;
  }

  /* Formula variables (formulaVarDefs): name -> [parameters, resolver]. A resolver gives a number, a boolean, undefined
     (left out) or ERR_VALUE (BH's MATH_ERROR). */
  const bool = (x) => x === undefined ? undefined : (x ? 1 : 0);
  const G = (g) => [0, (it) => bool(inGroup(it, g))];
  const A = (sid) => [0, (it) => adjusted(it, sid, 0)];
  const Q = (word) => [0, (it) => it.quality === undefined ? undefined : (it.quality === word ? 1 : 0)];
  const C = (n) => [0, (it, c) => c.cls === undefined ? undefined : (c.cls === n ? 1 : 0)];
  const P = (word) => [0, (it) => bool(place(it, word))];
  const CL_GROUPS = [null, "DRU", "BAR", "DIN", "NEC", "SIN", "SOR", "ZON"];
  const EQ_GROUPS = [null, "HELM", "CHEST", "SHIELD", "GLOVES", "BOOTS", "BELT", "CIRC"];
  const WP_GROUPS = [null, "AXE", "MACE", "SWORD", "DAGGER", "THROWING", "JAV", "SPEAR", "POLEARM", "BOW", "XBOW",
                     "STAFF", "WAND", "SCEPTER"];
  const pick = (list) => [1, (it, c, ids) => list[ids[0]] ? bool(inGroup(it, list[ids[0]])) : ERR_VALUE];
  const skill = (sid) => [1, (it, c, ids, F) => ids[0] > F.skillMax ? ERR_VALUE : adjusted(it, sid, ids[0])];
  const opt = (f) => (it) => { const v = f(it); return v === undefined ? undefined : v || 0; };
  const VARS = dict({
    stat: [1, (it, c, ids) => adjusted(it, ids[0], 0)],
    multi: [2, (it, c, ids) => adjusted(it, ids[0], ids[1])],
    charstat: [1, (it, c, ids) => charStat(c, ids[0])],
    onehand: G("1H"), twohand: G("2H"),
    allsk: A(127), alvl: [0, (it) => alvl(it)], amazon: C(0), ar: A(19), armor: G("ARMOR"), arper: A(119),
    assassin: C(6),
    automod: [0, (it) => {
      if (it.quality === undefined || it.id === undefined) return undefined;
      if ((it.quality === "MAG" || it.quality === "RARE") && !it.id) return 0;
      return it.automod;
    }],
    axe: G("AXE"), bar: G("BAR"), barbarian: C(4), belt: G("BELT"), boots: G("BOOTS"), bow: G("BOW"),
    buyprice: [0, (it) => it.buy], charm: G("CHARM"), chest: G("CHEST"),
    chsk: [1, (it, c, ids, F) => ids[0] > F.skillMax ? ERR_VALUE : charged(it, ids[0])],
    circ: G("CIRC"), cl: pick(CL_GROUPS), class: G("CLASS"),
    clsk: [1, (it, c, ids) => ids[0] >= 7 ? ERR_VALUE : adjusted(it, 83, ids[0])],
    club: G("CLUB"), clvl: [0, (it, c) => c.clvl], craft: Q("CRAFT"), craftalvl: [0, (it, c) => craftAlvl(it, c)],
    compendium: P("COMPENDIUM"), cres: A(43), cube: P("CUBE"), dagger: G("DAGGER"), def: A(31), dex: A(2),
    diff: [0, (it, c) => c.diff], din: G("DIN"), dru: G("DRU"), druid: C(5), dtm: A(114), ed: [0, edValue],
    edam: A(17), edef: A(16), elt: G("ELT"), eq: pick(EQ_GROUPS), equipped: P("EQUIPPED"),
    eth: [0, (it) => bool(it.eth)], exc: G("EXC"), false: [0, () => 0], fbr: A(102), fcr: A(105), fhr: A(99),
    filtlvl: [0, (it, c) => c.filtlvl], fools: [0, (it) => bool(fools(it))], fres: A(39), frw: A(96),
    gem: [0, opt((it) => gem(it, 0))], gemlevel: [0, opt((it) => gem(it, 0))],
    gemmed: [0, (it) => it.socketed === undefined ? undefined : (it.socketed > 0 ? 1 : 0)],
    gemtype: [0, opt((it) => gem(it, 1))], gfind: A(79), gloves: G("GLOVES"), guildvault: P("GUILDVAULT"),
    gold: [0, (it) => it.code === undefined ? undefined : (it.code === "gld" ? unitStat(it, 14, 0) : 0)],
    ground: P("GROUND"), hammer: G("HAMMER"), helm: G("HELM"), ias: A(93), id: [0, (it) => bool(it.id)],
    ilvl: [0, (it) => it.ilvl], inf: Q("INF"), inventory: P("INVENTORY"), jav: G("JAV"), jewelry: G("JEWELRY"),
    life: A(7), lres: A(41), lvlreq: [0, (it) => it.lvlreq], mace: G("MACE"), maek: A(138), mag: Q("MAG"), mana: A(9),
    mapid: [0, (it, c) => c.mapid === undefined ? undefined : c.mapid || 0],
    maptier: [0, (it) => it.base ? it.base.maptier : undefined], maxdmg: [0, (it) => minMax(it, true)],
    maxdur: [0, (it) => ownStat(it, 75, 0)], merc: P("MERC"), mfind: A(80), mindmg: [0, (it) => minMax(it, false)],
    misc: G("MISC"), nec: G("NEC"), necromancer: C(2),
    nmag: [0, (it) => it.quality === undefined ? undefined : (NMAG[it.quality] ? 1 : 0)],
    norm: G("NORM"), os: skill(97), paladin: C(3), polearm: G("POLEARM"), preview: P("PREVIEW"), pres: A(45),
    price: [0, (it) => it.sell], qlvl: [0, (it) => it.base ? it.base.qlvl : undefined], qty: A(70),
    quiver: G("QUIVER"), rare: Q("RARE"), repair: A(252), replife: A(74), repquant: A(253),
    rerollalvl: [0, (it, c) => rerollAlvl(it, c)], res: [0, (it) => minOfAll(it, [39, 41, 43, 45])],
    rune: [0, opt(rune)], rw: [0, (it) => bool(it.rw)], scepter: G("SCEPTER"), sellprice: [0, (it) => it.sell],
    set: Q("SET"), shield: G("SHIELD"), shop: [0, (it) => bool(place(it, "SHOP"))], sin: G("SIN"), sk: skill(107),
    sock: A(194), sockets: A(194), sor: G("SOR"), sorceress: C(1), spear: G("SPEAR"), staff: G("STAFF"),
    stash: P("STASH"), str: A(0), sup: Q("SUP"), sword: G("SWORD"), tabsk: skill(188), throwing: G("THROWING"),
    tmace: G("TMACE"), trophycase: P("TROPHYCASE"), true: [0, () => 1], uni: Q("UNI"), wand: G("WAND"),
    weapon: G("WEAPON"), wp: pick(WP_GROUPS), xbow: G("XBOW"), zon: G("ZON"),
    width: [0, (it) => it.base ? it.base.w : undefined], height: [0, (it) => it.base ? it.base.h : undefined],
    area: [0, (it) => it.base ? it.base.w * it.base.h : undefined],
    maxsockets: [0, maxSockets], uplvl: [0, (it) => upStat(it, "LEVEL")], upstr: [0, (it) => upStat(it, "STR")],
    updex: [0, (it) => upStat(it, "DEX")], maxres: [0, (it) => minOfAll(it, [40, 44, 42, 46])],
    plusdef: [0, (it) => listStat(it, 31)], allattrib: [0, (it) => minOfAll(it, [0, 2, 3, 1])],
    baseblock: [0, (it) => it.base ? it.base.block || 0 : undefined],
    baseminoneh: [0, (it) => baseDamage(it, "MINONEH")], basemintwoh: [0, (it) => baseDamage(it, "MINTWOH")],
    baseminsmite: [0, (it) => baseDamage(it, "MINSMITE")], baseminkick: [0, (it) => baseDamage(it, "MINKICK")],
    baseminthrow: [0, (it) => baseDamage(it, "MINTHROW")], basemaxoneh: [0, (it) => baseDamage(it, "MAXONEH")],
    basemaxtwoh: [0, (it) => baseDamage(it, "MAXTWOH")], basemaxsmite: [0, (it) => baseDamage(it, "MAXSMITE")],
    basemaxkick: [0, (it) => baseDamage(it, "MAXKICK")], basemaxthrow: [0, (it) => baseDamage(it, "MAXTHROW")],
    reqlvl: [0, (it) => reqStat(it, "LEVEL")], reqstr: [0, (it) => reqStat(it, "STR")],
    reqdex: [0, (it) => reqStat(it, "DEX")],
  });

  /* ================================================================ conditions */

  // condition_map: the words BH knows, each to its condition (the item group words are their own)
  const WORDS = dict();
  for (const w of ["AND", "OR", "TRUE", "FALSE", "ETH", "SET", "MAG", "RARE", "UNI", "CRAFTALVL", "REROLLALVL", "PREFIX",
    "SUFFIX", "AUTOMOD", "MAPID", "MAPTIER", "CRAFT", "RW", "NMAG", "SUP", "INF", "NORM", "EXC", "ELT", "CLASS", "ID",
    "ILVL", "QLVL", "ALVL", "CLVL", "FILTLVL", "DIFF", "RUNE", "GOLD", "GEMMED", "GEMTYPE", "GEM", "ED", "EDEF", "EDAM",
    "DEF", "MAXDUR", "RES", "FRES", "CRES", "LRES", "PRES", "IAS", "FCR", "FHR", "FBR", "LIFE", "MANA", "QTY", "GOODSK",
    "GOODTBSK", "FOOLS", "LVLREQ", "ARPER", "MFIND", "GFIND", "STR", "DEX", "FRW", "MINDMG", "MAXDMG", "AR", "DTM",
    "MAEK", "REPLIFE", "REPQUANT", "REPAIR", "ARMOR", "BELT", "CHEST", "HELM", "SHIELD", "GLOVES", "BOOTS", "CIRC",
    "DRU", "BAR", "DIN", "NEC", "SIN", "SOR", "ZON", "MISC", "JEWELRY", "CHARM", "QUIVER", "SHOP", "EQUIPPED", "MERC",
    "CUBE", "INVENTORY", "STASH", "GROUND", "COMPENDIUM", "PREVIEW", "GUILDVAULT", "TROPHYCASE", "1H", "2H", "AXE",
    "MACE", "CLUB", "TMACE", "HAMMER", "SWORD", "DAGGER", "THROWING", "JAV", "SPEAR", "POLEARM", "BOW", "XBOW",
    "STAFF", "WAND", "SCEPTER", "WEAPON", "ALLSK", "BUYPRICE", "PRICE", "BASEMINONEH", "BASEMINTWOH", "BASEMINTHROW",
    "BASEMINKICK", "BASEMINSMITE", "BASEMAXONEH", "BASEMAXTWOH", "BASEMAXTHROW", "BASEMAXKICK", "BASEMAXSMITE",
    "BASEBLOCK", "ALLATTRIB", "MAXRES", "PLUSDEF", "MAXSOCKETS", "WIDTH", "HEIGHT", "AREA", "ANYDISCOVERED",
    "ALLDISCOVERED", "ANYOWNED", "ALLOWNED"]) WORDS[w] = w;
  Object.assign(WORDS, {SOCKETS: "SOCK", SOCK: "SOCK", GEMLEVEL: "GEM", SELLPRICE: "PRICE",
    AMAZON: "CLS", SORCERESS: "CLS", NECROMANCER: "CLS", PALADIN: "CLS", BARBARIAN: "CLS", DRUID: "CLS", ASSASSIN: "CLS",
    REQSTR: "REQSTAT", REQDEX: "REQSTAT", REQLVL: "REQSTAT", UPSTR: "UPSTAT", UPDEX: "UPSTAT", UPLVL: "UPSTAT",
    EQ1: "HELM", EQ2: "CHEST", EQ3: "SHIELD", EQ4: "GLOVES", EQ5: "BOOTS", EQ6: "BELT", EQ7: "CIRC",
    CL1: "DRU", CL2: "BAR", CL3: "DIN", CL4: "NEC", CL5: "SIN", CL6: "SOR", CL7: "ZON",
    WP1: "AXE", WP2: "MACE", WP3: "SWORD", WP4: "DAGGER", WP5: "THROWING", WP6: "JAV", WP7: "SPEAR", WP8: "POLEARM",
    WP9: "BOW", WP10: "XBOW", WP11: "STAFF", WP12: "WAND", WP13: "SCEPTER"});
  const GROUP_WORDS = new Set(["NORM", "EXC", "ELT", "CLASS", "ARMOR", "BELT", "CHEST", "HELM", "SHIELD", "GLOVES",
    "BOOTS", "CIRC", "DRU", "BAR", "DIN", "NEC", "SIN", "SOR", "ZON", "MISC", "JEWELRY", "CHARM", "QUIVER", "1H", "2H",
    "AXE", "MACE", "CLUB", "TMACE", "HAMMER", "SWORD", "DAGGER", "THROWING", "JAV", "SPEAR", "POLEARM", "BOW", "XBOW",
    "STAFF", "WAND", "SCEPTER", "WEAPON"]);
  // ItemStatCondition words: the stat each reads
  const STAT_WORDS = dict({SOCK: 194, EDEF: 16, EDAM: 17, DEF: 31, FRES: 39, CRES: 43, LRES: 41, PRES: 45, IAS: 93,
    FCR: 105, FHR: 99, FBR: 102, LIFE: 7, MANA: 9, QTY: 70, ARPER: 119, MFIND: 80, GFIND: 79, STR: 0, DEX: 2, FRW: 96,
    AR: 19, DTM: 114, MAEK: 138, REPLIFE: 74, REPQUANT: 253, REPAIR: 252, ALLSK: 127});

  /* IntegerCompare / FloatCompare: 1 or 0, MAYBE for a value left out; null (BH: false for this kind of item) is 0. */
  function cmp(v, op, a, b) {
    if (v === undefined) return MAYBE;
    if (v === null || v === ERR_VALUE) return 0;
    switch (op) {
      case "=": return v === a ? 1 : 0;
      case ">": return v > a ? 1 : 0;
      case "<": return v < a ? 1 : 0;
      case "~": return a <= v && v <= b ? 1 : 0;
    }
    return 0;
  }
  const truth = (x) => x === undefined ? MAYBE : (x ? 1 : 0);

  /* ItemStatCondition: life and mana against the number x 256, the special stats from the list. */
  function itemStat(it, sid, p, op, a, b) {
    if (sid === 7 || sid === 9) return cmp(unitStat(it, sid, p), op, a * 256, b * 256);
    if (SPECIAL.has(sid)) return cmp(listStat(it, sid), op, a, b);
    return cmp(unitStat(it, sid, p), op, a, b);
  }

  /* AddCondition's parts (its names are case sensitive): [{stat, param, minmax} | {formula}]. */
  const ADD_STATS = dict({LIFE: [7, 0], MANA: [9, 0], STR: [0, 0], DEX: [2, 0], CRES: [43, 0], FRES: [39, 0],
    LRES: [41, 0], PRES: [45, 0], MINDMG: [21, 0], MAXDMG: [22, 0], EDEF: [16, 0], EDAM: [17, 0], FCR: [105, 0],
    AR: [19, 0], REPLIFE: [74, 0], STAT: [-1, 1], MULTI: [-1, 2]});
  function addParts(key, F) {
    const parts = [];
    let pieces = key.split("+");
    if (pieces.length && pieces[pieces.length - 1] === "") pieces = pieces.slice(0, -1);  // getline: no empty last
    for (const code of pieces) {
      const m = /([A-Z_]+)(?:(\d{1,9})(?:,(\d{1,9}))?)?/.exec(code);
      if (!m) continue;
      const s = ADD_STATS[m[1]];
      if (!s) {
        if (F.formulas[m[1]]) parts.push({formula: F.formulas[m[1]]});
        continue;
      }
      if (s[1] !== (m[2] ? 1 : 0) + (m[3] ? 1 : 0)) continue;
      const p1 = m[2] ? +m[2] : s[0], p2 = m[3] ? +m[3] : 0;
      parts.push(m[1] === "MAXDMG" || m[1] === "MINDMG" ? {stat: p1, minmax: true} : {stat: p1, param: p2});
    }
    return parts;
  }
  function addValue(it, c, F, parts) {
    let v = 0, fv = 0, unknown = false, hasF = false;
    for (const p of parts) {
      if (p.formula) {
        hasF = true;
        const r = runFormula(p.formula, it, c, F);
        if (r.unknown) unknown = true;
        else if (!r.err) fv = f32(fv + r.v);
        continue;
      }
      let x;
      if (p.stat === 7 || p.stat === 9) { x = unitStat(it, p.stat, p.param); if (x !== undefined) x = Math.trunc(x / 256); }
      else if (p.minmax && (p.stat === 21 || p.stat === 22)) x = minMax(it, p.stat === 22);
      else if (SPECIAL.has(p.stat)) x = listStat(it, p.stat);
      else x = unitStat(it, p.stat, p.minmax ? 0x7FFFFFFF : p.param);
      if (x === undefined) unknown = true; else v += x;
    }
    if (unknown) return undefined;
    return hasF ? f32(v + fv) : v;
  }

  /* One operand of a condition word: (it, c, F) -> 1 / 0 / MAYBE. */
  function operand(kind, key, op, a, b) {
    switch (kind) {
      case "TRUE": return () => 1;
      case "FALSE": return () => 0;
      case "ETH": return (it) => truth(it.eth);
      case "RW": return (it) => truth(it.rw);
      case "ID": return (it) => truth(it.id);
      case "SET": case "MAG": case "RARE": case "UNI": case "CRAFT": case "SUP": case "INF":
        return (it) => it.quality === undefined ? MAYBE : (it.quality === kind ? 1 : 0);
      case "NMAG": return (it) => it.quality === undefined ? MAYBE : (NMAG[it.quality] ? 1 : 0);
      case "CLS": { const n = CLASS_ID[key]; return (it, c) => c.cls === undefined ? MAYBE : (c.cls === n ? 1 : 0); }
      case "CRAFTALVL": return (it, c) => cmp(craftAlvl(it, c), op, a, b);
      case "REROLLALVL": return (it, c) => cmp(rerollAlvl(it, c), op, a, b);
      case "PREFIX": case "SUFFIX": {
        const field = kind === "PREFIX" ? "prefixes" : "suffixes";
        return (it) => {
          if (it.quality === undefined || it.id === undefined) return MAYBE;
          if (it.quality === "RARE" && !it.id) return 0;
          if (op !== "=" && op !== "~") return 0;
          const list = it[field];
          if (list === undefined) return MAYBE;
          return list.some((x) => x > 0 && cmp(x, op, a, b) === 1) ? 1 : 0;
        };
      }
      case "AUTOMOD": return (it) => {
        if (it.quality === undefined || it.id === undefined) return MAYBE;
        if ((it.quality === "MAG" || it.quality === "RARE") && !it.id) return 0;
        return cmp(it.automod, op, a, b);
      };
      case "MAPID": return (it, c) => c.mapid === undefined ? MAYBE : (c.mapid > 0 ? cmp(c.mapid, op, a, b) : 0);
      case "MAPTIER": return (it) => cmp(it.base ? it.base.maptier : undefined, op, a, b);
      case "ILVL": return (it) => cmp(it.ilvl, op, a, b);
      case "QLVL": return (it) => cmp(it.base ? it.base.qlvl : undefined, op, a, b);
      case "ALVL": return (it) => cmp(alvl(it), op, a, b);
      case "CLVL": return (it, c) => cmp(c.clvl, op, a, b);
      case "FILTLVL": return (it, c) => cmp(c.filtlvl, op, a, b);
      case "DIFF": return (it, c) => cmp(c.diff, op, a, b);
      case "RUNE": return (it) => cmp(rune(it), op, a, b);
      case "GOLD": return (it) => cmp(it.code === undefined ? undefined : it.code === "gld" ? unitStat(it, 14, 0) : null,
                                      op, a, b);
      case "GEMMED": return (it) => it.socketed === undefined ? MAYBE : (it.socketed > 0 ? 1 : 0);
      case "GEMTYPE": return (it) => cmp(gem(it, 1), op, a, b);
      case "GEM": return (it) => cmp(gem(it, 0), op, a, b);
      case "ED": return (it) => cmp(edValue(it), op, a, b);
      case "MAXDUR": return (it) => cmp(ownStat(it, 75, 0), op, a, b);
      case "RES": return (it) => {
        let r = 1;
        for (const s of [39, 41, 43, 45]) {
          const x = cmp(unitStat(it, s, 0), op, a, b);
          if (x === 0) return 0;
          if (x === MAYBE) r = MAYBE;
        }
        return r;
      };
      case "GOODSK": case "GOODTBSK": return () => cmp(0, op, a, 0);  // the player's BH skill lists: none
      case "FOOLS": return (it) => truth(fools(it));
      case "LVLREQ": return (it) => cmp(it.lvlreq, op, a, b);
      case "MINDMG": return (it) => cmp(minMax(it, false), op, a, b);
      case "MAXDMG": return (it) => cmp(minMax(it, true), op, a, b);
      case "SHOP": return (it) => truth(place(it, "SHOP"));
      case "BUYPRICE": return (it) => cmp(it.buy, op, a, b);
      case "PRICE": return (it) => cmp(it.sell, op, a, b);
      case "WIDTH": return (it) => cmp(it.base ? it.base.w : undefined, op, a, b);
      case "HEIGHT": return (it) => cmp(it.base ? it.base.h : undefined, op, a, b);
      case "AREA": return (it) => cmp(it.base ? it.base.w * it.base.h : undefined, op, a, b);
      case "REQSTAT": {
        const w = key === "REQSTR" ? "STR" : key === "REQDEX" ? "DEX" : "LEVEL";
        return (it) => cmp(reqStat(it, w), op, a, b);
      }
      case "UPSTAT": {
        const w = key === "UPSTR" ? "STR" : key === "UPDEX" ? "DEX" : "LEVEL";
        return (it) => cmp(upStat(it, w), op, a, b);
      }
      case "BASEBLOCK": return (it) => cmp(it.base ? it.base.block || 0 : undefined, op, a, b);
      case "ALLATTRIB": return (it) => cmp(minOfAll(it, [0, 2, 1, 3]), op, a, b);
      case "MAXRES": return (it) => cmp(minOfAll(it, [40, 44, 42, 46]), op, a, b);
      case "PLUSDEF": return (it) => cmp(listStat(it, 31), op, a, b);
      case "MAXSOCKETS": return (it) => cmp(maxSockets(it), op, a, b);
      case "ANYDISCOVERED": case "ALLDISCOVERED": case "ANYOWNED": case "ALLOWNED":
        return (it) => truth(discovery(it, kind));
    }
    if (kind.startsWith("BASEM")) { const w = kind.slice(4); return (it) => cmp(baseDamage(it, w), op, a, b); }
    if (PLACES.indexOf(kind) >= 0) return (it) => truth(place(it, kind));
    if (GROUP_WORDS.has(kind)) return (it) => truth(inGroup(it, kind));
    if (STAT_WORDS[kind] !== undefined) { const s = STAT_WORDS[kind]; return (it) => itemStat(it, s, 0, op, a, b); }
    return null;
  }

  /* int(wstringstream >> value): the number at the start (after white space), or null. */
  function readInt(s) {
    const m = /^[ \t\n\r\v\f]*([+-]?\d+)/.exec(s);
    if (!m) return null;
    const v = Number(m[1]);
    return v > 2147483647 || v < -2147483648 ? null : v;
  }

  const SKILL_PREFIXES = [["SK", 107], ["OS", 97], ["CHSK", 204], ["CLSK", 83], ["TABSK", 188], ["STAT", 0],
                          ["CHARSTAT", -1]];
  const SYM = {"!": "not", "(": "(", ")": ")"};

  /* Condition::BuildConditions for one token, onto out (with the implicit ANDs; st.last: the last kind added). */
  function buildConditions(token, out, st, F, rec) {
    const nonOperand = (k) => {
      if ((k === "not" || k === "(") && (st.last === "v" || st.last === ")")) out.push({k: "and"});
      out.push({k});
      st.last = k === "and" || k === "or" ? "op" : k;
    };
    let i = 0;
    for (; i < token.length && SYM[token[i]]; i++) nonOperand(SYM[token[i]]);
    token = token.slice(i);
    const end = [];
    let j = token.length - 1;
    for (; j >= 0 && SYM[token[j]]; j--) end.unshift(SYM[token[j]]);
    token = token.slice(0, j + 1);
    const d = token.search(/[<=>~]/);
    let key = token, op = "", a = 0, b = 0;
    if (d >= 0) {
      key = token.slice(0, d).trim();
      op = token[d];
      const vs = token.slice(d + 1).trim();
      if (vs.length) {
        const r = op === "~" ? vs.indexOf("-") : -1;
        if (r >= 0) {
          const x = readInt(vs.slice(0, r)), y = readInt(vs.slice(r + 1));
          if (x === null || y === null) {  // BH returns: the token and its trailing operators are dropped
            if (rec) rec.push({token, why: "its range doesn't read as two numbers"});
            return;
          }
          a = x; b = y;
        } else {
          const x = readInt(vs);
          if (x === null) {
            if (rec) rec.push({token, why: "its number doesn't read"});
            return;
          }
          a = x;
        }
      }
    }
    let f = null, only = null;  // only: the item codes or qualities this operand needs (the rule index)
    const kind = WORDS[key];
    if (kind === "AND") nonOperand("and");
    else if (kind === "OR") nonOperand("or");
    else if (kind) {
      f = operand(kind, key, op, a, b);
      if (QUALITY_INDEX[kind] && kind !== "NORM") only = {quals: [kind]};
      else if (kind === "NMAG") only = {quals: ["INF", "NORM", "SUP"]};
    } else if (key.length >= 3 && !/[A-Z]/.test(key.slice(0, 3)) && !/\p{Lu}/u.test(key.slice(0, 3))) {
      const code = key.slice(0, 4);
      f = (it) => it.code === undefined ? MAYBE : (it.code === code ? 1 : 0);
      only = {codes: [code]};
    } else if (key.indexOf("+") >= 0) {
      const parts = addParts(key, F);
      f = (it, c) => {
        const v = addValue(it, c, F, parts);
        return v === undefined ? MAYBE : cmp(v, op, a, 0);
      };
    } else {
      let done = false;
      for (const [pre, sid] of SKILL_PREFIXES) {
        if (!key.startsWith(pre)) continue;
        done = true;
        const n = readInt(key.slice(pre.length));
        if (n === null || n < 0) break;
        if (pre === "CHARSTAT") { if (n <= F.statMax) f = (it, c) => cmp(charStat(c, n), op, a, b); }
        else if (pre === "STAT") { if (n <= F.statMax) f = (it) => itemStat(it, n, 0, op, a, b); }
        else if (pre === "CLSK") { if (n < 7) f = (it) => itemStat(it, sid, n, op, a, b); }
        else if (pre === "TABSK") { if (n <= 50) f = (it) => itemStat(it, sid, n, op, a, b); }
        else if (pre === "CHSK") { if (n <= F.skillMax) f = (it) => cmp(charged(it, n), op, a, b); }
        else if (n <= F.skillMax) f = (it) => itemStat(it, sid, n, op, a, b);
        break;
      }
      if (!done && key.startsWith("MULTI")) {
        done = true;
        const m = /(\d{1,10}),(\d{1,10})/.exec(key);
        if (m && +m[1] <= 2147483647 && +m[2] <= 2147483647) {
          const s1 = +m[1], s2 = +m[2];
          f = (it) => itemStat(it, s1, s2, op, a, b);
        }
      }
      if (!done && F.formulas[key]) {
        const node = F.formulas[key];
        f = (it, c) => {
          const r = runFormula(node, it, c, F);
          if (r.unknown) return MAYBE;
          if (r.err) return 0;
          return op ? cmp(r.v, op, a, b) : (r.v !== 0 ? 1 : 0);
        };
      }
    }
    if (!f && rec && kind !== "AND" && kind !== "OR" && key) {
      rec.push({token, why: WORDS[key] ? "a word that needs a comparison" : /^(SK|OS|CHSK|CLSK|TABSK|STAT|CHARSTAT)/.test(key) ?
        "its number is out of range or missing" : "BH doesn't know this word"});
    }
    if (f) {
      if (st.last === "v" || st.last === ")") out.push({k: "and"});
      out.push({k: "v", f, word: token, only});
      st.last = "v";
    }
    for (const k of end) nonOperand(k);
  }

  const ALWAYS = {k: "always"};

  /* Condition::ProcessConditions (shunting-yard) and Rule::Convert: the tree, ALWAYS when no condition is left (an
     empty condition, or only words BH doesn't know), or null (never matches). */
  function tree(conds) {
    const rpn = [], stack = [];
    let cut = false;
    for (const c of conds) {
      if (c.k === "v") rpn.push(c);
      else if (c.k === "and" || c.k === "or" || c.k === "not") {
        if (c.k !== "not") {
          while (stack.length) {
            const t = stack[stack.length - 1].k;
            if (t === "not" || t === "and" || t === "or") rpn.push(stack.pop()); else break;
          }
        }
        stack.push(c);
      } else if (c.k === "(") stack.push(c);
      else if (c.k === ")") {
        let found = false;
        while (stack.length) {
          const s = stack.pop();
          if (s.k === "(") { found = true; break; }
          rpn.push(s);
        }
        if (!found) { cut = true; break; }
      }
    }
    if (!cut) {
      while (stack.length) {
        const s = stack.pop();
        if (s.k === "(" || s.k === ")") break;
        rpn.push(s);
      }
    }
    if (!rpn.length) return ALWAYS;  // Rule::Evaluate: a rule with no conditions left always matches
    const st = [];
    for (const c of rpn) {
      if (c.k === "v") st.push(c);
      else if (c.k === "and" || c.k === "or") {
        if (st.length < 2) return null;
        const rhs = st.pop(), lhs = st.pop();
        st.push({k: c.k, lhs, rhs});
      } else if (c.k === "not") {
        if (!st.length) return null;
        st.push({k: "not", lhs: st.pop()});
      } else return null;
    }
    return st.length === 1 ? st[0] : null;
  }

  /* What a condition needs of every item it can match: {codes: Set | null, quals: Set | null} (null: anything).
     An AND needs what either side needs, an OR what both sides need together; a ! needs nothing. */
  function needs(n, key) {
    if (!n) return null;
    if (n.k === "v") return n.only && n.only[key] ? new Set(n.only[key]) : null;
    if (n.k === "not" || n.k === "always") return null;
    const a = needs(n.lhs, key), b = needs(n.rhs, key);
    if (n.k === "and") {
      if (a && b) return new Set([...a].filter((x) => b.has(x)));
      return a || b;
    }
    if (a && b) return new Set([...a, ...b]);
    return null;
  }

  function evalTree(n, it, c, F) {
    switch (n.k) {
      case "v": return n.f(it, c, F);
      case "always": return 1;
      case "and": { const x = evalTree(n.lhs, it, c, F); return x === 0 ? 0 : Math.min(x, evalTree(n.rhs, it, c, F)); }
      case "or": { const x = evalTree(n.lhs, it, c, F); return x === 1 ? 1 : Math.max(x, evalTree(n.rhs, it, c, F)); }
      case "not": return 1 - evalTree(n.lhs, it, c, F);
    }
    return 0;
  }

  /* ================================================================ outputs */

  const UPPER_RE = /^(?:(?:%[^%]*%)|[^%])*%((?:\w|_|-)*?[a-z]+?(?:\w|_|-)*?)%/;
  const LEGACY = [["WHITE", 0x20], ["RED", 0x0A], ["GREEN", 0x84], ["BLUE", 0x97], ["GOLD", 0x0D], ["GRAY", 0xD0],
    ["BLACK", 0x00], ["TAN", 0x5A], ["ORANGE", 0x60], ["YELLOW", 0x0C], ["PURPLE", 0x9B], ["DARK_GREEN", 0x76],
    ["CORAL", 0x66], ["SAGE", 0x82], ["TEAL", 0xCB], ["LIGHT_GRAY", 0xD6]];

  function takeOut(text, re) {
    const m = re.exec(text);
    return m ? [text.slice(0, m.index) + text.slice(m.index + m[0].length), m] : [text, null];
  }

  /* BuildAction: {name, desc (replacement parts), text, descText (as written), cont, border, map, dot, px, line,
     notify, tier, sound, notifies}. */
  function action(out, F) {
    let name = out;
    for (let n = 0; n < 1000; n++) {
      const m = UPPER_RE.exec(name);
      if (!m) break;
      const start = m[0].length - m[1].length - 1;
      name = name.slice(0, start) + m[1].replace(/[a-z]/g, (x) => x.toUpperCase()) + name.slice(start + m[1].length);
    }
    const a = {cont: false, border: null, map: null, dot: null, px: null, line: null, notify: null, tier: -1, sound: 0};
    for (const [k, f] of [["BORDER", "border"], ["MAP", "map"], ["DOT", "dot"], ["PX", "px"], ["LINE", "line"],
                          ["NOTIFY", "notify"]]) {
      const [t, m] = takeOut(name, new RegExp("%" + k + "-([a-f0-9]{1,4})%", "i"));
      name = t;
      if (m) a[f] = parseInt(m[1], 16);
    }
    {
      const [t, m] = takeOut(name, /%TIER-([0-9])%/i);
      name = t;
      if (m) a.tier = +m[1];
    }
    let desc = "";
    const l = name.indexOf("{"), r = name.indexOf("}");
    if (l >= 0 && r >= 0 && l < r) {
      desc = name.slice(l + 1, r);
      name = name.slice(0, l) + name.slice(r + 1);
    }
    {
      const [t, m] = takeOut(name, /%SOUNDID-([0-9]{1,4})%/i);
      name = t;
      if (m && +m[1] < F.soundCount) a.sound = +m[1];
    }
    const legacy = name.indexOf("%MAP%");
    if (legacy >= 0) {
      let color = 0x20, last = 0;
      for (const [c, v] of LEGACY) {
        const p = name.indexOf("%" + c + "%");
        if (p >= 0 && p < legacy && p >= last) { color = v; last = p; }
      }
      name = name.slice(0, legacy) + name.slice(legacy + 5);
      a.map = color;
      if (a.border === null) a.border = color;
    }
    const done = name.indexOf("%CONTINUE%");
    if (done >= 0) { name = name.slice(0, done) + name.slice(done + 10); a.cont = true; }
    a.text = name;
    a.descText = desc;
    a.name = replacements(name, F);
    a.desc = replacements(desc, F);
    a.notifies = a.border !== null || a.map !== null || a.dot !== null || a.px !== null || a.line !== null ||
                 a.sound !== 0;
    return a;
  }

  const COLORS = dict({WHITE: "0", RED: "1", GREEN: "2", BLUE: "3", GOLD: "4", GRAY: "5", TAN: "7", ORANGE: "8",
    YELLOW: "9", PURPLE: ";", DARK_GREEN: ":", BLACK: "\x02", CORAL: "\x06", SAGE: "\x07", TEAL: "\x09",
    LIGHT_GRAY: "\x0C", FULL_TRANS: "\x40", THREE_FOURTHS_TRANS: "\x41", HALF_TRANS: "\x42", QUARTER_TRANS: "\x43"});
  const STATIC = new Set(["NAME", "BASENAME", "SOCKETS", "RUNENUM", "RUNENAME", "GEMLEVEL", "GEMTYPE", "ILVL", "ALVL",
    "CRAFTALVL", "REROLLALVL", "LVLREQ", "WPNSPD", "RANGE", "CODE", "LBRACE", "RBRACE", "PERCENT", "BUYPRICE",
    "SELLPRICE", "PRICE", "QTY", "RES", "ED", "CS", "CL", "NL", "REQSTR", "REQDEX", "REQLVL", "BASEMINONEH",
    "BASEMAXONEH", "BASEMINTWOH", "BASEMAXTWOH", "BASEMINTHROW", "BASEMAXTHROW", "BASEMINKICK", "BASEMAXKICK",
    "BASEMINSMITE", "BASEMAXSMITE", "BASEBLOCK", "ALLATTRIB", "MAXRES", "PLUSDEF", "UPSTR", "UPDEX", "UPLVL",
    "MAXSOCKETS", "MINDMG", "MAXDMG", "EDEF", "EDAM", "DEF", "FRES", "CRES", "LRES", "PRES", "IAS", "FCR", "FHR", "FBR",
    "LIFE", "MANA", "ARPER", "MFIND", "GFIND", "STR", "DEX", "FRW", "AR", "DTM", "MAEK", "REPLIFE", "REPQUANT",
    "REPAIR"]);
  const DYNAMIC = dict({STAT: 1, SK: 1, OS: 1, CLSK: 1, TABSK: 1, CHARSTAT: 1, MULTI: 2});
  const KEYWORD_RE = /%([A-Z_]+)(?:(\d{1,9})(?:,(\d{1,9}))?)?%/g;

  /* BuildReplacementActions: [string | {k, p1, p2} | {formula, ref}]. */
  function replacements(text, F) {
    const out = [];
    let last = 0;
    while (last < text.length) {
      KEYWORD_RE.lastIndex = last;
      const m = KEYWORD_RE.exec(text);
      if (!m) break;
      if (m.index > last) out.push(text.slice(last, m.index));
      const name = m[1], count = (m[2] ? 1 : 0) + (m[3] ? 1 : 0);
      let spec;
      if (COLORS[name] !== undefined) spec = count ? m[0] : "ÿc" + COLORS[name];
      else if (STATIC.has(name)) spec = count ? m[0] : {k: name};
      else if (DYNAMIC[name] !== undefined) spec = count !== DYNAMIC[name] ? m[0] : {k: name, p1: +m[2], p2: m[3] ? +m[3] : 0};
      else if (F.formulas[name]) spec = count ? m[0] : {formula: F.formulas[name], ref: name};
      if (spec === undefined) {  // no such keyword: its text but the last %, and look again from that %
        out.push(m[0].slice(0, -1));
        last = m.index + m[0].length - 1;
        continue;
      }
      out.push(spec);
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }

  const fmtInt = (v) => v === undefined ? "?" : String(Math.trunc(v) | 0);
  const GEM_LEVELS = ["NONE", "Chipped", "Flawed", "Normal", "Flawless", "Perfect"];
  const GEM_TYPES = ["NONE", "Amethyst", "Diamond", "Emerald", "Ruby", "Sapphire", "Topaz", "Skull"];
  function stripColor(s) { return /^ÿc./.test(s) ? s.slice(3) : s; }

  /* ReplacementValue::Replace; s: the ReplaceContext {name, limit, nlAllowed, nmagStaffmod, blockedNL}. */
  function replaceOne(spec, s, it, c, F) {
    if (typeof spec === "string") return spec;
    if (spec.formula) {
      const r = runFormula(spec.formula, it, c, F);
      if (r.unknown) return "?";
      return r.err ? "f_err" : formatNumber(r.v);
    }
    const b = it.base || {};
    switch (spec.k) {
      case "NAME": if (s.name.length > 1023) s.name = s.name.slice(0, 1023); return s.name;
      case "BASENAME": return stripColor(b.name || "");
      case "LBRACE": return "{";
      case "RBRACE": return "}";
      case "PERCENT": return "%";
      case "CS": return "\b";
      case "CL": case "NL": {
        const ch = spec.k === "CL" ? "\r" : "\n";
        if (s.blockedNL) return "";
        if (!s.limit || s.nlAllowed) return ch;
        if (s.nmagStaffmod) { s.blockedNL = true; return ch; }
        return "";
      }
      case "SOCKETS": return fmtInt(unitStat(it, 194, 0));
      case "RUNENUM": { const r = rune(it); return r === undefined ? "?" : String(r || 0); }
      case "RUNENAME": {
        if (!b.rune) return "";
        const n = b.name || "", k = n.indexOf(" ");
        return k < 0 ? n : n.slice(0, k);
      }
      case "GEMLEVEL": return b.gem ? GEM_LEVELS[b.gem[0]] || "" : "";
      case "GEMTYPE": return b.gem ? GEM_TYPES[b.gem[1]] || "" : "";
      case "ILVL": return fmtInt(it.ilvl);
      case "ALVL": return fmtInt(alvl(it));
      case "CRAFTALVL": return fmtInt(craftAlvl(it, c));
      case "REROLLALVL": return fmtInt(rerollAlvl(it, c));
      case "LVLREQ": return fmtInt(it.lvlreq);
      case "WPNSPD": return String(b.speed || 0);
      case "RANGE": return String(b.range || 0);
      case "CODE": return it.code || "";
      case "BUYPRICE": return b.quest ? "" : fmtInt(it.buy);
      case "SELLPRICE": case "PRICE": return b.quest ? "" : fmtInt(it.sell);
      case "QTY": return fmtInt(unitStat(it, 70, 0));
      case "RES": return fmtInt(minOfAll(it, [39, 41, 43, 45]));
      case "ED": return fmtInt(edValue(it));
      case "REQSTR": return fmtInt(reqStat(it, "STR"));
      case "REQDEX": return fmtInt(reqStat(it, "DEX"));
      case "REQLVL": return fmtInt(reqStat(it, "LEVEL"));
      case "BASEBLOCK": return fmtInt(it.base ? b.block || 0 : undefined);
      case "ALLATTRIB": return fmtInt(minOfAll(it, [0, 2, 1, 3]));
      case "MAXRES": return fmtInt(minOfAll(it, [40, 44, 42, 46]));
      case "PLUSDEF": return fmtInt(listStat(it, 31));
      case "UPSTR": return fmtInt(upStat(it, "STR"));
      case "UPDEX": return fmtInt(upStat(it, "DEX"));
      case "UPLVL": return fmtInt(upStat(it, "LEVEL"));
      case "MAXSOCKETS": return fmtInt(maxSockets(it));
      case "MINDMG": return fmtInt(minMax(it, false));
      case "MAXDMG": return fmtInt(minMax(it, true));
      case "STAT": return spec.p1 > F.statMax ? "" : fmtInt(adjusted(it, spec.p1, 0));
      case "SK": return spec.p1 > F.skillMax ? "" : fmtInt(unitStat(it, 107, spec.p1));
      case "OS": return spec.p1 > F.skillMax ? "" : fmtInt(unitStat(it, 97, spec.p1));
      case "CLSK": return spec.p1 > F.skillMax ? "" : fmtInt(unitStat(it, 83, spec.p1));
      case "TABSK": return spec.p1 > F.skillMax ? "" : fmtInt(unitStat(it, 188, spec.p1));
      case "CHARSTAT": return spec.p1 > F.statMax ? "" : fmtInt(charStat(c, spec.p1));
      case "MULTI": return spec.p1 > F.statMax ? "" : fmtInt(unitStat(it, spec.p1, spec.p2));
    }
    if (spec.k.startsWith("BASEM")) return fmtInt(baseDamage(it, spec.k.slice(4)));
    if (STAT_WORDS[spec.k] !== undefined) return fmtInt(adjusted(it, STAT_WORDS[spec.k], 0));
    return "";
  }

  function applyParts(parts, s, it, c, F) {
    let out = "";
    for (const p of parts) out += replaceOne(p, s, it, c, F);
    return out;
  }

  const WS = (ch) => ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\v" || ch === "\f";
  const CODE_RE = /ÿc[0-9;:\x01-\x1F]/g;
  function visibleLength(s) { return s.replace(CODE_RE, "").length; }

  /* TrimItemText: {text, cut (visible characters the 56 / 512 limit cut)}. limit: the visible limit, 0 for a
     description. */
  function trim(text, limit, code) {
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "\r") {
        if (!out.length || out[out.length - 1] === "\n") continue;
        if (i + 1 < text.length && text[i + 1] !== "\n" && text[i + 1] !== "\r") out += "\n";
      } else if (ch === "\b") {
        if (!out.length || WS(out[out.length - 1]) || out[out.length - 1] === "\b") continue;
        if (i + 1 < text.length && !WS(text[i + 1]) && text[i + 1] !== "\b") out += " ";
      } else out += ch;
    }
    let cut = 0;
    if (limit) {
      const codes = [];
      CODE_RE.lastIndex = 0;
      let m;
      while ((m = CODE_RE.exec(out))) codes.push(m.index);
      let keep = 0;
      for (const pos of codes) {
        if (pos - keep > limit) break;
        keep += 3;
      }
      if (out.length - 3 * codes.length > limit) {
        const max = limit + keep;
        cut = visibleLength(out.slice(max));
        out = out.slice(0, max);
      }
    }
    const hard = code && /^[ti]bk/.test(code) ? 127 : 512;
    if (out.length > hard - 1) out = out.slice(0, hard - 1);
    return {text: out, cut};
  }

  /* ItemNamePatch's copy: a color code too near the end dropped, then nameSize - 1 characters (127; 123 for quest
     items; 511 on the gamble screen). */
  function copyName(name, size) {
    const last = name.lastIndexOf("ÿc");
    if (last >= 0 && last > size - 5) name = name.slice(0, last);
    return name.length > size - 1 ? {text: name.slice(0, size - 1), cut: name.length - (size - 1)} : {text: name, cut: 0};
  }

  /* The chat notification (MapNotify): the name's outer white space and color codes trimmed (the last leading code kept; a
     name of several lines is left as it is: the trim doesn't match across a line break), each line break " - ", at
     most 151 bytes. Its color: the quality's. */
  const CHAT_RE = /^[ \t\n\v\f\r]*(?:(?:[ \t\n\v\f\r]*?)(ÿc[0123456789;:]))*[ \t\n\v\f\r]*(.*?[^ \t\n\v\f\r])[ \t\n\v\f\r]*(?:ÿc[0123456789;:])*[ \t\n\v\f\r]*$/;
  function chatLine(name) {
    const m = CHAT_RE.exec(name);
    let s = m ? (m[1] || "") + m[2] : name;
    s = s.replace(/\n/g, " - ");
    const enc = new TextEncoder();
    if (enc.encode(s).length > 151) {
      let n = s.length;
      while (n > 0 && enc.encode(s.slice(0, n)).length > 151) n--;
      s = s.slice(0, n);
    }
    return s;
  }

  /* ================================================================ compiling a filter */

  /* BH's island refs: ISLAND_A..Z, then AA, BA, ...: its suffix counts up from the first letter. */
  function islandNamer() {
    const suffix = [];
    const name = () => "ISLAND_" + suffix.map((x) => String.fromCharCode(65 + x)).join("");
    return () => {
      for (let i = 0; i < suffix.length; i++) {
        if (suffix[i] === 25) { suffix[i] = 0; continue; }
        suffix[i]++;
        return name();
      }
      suffix.push(0);
      return name();
    };
  }

  /* ReplaceFormulaIslands: each $f(...) that compiles becomes pre + its ref + suf. */
  function islands(text, pre, suf, F, next) {
    if (text.indexOf("$f(") < 0) return text;
    let out = "", at = 0;
    while (at < text.length) {
      const start = text.indexOf("$f(", at);
      if (start < 0) { out += text.slice(at); break; }
      out += text.slice(at, start);
      let count = 0, end = text.length;
      for (let i = start + 2; i < text.length; i++) {
        if (text[i] === "(") count++;
        else if (text[i] === ")") { count--; if (count === 0) { end = i; break; } }
      }
      if (end < text.length) {
        const node = compileFormula(text.slice(start + 3, end));
        if (node) {
          const ref = next();
          F.formulas[ref] = node;
          F.formulaText[ref] = text.slice(start + 3, end);
          out += pre + ref + suf;
        } else out += text.slice(start, end + 1);
        at = end + 1;
        continue;
      }
      out += "$f(";
      at = start + 3;
    }
    return out;
  }

  /* What a rule's condition and output read as ({tree, act, codes, quals}), kept by their text (aliases written in)
     for the same game and the same named formulas: an edit changes a few rules, so the next filter only reads those.
     A rule with a $f(...) island (or a word naming one) is read every time: islands are named in file order. */
  const parsed = new Map();  // context (maxima and named formulas) -> Map(text -> rule as read)
  const PARSED_KEPT = 3;
  function parsedFor(F) {
    let sig = F.statMax + "|" + F.skillMax + "|" + F.soundCount;
    for (const k of Object.keys(F.formulas)) sig += "\u0001" + k + "=" + F.formulaText[k];
    let m = parsed.get(sig);
    if (m) parsed.delete(sig);
    else m = new Map();
    parsed.set(sig, m);  // the most recently used last
    while (parsed.size > PARSED_KEPT) parsed.delete(parsed.keys().next().value);
    return m;
  }

  /* A version's lines (alias form, toggles as they are) as BH reads them. opts: {statMax, skillMax, soundCount}.
     -> {rules: [{i, n, cond, out, tree, act}], mapRules, byLine, formulas}. */
  function compile(lines, opts) {
    opts = opts || {};
    const core = EZ.core;
    const entries = core.bhEntries(lines);
    const aliases = core.bhAliases(entries);
    const rules = core.ruleEntries(lines, entries).filter((r) => !r.prefix);
    const texts = core.substitute([rules.map((r) => r.cond), rules.map((r) => r.out)], aliases);
    const F = {formulas: dict(), formulaText: dict(), statMax: opts.statMax || 1023, skillMax: opts.skillMax || 1023,
               soundCount: opts.soundCount || 10000, rules: [], mapRules: [], byLine: new Map()};
    for (const e of entries) {
      const m = /^Formula\[(.*)\]$/.exec(e.key);
      if (!m) continue;
      const node = compileFormula(e.value);
      if (!node) continue;
      const ref = "FORMULA" + m[1].replace(/[a-z]/g, (x) => x.toUpperCase());
      F.formulas[ref] = node;
      F.formulaText[ref] = e.value;
    }
    const next = islandNamer(), kept = parsedFor(F);
    for (let n = 0; n < rules.length; n++) {
      const ct = texts[0][n], ot = texts[1][n];
      const plain = ct.indexOf("$f(") < 0 && ot.indexOf("$f(") < 0 && ct.indexOf("ISLAND_") < 0 &&
                    ot.indexOf("ISLAND_") < 0;
      const key = plain ? ct + "\u0000" + ot : null;
      let p = plain ? kept.get(key) : undefined;
      if (!p) {
        const cond = islands(ct, "", "", F, next);
        const out = islands(ot, "%", "%", F, next);
        const conds = [], st = {last: null};
        for (const tok of cond.split(/[ \t\n\r\v\f]+/)) if (tok) buildConditions(tok, conds, st, F);
        const t = tree(conds);
        p = {tree: t, act: action(out, F), codes: needs(t, "codes"), quals: needs(t, "quals")};
        if (plain) kept.set(key, p);
      }
      const r = {i: rules[n].i, n, cond: ct, out: ot, tree: p.tree, act: p.act, codes: p.codes, quals: p.quals};
      F.rules.push(r);
      F.byLine.set(r.i, r);
      if (r.act.notifies) F.mapRules.push(r);
    }
    F.lists = new Map();
    return F;
  }

  /* The rules that can match an item of this code and quality, in order (both passes): {rules, mapRules}. */
  function rulesFor(F, it) {
    const key = (it.code === undefined ? "?" : it.code) + "|" + (it.quality === undefined ? "?" : it.quality);
    let l = F.lists.get(key);
    if (!l) {
      const ok = (r) => r.tree && (!r.codes || it.code === undefined || r.codes.has(it.code)) &&
                        (!r.quals || it.quality === undefined || r.quals.has(it.quality));
      l = {rules: F.rules.filter(ok), mapRules: F.mapRules.filter(ok)};
      F.lists.set(key, l);
    }
    return l;
  }

  /* ================================================================ running */

  /* The color the game puts in front of the name (after BH's): gray for an ethereal or socketed non-magical item, gold
     for a runeword. */
  const QUALITY_COLOR = {INF: "0", NORM: "0", SUP: "0", MAG: "3", SET: "2", RARE: "9", UNI: "4", CRAFT: "8"};
  function gameColor(it) {
    if (it.rw) return "4";
    if (NMAG[it.quality] && (it.eth || (unitStat(it, 194, 0) || 0) > 0)) return "5";
    return QUALITY_COLOR[it.quality] || "0";
  }

  /* Whether two compiled filters hold an item's rules alike: both passes' rules for its code and quality, in order,
     with the same text (aliases written in). With the same named formulas and the same character, place and game
     options, run() then draws the item alike in both (the lines' numbers aside). */
  function sameRules(Fa, Fb, it) {
    const a = rulesFor(Fa, it), b = rulesFor(Fb, it);
    const alike = (x, y) => x.length === y.length && x.every((r, k) => r.cond === y[k].cond && r.out === y[k].out);
    return alike(a.rules, b.rules) && alike(a.mapRules, b.mapRules);
  }
  /* The named formulas of a compiled filter (not its $f islands, which its rules' texts hold), as one text. */
  function namedFormulas(F) {
    return Object.keys(F.formulas).filter((k) => !k.startsWith("ISLAND_")).sort()
      .map((k) => k + "=" + F.formulaText[k]).join("\n");
  }

  function match(r, it, c, F) { return r.tree ? evalTree(r.tree, it, c, F) : 0; }

  /* A unique or set the game's Force Show options show whatever the filter does. */
  function forceShow(it, o) {
    if ((it.quality !== "UNI" && it.quality !== "SET") || !it.disc) return false;
    return (o.forceUndiscovered !== false && it.disc.ALLDISCOVERED === false) ||
           (!!o.forceUnowned && it.disc.ALLOWNED === false);
  }

  /* What BH and the game show for the item: {name (the label as BH hands it to the game, which then draws it after its
     own color code, start), start, desc, hidden (no label), invisible (BH doesn't draw the item at all), forced,
     icons [{i, border, map, dot, px}], chat (the chat notification's text), chatRule, sound, soundRule, trace [{i, kind:
     continue / stop / maybe / notify}], stop (the line that stopped the rules), cut {name, copy}, maybe}.
     o: the game's options {hideHealing, hideMana, forceUndiscovered (on), forceUnowned, detailed (1: every drop, 2:
     new drops, 0: none), newDrop (true), dropSounds (on), nameSize (128: ground, hover box, inventory)}. */
  function run(F, it, c, o) {
    o = o || {};
    const trace = [];
    const lvl = c.filtlvl;
    if (it.code && /^[hm]p[1-5]$/.test(it.code) &&
        ((it.code[0] === "h" && o.hideHealing) || (it.code[0] === "m" && o.hideMana))) {
      return {name: "", start: "0", desc: "", hidden: true, invisible: true, byOption: true, forced: false, icons: [],
              chat: null, chatRule: null, sound: 0, soundRule: null, trace, stop: null, cut: {name: 0, copy: 0},
              maybe: false};
    }
    let game = it.gameName || "";
    if (game[0] === " ") game = game.slice(1);
    if (game[game.length - 1] === " ") game = game.slice(0, -1);
    const shop = it.place === "SHOP";
    const s = {name: game, limit: true, blockedNL: false,
               nlAllowed: !!((it.id && (QUALITY_INDEX[it.quality] >= 4 || it.rw)) || shop),
               nmagStaffmod: !!NMAG[it.quality] && !!it.base &&
                 !!(it.base.staffmod || (it.base.autoprefix > 0 && it.base.autoprefix !== 308) || it.quality === "SUP")};
    const d = {name: "", limit: false, blockedNL: false, nlAllowed: true, nmagStaffmod: false};
    let stop = null, maybe = false, emptyBeforeStop = false;
    const lists = rulesFor(F, it);
    for (const r of lists.rules) {
      const v = match(r, it, c, F);
      if (v === 0) continue;
      if (v === MAYBE) { maybe = true; trace.push({i: r.i, kind: "maybe"}); continue; }
      s.name = applyParts(r.act.name, s, it, c, F);
      d.name = applyParts(r.act.desc, d, it, c, F);
      if (!r.act.text.length) emptyBeforeStop = true;
      trace.push({i: r.i, kind: r.act.cont ? "continue" : "stop"});
      if (!r.act.cont) { stop = r.i; break; }
    }
    const tn = s.name ? trim(s.name, shop ? 512 : 56, it.code) : {text: "", cut: 0};
    const desc = d.name ? trim(d.name, 0, it.code).text : "";
    const forced = forceShow(it, o);
    let name = tn.text, hidden = false;
    if (!name) {
      if (!lvl) name = it.gameName || "";  // GetItemName: on level 0 an empty name keeps the game's
      else if (forced) name = it.gameName || "";
      else hidden = true;
    }
    const size = o.nameSize || (it.base && it.base.quest ? 124 : 128);
    const copy = name ? copyName(name, size) : {text: "", cut: 0};
    name = copy.text;
    // the notification pass
    let chatRule = null, sound = 0, soundRule = null, any = false;
    const icons = [];
    for (const r of lists.mapRules) {
      const v = match(r, it, c, F);
      if (v !== 1) {
        if (v === MAYBE) { maybe = true; if (!trace.some((x) => x.i === r.i)) trace.push({i: r.i, kind: "maybe", notify: true}); }
        continue;
      }
      any = true;
      const a = r.act;
      if (chatRule === null && (!lvl || a.tier === -1 || a.tier >= lvl)) {
        chatRule = r.i;
        sound = a.sound;
        soundRule = a.sound ? r.i : null;
      }
      if (a.border !== null || a.map !== null || a.dot !== null || a.px !== null) {
        icons.push({i: r.i, border: a.border, map: a.map, dot: a.dot, px: a.px});
      }
      const t = trace.find((x) => x.i === r.i);
      if (t) t.notify = true; else trace.push({i: r.i, kind: "notify", notify: true});
      if (!a.cont) break;  // the pages' model: icons and the chat notification end at the first matching rule that stops
    }
    trace.sort((x, y) => x.i - y.i);
    const invisible = !!lvl && emptyBeforeStop && !any && !forced;
    const start = gameColor(it);
    const detailed = o.detailed === undefined ? 1 : o.detailed;
    const told = chatRule !== null && !invisible && (detailed === 1 || (detailed === 2 && o.newDrop !== false));
    const chat = told ? (name ? chatLine("ÿc" + start + name) : "") : null;
    if (!told || o.dropSounds === false) sound = 0;
    return {name, start, desc, hidden: hidden || invisible, invisible, forced, icons: invisible ? [] : icons, chat,
            chatRule: told ? chatRule : null, sound, soundRule: sound ? soundRule : null, trace, stop,
            cut: {name: tn.cut, copy: copy.cut}, maybe};
  }

  /* Can the rule at this line match an item like this? 1, MAYBE or 0 (what the item leaves out: maybe). */
  function canMatch(F, line, it, c) {
    const r = F.byLine.get(line);
    return r ? match(r, it, c, F) : 0;
  }

  /* What BH makes of a condition (lint): {dropped: [{token, why}], never (no tree: it never matches), always (no
     condition left: it always matches), codes (the item codes it names)}. F: a compiled filter (its formulas). */
  function analyze(text, F) {
    F = F || {formulas: dict(), statMax: 1023, skillMax: 1023, soundCount: 10000};
    const conds = [], st = {last: null}, rec = [];
    for (const tok of text.split(/[ \t\n\r\v\f]+/)) if (tok) buildConditions(tok, conds, st, F, rec);
    const t = tree(conds);
    return {dropped: rec, never: !t, always: t && t.k === "always", codes: conds.filter((c) => c.only && c.only.codes)
      .map((c) => c.only.codes[0])};
  }

  /* One condition's tree from its text (the tests; lint), and its value for an item. */
  function condition(text, F) {
    F = F || {formulas: dict(), statMax: 1023, skillMax: 1023, soundCount: 10000};
    const conds = [], st = {last: null};
    for (const tok of text.split(/[ \t\n\r\v\f]+/)) if (tok) buildConditions(tok, conds, st, F);
    return tree(conds);
  }

  return {compile, run, sameRules, namedFormulas, canMatch, match, action, compileFormula, runFormula, formatNumber,
          trim, copyName, chatLine,
          affixLevel, gameColor, condition, analyze, islandsOf: islands, islandNamer, replacements, MAYBE,
          QUALITY_COLOR, CLASS_ID, PLACES, VARS, WORDS,
          evalCondition: (t, it, c, F) => t ? evalTree(t, it, c, F || {formulas: dict()}) : 0};
})();

/* ---- tools/editor/words.js ---- */
/* A rule's condition in plain words, for the rules browser ("unique Shako, unidentified, on filter levels 5-7, outside
   town"): BH's reading (AND and OR left to right, a ! before a word or a bracket) of the condition as Erazure wrote it,
   Erazure's aliases by what they mean where the editor knows it, else by name. A guide, not a proof: the engine
   decides what a rule matches (the preview). */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.words = (function () {
  "use strict";
  const PLAIN = {
    MAG: "magic", RARE: "rare", UNI: "unique", SET: "set", CRAFT: "crafted", NMAG: "non-magical", SUP: "superior",
    INF: "low quality", NORM: "normal tier", EXC: "exceptional tier", ELT: "elite tier", ETH: "ethereal",
    ID: "identified", RW: "a runeword", GEMMED: "with something socketed", TRUE: "always", FALSE: "never",
    HELM: "helm", CIRC: "circlet", CHEST: "body armor", SHIELD: "shield", GLOVES: "gloves", BOOTS: "boots",
    BELT: "belt", ARMOR: "armor", AXE: "axe", MACE: "mace (clubs and hammers too)", CLUB: "club", TMACE: "mace",
    HAMMER: "hammer", SWORD: "sword", DAGGER: "dagger", THROWING: "throwing weapon", JAV: "javelin", SPEAR: "spear",
    POLEARM: "polearm", BOW: "bow", XBOW: "crossbow", STAFF: "staff", WAND: "wand", SCEPTER: "scepter",
    WEAPON: "weapon", "1H": "one-handed", "2H": "two-handed", CLASS: "class item", ZON: "Amazon weapon",
    SOR: "Sorceress orb", NEC: "Necromancer head", DIN: "Paladin shield", BAR: "Barbarian helm", DRU: "Druid pelt",
    SIN: "Assassin claw", JEWELRY: "ring or amulet", CHARM: "charm", QUIVER: "quiver", MISC: "misc item",
    GROUND: "on the ground", INVENTORY: "in the inventory", STASH: "in the stash", CUBE: "in the Cube",
    EQUIPPED: "equipped", MERC: "on the mercenary", SHOP: "in a shop", COMPENDIUM: "in the Compendium",
    PREVIEW: "a Compendium preview", GUILDVAULT: "in the guild vault", TROPHYCASE: "in the trophy case",
    AMAZON: "playing an Amazon", SORCERESS: "playing a Sorceress", NECROMANCER: "playing a Necromancer",
    PALADIN: "playing a Paladin", BARBARIAN: "playing a Barbarian", DRUID: "playing a Druid",
    ASSASSIN: "playing an Assassin", ANYDISCOVERED: "partly discovered", ALLDISCOVERED: "discovered",
    ANYOWNED: "partly owned", ALLOWNED: "owned",
    // Erazure's aliases the editor can name
    TOWN: "in town", GRAIL_NEW: "an undiscovered unique or set", BIG_GG: "the BIG GG versions",
    POE_SOUNDS: "the Path of Exile sound versions", REVEALED: "the Revealed versions",
  };
  /* An item group in the plural, as a sentence says it: "boots", "maces (clubs and hammers too)", "staves". */
  const PLURAL = {MACE: "maces (clubs and hammers too)", GLOVES: "gloves", BOOTS: "boots", ARMOR: "armor",
    CHEST: "body armor", JEWELRY: "rings and amulets", STAFF: "staves"};
  const plural = (w) => PLURAL[w] || (PLAIN[w] ? PLAIN[w] + "s" : w.toLowerCase());
  const NUMBER = {
    FILTLVL: "filter level", CLVL: "character level", ILVL: "item level", ALVL: "affix level", QLVL: "quality level",
    CRAFTALVL: "affix level if crafted", LVLREQ: "required level", SOCK: "sockets", SOCKETS: "sockets",
    DIFF: "difficulty", QTY: "stack of", GOLD: "gold", RUNE: "rune", ED: "ED", EDEF: "+% defense", EDAM: "+% damage",
    DEF: "defense", RES: "all res", FRES: "fire res", CRES: "cold res", LRES: "lightning res", PRES: "poison res",
    MAXRES: "max res", ALLSK: "+ all skills", FCR: "FCR", IAS: "IAS", FHR: "FHR", FBR: "FBR", FRW: "FRW",
    LIFE: "life", MANA: "mana", STR: "strength", DEX: "dexterity", ALLATTRIB: "all attributes", MFIND: "magic find",
    GFIND: "gold find", AR: "attack rating", ARPER: "attack rating %", MINDMG: "min damage", MAXDMG: "max damage",
    DTM: "damage to mana", MAEK: "mana per kill", REPLIFE: "replenish life", PRICE: "sell price",
    SELLPRICE: "sell price", BUYPRICE: "buy price", MAXSOCKETS: "most sockets", MAPID: "area", MAPTIER: "map tier",
    PLUSDEF: "defense from affixes", WIDTH: "width", HEIGHT: "height", AREA: "inventory squares", MAXDUR: "durability",
    PREFIX: "prefix", SUFFIX: "suffix", AUTOMOD: "automagic mod",
  };
  const DIFFS = ["Normal", "Nightmare", "Hell"];
  const GEM_GRADES = ["Chipped", "Flawed", "Normal", "Flawless", "Perfect"];  // GEMLEVEL 1-5
  const GEM_TYPES = ["Amethyst", "Diamond", "Emerald", "Ruby", "Sapphire", "Topaz", "Skull"];  // GEMTYPE 1-7

  /* A list as a sentence says it, the Oxford comma from three on (the author's rule): "a and b", "a, b, and c". */
  const joinAnd = (xs, word) => xs.length < 3 ? xs.join(" " + (word || "and") + " ")
    : xs.slice(0, -1).join(", ") + ", " + (word || "and") + " " + xs[xs.length - 1];

  /* The values lo-hi a comparison lets through, within [min, max]: RUNE>28 -> [29, 33]. */
  function span(op, a, b, min, max) {
    const lo = op === ">" ? a + 1 : op === "<" ? min : a, hi = op === ">" ? max : op === "<" ? a - 1 : op === "~" ? b : a;
    return [Math.max(min, lo), Math.min(max, hi)];
  }
  /* Runes by name (2026-11-23, the additions audit LU-02: "rune 29-33"): "Sur, Ber, Jah, Cham, and Zod runes", a run of
     more than five "runes El to Tal", one "Lem runes". */
  function runeName(n) {
    const b = EZ.items && EZ.items.base && EZ.items.base("r" + String(n).padStart(2, "0"));
    return b ? b.name.replace(/ÿc./g, "").replace(/\s*Rune$/, "").trim() : String(n);
  }
  function runes(lo, hi) {
    if (lo > hi) return "no rune";
    if (hi - lo >= 5) return `runes ${runeName(lo)} to ${runeName(hi)}`;
    const names = [];
    for (let n = lo; n <= hi; n++) names.push(runeName(n));
    return joinAnd(names) + " runes";
  }
  const RUNE_RE = /^RUNE([<=>~])(\d+)(?:-(\d+))?$/;
  /* The runes several RUNE comparisons of one AND let through together ("RUNE>7 RUNE<17": runes Ral to Io), or null. */
  function runeRange(words) {
    let lo = 1, hi = 33;
    for (const w of words) {
      const m = RUNE_RE.exec(w);
      if (!m) return null;
      const [a, b] = span(m[1], +m[2], m[3] === undefined ? undefined : +m[3], 1, 33);
      lo = Math.max(lo, a);
      hi = Math.min(hi, b);
    }
    return [lo, hi];
  }

  /* Erazure's aliases that hold conditions, by what they are (their families: a roll's tag, a low-level rare's tag, a
     runeword base...), where the editor can say it; null for any other name. */
  const nice = (s) => s.toLowerCase().replace(/_/g, " ");
  const ALIAS_WORDS = [
    [/^ROLL_(.+)_TAG$/, (m) => `a unique or set item that shows its ${nice(m[1])} roll`],
    [/^RW_(.+)_TAG$/, (m) => `a runeword that shows its ${nice(m[1])} roll`],
    [/^LOWLVL_(.+)_TAG$/, (m) => `a rare below affix level 60 that tags its ${nice(m[1])}`],
    [/^LOWLVL_(.+)_OFF$/, (m) => `a rare whose ${nice(m[1])} tag is off from affix level 60`],
    [/^RWB_(.+)$/, (m) => `a ${nice(m[1]).replace(/^(\w)/, (c) => c.toUpperCase())} runeword base`],
    [/^RESTAG_(.+)$/, (m) => `the resistances of the ${nice(m[1])} tag`],
    [/^BOSSTAG_/, () => "a boss gear tag's stats"],
    [/^SMALL_SELL_/, () => "a small non-magical item that sells for gold"],
    [/^LOWEST_SOCKETED_BASE$/, () => "a socketed base on level 1"],
    [/^BRICK_BASE$/, () => "an ethereal base your class would corrupt into a rare"],
    [/^BRICK_(.+)_LOOK$/, () => "an ethereal base your class would corrupt, with this note"],
    [/^RARE_SELECT_WEAPONS$/, () => "a select weapon (level 8)"],
    [/^RENAMED_BASES$/, () => "a renamed base"],
    [/^SELL_TAG_CROWDED$/, () => "a label with many tags"],
    [/^(UNI|SET)_[A-Z_]+_VALUE$/, (m) => `a ${m[1] === "UNI" ? "unique" : "set"} item of that value tier`],
  ];
  function aliasWord(w) {
    for (const [re, f] of ALIAS_WORDS) { const m = re.exec(w); if (m) return f(m); }
    return null;
  }

  /* A game stat by its own words, the value in place of its X: STAT0>9 "+10 or more to Strength". */
  function statText(id, op, a, b) {
    if (id === 360) {  // the corruption: 0 none, any other number the corruption's outcome
      if (op === ">" && a === 0) return "corrupted";
      if (op === "=" && a === 0) return "not corrupted";
      if (op === "<" && a === 1) return "not corrupted";
      return op === "=" ? "corruption outcome " + a : "corruption outcome " + cmpText(op, a);
    }
    const title = EZ.items && EZ.items.statTitle ? EZ.items.statTitle(id) : "";
    if (!title || title.indexOf("X") < 0) return null;
    const v = op === ">" ? String(a + 1) : op === "<" ? String(a - 1) : op === "~" ? `${a}-${b}` : String(a);
    const tail = op === ">" ? " or more" : op === "<" ? " or less" : "";
    // "+X to Strength" -> "+10 or more to Strength"; "X% Faster Cast Rate" -> "10% or more Faster Cast Rate"
    return title.replace(/X(%?)/, (m, pct) => v + pct + tail);
  }

  /* One word (a token without its ! and brackets) in words. */
  function word(w, opts) {
    if (PLAIN[w]) return PLAIN[w];
    if (/^[A-Z][A-Z0-9_]*$/.test(w)) { const al = aliasWord(w); if (al) return al; }
    if (w.startsWith("$f(")) return "a formula";
    const sum = /^([A-Z_0-9,+]+\+[A-Z_0-9,]+)([<=>~])(-?\d+)$/.exec(w);
    if (sum) {  // BH adds the stats up: MULTI107,54+MULTI188,9+MULTI83,1+STAT127>2
      const parts = sum[1].split("+").filter(Boolean).map((p) => {
        const s = /^MULTI(\d+),(\d+)$/.exec(p);
        if (s && s[1] === "107") return "+ " + skill(+s[2]);
        if (s && s[1] === "188") return "its tab";
        if (s && s[1] === "83") return "class skills";
        if (p === "STAT127") return "all skills";
        return NUMBER[p] || p.toLowerCase();
      });
      return parts.join(" + ") + " " + cmpText(sum[2], +sum[3]);
    }
    const m = /^([A-Z_]+?)(\d*(?:,\d+)?)([<=>~])(-?\d+)(?:-(-?\d+))?$/.exec(w);
    if (m) {
      const key = m[1], id = m[2], op = m[3], a = +m[4], b = m[5];
      // + to a skill, a skill tab or a class's skills: "+2 or more to Teleport"
      const tabs = EZ.rulesArea && EZ.rulesArea.TABS, classes = EZ.rulesArea && EZ.rulesArea.CLASS_NAMES;
      const what = /^(SK|OS)$/.test(key) && id ? skill(+id) : key === "TABSK" && id && tabs ?
        (tabs.find(([t]) => t === +id) || [0, "skill tab " + id])[1] : key === "CLSK" && id && classes ?
        (classes[+id] || "class " + id) + " skills" : null;
      if (what && (op === ">" || op === "=")) return op === "=" ? `+${a} to ${what}` : `+${a + 1} or more to ${what}`;
      let name = NUMBER[key + id] || NUMBER[key];
      if (!name && /^(SK|OS)$/.test(key) && id) name = "+ to " + skill(+id);
      else if (!name && key === "CHSK" && id) name = "charges of " + skill(+id);
      else if (!name && key === "STAT" && id) name = "stat " + id;
      else if (!name && key === "MULTI" && id) name = "stat " + id;
      else if (!name && key === "TABSK" && id) name = "+ to skill tab " + id;
      else if (!name && key === "CLSK" && id) name = "+ to class skills " + id;
      else if (!name && key === "CHARSTAT" && id) name = "character stat " + id;
      if (key === "GEMLEVEL" || key === "GEMTYPE") {  // a gem's grade (Chipped-Perfect) or kind (Amethyst-Skull)
        const names = key === "GEMLEVEL" ? GEM_GRADES : GEM_TYPES;
        const [lo, hi] = span(op, a, b === undefined ? undefined : +b, 1, names.length);
        const picked = names.slice(lo - 1, hi);
        return picked.length ? joinAnd(picked) + (key === "GEMLEVEL" ? " gems" : picked.length === 1 &&
          picked[0] === "Skull" ? "s" : " gems") : "no gem";
      }
      if (!name) return w;
      if (key === "DIFF" && op === "=" && DIFFS[a]) return DIFFS[a];
      if (key === "RUNE") return runes(...span(op, a, b === undefined ? undefined : +b, 1, 33));
      if (key === "QTY") {  // a stack's size (runes, gems, keys, essences stack on the ground)
        const [lo, hi] = span(op, a, b === undefined ? undefined : +b, 1, Infinity);
        if (hi <= 1) return "not stacked";
        if (lo <= 1) return `fewer than ${hi + 1} in a stack`;
        return hi === Infinity ? `a stack of ${lo} or more` : lo === hi ? `a stack of ${lo}` : `a stack of ${lo}-${hi}`;
      }
      if (key === "MAPTIER" && op !== "<") {  // "T1-T3 maps"
        const [lo, hi] = span(op, a, b === undefined ? undefined : +b, 1, 4);
        return (lo === hi ? `T${lo}` : `T${lo}-T${hi}`) + " maps";
      }
      if (key === "FILTLVL") return levelText(op, a, b === undefined ? undefined : +b, opts);
      if (key === "STAT" && id) { const st = statText(+id, op, a, b === undefined ? undefined : +b); if (st) return st; }
      return name + " " + (op === "~" ? `${a}-${b}` : op === "=" && key === "STAT" ? "is " + a : cmpText(op, a));
    }
    if (/^[a-z0-9]{3}/.test(w) && !/^\d+$/.test(w)) {
      const base = EZ.items && EZ.items.base && EZ.items.base(w.slice(0, 4));
      return base ? base.name.replace(/ÿc./g, "").trim() : w;
    }
    return w;
  }
  const cmpText = (op, a) => op === ">" ? `${a + 1}+` : op === "<" ? `below ${a}` : String(a);
  function levelText(op, a, b, opts) {
    const n = opts && opts.levels ? opts.levels : 12;
    if (op === "=") return `filter level ${a}`;
    if (op === ">") return a + 1 >= n ? `filter level ${n}` : `filter levels ${a + 1}-${n}`;
    if (op === "<") return a - 1 <= 0 ? "filter level 0" : `filter levels 0-${a - 1}`;
    return `filter levels ${a}-${b}`;
  }
  function skill(id) {
    const cat = EZ.items && EZ.items.catalog && EZ.items.catalog();
    const s = cat && cat.skills && cat.skills.get(id);
    return s ? s.name : "skill " + id;
  }

  /* The condition's tokens as BH splits them: words, !, ( and ). */
  function tokens(cond) {
    const out = [];
    for (const tok of cond.split(/\s+/).filter(Boolean)) {
      let a = 0, b = tok.length;
      while (a < b && (tok[a] === "!" || tok[a] === "(")) out.push(tok[a++]);
      const tail = [];
      while (b > a && tok[b - 1] === ")") { tail.push(")"); b--; }
      if (a < b) out.push(tok.slice(a, b));
      out.push(...tail);
    }
    return out;
  }

  /* A tree from the tokens, BH's way: AND and OR left to right (each joins what came before), ! the next operand. */
  function parse(toks) {
    let i = 0;
    function operand() {
      if (i >= toks.length) return null;
      const t = toks[i];
      if (t === "!") { i++; const x = operand(); return x ? {k: "not", x} : null; }
      if (t === "(") {
        i++;
        const x = seq();
        if (toks[i] === ")") i++;
        return x ? {k: "group", x} : null;
      }
      if (t === ")") return null;
      i++;
      return {k: "w", w: t};
    }
    function seq() {
      let left = null;
      while (i < toks.length && toks[i] !== ")") {
        const t = toks[i];
        let op = "AND";
        if (t === "AND" || t === "&&" || t === "OR" || t === "||") { op = t === "OR" || t === "||" ? "OR" : "AND"; i++; }
        const right = operand();
        if (!right) { if (i < toks.length && toks[i] !== ")") i++; continue; }
        left = left ? {k: op, a: left, b: right} : right;
      }
      return left;
    }
    return seq();
  }

  /* An AND / OR chain flattened: [parts] of the same op. */
  function flat(n, op) {
    if (n.k === op) return flat(n.a, op).concat(flat(n.b, op));
    if (n.k === "group" && n.x.k === op) return flat(n.x, op);
    return [n];
  }

  function text(n, opts, inside) {
    if (!n) return "";
    if (n.k === "w") return word(n.w, opts);
    if (n.k === "group") return text(n.x, opts, inside);
    if (n.k === "not") {
      const x = n.x.k === "group" ? n.x.x : n.x;
      if (x.k === "w" && x.w === "ID") return "unidentified";
      const t = text(x, opts, x.k !== "OR");
      return x.k === "w" || x.k === "not" ? "not " + t : "not (" + t + ")";
    }
    const kids = flat(n, n.k);
    // the RUNE comparisons of one AND as one range: "RUNE>7 RUNE<17" is "runes Ral to Io"
    const rk = n.k === "AND" ? kids.filter((p) => p.k === "w" && RUNE_RE.test(p.w)) : [];
    const range = rk.length > 1 ? runeRange(rk.map((p) => p.w)) : null;
    const parts = [];
    for (const p of kids) {
      if (range && rk.indexOf(p) > 0) continue;
      if (range && p === rk[0]) { parts.push(runes(range[0], range[1])); continue; }
      const t = text(p, opts, true), and = p.k === "AND" || (p.k === "group" && p.x.k === "AND");
      parts.push(n.k === "OR" && and ? "(" + t + ")" : t);
    }
    if (n.k === "OR") {
      // three or more plain alternatives as a list ("A, B, or C"); with commas or brackets of their own, "or" between
      const list = parts.length > 2 && !parts.some((p) => /[,()]/.test(p)) ? joinAnd(parts, "or") : parts.join(" or ");
      return inside ? "(" + list + ")" : list;
    }
    return parts.join(", ");
  }

  /* The condition in words. opts: {levels: how many filter levels}. */
  function cond(c, opts) {
    if (!c || !c.trim()) return "every item";
    const t = parse(tokens(c));
    return t ? text(t, opts, false) : c;
  }

  /* The items a condition is for, in a few words ("Lem Rune and Pul Rune", "unique Ceremonial Javelin, Ceremonial Bow,
     and 3 more", "rare helms"): the qualities, item names and kinds it asks for (not the ones it rules out), never its
     code. "" when it names none. Used where a sound or icon says what it is for. */
  const QUALS = ["UNI", "SET", "RARE", "CRAFT", "MAG", "NMAG", "SUP", "INF"];
  const KINDS = ["HELM", "CIRC", "CHEST", "SHIELD", "GLOVES", "BOOTS", "BELT", "ARMOR", "AXE", "MACE", "CLUB", "TMACE",
    "HAMMER", "SWORD", "DAGGER", "THROWING", "JAV", "SPEAR", "POLEARM", "BOW", "XBOW", "STAFF", "WAND", "SCEPTER",
    "WEAPON", "ZON", "SOR", "NEC", "DIN", "BAR", "DRU", "SIN", "JEWELRY", "CHARM", "QUIVER", "CLASS"];
  function items(c, max) {
    max = max || 3;
    const t = c && c.trim() ? parse(tokens(c)) : null;
    if (!t) return "";
    const pos = [];
    (function walk(n, neg) {
      if (!n) return;
      if (n.k === "w") { if (!neg) pos.push(n.w); return; }
      if (n.k === "not") { walk(n.x, !neg); return; }
      if (n.k === "group") { walk(n.x, neg); return; }
      walk(n.a, neg);
      walk(n.b, neg);
    })(t, false);
    const names = [], seen = new Set();
    const add = (n) => { if (n && !seen.has(n)) { seen.add(n); names.push(n); } };
    // the rune comparisons as one range where they can all hold ("RUNE>7 RUNE<17": runes Ral to Io), else each
    const rw = pos.filter((w) => RUNE_RE.test(w)), range = rw.length > 1 ? runeRange(rw) : null;
    if (range && range[0] <= range[1]) add(runes(range[0], range[1]));
    for (const w of pos) {
      if (/^[a-z0-9]{3,4}$/.test(w) && !/^\d+$/.test(w)) {
        const b = EZ.items && EZ.items.base && EZ.items.base(w);
        if (b) add(b.name.replace(/ÿc./g, "").split("\n")[0].trim());
      } else if (RUNE_RE.test(w) && !(range && range[0] <= range[1])) add(word(w));
    }
    const q = QUALS.filter((w) => pos.indexOf(w) >= 0).map((w) => PLAIN[w]);
    const qual = q.length ? q.join(" or ") + " " : "";
    if (names.length) {
      const more = names.length - max;
      return qual + joinAnd(more > 0 ? names.slice(0, max).concat([more + " more"]) : names);
    }
    const kinds = KINDS.filter((w) => pos.indexOf(w) >= 0).map(plural);
    if (kinds.length) return qual + joinAnd(kinds.slice(0, max));
    const tier = pos.map((w) => /^MAPTIER([=~])(\d+)(?:-(\d+))?$/.exec(w)).find(Boolean);
    if (tier) return qual + "T" + tier[2] + (tier[3] ? "-T" + tier[3] : "") + " maps";
    if (pos.some((w) => /^MAPTIER/.test(w))) return qual + "maps";
    return q.length ? q.join(" or ") + " items" : "";
  }

  /* What a rule is for, said for a player: its own note where it reads as a name ("Kira's Guardian Tiara"), else the
     items its condition names ("2os" and other shorthand notes give way to the items). */
  function forWhat(cond, comment, max) {
    // a rule's own note in players' words: without "S14:", "Notify for" and the like, and never the filter's shorthand
    // ("2os noneth"), where the items' names say it better (2026-11-15, audit FE-12)
    let c = String(comment || "").replace(/^\/\/\s*/, "").trim()
      .replace(/^S\d+:\s*/, "").replace(/^(?:Notify|Map icons?|Icons?|Notification) for\s+/i, "");
    if (/\b\d+os\b|\bnoneth\b|\bnmag\b|\bclvl\b|\bilvl\b|[<>=]/i.test(c)) c = "";
    if (/^All\b/.test(c)) c = "all" + c.slice(3);
    if (c && c.length < 60 && /^[A-Za-z]/.test(c) && !/^[(!A-Z0-9_ ]+$/.test(c)) return c;
    return items(cond, max);
  }

  /* Whether a condition can hold when some of its words have a known value ({REVEALED: false, BIG_GG: true}): false
     when it never can (another version's rule), else true. AND and OR as BH reads them; other words unknown. */
  function canHold(c, known) {
    const t = c && c.trim() ? parse(tokens(c)) : null;
    if (!t) return true;
    const ev = (n) => {
      if (!n) return null;
      if (n.k === "w") return Object.prototype.hasOwnProperty.call(known, n.w) ? !!known[n.w] : null;
      if (n.k === "group") return ev(n.x);
      if (n.k === "not") { const v = ev(n.x); return v === null ? null : !v; }
      const a = ev(n.a), b = ev(n.b);
      if (n.k === "AND") return a === false || b === false ? false : a === true && b === true ? true : null;
      return a === true || b === true ? true : a === false && b === false ? false : null;
    };
    return ev(t) !== false;
  }

  return {cond, word, tokens, parse, items, forWhat, canHold, PLAIN, plural, joinAnd};
})();

/* ---- tools/editor/items.js ---- */
/* The Filter Editor's items: the catalog the page carries (tools/editor_map.py: the game's bases, unique and set items,
   stats and skills, from docs/) and the items the preview runs through the filter, made the way the game makes them
   (EZ.engine's item: the game's raw stat values, BH's lists).

   An item spec (what the preview keeps and the player edits): {code, quality (NORM SUP INF MAG RARE CRAFT UNI SET),
   uni (a unique or set item's index in the catalog), roll (0..1 within its ranges, 1 = the best), id, eth, sockets,
   filled (items in its sockets), ilvl, stats [[stat, param, value as shown]], qty, gold, rw (a runeword's name),
   corrupt (the corruption outcome, stat 360: it adds that outcome's stats, at roll), desecrate (an amulet's second
   outcome, stat 206), name (a magic or rare item's name), place, discovered, owned, sell, buy, lvlreq}. Left out: the game's defaults (identified when it can't be otherwise, item level 85, no sockets, on the
   ground, discovered). */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.items = (function () {
  "use strict";
  let C = null;
  const NMAG = {NORM: 1, SUP: 1, INF: 1};
  const QUALITY_NAMES = {NORM: "Normal", SUP: "Superior", INF: "Low quality", MAG: "Magic", RARE: "Rare",
                         CRAFT: "Crafted", UNI: "Unique", SET: "Set"};
  const key = (sid, p) => p ? sid + "," + p : String(sid);

  function init(data) {
    if (C) return C;
    const cat = (data && data.catalog) || {bases: [], uniques: [], stats: [], skills: [], baseFields: [], cats: [],
                                            flags: {}};
    const FL = cat.flags;
    const bases = new Map();
    for (const row of cat.bases) {
      const o = {};
      cat.baseFields.forEach((f, i) => { o[f] = row[i]; });
      o.groups = o.groups ? o.groups.split(" ") : [];
      o.types = o.types ? o.types.split(",") : [];
      o.cat = cat.cats[o.cat] || "Other";
      const fl = o.flags;
      Object.assign(o, {canEth: !!(fl & FL.eth), staffmod: !!(fl & FL.staffmod), quest: !!(fl & FL.quest),
                        map: !!(fl & FL.map), stack: !!(fl & FL.stack), spawnable: !!(fl & FL.spawnable),
                        nodur: !!(fl & FL.nodur), alwaysNormal: !!(fl & FL.normal), alwaysMagic: !!(fl & FL.magic),
                        noRare: !!(fl & FL.norare), uniqueOnly: !!(fl & FL.uonly), misc: o.groups.indexOf("MISC") >= 0,
                        armor: o.groups.indexOf("ARMOR") >= 0, weapon: o.groups.indexOf("WEAPON") >= 0});
      if (o.dmg) [o.mindam, o.maxdam, o.min2, o.max2, o.minmis, o.maxmis] = o.dmg;
      o.hand = o.hand || 1;
      bases.set(o.code, o);
    }
    for (const b of bases.values()) {
      const u = b.up && bases.get(b.up);
      b.up = u ? {code: u.code, reqstr: u.reqstr, reqdex: u.reqdex, lvlreq: u.lvlreq} : null;
    }
    const uniques = cat.uniques.map(([kind, name, code, lvlreq, eth, props, set], index) =>
      ({index, kind: kind ? "SET" : "UNI", name, code, lvlreq, eth: !!eth, props, set}));
    const stats = new Map(cat.stats.map(([id, name, shift, pri, text, neg, str2, func, val, dgrp, gfunc, gval, gpos, op,
                                          opParam, gstr2]) =>
      [id, {id, name, shift, pri, text, neg, str2, func, val, dgrp, gfunc, gval, gpos, op, opParam, gstr2: gstr2 || ""}]));
    const skills = new Map(cat.skills.map(([id, name, cls, tab, req]) => [id, {id, name, cls,
      tab: tab === undefined || tab < 0 ? null : tab, req: req || 1}]));
    // the cube's corruption rows: input "weap,sock,rar" = the item type, then the words that narrow it
    const corruptions = (cat.corruptions || []).map(([input, n, sockets, st]) => {
      const [type, ...words] = String(input).split(",");
      return {type, words: new Set(words), n, sockets, stats: st};
    });
    C = {bases, uniques, stats, skills, cats: cat.cats, statMax: cat.statMax || 1023, skillMax: cat.skillMax || 1023,
         townIds: cat.townIds || [1, 40, 75, 103, 109], strings: cat.strings || {}, statPools: cat.statPools || {},
         corruptions, brickFams: cat.brickFams || {}, craftTypes: cat.craftTypes || [],
         extraUniques: cat.extraUniques || []};
    return C;
  }

  const base = (code) => C && C.bases.get(code);
  const unique = (i) => C && C.uniques[i];
  /* Whether an item of this base and quality is always identified: a non-magical one, and a T1-T4 map (those drop
     white; a magic or rare one is made from one in the cube: the author, 2026-11-12). */
  const alwaysId = (b, q) => !!NMAG[q || "NORM"] || !!(b && b.maptier >= 1 && b.maptier <= 4);

  /* The game's name for the item (its string's first line is drawn at the bottom: base first, then the item's own
     name). */
  function gameName(spec, b, u) {
    const q = spec.quality || "NORM", n = b.name;
    if (b.code === "gld") return (spec.gold || 1) + " Gold";
    if (spec.rw) return n + "\n" + spec.rw;
    if (q === "SUP") return "Superior " + n;
    if (q === "INF") return "Cracked " + n;
    if (!spec.id || NMAG[q]) return n;
    if (q === "MAG") return spec.name || n;
    if (q === "RARE" || q === "CRAFT") return n + "\n" + (spec.name || "Grim Visage");
    if (u) return n + "\n" + u.name;
    return n;
  }

  /* The engine's item for a spec (see EZ.engine). Unidentified, an item has none of its own properties (the game
     doesn't send them); a non-magical one is always identified. */
  function make(spec) {
    const b = base(spec.code);
    if (!b) return null;
    const q = spec.quality || "NORM";
    const u = (q === "UNI" || q === "SET") && spec.uni != null ? unique(spec.uni) : null;
    const id = alwaysId(b, q) ? true : spec.id !== undefined ? !!spec.id : false;
    const own = {}, list = {}, stats = {};
    const add = (map, sid, p, v) => { const k = key(sid, p); map[k] = (map[k] || 0) + v; };
    const roll = spec.roll === undefined ? 1 : spec.roll;
    // the item's own properties: a unique's or set item's, the player's (as shown), a corruption; an unidentified
    // item has none the loot filter can read (the game doesn't send them)
    if (u && id && !spec.noProps) {
      for (const [sid, p, lo, hi] of u.props) add(own, sid, p, Math.round(lo + (hi - lo) * roll));
    }
    const shown = (map, list) => {
      for (const [sid, p, v] of list || []) {
        const s = C.stats.get(sid);
        add(map, sid, p || 0, Math.round(v * (1 << (s ? s.shift : 0))));
      }
    };
    // (the item's sockets, stat 194, are the Sockets field's below, never a stat of the list: one kept from before
    // 2026-11-18, when the list offered it too, counts as the field, not on top of it; a weapon's +minimum or +maximum
    // damage brings its two-handed and throwing twins, and +% damage its minimum's percent, as the game's properties
    // do: the stat picker's one choice)
    const mine = (spec.stats || []).filter((x) => x && x[0] !== 194);
    const twins = mine.filter((x) => DAMAGE_TWINS[x[0]] && (x[0] === 17 || b.weapon) &&
      !mine.some((y) => DAMAGE_TWINS[x[0]].indexOf(y[0]) >= 0)).flatMap((x) => DAMAGE_TWINS[x[0]].map((t) => [t, x[1], x[2]]));
    if (id) shown(own, mine.concat(twins));
    // a corruption: its outcome (an amulet's desecration a second one, stat 206) and, identified, its stats
    for (const [field, sid] of [["corrupt", 360], ["desecrate", 206]]) {
      const n = spec[field];
      if (!n) continue;
      own[key(sid, 0)] = n;
      if (id) for (const [s, p, lo, hi] of outcomeStats(spec, b, n)) add(own, s, p, Math.round(lo + (hi - lo) * roll));
    }
    for (const k of Object.keys(own)) stats[k] = own[k];
    // what the socket fillers bring (BH's stat words read them, its special stats' list too)
    const sock = {};
    shown(sock, spec.sockStats);
    for (const k of Object.keys(sock)) stats[k] = (stats[k] || 0) + sock[k];
    // a poison property counts itself (stat 326: the game's poison line and 240's psn tag share the length out over
    // the item's poison properties)
    if ((stats["57"] || stats["58"]) && !stats["326"]) stats["326"] = 1;
    for (const sid of [16, 17, 18, 21, 22, 23, 24, 31, 159, 160]) {
      const v = (own[key(sid, 0)] || 0) + (sock[key(sid, 0)] || 0);
      if (v) list[sid] = v;
    }
    // what the base and the item's state give
    const kept = (spec.stats || []).find((x) => x && x[0] === 194);
    const sockets = Math.max(0, Math.min(Math.max(spec.sockets || 0, kept ? +kept[2] || 0 : 0), 6));
    if (sockets) stats["194"] = (stats["194"] || 0) + sockets;
    if (b.code === "gld") stats["14"] = spec.gold || 1;
    if (b.stack || spec.qty) stats["70"] = spec.qty || 1;
    const eth = !!spec.eth || !!(u && u.eth);
    if (b.dur && !b.nodur) { stats["72"] = b.dur; stats["73"] = b.dur; }
    if (spec.def !== undefined) stats["31"] = spec.def;
    else if (b.armor && b.maxac) {
      const ed = own["16"] || 0, flat = own["31"] || 0;
      let d = b.maxac + (ed > 0 ? 1 : 0);
      // ethereal: +25% (PD2's patch of 2026-09-27: "reduced from 50% to 25%"), defense and weapon damage alike
      if (eth) d = Math.floor(d * 5 / 4);
      stats["31"] = Math.floor(d * (100 + ed) / 100) + flat;
    }
    if (b.weapon && b.dmg) {
      const ethd = (x) => eth ? Math.floor(x * 5 / 4) : x;
      if (b.mindam || b.maxdam) { stats["21"] = ethd(b.mindam) + (own["21"] || 0); stats["22"] = ethd(b.maxdam) + (own["22"] || 0); }
      if (b.min2 || b.max2) { stats["23"] = ethd(b.min2) + (own["23"] || 0); stats["24"] = ethd(b.max2) + (own["24"] || 0); }
      if (b.minmis || b.maxmis) { stats["159"] = ethd(b.minmis) + (own["159"] || 0); stats["160"] = ethd(b.maxmis) + (own["160"] || 0); }
    }
    const disc = (q === "UNI" || q === "SET") ? {
      ALLDISCOVERED: spec.discovered !== false, ANYDISCOVERED: spec.discovered !== false,
      ALLOWNED: spec.owned !== false, ANYOWNED: spec.owned !== false} : {
      ALLDISCOVERED: false, ANYDISCOVERED: false, ALLOWNED: false, ANYOWNED: false};
    return {
      code: b.code, base: b, quality: q, id, eth, rw: !!spec.rw, socketed: Math.min(spec.filled || 0, sockets),
      ilvl: spec.ilvl === undefined ? 85 : spec.ilvl, stats, list, own,
      prefixes: spec.prefixes || [], suffixes: spec.suffixes || [], automod: spec.automod === undefined ? -1 : spec.automod,
      place: spec.place || "GROUND", disc, gameName: gameName(Object.assign({}, spec, {id, quality: q}), b, u),
      lvlreq: spec.lvlreq !== undefined ? spec.lvlreq : Math.max(b.lvlreq || 0, u ? u.lvlreq : 0),
      sell: spec.sell, buy: spec.buy,
    };
  }

  /* A short description of the spec: "Ethereal Superior Thresher, 4 sockets". */
  function describe(spec) {
    const b = base(spec.code);
    if (!b) return spec.code || "?";
    const q = spec.quality || "NORM";
    const u = spec.uni != null ? unique(spec.uni) : null;
    const plain = b.name.replace(/ÿc./g, "");
    const parts = [];
    if (spec.eth) parts.push("Ethereal");
    if (u) parts.push(u.name + (u.name !== plain ? " (" + plain + ")" : ""));
    else {
      if (q !== "NORM" || !b.misc) parts.push(q === "NORM" ? "" : QUALITY_NAMES[q]);
      parts.push(b.code === "gld" ? (spec.gold || 1) + " Gold" : plain);
    }
    let s = parts.filter(Boolean).join(" ");
    if (spec.sockets) s += ", " + spec.sockets + " socket" + (spec.sockets > 1 ? "s" : "");
    if (spec.rw) s += ", " + spec.rw;
    if (!alwaysId(b, q) && !spec.id) s += ", unidentified";
    return s;
  }

  /* Every item the player can pick: [{key, label, sub, spec}], bases (non-magical), then unique and set items. */
  let pickList = null;
  function picks() {
    if (pickList) return pickList;
    const out = [];
    for (const b of C.bases.values()) {
      if (!b.spawnable && !b.quest && b.code !== "gld" && !/^(pk|t[0-9]|bet|ceh|fed|tes|ubr)/.test(b.code)) continue;
      // a unique map's base (every one is called "Map") drops only as its unique: the unique's entry stands for it
      if (b.maptier === 5) continue;
      const plain = b.name.replace(/ÿc./g, "");
      out.push({key: "b:" + b.code, label: plain, sub: b.cat === "Other" ? "Misc" : b.cat, spec: {code: b.code}});
    }
    // bases that share a name (a map of two tiers, PD2's throwing potions beside the old ones): told apart by the
    // map's tier, else the base's code
    const seen = new Map();
    for (const p of out) seen.set(p.label, (seen.get(p.label) || 0) + 1);
    for (const p of out) {
      if (seen.get(p.label) < 2) continue;
      const b = base(p.spec.code);
      p.label += b && b.maptier > 0 ? ` (T${b.maptier})` : ` (${p.spec.code})`;
    }
    for (const u of C.uniques) {
      const b = base(u.code);
      if (!b) continue;
      out.push({key: "u:" + u.index, label: u.name, sub: b.maptier === 5 ? "Unique map" : (u.kind === "SET" ? "Set" :
        "Unique") + " · " + b.name.replace(/ÿc./g, ""), spec: {code: u.code, quality: u.kind, uni: u.index, id: true}});
    }
    // the unique charms and jewel the item table leaves out (Annihilus, Hellfire Torch, Gheed's Fortune, Rainbow Facet;
    // the push audit's ED-02): by name, the unique of their base, as it drops (unidentified: the catalog has none of
    // their stats)
    for (const [kind, name, code] of C.extraUniques) {
      const b = base(code);
      if (!b) continue;
      out.push({key: "x:" + code + ":" + name, label: name, sub: (kind === "SET" ? "Set" : "Unique") + " · " +
        b.name.replace(/ÿc./g, ""), spec: {code, quality: kind, id: false}});
    }
    pickList = out;
    return out;
  }

  /* Search the pick list: the best matches first (whole word starts, then anywhere). */
  function search(text, limit) {
    const q = text.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/);
    const scored = [];
    for (const p of picks()) {
      const hay = (p.label + " " + p.sub + " " + p.spec.code).toLowerCase();
      if (!words.every((w) => hay.indexOf(w) >= 0)) continue;
      const l = p.label.toLowerCase();
      const score = (l === q ? 0 : l.startsWith(q) ? 1 : hay.split(/[\s·(),]+/).some((w) => w.startsWith(words[0])) ? 2 : 3) +
                    (p.key[0] === "b" ? 0 : 0.5);
      scored.push([score, p]);
    }
    scored.sort((a, b) => a[0] - b[0] || a[1].label.localeCompare(b[1].label));
    return scored.slice(0, limit || 30).map((x) => x[1]);
  }

  /* ---------------------------------------------------------------- an item copied in the game

     BH copies the item under the mouse when the player presses Ctrl+C (StashExport::CopyItemJSONToClipboard): its
     base's name (type), quality, item level, place, ethereal, unidentified, sockets, defense, quantity, its own name,
     runeword, the items in its sockets, and its stats (the item's own stat list: a stat's id and value, life and mana
     as shown; skills, skill tabs, class skills, charges and chances to cast by name). */
  const QUALITY_WORDS = {None: "NORM", Inferior: "INF", Normal: "NORM", Superior: "SUP", Magic: "MAG", Set: "SET",
                         Rare: "RARE", Unique: "UNI", Crafted: "CRAFT"};
  const PLACE_WORDS = {Inventory: "INVENTORY", Equip: "EQUIPPED", Belt: "INVENTORY", Cube: "CUBE", Stash: "STASH"};
  const TAB_IDS = {"Bow and Crossbow Skills (Amazon)": 0, "Passive and Magic Skills (Amazon)": 1,
    "Javalin and Spear Skills (Amazon)": 2, "Fire Skills (Sorceress)": 8, "Lightning Skills (Sorceress)": 9,
    "Cold Skills (Sorceress)": 10, "Curses Skills (Necromancer)": 16, "Poison and Bone Skills (Necromancer)": 17,
    "Summoning Skills (Necromancer)": 18, "Combat Skills (Paladin)": 24, "Offensive Auras (Paladin)": 25,
    "Defensive Auras (Paladin)": 26, "Combat Skills (Barbarian)": 32, "Masteries (Barbarian)": 33,
    "Warcries (Barbarian)": 34, "Summoning (Druid)": 40, "Shapeshifting (Druid)": 41, "Elemental (Druid)": 42,
    "Traps (Assassin)": 48, "Shadow Desciplines (Assassin)": 49, "Martial Arts (Assassin)": 50};
  const CLASS_SKILL_IDS = {"Amazon Skills": 0, "Sorceress Skills": 1, "Necromancer Skills": 2, "Paladin Skills": 3,
                           "Barbarian Skills": 4, "Druid Skills": 5, "Assassin Skills": 6};
  const CAST_ON = [[/on attack/i, 195], [/when you kill|on kill/i, 196], [/when you die|on death/i, 197],
                   [/on striking/i, 198], [/level.?up/i, 199], [/when casting|on cast/i, 200], [/when struck/i, 201]];
  const plainName = (s) => String(s || "").replace(/ÿc./g, "").trim().toLowerCase();

  function skillId(name, prefer) {
    const n = plainName(name);
    let best = null;
    for (const s of C.skills.values()) {
      if (plainName(s.name) !== n) continue;
      if (prefer && prefer.has(s.id)) return s.id;
      if (best === null || (s.cls && !C.skills.get(best).cls)) best = s.id;
    }
    return best;
  }

  /* One stat of BH's copy -> [stat, param, value as shown], or a note. oskills: the unique's or set item's own
     table decides between +N to a skill (107) and +N to a skill of another class (97). */
  function gameStat(st, oskills) {
    if (st.stat_id !== undefined) return [+st.stat_id, 0, +st.value];
    if (st.skill !== undefined && st.charges !== undefined) {
      const id = skillId(st.skill);
      const cur = parseInt(String(st.charges), 10);
      return id === null ? "charges of " + st.skill : [204, (id << 6) | ((+st.level || 0) & 63), isNaN(cur) ? 1 : cur];
    }
    if (st.chance !== undefined) {
      const m = CAST_ON.find(([re]) => re.test(st.name || ""));
      const sk = /level \d+ (.+?) (?:on|when)/i.exec(st.name || "");
      const id = sk ? skillId(sk[1]) : null;
      return m && id !== null ? [m[1], (id << 6) | ((+st.level || 0) & 63), +st.chance] : "chance to cast: " + st.name;
    }
    if (st.skill !== undefined && TAB_IDS[st.skill] !== undefined) return [188, TAB_IDS[st.skill], +st.value];
    if (st.skill !== undefined && CLASS_SKILL_IDS[st.skill] !== undefined) return [83, CLASS_SKILL_IDS[st.skill], +st.value];
    if (st.skill !== undefined && /^\+\d+ to /.test(st.name || "")) {
      const id = skillId(st.skill, oskills);
      if (id === null) return "skill " + st.skill;
      return [oskills && oskills.has(id) ? 97 : 107, id, +st.value];
    }
    return st.name ? String(st.name) : "a stat";
  }

  /* BH's Ctrl+C text -> {spec, notes}; throws on text that isn't an item BH copied. */
  function fromGame(text) {
    let o;
    try { o = JSON.parse(String(text).trim()); } catch (e) { throw new Error("That isn't what the game copies (Ctrl+C in game)"); }
    if (Array.isArray(o)) o = o[0];
    if (!o || typeof o !== "object" || typeof o.type !== "string") throw new Error("That isn't an item the game copied");
    const cands = [...C.bases.values()].filter((b) => plainName(b.name) === plainName(o.type));
    if (!cands.length) throw new Error(`No base is called "${o.type}"`);
    const b = cands.find((x) => x.spawnable) || cands[0];
    const quality = o.isGem || o.isRune ? "NORM" : QUALITY_WORDS[o.quality] || "NORM";
    const spec = {code: b.code, quality, ilvl: +o.iLevel || 1, eth: !!o.isEthereal, id: !o.unidentified,
                  sockets: +o.sockets || 0, place: PLACE_WORDS[o.location] || "INVENTORY", stats: [], noProps: true};
    if (o.quantity) spec.qty = +o.quantity;
    if (o.defense) spec.def = +o.defense;
    if (o.isRuneword) spec.rw = String(o.runeword || "Runeword");
    let oskills = null;
    if (quality === "UNI" || quality === "SET") {
      const u = C.uniques.find((x) => x.name === o.name && x.code === b.code) || C.uniques.find((x) => x.name === o.name);
      if (u) {
        spec.uni = u.index;
        oskills = new Set(u.props.filter(([sid]) => sid === 97).map(([, p]) => p));
      }
    } else if (o.name && spec.id) spec.name = String(o.name);
    const notes = [];
    for (const st of o.stats || []) {
      const s = gameStat(st, oskills);
      if (Array.isArray(s)) spec.stats.push(s); else notes.push(s);
    }
    if (Array.isArray(o.socketed) && o.socketed.length) {
      spec.filled = o.socketed.length;
      spec.sockStats = [];
      let plain = 0;
      for (const f of o.socketed) {
        if (!f.stats) { plain++; continue; }
        for (const st of f.stats) {
          const s = gameStat(st, null);
          if (Array.isArray(s)) spec.sockStats.push(s);
        }
      }
      if (plain) notes.push(`${plain} socketed rune${plain > 1 ? "s or gems" : " or gem"}: the game's copy leaves out what they add`);
    }
    return {spec, notes};
  }

  /* ItemStatCost's descfunc forms (shop_map.describe): the value before (descval 1) or after (2) the string. */
  function describeStat(func, val, pos, s2, v) {
    const plus = v >= 0 ? "+" : "";
    if (pos.indexOf("%d") >= 0) return pos.replace("%d", String(v)).replace(/%%/g, "%");
    const forms = {1: plus + v, 2: v + "%", 3: String(v), 4: plus + v + "%", 5: v + "%", 6: plus + v, 7: v + "%",
                   8: plus + v + "%", 9: String(v), 12: plus + v, 19: String(v), 20: "-" + v + "%"};
    const n = forms[func] !== undefined ? forms[func] : String(v);
    let text = val === 0 ? pos : val === 2 ? pos + " " + n : n + " " + pos;
    if (func >= 6 && func <= 9 && s2) text += " " + s2;
    return text;
  }

  /* A stat's line as the game words it (shop_map.stat_text): v as shown; clvl for the per-level stats. */
  function statLine(sid, p, v, clvl) {
    const st = C.stats.get(sid);
    if (!st || !st.func) return statLabel(sid, p, v);
    if (st.op === 2 && clvl) v = Math.floor(v * clvl / (1 << st.opParam));  // per level, at the character's level
    const S = (k) => C.strings[k] || "";
    const plus = v >= 0 ? "+" : "";
    const sk = (id) => { const s = C.skills.get(id); return s ? s.name : String(id); };
    switch (st.func) {
      case 13: return plus + v + " " + S("class:" + p + ":StrAllSkills");
      case 14: {
        const cls = p >> 3, tab = p & 7;
        return S("class:" + cls + ":StrSkillTab" + (tab + 1)).replace("%d", String(v)) + " " + S("class:" + cls + ":StrClassOnly");
      }
      case 27: {
        const s = C.skills.get(p), cls = s ? CLASS_CODES.indexOf(s.cls) : -1;
        return plus + v + " to " + sk(p) + (cls >= 0 ? " " + S("class:" + cls + ":StrClassOnly") : "");
      }
      case 28: return plus + v + " to " + sk(p);
      case 24: return "Level " + (p & 63) + " " + sk(p >> 6) + " " + st.text.replace("%d", String(v)).replace("%d", String(v));
      case 15: return st.text.replace("%d%%", v + "%").replace("%d", String(p & 63)).replace("%s", sk(p >> 6));
      case 16: return st.text.replace("%d", String(v)).replace("%s", sk(p));
    }
    if (sid === 17) return "+" + v + "% Enhanced Damage";
    return describeStat(st.func, st.val, sid === 7 || sid === 9 || v >= 0 ? st.text : st.neg, st.str2, v);
  }
  const CLASS_CODES = ["ama", "sor", "nec", "pal", "bar", "dru", "ass"];

  /* ---------------------------------------------------------------- elemental damage

     An element's damage is two stats, its minimum and maximum (cold and poison also a length in frames, poison the
     number of its properties too, stat 326), which the game words as one line where the item has both, at the
     minimum's place (BH's hover box, Item.cpp BHOnDamagePropertyBuild, with the game's strModFireDamage / ...Range
     strings): "Adds 3-8 cold damage", "+8 fire damage" (a minimum at least the maximum: the maximum); poison is damage a
     frame in 256ths over its length, shared out over its properties: 105 a frame over 50 frames is "+21 poison damage
     over 2 seconds", as 240's psn tag works it out. With one of minimum and maximum, that stat's own line. The preview's
     stat picker offers each element as its line (2026-11-18, the author: "The poison damage is generally more relevant
     than the poison damage length of time"). */
  const ELEMENTS = [
    {key: "fire", min: 48, max: 49, word: "fire"},
    {key: "light", min: 50, max: 51, word: "lightning"},
    {key: "magic", min: 52, max: 53, word: "magic"},
    {key: "cold", min: 54, max: 55, len: 56, word: "cold"},
    {key: "poison", min: 57, max: 58, len: 59, count: 326, word: "poison"},
  ];
  const ELEMENT_OF = new Map();
  for (const el of ELEMENTS) for (const s of [el.min, el.max, el.len, el.count]) if (s) ELEMENT_OF.set(s, el);
  const poisonShown = (raw, frames) => Math.floor((raw * frames + 128) / 256);
  /* An element's line from its stats (v: stat -> the game's value), or null where the game writes its stats' own lines
     (one of minimum and maximum; poison with no length: the editor's unique table has none). */
  function damageText(el, v) {
    const lo = v(el.min), hi = v(el.max);
    if (!lo || !hi) return null;
    if (el.count) {
      const len = Math.trunc(v(el.len) / Math.max(1, v(el.count)));
      if (len <= 0) return null;
      const a = poisonShown(lo, len), z = poisonShown(hi, len), s = Math.trunc(len / 25);
      return a >= z ? `+${z} poison damage over ${s} seconds` : `Adds ${a}-${z} poison damage over ${s} seconds`;
    }
    return lo >= hi ? `+${hi} ${el.word} damage` : `Adds ${lo}-${hi} ${el.word} damage`;
  }
  /* An element as the picker offers it, from this kind of item's affix rolls (pool: stat -> [lowest, highest]):
     {id (its minimum's), name, rolls (their words), damage: {key, poison, min / max [lowest, highest] or total and
     seconds for poison, len (a cold length)}}. */
  function damageChoice(el, pool) {
    const r = (sid) => pool.get(sid) || null;
    const span = (x) => x[0] === x[1] ? String(x[0]) : x[0] + " to " + x[1];
    const c = {id: el.min, param: false, range: null, rolls: "", damage: {key: el.key, poison: !!el.count}};
    if (el.count) {
      const lo = r(el.min), hi = r(el.max), len = r(el.len) || [50, 50];
      const secs = [Math.trunc(len[0] / 25), Math.trunc(len[1] / 25)];
      c.name = "+X poison damage over Y seconds";
      c.damage.seconds = Math.max(1, secs[1]);
      if (lo && hi) {
        c.damage.total = [poisonShown(lo[0], len[0]), poisonShown(hi[1], len[1])];
        c.rolls = "rolls " + span(c.damage.total) + " over " + span(secs) + " seconds";
      }
      return c;
    }
    c.name = "Adds X-Y " + el.word + " damage";
    c.damage.min = r(el.min);
    c.damage.max = r(el.max);
    if (el.len) c.damage.len = (r(el.len) || [25, 25])[1];
    c.rolls = [c.damage.min ? "minimum " + span(c.damage.min) : "", c.damage.max ? "maximum " + span(c.damage.max) : ""]
      .filter(Boolean).join(", ");
    return c;
  }
  /* The stats a damage choice adds, as the game holds them: o {min, max}, or for poison {damage (as its line shows it),
     seconds} (the least damage a frame that shows it, 25 frames a second, at most 10 seconds, one poison property);
     [] for no damage. */
  function damageStats(c, o) {
    const el = ELEMENTS.find((x) => x.key === (c && c.damage ? c.damage.key : ""));
    if (!el) return [];
    if (el.count) {
      const n = Math.round(+o.damage || 0);
      if (!(n > 0)) return [];
      const len = Math.max(1, Math.min(10, Math.round(+o.seconds || 0))) * 25;
      const raw = Math.max(1, Math.ceil((n * 256 - 128) / len));
      return [[el.min, 0, raw], [el.max, 0, raw], [el.len, 0, len], [el.count, 0, 1]];
    }
    const out = [];
    const lo = Math.max(0, Math.round(+o.min || 0)), hi = Math.max(0, Math.round(+o.max || 0));
    if (lo) out.push([el.min, 0, lo]);
    if (hi) out.push([el.max, 0, hi]);
    if (out.length && el.len) out.push([el.len, 0, c.damage.len || 25]);
    return out;
  }
  /* The item's stat list as the preview's chips: [{text, at (the list's indices it stands for), title}], an
     element's stats one chip in the game's words where it writes one line. */
  function statChips(list) {
    const out = [], groups = new Map();
    (list || []).forEach((x, i) => {
      if (!x) return;
      const el = ELEMENT_OF.get(x[0]);
      if (!el) {
        out.push({text: statText(x[0], x[1], x[2]), at: [i], title: "stat " + x[0] + (x[1] ? ", " + x[1] : "")});
        return;
      }
      let g = groups.get(el.key);
      if (!g) { g = {el, at: [], vals: {}}; groups.set(el.key, g); out.push(g); }
      g.at.push(i);
      g.vals[x[0]] = (g.vals[x[0]] || 0) + (+x[2] || 0);
    });
    return out.map((g) => {
      if (!g.el) return g;
      const v = (s) => g.vals[s] || 0, el = g.el;
      let text = damageText(el, v);
      if (text === null) {
        text = [el.min, el.max].filter(v).map((s) => statText(s, 0, v(s)))
          .concat(el.len && v(el.len) ? [(el.count ? "poison" : "chill") + " length " + v(el.len) + " frames"] : [])
          .concat(el.count && v(el.count) ? ["poison count " + v(el.count)] : [])
          .join(", ");
      }
      return {text, at: g.at, title: "stats " + Object.keys(g.vals).join(", ")};
    });
  }

  /* The affix lines of an item, top first (highest descpriority first; a group of equal values as its one line). */
  function statLines(it, clvl) {
    return statEntries(it, clvl).map((e) => e.text);
  }
  /* The same as {pri, text}; withCorrupted: the game's red Corrupted line too (stat 360, descpriority 246), which
     sorts with them: under Mirrored, Treacherous, Heroic and Fortified (250-248), over every affix, so right under the
     filter's description (the author's screenshots: a corrupted rare T3 map, The Stone of Jordan). */
  function statEntries(it, clvl, withCorrupted) {
    const own = Object.keys(it.own).map((k) => { const [s, p] = k.split(","); return [+s, +(p || 0), it.own[k]]; })
      .filter(([s, , v]) => v && (!HIDDEN_STATS.has(s) || (withCorrupted && s === 360)) && C.stats.get(s));
    const shown = (s, v) => Math.trunc(v / (1 << ((C.stats.get(s) || {}).shift || 0)));
    const groups = {};
    for (const [s, , v] of own) { const g = C.stats.get(s).dgrp; if (g) (groups[g] = groups[g] || []).push([s, v]); }
    const members = {};
    for (const st of C.stats.values()) if (st.dgrp) (members[st.dgrp] = members[st.dgrp] || []).push(st.id);
    own.sort((x, y) => (C.stats.get(y[0]).pri - C.stats.get(x[0]).pri) || (y[0] - x[0]) || (y[1] - x[1]));
    const out = [], done = new Set();
    const ownValue = (sid) => it.own[String(sid)] || 0;
    for (const [s, p, v] of own) {
      if (done.has(s + "," + p)) continue;
      const st = C.stats.get(s), g = st.dgrp;
      // an element's damage: one line at its minimum's place where the game writes one (damageText); its length and
      // the poison count are never a line of their own
      const el = ELEMENT_OF.get(s);
      if (el) {
        if (s === el.len || s === el.count) continue;
        const t = damageText(el, ownValue);
        if (t !== null) {
          done.add(el.min + ",0").add(el.max + ",0");
          out.push({pri: st.pri, text: t});
          continue;
        }
      }
      if (g && groups[g].length === members[g].length && new Set(groups[g].map((x) => x[1])).size === 1) {
        for (const m of members[g]) done.add(m + ",0");
        out.push({pri: st.pri, text: describeStat(st.gfunc, st.gval, st.gpos, st.gstr2, shown(s, v))});
        continue;
      }
      out.push({pri: st.pri, text: statLine(s, p, shown(s, v), clvl)});
    }
    return out;
  }

  /* A stat in words: "+1 to Lightning Skills (Sorceress)", "+40 to Life", "+3 to Nova". */
  function statLabel(sid, p, v) {
    const sk = (id) => { const s = C.skills.get(id); return s ? s.name : "skill " + id; };
    const plus = (v >= 0 ? "+" : "") + v;
    if (sid === 107 || sid === 97) return `${plus} to ${sk(p)}${sid === 97 ? " (any class)" : ""}`;
    if (sid === 83) return `${plus} to ${Object.keys(CLASS_SKILL_IDS).find((k) => CLASS_SKILL_IDS[k] === p) || "class " + p}`;
    if (sid === 188) return `${plus} to ${Object.keys(TAB_IDS).find((k) => TAB_IDS[k] === p) || "skill tab " + p}`;
    if (sid === 204) return `Level ${p & 63} ${sk(p >> 6)} (${v} charges)`;
    if (sid >= 195 && sid <= 201) return `${v}% chance to cast level ${p & 63} ${sk(p >> 6)}`;
    const s = C.stats.get(sid);
    const text = s && s.text ? cleanText(s.text) : (s ? s.name : "stat " + sid);
    if (/%\+?d/.test(text)) return text.replace(/%\+d/, plus).replace(/%d/, String(v)).replace(/%%/g, "%");
    return `${plus} ${text}${p ? " (" + p + ")" : ""}`;
  }
  /* A stat's text without the game's color codes and a closing colon ("ÿc0Monster Density:ÿc3"). */
  const cleanText = (t) => String(t).replace(/ÿc./g, "").replace(/:\s*$/, "").replace(/\s+/g, " ").trim();

  /* ---------------------------------------------------------------- the hover box

     The game's hover box as one string drawn bottom up (shop_map.tooltip's order): the sockets line, the affix lines
     (blue), the filter's description (its first line lowest), the item and affix level, the base lines, the name, the
     Cost in a shop; a color carries on to the line above. */
  const QUALITY_TINT = {UNI: "2B2215", SET: "1C3418", RARE: "31311E", CRAFT: "2F2102", MAG: "1D1D31"};
  const CLASS_ONLY = [10917, 10918, 10919, 10920, 10921, 10922, 10923];
  const HIDDEN_STATS = new Set([14, 16, 17, 18, 21, 22, 23, 24, 31, 70, 72, 73, 92, 159, 160, 194, 356, 360]);

  function hoverText(it, r, ctx, opts) {
    opts = opts || {};
    const b = it.base, S = (id) => C.strings[id] || "";
    const W = "\u00ffc0", BLUE = "\u00ffc3", RED = "\u00ffc1", GRAY = "\u00ffc5";
    const v = (sid, p) => it.stats[p ? sid + "," + p : String(sid)] || 0;
    const shown = (sid, p) => {
      const s = C.stats.get(sid);
      return Math.trunc(v(sid, p) / (1 << (s ? s.shift : 0)));
    };
    const up = [];  // bottom first
    if (it.eth) up.push(BLUE + S(22745));
    if (v(194)) up.push(BLUE + S(3453) + " (" + v(194) + ")");
    if (it.id) {
      // the affix lines by the game's descpriority, the red Corrupted line (246) and the Enhanced Damage / Defense
      // line (17: 129, 16: 74) among them
      const ed = it.base.armor ? shown(16, 0) : shown(17, 0);
      const lines = statEntries(it, ctx && ctx.clvl, true);
      if (ed) {
        const pri = (C.stats.get(it.base.armor ? 16 : 17) || {}).pri || 0;
        const k = lines.findIndex((e) => e.pri < pri);
        lines.splice(k < 0 ? lines.length : k, 0, {pri, text: "+" + ed + "% Enhanced " + (it.base.armor ? "Defense" : "Damage")});
      }
      for (const e of lines.reverse()) up.push(BLUE + e.text);
    } else if (v(360)) up.push(RED + "Corrupted");  // under the filter's description
    if (r && r.desc) for (const l of r.desc.split("\n")) up.push(l);
    if (opts.itemLevel) up.push(W + "Item Level: " + it.ilvl);
    const base = [];  // top first
    if (b.armor && v(31)) base.push(W + S(3461) + " " + (it.own["16"] || it.own["31"] ? BLUE : W) + v(31));
    if (b.groups.indexOf("SHIELD") >= 0 && b.block) base.push(W + S(11018) + W + b.block + "%");
    if (b.weapon && b.dmg) {
      const ed = it.own["17"] || 0, col = ed || it.own["21"] || it.own["22"] ? BLUE : W;
      const dmg = (lo, hi) => [Math.floor(lo * (100 + ed) / 100) + (it.own["21"] || 0),
                               Math.floor(hi * (100 + ed) / 100) + (it.own["22"] || 0)];
      if ((b.min2 || b.max2) && b.hand & 2) { const [lo, hi] = dmg(b.min2, b.max2); base.push(W + S(3466) + " " + col + lo + " " + S(3464) + " " + hi); }
      if ((b.mindam || b.maxdam) && b.hand & 1) { const [lo, hi] = dmg(b.mindam, b.maxdam); base.push(W + S(3465) + " " + col + lo + " " + S(3464) + " " + hi); }
      if (b.throw && (b.minmis || b.maxmis)) base.push(W + S(3467) + " " + b.minmis + " " + S(3464) + " " + b.maxmis);
    }
    if (b.dur && !b.nodur) base.push(W + S(3457) + " " + b.dur + " " + S(3463) + " " + b.dur);
    if (b.cls >= 0) base.push((ctx && ctx.cls === b.cls ? W : RED) + S(CLASS_ONLY[b.cls]));
    if (b.reqdex) base.push(W + S(3459) + " " + b.reqdex);
    if (b.reqstr) base.push(W + S(3458) + " " + b.reqstr);
    if (it.lvlreq > 1) base.push((ctx && ctx.clvl >= it.lvlreq ? W : RED) + S(3469) + " " + it.lvlreq);
    for (const l of base.reverse()) up.push(l);
    for (const l of (r && r.name ? r.name : it.gameName || "").split("\n")) up.push(l);
    return up.join("\n");
  }

  /* A stat with its value as the game words it on the item, without color codes ("Players have -20% Fire Resist",
     "Map contains Stygian Dolls", "Magic Find: +40%"); one with a skill, class or tab, or with no line of its own, as
     statLabel words it. */
  const SKILL_STATS = new Set([83, 97, 107, 188, 195, 196, 197, 198, 199, 200, 201, 204]);
  /* Stats the preview's stat list never offers: the item's sockets (194, and 479, the "Socketed [1]" line some uniques
     show) are its Sockets field (2026-11-18, the author: "Do we need to have a sockets field and then a stat
     selection for numsockets?"). */
  const NOT_LISTED = new Set([194, 479]);
  function statText(sid, p, v) {
    const st = C.stats.get(sid);
    if (!st || !st.func || SKILL_FUNCS.has(st.func) || SKILL_STATS.has(sid)) return statLabel(sid, p, v);
    const t = cleanText(statLine(sid, p, v));
    return /%[+0-9]*[a-z]/i.test(t) ? statLabel(sid, p, v) : t;
  }

  /* A stat's name in the picker: its line with X for the value (the sign a map's roll has: "Players have -X% Fire
     Resist"), else its text without the value's codes, else its name in the game's tables. A stat about a skill,
     class or tab asks for it by name once picked (paramKind), so its name says only what it is (the author,
     2026-11-18: "+X to Class Skills and +X to Tab Skills"). PICK_NAMES: names of the picker's own where the game's
     line reads badly ("Requirements +X%" rolls -50 to -20: the author, 2026-11-18, "better worded as X%
     Requirements"). */
  const SKILL_TEXT = {83: "+X to Class Skills", 97: "+X to a skill of any class", 107: "+X to a skill",
                      151: "An aura when equipped", 188: "+X to Tab Skills", 191: "A skill when equipped",
                      204: "Charges of a skill"};
  // (an element's damage stats are one choice each, its line: damageChoice)
  const PICK_NAMES = {91: "X% Requirements"};
  /* +X to Minimum / Maximum Damage: the game's property sets the stat with its two-handed and throwing twins on a
     weapon, and +X% Enhanced Damage sets the minimum's percent with the maximum's on any item (tools/pd2_data.py
     mod_stats): one line in the game, the picker's one choice (GE-14). */
  const DAMAGE_TWINS = {17: [18], 21: [23, 159], 22: [24, 160]};
  const TWIN_OF = new Map([[18, 17], [23, 21], [159, 21], [24, 22], [160, 22]]);
  const NO_LINE = / \(no line in the game\)$/;
  function choiceName(s) {
    if (PICK_NAMES[s.id]) return PICK_NAMES[s.id];
    if (SKILL_FUNCS.has(s.func) || SKILL_STATS.has(s.id)) {
      const t = SKILL_TEXT[s.id] || cleanText(s.text || s.name).replace(/%d%%/g, "X%")
        .replace(/level %d %s/gi, "a skill").replace(/%d %s/g, "X a skill").replace(/%\+?d/g, "X").replace(/%s/g, "a skill")
        .replace(/%%/g, "%");
      return t[0].toUpperCase() + t.slice(1);
    }
    if (s.func) {
      const roll = EZ.maps && EZ.maps.rollOf ? EZ.maps.rollOf(s.id) : undefined;
      const t = statText(s.id, 0, roll < 0 ? -7777 : 7777);
      if (t) return t.replace(/7777/g, "X").replace(/^./, (c) => c.toUpperCase());
    }
    const t = s.text ? cleanText(s.text).replace(/%[a-z0-9+]+/gi, "").replace(/\s+/g, " ").trim() : "";
    if (t) return t[0].toUpperCase() + t.slice(1);
    // a stat the game shows no line for: its name in the game's tables, made readable ("item_extra_charges")
    const n = String(s.name).replace(/^item_/, "").replace(/_/g, " ");
    return n[0].toUpperCase() + n.slice(1) + " (no line in the game)";
  }

  /* ---------------------------------------------------------------- corruption

     The outcomes the cube gives an item (docs/pd2-corruptions.tsv, and a map's docs/pd2-map-corruptions.tsv): the
     rows of its item type (or a unique of its own, Annihilus) that fit its sockets (nos / sock); where some name its
     quality (a non-magical item's sockets, a socketed item's own outcomes), those alone, else the rows that name
     none. One per outcome, a socket outcome with its most sockets: [{n, sockets, stats, name}] by name. */
  const QWORD = {NORM: "nor", SUP: "hiq", INF: "low", MAG: "mag", RARE: "rar", SET: "set", UNI: "uni", CRAFT: "crf"};
  const QWORDS = new Set(Object.values(QWORD));
  function rowsFor(spec, b) {
    if (!C || !b) return [];
    const types = new Set(b.types), q = spec.quality || "NORM", sock = (spec.sockets || 0) > 0;
    const u = (q === "UNI" || q === "SET") && spec.uni != null ? unique(spec.uni) : null;
    // (a cube input names an item type or a base: rings' rows are "rin", amulets' "amul"; Annihilus its unique)
    const fits = C.corruptions.filter((r) => (types.has(r.type) || r.type === b.code || (u && r.type === u.name)) &&
      !(r.words.has("nos") && sock) && !(r.words.has("sock") && !sock));
    const named = (r) => [...r.words].some((w) => QWORDS.has(w));
    const own = fits.filter((r) => r.words.has(QWORD[q]));
    return own.length ? own : fits.filter((r) => !named(r));
  }
  function corruptionsFor(spec) {
    const b = base(spec && spec.code);
    const by = new Map();
    for (const r of rowsFor(spec, b)) {
      const o = by.get(r.n);
      if (o) o.sockets = Math.max(o.sockets, r.sockets);
      else by.set(r.n, {n: r.n, sockets: r.sockets, stats: r.stats});
    }
    const list = [...by.values()].map((o) => Object.assign(o, {name: outcomeName(o)}));
    const twice = new Set(list.filter((o) => list.some((x) => x !== o && x.name === o.name)));
    for (const o of twice) o.name += " (outcome " + o.n + ")";
    return list.sort((x, y) => (y.sockets ? 1 : 0) - (x.sockets ? 1 : 0) || x.name.localeCompare(y.name));
  }
  /* An outcome's stats for the item: its own rows', else any row of its item type with that outcome (the item has
     changed since: sockets added, say). */
  function outcomeStats(spec, b, n) {
    const r = rowsFor(spec, b).find((x) => x.n === n) ||
      C.corruptions.find((x) => x.n === n && (b.types.indexOf(x.type) >= 0 || x.type === b.code));
    return r ? r.stats : [];
  }
  /* An outcome in the game's words, each stat's roll as a range ("+5-8% to all Resistances", "+1 to Area Level,
     Monster Density: +15-20%"): a group the game words as one line (all resistances, all attributes) as one. */
  function outcomeName(o) {
    if (!o.stats.length) return o.sockets ? `Sockets (up to ${o.sockets})` : "Corrupted";
    const shown = o.stats.map(([sid, p, lo, hi]) => {
      const sh = (C.stats.get(sid) || {}).shift || 0;
      const a = Math.trunc(lo / (1 << sh)), z = Math.trunc(hi / (1 << sh));
      return {sid, p, a: Math.min(a, z), z: Math.max(a, z)};
    });
    // a stand-in value per range, so the text can be worded and the range put in after
    const ranges = [], at = (x) => {
      const k = x.a + ":" + x.z;
      let i = ranges.findIndex((r) => r.k === k);
      if (i < 0) { ranges.push({k, a: x.a, z: x.z}); i = ranges.length - 1; }
      return (x.z < 0 ? -1 : 1) * (7701 + i);
    };
    const parts = [], done = new Set();
    const members = {};
    for (const st of C.stats.values()) if (st.dgrp) (members[st.dgrp] = members[st.dgrp] || []).push(st.id);
    for (const x of shown) {
      const st = C.stats.get(x.sid);
      const g = st && st.dgrp;
      if (g && !done.has("g" + g) && members[g].every((m) => shown.some((y) => y.sid === m && y.a === x.a && y.z === x.z))) {
        members[g].forEach((m) => done.add(m + ",0"));
        done.add("g" + g);
        parts.push(cleanText(describeStat(st.gfunc, st.gval, st.gpos, st.gstr2, at(x))));
        continue;
      }
      // (+% damage is two stats, maximum and minimum, the game's one line)
      if (done.has(x.sid + "," + x.p) || (x.sid === 18 && shown.some((y) => y.sid === 17))) continue;
      done.add(x.sid + "," + x.p);
      parts.push(statText(x.sid, x.p, at(x)));
    }
    const range = (r) => r.a === r.z ? String(Math.abs(r.a)) : Math.abs(r.z < 0 ? r.z : r.a) + "-" +
      Math.abs(r.z < 0 ? r.a : r.z);
    return [...new Set(parts)].map((t) => t.replace(/77(\d\d)/g, (m, d) => {
      const r = ranges[+d - 1];
      return r ? range(r) : m;
    })).join(", ");
  }

  /* The stats to pick from, as {id, name, range: [lowest, highest] as an item shows them, or null; param: it asks a
     skill, class or tab} by name: the ones an item of this kind can have, with their rolls on it (its affixes,
     automagic, corruptions, crafts, and a unique's or set item's own: statPools), or every stat (all, or no item
     given; the rolls where the item can have it). One choice per line the game shows (the additions audit, GE-14,
     2026-11-23): "+X to Maximum Damage" is the maximum damage and its two-handed and throwing twins, "+X% Enhanced
     Damage" the maximum's and the minimum's percent (make() adds the twins, as the game's properties do), and a stat
     the game shows no line for comes only in the list of every stat. Two that still read the same (in that list) get
     their stat number. An element's damage is one choice, its
     line (damageChoice: {rolls, damage}), with its rolls from the affixes (a unique's poison has no length in the
     catalog). */
  function statChoices(spec, all) {
    const b = spec && base(spec.code);
    const ranges = new Map(), pool = new Map();
    const widen = (sid, a, z) => {
      const old = ranges.get(sid);
      ranges.set(sid, old ? [Math.min(old[0], a, z), Math.max(old[1], a, z)] : [Math.min(a, z), Math.max(a, z)]);
    };
    if (b) {
      for (const [sid, a, z] of C.statPools[b.types.join(",")] || []) {
        widen(sid, a, z);
        pool.set(sid, [Math.min(a, z), Math.max(a, z)]);
      }
      const u = (spec.quality === "UNI" || spec.quality === "SET") && spec.uni != null ? unique(spec.uni) : null;
      for (const ps of u ? [u.props] : C.uniques.filter((x) => x.code === b.code).map((x) => x.props)) {
        for (const [sid, , lo, hi] of ps) {
          const sh = (C.stats.get(sid) || {}).shift || 0;  // (a unique's rolls are the game's values)
          widen(sid, Math.trunc(lo / (1 << sh)), Math.trunc(hi / (1 << sh)));
        }
      }
    }
    const out = [];
    for (const s of C.stats.values()) {
      if (NOT_LISTED.has(s.id) || ELEMENT_OF.has(s.id) || TWIN_OF.has(s.id)) continue;
      const twins = DAMAGE_TWINS[s.id] || [];
      if (b && !all && !ranges.has(s.id) && !twins.some((t) => ranges.has(t))) continue;
      const name = choiceName(s);
      if (b && !all && NO_LINE.test(name)) continue;
      let range = ranges.get(s.id) || null;
      for (const t of twins) {
        const r = ranges.get(t);
        if (r) range = range ? [Math.min(range[0], r[0]), Math.max(range[1], r[1])] : r.slice();
      }
      out.push({id: s.id, name, range, param: SKILL_FUNCS.has(s.func) || SKILL_STATS.has(s.id)});
    }
    for (const el of ELEMENTS) {
      if (b && !all && !ranges.has(el.min) && !ranges.has(el.max)) continue;
      out.push(damageChoice(el, pool));
    }
    const n = new Map();
    for (const c of out) n.set(c.name.toLowerCase(), (n.get(c.name.toLowerCase()) || 0) + 1);
    for (const c of out) if (n.get(c.name.toLowerCase()) > 1) c.name += " (stat " + c.id + ")";
    return out.sort((x, y) => x.name.localeCompare(y.name));
  }

  /* A stat's name as the game words it on an item, its value as X ("+X to Vitality", "X% Deadly Strike", "Cannot Be
     Frozen"), or "" for a stat the game shows no line for, or one about a skill (the skill kinds of the pickers). */
  const SKILL_FUNCS = new Set([13, 14, 15, 16, 24, 27, 28]);
  function statTitle(sid) {
    const st = C && C.stats.get(sid);
    if (!st || !st.text || SKILL_FUNCS.has(st.func) || HIDDEN_STATS.has(sid)) return "";
    if (!st.func) return /%/.test(st.text) ? "" : st.text;
    const t = describeStat(st.func, st.val, st.text, st.str2, 7777);
    if (/%[+0-9]*[a-z]/i.test(t)) return "";  // a form the pickers can't word
    return t.replace(/7777/g, "X");
  }

  /* Whether a base is of a kind that comes in qualities (weapons, armor, rings, amulets, charms, jewels, maps, arrows
     and bolts): everything else (gems, runes, potions, keys, PD2 items, quest items...) is always a normal item. The
     qualities it really drops in are qualityList's (a throwing potion only normal, Band of Skulls' base only unique);
     an item change's lines are worked out on this test (overrides.js partials), so a change builds as it always has. */
  function qualities(b) {
    return !!b && (b.armor || b.weapon || b.map || b.code === "jew" || b.groups.indexOf("CHARM") >= 0 ||
                   b.groups.indexOf("JEWELRY") >= 0 || b.groups.indexOf("QUIVER") >= 0);
  }

  /* The qualities a base drops in, normal first (2026-11-27, the author: "small large and grand charms can only ever
     be magic or unique, not normal"). Weapons and armor: every one (a unique or set item upgraded in the cube sits on
     another base than its row's); a T1-T4 map: white, magic or rare. Otherwise as the base's own item type says
     (ItemTypes' Normal, Magic and Rare columns, the catalog's flags from tools/editor_map.py): a throwing potion
     only normal (2026-11-27, the push audit's ED-01), charms, rings, amulets and jewels always magic or better, charms
     never rare; crafted where a cube recipe crafts the base's item type (docs/pd2-crafts.tsv: rings, amulets,
     quivers); unique and set where the game has one of the base (the item table's, and the charms' and jewel's it
     leaves out: extraUniques). A base that drops only as its unique (uniqueOnly: a unique map, a quest item with a
     unique row, Band of Skulls' and The Third Eye's bases): those alone. A base of one quality (gems, runes,
     potions, keys...): ["NORM"]. */
  const ALL_QUALITIES = ["NORM", "SUP", "INF", "MAG", "RARE", "CRAFT", "UNI", "SET"];
  function qualityList(b) {
    if (!b || !qualities(b) || b.alwaysNormal) return ["NORM"];
    const rows = ["UNI", "SET"].filter((k) => C.uniques.some((u) => u.code === b.code && u.kind === k) ||
      C.extraUniques.some(([kind, , code]) => code === b.code && kind === k));
    if (b.uniqueOnly && rows.length) return rows;
    if (b.armor || b.weapon) return ALL_QUALITIES.slice();
    if (b.maptier >= 1 && b.maptier <= 4) return ["NORM", "MAG", "RARE"];
    const out = b.alwaysMagic ? ["MAG"] : ["NORM", "MAG"];
    if (!b.noRare) out.push("RARE");
    if (b.types.some((t) => C.craftTypes.indexOf(t) >= 0)) out.push("CRAFT");
    return out.concat(rows);
  }
  /* A spec made to fit its base's qualities: an impossible one (a normal charm) becomes the base's first; on a base
     that drops only as its unique, that unique where it is the base's only one (the Horadric Staff). */
  function fitQuality(spec) {
    const b = spec && base(spec.code);
    if (!b || spec.uni != null) return spec;
    const list = qualityList(b);
    if (list.indexOf(spec.quality || "NORM") < 0) spec.quality = list[0];
    const own = b.uniqueOnly ? C.uniques.filter((u) => u.code === b.code && u.kind === spec.quality) : [];
    if (own.length === 1) spec.uni = own[0].index;
    return spec;
  }

  /* The sections of the preview's stat picker on gear (2026-11-18, the author: "go ahead with these sections"), in
     the list's order, and how a stat is put in one: by ItemStatCost's own names, the first that matches (Offense
     last, its "dam" would take damage reduction and damage taken as mana; the author: "Offense instead of Damage").
     Anything else: "Other stats" (light radius, requirements, sockets, durability, stamina...). */
  const GEAR_SECTIONS = ["Skills", "Charges and procs", "Attributes", "Life and mana", "Resistances", "Offense", "Speed",
                         "Defense", "Find"];
  const GEAR_MATCH = [
    ["Skills", /^item_(addclassskills|nonclassskill|singleskill|allskills|addskill_tab|elemskill(_\w+)?|aura|skillonequip|leap_speed)$|^(extra_(?!blood)\w+|max_curses|no_wolves|joustreduction\w*|gustreduction|blood_warp_life_reduction|eaglehorn_raven|es_efficiency)$/],
    ["Charges and procs", /^item_(skillon\w+|charged_skill)$/],
    ["Attributes", /^(strength|energy|dexterity|vitality)$|^item_(strength|energy|dexterity|vitality)_perlevel$/],
    ["Life and mana", /^(maxhp|maxmana|hpregen|manarecoverybonus|lifedrainmindam|manadrainmindam|lifedrain_percentcap)$|^item_(maxhp_percent|maxmana_percent|healafterkill|healafterdemonkill|healafterhit|manaafterkill|damagetomana|hp_perlevel|mana_perlevel)$/],
    ["Resistances", /^(fire|light|cold|poison|magic)resist$|^max(fire|light|cold|poison)resist$|^item_absorb|^(curse_resistance|curse_effectiveness|item_poisonlengthresist)$/],
    ["Speed", /^item_faster(attackrate|movevelocity|gethitrate|blockrate|castrate)$/],
    ["Defense", /^(armorclass(_vs_\w+)?|toblock|normal_damage_reduction|magic_damage_reduction|damageresist)$|^item_(armor_percent|armor_perlevel|attackertakes\w*|thorns_perlevel|halffreezeduration|cannotbefrozen)$/],
    ["Find", /^item_(goldbonus|magicbonus|find_gold_perlevel|find_magic_perlevel)$/],
    ["Offense", /dam|^tohit$|^item_(tohit\w*|demon_tohit|undead_tohit|knockback|howl|stupidity|ignoretargetac|fractionaltargetac|preventheal|freeze|openwounds|crushingblow\w*|deadlystrike\w*|maxdeadlystrike|slow|pierce|magicarrow|explosivearrow|crit_\w+|ds_multiplier|splashonhit)$|^passive_\w+_(mastery|pierce)$|^(coldlength|poisonlength|deep_wounds|inc_splash_radius)$/],
  ];
  /* A stat's section on the gear picker (GEAR_SECTIONS), or "Other stats". */
  function statSection(sid) {
    const st = C && C.stats ? C.stats.get(sid) : null;
    const n = st ? String(st.name || "") : "";
    const m = GEAR_MATCH.find(([, re]) => re.test(n));
    return m ? m[0] : "Other stats";
  }

  /* A stat's parameter in the preview's picker, picked by name, never typed as a number (2026-11-18, the author:
     "People aren't going to know what parameter to choose for class or tab skills"): {kind: "class", "tab", "skill"
     or "skillLevel" (a charge or a chance to cast: the game keeps skill × 64 + level), value: what the value box
     holds there}, or null for a stat without one. */
  const CLASS_NAMES = ["Amazon", "Sorceress", "Necromancer", "Paladin", "Barbarian", "Druid", "Assassin"];
  function paramKind(sid) {
    const st = C && C.stats ? C.stats.get(sid) : null, f = st ? st.func : 0;
    if (f === 13) return {kind: "class", value: "Bonus"};
    if (f === 14) return {kind: "tab", value: "Bonus"};
    if (f === 27 || f === 28) return {kind: "skill", value: "Bonus"};
    if (f === 16) return {kind: "skill", value: "Level"};
    if (f === 15) return {kind: "skillLevel", value: "Chance %"};
    if (f === 24) return {kind: "skillLevel", value: "Charges"};
    return null;
  }
  /* The skills a parameter can name: each class's (the skills of its skill tabs), then those only items use (PD2's
     own versions for procs and charges, such as Static Field 610 beside the Sorceress's 42: a unique's or set item's
     skill no class has on a tab), "(item version)" where a class skill has the name; no monster skills, and none of
     the class skills on no tab that no item uses (PD2's six "Attack" rows). -> [{id, name, group}]
     A group a class's skill tab, "Sorceress: Fire Skills" (the tab as items name it), the classes and their tabs in
     the game's order, each tab's skills lowest required level first (the author, 2026-11-27: "Any time we have a list
     of skills like this ... split them into tabs with subheaders for each of the tab skills. then, list the skills for
     each tab with lowest level requirements first and highest level requirements last"; until then a group a class,
     its skills A to Z); the item skills A to Z after them. The Barbarian's second tab is "Masteries", the game's
     "+X to Masteries" (docs/pd2-tooltip-strings.tsv StrSkillTab2; until 2026-11-27 "Combat Masteries", the skill
     tree's name: the push audit's ED-05), as the stat picker's tab list names it too (EZ.rulesArea.TABS) */
  const TAB_TITLES = [["Bow and Crossbow Skills", "Passive and Magic Skills", "Javelin and Spear Skills"],
    ["Fire Skills", "Lightning Skills", "Cold Skills"], ["Curses", "Poison and Bone Skills", "Summoning Skills"],
    ["Combat Skills", "Offensive Auras", "Defensive Auras"], ["Combat Skills", "Masteries", "Warcries"],
    ["Summoning Skills", "Shape Shifting Skills", "Elemental Skills"], ["Traps", "Shadow Disciplines", "Martial Arts"]];
  let skillList = null;
  function skillChoices() {
    if (skillList) return skillList;
    const used = new Set();
    for (const u of C.uniques) {
      for (const [sid, p] of u.props) {
        const st = C.stats.get(sid), f = st ? st.func : 0;
        if (f === 15 || f === 24) used.add(p >> 6);
        else if (f === 16 || f === 27 || f === 28) used.add(p);
      }
    }
    const out = [], classNames = new Set();
    for (const s of C.skills.values()) {
      const ci = CLASS_CODES.indexOf(s.cls);
      if (ci < 0 || !s.name || s.tab === null) continue;
      const t = s.tab % 8;
      out.push({id: s.id, name: s.name, group: CLASS_NAMES[ci] + ": " + ((TAB_TITLES[ci] || [])[t] || "Skills"),
                order: ci * 8 + t, req: s.req});
      classNames.add(plainName(s.name));
    }
    for (const s of C.skills.values()) {
      if ((CLASS_CODES.indexOf(s.cls) >= 0 && s.tab !== null) || !used.has(s.id) || !s.name) continue;
      out.push({id: s.id, name: s.name + (classNames.has(plainName(s.name)) ? " (item version)" : ""), group: "Item skills",
                order: 1000, req: 0});
    }
    skillList = out.sort((a, b) => a.order - b.order || a.req - b.req || (a.order < 1000 ? a.id - b.id : a.name.localeCompare(b.name)));
    return skillList;
  }

  /* The line the game writes for a group of stats of equal value (ItemStatCost's dgrp: "Players have -X% to All
     Resistances"), with v as the value; null for a stat of no group. */
  function groupLine(sid, v) {
    const st = C.stats && C.stats.get(sid);
    return st && st.dgrp && st.gpos ? describeStat(st.gfunc, st.gval, st.gpos, st.gstr2, v) : null;
  }

  return {init, base, unique, make, describe, picks, search, statChoices, statLabel, statText, statLine, statLines,
          statTitle, corruptionsFor, groupLine, statSection, GEAR_SECTIONS, paramKind, skillChoices, CLASS_NAMES,
          damageStats, statChips,
          gameName, fromGame, hoverText, qualities, qualityList, fitQuality, alwaysId,
          QUALITY_TINT, QUALITY_NAMES,
          catalog: () => C};
})();

/* ---- tools/editor/preview.js ---- */
/* The Filter Editor's preview column: an item run through Erazure's filter and through the player's (EZ.engine), at
   the filter level, character and place the column's settings pick, with the game's options. Two views:
   - Item: one item (searched, or built: quality, identified, ethereal, sockets, item level, stats), its label as the
     game draws it, minimap icon, chat notification, drop sound and hover box description, Erazure's beside the player's; how
     the filter built it (the rules that matched, in order) and the item at every filter level;
   - Samples: a board of typical drops at once, the player's changes outlined.
   The labels are drawn as HTML in D2GL's colors (EZ.render); the game's own font comes with the assets. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.preview = (function () {
  "use strict";
  const {h, fill, add, seg, toggle, debounce} = EZ.ui;
  const STORE = "erazure-filter-editor-preview";
  const CLASSES = ["Amazon", "Sorceress", "Necromancer", "Paladin", "Barbarian", "Druid", "Assassin"];
  const DIFFS = ["Normal", "Nightmare", "Hell"];
  const WHERE = [{value: "field", text: "Outside town", mapid: 2}, {value: "town", text: "In town", mapid: 1},
                 {value: "map", text: "In a T1-T3 map", mapid: 143},
                 {value: "uber", text: "Pandemonium Fortress", mapid: 137}];
  const PLACES = [{value: "GROUND", text: "On the ground"}, {value: "INVENTORY", text: "In the inventory"},
                  {value: "STASH", text: "In the stash"}, {value: "CUBE", text: "In the Cube"},
                  {value: "EQUIPPED", text: "Equipped"}, {value: "SHOP", text: "In a shop"}];
  // a board of typical drops (the samples view): spec + what it is
  const SAMPLES = [
    {code: "r30"}, {code: "r22"}, {code: "r08"}, {code: "gld", gold: 4800}, {code: "gpv"}, {code: "gcr"},
    {code: "skz"}, {code: "hp5"}, {code: "rvl"}, {code: "rvs"}, {code: "isc"}, {code: "key", qty: 6},
    {code: "pk1"}, {code: "wss"}, {code: "t31", quality: "RARE"}, {code: "uap", quality: "UNI"},
    {code: "obf", quality: "UNI"}, {code: "rin", quality: "RARE"}, {code: "amu", quality: "MAG"},
    {code: "cm3", quality: "MAG"}, {code: "cm2", quality: "MAG"}, {code: "jew", quality: "RARE"},
    {code: "7s8", eth: true, sockets: 4}, {code: "uar", quality: "SUP", sockets: 4}, {code: "6lw", sockets: 4},
    {code: "ci3", quality: "MAG"}, {code: "pa9", quality: "MAG"}, {code: "xvg", quality: "RARE"},
    {code: "utp", quality: "SET"}, {code: "mbt", quality: "MAG"},
  ];

  // the drop scenes: a floor, the area BH reads (MAPID) and a pile of typical drops (the settings give the rest)
  // (place: where the scene is, as the settings' "You are" says it; the scene's own, whatever that setting says)
  const SCENES = [
    {id: "baal", title: "Baal's Throne", floor: "baal", mapid: 131, place: "outside town", items: [
      {code: "r30"}, {code: "uap", quality: "UNI"}, {code: "uar", quality: "SUP", sockets: 4},
      {code: "cm3", quality: "MAG"}, {code: "gpv"}, {code: "gld", gold: 2400}, {code: "rin", quality: "RARE"},
      {code: "amu", quality: "MAG"}, {code: "7s8", eth: true, sockets: 4}, {code: "gcr"}, {code: "rvl"},
      {code: "hp5"}, {code: "jew", quality: "RARE"}, {code: "cm1", quality: "MAG"}, {code: "ci3", quality: "RARE"},
      {code: "pk1"}, {code: "r22"}, {code: "xvg", quality: "RARE"}]},
    {id: "chaos", title: "Chaos Sanctuary", floor: "chaos", mapid: 108, place: "outside town", items: [
      {code: "r26"}, {code: "obf", quality: "UNI"}, {code: "utp", quality: "SET"}, {code: "cm2", quality: "MAG"},
      {code: "gpw"}, {code: "gld", gold: 1800}, {code: "amu", quality: "RARE"}, {code: "6lw", sockets: 4},
      {code: "mbt", quality: "MAG"}, {code: "skz"}, {code: "rvs"}, {code: "mp5"}]},
    {id: "map", title: "A T3 map", floor: "barracks", mapid: 143, place: "in a map", items: [
      {code: "t31", quality: "RARE"}, {code: "r24"}, {code: "wss"}, {code: "uap", quality: "UNI"},
      {code: "cm3", quality: "MAG"}, {code: "jew", quality: "MAG"}, {code: "rin", quality: "MAG"},
      {code: "gld", gold: 3100}, {code: "gpr"}, {code: "pa9", quality: "MAG"}, {code: "rvl"}, {code: "key", qty: 6}]},
    // (the desert floor; the Rocky Waste outside Lut Gholein as the area, so the filter hides what it hides there)
    {id: "runes", title: "Runes", floor: "lut", mapid: 41, place: "outside town", items: [
      {code: "r01"}, {code: "r08"}, {code: "r10"}, {code: "r12"}, {code: "r15"}, {code: "r18"}, {code: "r20"},
      {code: "r22"}, {code: "r24"}, {code: "r26"}, {code: "r28"}, {code: "r30"}, {code: "r31"}, {code: "r33"}]},
    {id: "town", title: "Harrogath", floor: "harrogath", mapid: 109, place: "in town", items: [
      {code: "isc"}, {code: "tsc"}, {code: "hp5"}, {code: "mp5"}, {code: "rvs"}, {code: "key", qty: 12},
      {code: "gld", gold: 9000}, {code: "uap", quality: "UNI"}, {code: "cm1", quality: "MAG"}]},
  ];

  /* The character hovering a map, for the map lines that follow it (EZ.maps.CHAR: defaults, ranges, BH's CHARSTAT);
     level and class are the settings' Character. [key, label, hint, "check" for a switch] */
  const CHAR_FIELDS = [
    ["life", "Life", ""],
    ["rep", "Replenish life", ""],
    ["def", "Defense", "as your character screen shows it"],
    ["dex", "Dexterity", "for your shield's block and your attack rating"],
    ["block", "Shield block %", "the shield's own block chance and its +% Increased Chance of Blocking; 0: no shield"],
    ["fhr", "Faster hit recovery %", ""],
    ["res", "Resistances %", "fire, cold, and lightning in Hell, before the cap: 75 plus what is over it (under 75 " +
      "if you are below the cap)"],
    ["maxres", "+ maximum res %", ""],
    ["xp", "Experience gained %", ""],
    ["ar", "Attack rating on gear", "the + attack rating on your gear and charms, not the character screen's total"],
    ["arp", "+% attack rating", "the +% attack rating on your gear and charms, not your attack skill's"],
    ["ias", "IAS on gear", "increased attack speed on your gear, charms, and jewels; Burst of Speed, Fanaticism, and " +
      "Frenzy don't count"],
    ["fcr", "FCR on gear", "faster cast rate on your gear and charms: with more FCR than IAS, the Monster Defense " +
      "line takes you for a caster"],
    ["itd", "Ignore Target's Defense", "an item with it: no Monster Defense line", "check"],
  ];
  const CHAR_DEFAULTS = EZ.maps.charDefaults();

  let app = null, box = null;
  const cache = {base: null, baseName: null, yours: null, yoursKey: null};
  const state = defaults();

  function defaults() {
    const d = {mode: "scene", scene: "baal", sceneSide: "yours", showHidden: false, spec: {code: "r30"}, notes: [],
               clvl: 90, cls: 1, diff: 2, where: "field", filtlvl: 1, char: Object.assign({}, CHAR_DEFAULTS),
               opts: {detailed: 1, dropSounds: true, forceUndiscovered: true, forceUnowned: false, hideHealing: false,
                      hideMana: false}, open: {item: true, trace: false, levels: true, options: false, char: false}};
    try {
      const s = JSON.parse(localStorage.getItem(STORE) || "null");
      if (s && typeof s === "object") {
        for (const k of Object.keys(d)) if (s[k] !== undefined) d[k] = typeof d[k] === "object" && !Array.isArray(d[k])
          ? Object.assign({}, d[k], s[k]) : s[k];
      }
    } catch (e) { /* the defaults */ }
    if (!d.spec || typeof d.spec.code !== "string") d.spec = {code: "r30"};
    /* a first preview starts on the filter level picked on the website's item pages (the website ideas' #3) */
    try {
      const kept = JSON.parse(localStorage.getItem(STORE) || "null"), lv = localStorage.getItem("erazure-filter-level");
      if (!(kept && kept.filtlvl !== undefined) && /^\d+$/.test(lv || "") && +lv <= 12) d.filtlvl = +lv;
    } catch (e) { /* level 1 */ }
    // the item's sockets are the Sockets field: a stat 194 kept from before 2026-11-18 (the stat list offered it then)
    // becomes the field
    if (Array.isArray(d.spec.stats) && d.spec.stats.some((x) => Array.isArray(x) && x[0] === 194)) {
      const kept = d.spec.stats.find((x) => Array.isArray(x) && x[0] === 194);
      d.spec.sockets = Math.max(+d.spec.sockets || 0, Math.min(6, +kept[2] || 0));
      d.spec.stats = d.spec.stats.filter((x) => !(Array.isArray(x) && x[0] === 194));
    }
    return d;
  }
  const save = debounce(() => {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* not kept */ }
  }, 300);

  /* ---------------------------------------------------------------- the filters */

  function compileOpts() {
    const c = EZ.items.catalog();
    return {statMax: c.statMax, skillMax: c.skillMax, soundCount: app.data.soundCount};
  }

  /* Erazure's version (the player's base, no edits). */
  function erazure() {
    if (!app) app = EZ.app;  // an area asked before the preview was drawn
    const v = app.variant();
    if (!v) return null;
    if (cache.baseName !== v.name) {
      cache.base = {F: EZ.engine.compile(app.versionLines(v), compileOpts()), lines: app.versionLines(v)};
      cache.baseName = v.name;
    }
    return cache.base;
  }

  /* The player's filter (null while it has no edits: it is Erazure's). */
  function yours() {
    if (!app) app = EZ.app;
    const p = EZ.store.current();
    if (!app.changes().count) return null;
    const key = (app.variant() || {}).name + "|" + JSON.stringify(p.edits);
    if (cache.yoursKey !== key) {
      const lines = EZ.edits.applied(app.src, p, app.versionLines()).lines;
      cache.yours = {F: EZ.engine.compile(lines, compileOpts()), lines};
      cache.yoursKey = key;
    }
    return cache.yours;
  }

  /* A filter with these edits (the Items form's change before it is added): one kept at a time. */
  const trial = {key: null, val: null};
  function withEdits(edits) {
    if (!app) app = EZ.app;
    const key = (app.variant() || {}).name + "|" + JSON.stringify(edits);
    if (trial.key !== key) {
      const lines = EZ.edits.apply(app.src, {edits}, app.versionLines()).lines;
      trial.val = {F: EZ.engine.compile(lines, compileOpts()), lines};
      trial.key = key;
    }
    return trial.val;
  }

  /* The character and place an area's answers are worked out for, as controls the area shows beside them (the
     preview's own settings: a change here changes the preview too). onchange: the area draws again. */
  function context(onchange, opts) {
    if (!app) app = EZ.app;
    const re = (fn) => { fn(); save(); if (box) redraw(); if (onchange) onchange(); };
    const clvl = h("input.fe-pv-num", {type: "number", min: 1, max: 99, value: state.clvl, "aria-label": "Character level",
      onchange: (e) => re(() => { state.clvl = Math.max(1, Math.min(99, +e.target.value || 1)); })});
    const cls = select(CLASSES.map((c, i) => ({value: i, text: c})), state.cls, (v) => re(() => { state.cls = +v; }),
      "Class");
    const diff = select(DIFFS.map((c, i) => ({value: i, text: c})), state.diff, (v) => re(() => { state.diff = +v; }),
      "Difficulty");
    const where = opts && opts.ground ? null : select(WHERE, state.where, (v) => re(() => { state.where = v; }),
      "Where you are");
    return h("div.fe-row.fe-small.fe-ctxline", h("span.fe-sub", (opts && opts.lead) || "For a level"), clvl, cls, diff,
      where || h("span.fe-sub", "outside town"));
  }

  function ctx(level) {
    const w = WHERE.find((x) => x.value === state.where) || WHERE[0];
    return {clvl: state.clvl, cls: state.cls, diff: state.diff, mapid: w.mapid,
            filtlvl: level === undefined ? state.filtlvl : level, charstats: charstats()};
  }

  /* A character field's value: the player's, kept within its range, else the default (EZ.maps.charValue). */
  const charValue = (key) => EZ.maps.charValue(state.char, key);
  /* The hovering character's stats as BH's CHARSTAT reads them (EZ.maps.charstats). */
  const charstats = () => EZ.maps.charstats(state.char, state.clvl);

  /* "Life 1,500, defense 3,000, ..." for a line that says whom an answer is for. */
  function charSummary() {
    const n = (k) => charValue(k).toLocaleString("en-US");
    return `level ${state.clvl} ${CLASSES[state.cls] || ""}, ${n("life")} life` +
      (charValue("rep") ? `, ${n("rep")} replenish life` : "") + `, ${n("def")} defense, ${n("fhr")}% FHR, ` +
      `${n("res")}% resistances` + (charValue("maxres") ? ` (+${n("maxres")}% maximum)` : "") +
      (charValue("block") ? `, a shield with ${n("block")}% block and ${n("dex")} dexterity` : ", no shield") +
      (charValue("xp") ? `, +${n("xp")}% experience` : "") +
      (charValue("ar") || charValue("arp") ? `, +${n("ar")} and +${n("arp")}% attack rating` : "") +
      `, ${n("ias")}% IAS and ${n("fcr")}% FCR on gear` + (charValue("itd") ? ", Ignore Target's Defense" : "");
  }

  /* The character the website's other tools share (localStorage erazure-character; javascripts/erazure.js's
     ezCharacter, the website ideas' #11, 2026-11-22): class, level, dexterity, life, defense, FHR, IAS and FCR as they
     are, the resistances as the lowest of fire, cold and lightning (the site keeps the four apart, the map lines take
     one number) and the maximum as +maximum over 75. A saved set whose lowest is this page's reads as this page's. */
  const CLASS_CODES = ["ama", "sor", "nec", "pal", "bar", "dru", "ass"];  // CLASSES' order
  const SHARED = ["dex", "life", "def", "fhr", "ias", "fcr"];
  const low3 = (o) => Math.min(+o.fire, +o.cold, +o.ltng);
  function charPage(re) {
    const clampTo = (k, v) => { const [, lo, hi] = EZ.maps.CHAR[k]; return Math.max(lo, Math.min(hi, Math.round(+v) || 0)); };
    const four = (saved, r, other) => (saved && typeof saved === "object" && low3(saved) === r ? saved :
      {fire: r, cold: r, ltng: r, pois: saved && saved.pois !== undefined ? saved.pois : other});
    const page = {
      fields: ["cls", "lvl", "dex", "life", "def", "fhr", "ias", "fcr", "res", "max"],
      read() {
        const c = window.ezCharacter.get(), out = {cls: CLASS_CODES[state.cls], lvl: state.clvl};
        for (const k of SHARED) out[k] = charValue(k);
        out.res = four(c.res, charValue("res"), charValue("res"));
        out.max = four(c.max, 75 + charValue("maxres"), 75);
        return out;
      },
      fit(c) {
        if (c.lvl !== undefined) c.lvl = Math.max(1, Math.min(99, Math.round(+c.lvl) || 1));
        for (const k of SHARED) if (c[k] !== undefined) c[k] = clampTo(k, c[k]);
        if (c.res && typeof c.res === "object" && Number.isFinite(low3(c.res))) c.res = four(c.res, clampTo("res", low3(c.res)), clampTo("res", low3(c.res)));
        if (c.max && typeof c.max === "object" && Number.isFinite(low3(c.max))) c.max = four(c.max, 75 + clampTo("maxres", low3(c.max) - 75), 75);
        return c;
      },
      use(c0) {
        const c = page.fit(JSON.parse(JSON.stringify(c0)));
        re(() => {
          const i = CLASS_CODES.indexOf(c.cls);
          if (i >= 0) state.cls = i;
          if (c.lvl !== undefined) state.clvl = c.lvl;
          for (const k of SHARED) if (c[k] !== undefined) state.char[k] = c[k];
          if (c.res && Number.isFinite(low3(c.res))) state.char.res = low3(c.res);
          if (c.max && Number.isFinite(low3(c.max))) state.char.maxres = low3(c.max) - 75;
        });
      }};
    return page;
  }

  /* The fields of the hovering character (a fold; the preview's settings and the Maps area show it, bound to the same
     settings). onchange: the area draws again. */
  function character(onchange, opts) {
    const re = (fn) => { fn(); save(); if (box) redraw(); if (onchange) onchange(); };
    state.char = Object.assign({}, CHAR_DEFAULTS, state.char || {});
    const field = ([key, label, hint, kind]) => {
      const [, lo, hi] = EZ.maps.CHAR[key];
      if (kind === "check") {
        return h("label.fe-pvfield", {title: hint || null}, h("span", label),
          h("span.fe-row.fe-pv-charcheck", h("input", {type: "checkbox", checked: !!charValue(key),
            "aria-label": label + (hint ? " (" + hint + ")" : ""),
            onchange: (e) => re(() => { state.char[key] = e.target.checked ? 1 : 0; })}), h("span", "On an item")));
      }
      return h("label.fe-pvfield", {title: hint || null},
        h("span", label), h("input.fe-pv-num.wide", {type: "number", min: lo, max: hi, value: charValue(key),
          "aria-label": label + (hint ? " (" + hint + ")" : ""),
          onchange: (e) => re(() => { state.char[key] = Math.max(lo, Math.min(hi, Math.round(+e.target.value || 0))); })}));
    };
    const changed = CHAR_FIELDS.some(([k]) => charValue(k) !== CHAR_DEFAULTS[k]);
    // the character the website's other tools share, on the site (javascripts/erazure.js; the website ideas' #11)
    const shared = h("div.fe-pv-shared");
    if (window.ezCharacter && window.ezCharacter.mount) window.ezCharacter.mount(shared, charPage(re));
    return h("details.fe-pv-options.fe-pv-char", {open: (opts && opts.open) || state.open.char || null,
      ontoggle: (e) => { state.open.char = e.target.open; save(); }},
      h("summary", (opts && opts.title) || "Your character, for map lines"),
      h("p.fe-sub.fe-small", "Some of Erazure's map lines follow the character hovering the map: how long your life " +
        "lasts against its life drain, how many more hits land through its lower defense or block, the hit recovery " +
        "frames and the resistance it costs you, and, for a character who attacks, the chance to hit its higher " +
        "monster defense takes away. They are drawn for this character (the level and class are the Character " +
        "above)."),
      shared,
      h("div.fe-pv-chargrid", CHAR_FIELDS.map(field)),
      h("p.fe-small", {style: {margin: ".3em 0 0"}}, changed ? h("button.fe-btn.ghost.small", {type: "button",
        onclick: () => re(() => { state.char = Object.assign({}, CHAR_DEFAULTS); })}, "↺ Back to the defaults") :
        h("span.fe-sub", "The defaults: an endgame character, a caster (105% FCR, no IAS).")));
  }

  function run(f, spec, level) {
    const item = EZ.items.make(spec);
    if (!item || !f) return null;
    return EZ.engine.run(f.F, item, ctx(level), state.opts);
  }

  /* Erazure's run and the player's of the same items at one filter level, for a long list (Changes' every item):
     Erazure's runs are kept (they don't change for a version and these settings: the last few settings), and an item
     whose rules the player's filter holds as Erazure's does takes Erazure's run for the player's too (its lines'
     numbers are Erazure's: for what the item looks like only). -> (spec) => [Erazure's run, the player's] or null. */
  const baseRuns = new WeakMap();  // Erazure's compiled filter -> Map(settings -> Map(item -> run))
  function pairs(base, mine, level) {
    if (!base) return () => null;
    const c = ctx(level), o = state.opts;
    const key = JSON.stringify([level, c, o]);
    let kept = baseRuns.get(base.F);
    if (!kept) baseRuns.set(base.F, kept = new Map());
    let runs = kept.get(key);
    if (runs) kept.delete(key);
    else runs = new Map();
    kept.set(key, runs);
    while (kept.size > 3) kept.delete(kept.keys().next().value);
    const formulasAlike = !!mine && EZ.engine.namedFormulas(base.F) === EZ.engine.namedFormulas(mine.F);
    const alike = new Map();  // code and quality -> the player's rules are Erazure's
    return (spec) => {
      const item = EZ.items.make(spec);
      if (!item) return null;
      const k = JSON.stringify(spec);
      let a = runs.get(k);
      if (!a) {
        a = EZ.engine.run(base.F, item, c, o);
        runs.set(k, a);
      }
      if (!mine) return [a, null];
      const cls = item.code + "|" + item.quality;
      let same = alike.get(cls);
      if (same === undefined) {
        same = formulasAlike && EZ.engine.sameRules(base.F, mine.F, item);
        alike.set(cls, same);
      }
      return [a, same ? a : EZ.engine.run(mine.F, EZ.items.make(spec), c, o)];
    };
  }

  /* ---------------------------------------------------------------- drawing results */

  /* What a drop looks like, to tell Erazure's from the player's (an icon's colors, not the line that drew it: the
     player's own rules move Erazure's lines). */
  const boxes = (r) => r.icons.map((x) => [x.border, x.map, x.dot, x.px]);
  /* the Horadric Cube's "- Custom (n changes)" mark is in every changed filter: no change to the item itself */
  const CUSTOM_RE = / - Custom \(\d+ changes?\)/;
  const outcome = (r) => JSON.stringify([r.name, boxes(r), r.sound, r.chat, r.invisible,
    String(r.desc || "").replace(CUSTOM_RE, "")]);

  function iconCanvas(layers, scale) {
    scale = scale || 4;
    const size = 8 * scale + 6;
    const c = h("canvas", {width: size, height: size, class: "fe-pv-icon", role: "img",
      "aria-label": layers.length ? "minimap icon" : "no minimap icon"});
    const g = c.getContext("2d");
    g.fillStyle = "#070707";
    g.fillRect(0, 0, size, size);
    const pal = app.data.palette || [];
    const boxes = [];
    for (const l of layers) {
      for (const [k, d] of [["border", 8], ["map", 6], ["dot", 4], ["px", 2]]) {
        if (l[k] !== null && l[k] !== undefined) boxes.push([d, l[k] & 255]);
      }
    }
    const draw = ([d, col]) => {
      const s = d * scale, o = (size - s) / 2;
      g.fillStyle = pal[col] || "#000";
      g.fillRect(o, o, s, s);
    };
    boxes.filter((b) => b[1] !== 0).forEach(draw);
    boxes.filter((b) => b[1] === 0).forEach(draw);  // D2GL draws black boxes itself, over the rest
    return c;
  }

  function soundName(id) {
    const n = app.data.sounds && app.data.sounds[id];
    return n ? n : "sound " + id;
  }

  /* A label in the game's own font (EZ.glyphs) once its atlas is there, the HTML label until then. */
  function labelNode(text, start, zoom) {
    const c = EZ.glyphs && EZ.glyphs.label(text, {start, zoom: zoom || 1.5});
    if (c) return c;
    if (EZ.glyphs && EZ.glyphs.available()) EZ.glyphs.want("label", redraw);
    return EZ.render.label(text, {start});
  }

  function chatNode(text, start) {
    const c = EZ.glyphs && EZ.glyphs.chat(text, {start, zoom: 1.3});
    if (c) return c;
    if (EZ.glyphs && EZ.glyphs.available()) EZ.glyphs.want("chat", redraw);
    return codedText(text, start, "fe-chatline");
  }

  /* Text with color codes as spans (the chat notification, the description), lines in the game's order. */
  function codedText(text, start, cls) {
    const out = h("span." + (cls || "fe-coded"));
    const lines = EZ.render.lines(text, start);
    lines.forEach((segs, i) => {
      if (i) out.appendChild(h("br"));
      for (const s of segs) {
        const span = h("span", s.text);
        const c = EZ.render.rgb(s.color);
        if (c) span.style.color = c;
        out.appendChild(span);
      }
    });
    return out;
  }

  function stateLine(r) {
    if (!r) return null;
    if (r.byOption) return EZ.ui.pill("Hidden by the game's Hide Potions option", "warn");
    const w = EZ.render.hiddenWords(r);
    if (w) return EZ.ui.pill(w + ": " + EZ.render.HIDDEN_LONG[w].replace(/^./, (c) => c.toLowerCase()), "warn");
    if (r.forced) return EZ.ui.pill("Shown by Force Show (the game's option)", "info");
    return null;
  }

  /* One result: label, state, icon, chat, sound, description. */
  function resultCard(r, title, other, item) {
    const card = h("div.fe-pvres-col");
    if (title) card.appendChild(h("div.fe-pvres-title", title));
    const ground = h("div.fe-ground.fe-pvground");
    if (!r) {
      ground.appendChild(h("span.fe-sub", "No such item"));
      card.appendChild(ground);
      return card;
    }
    if (r.name && !r.invisible && !r.hidden) ground.appendChild(labelNode(r.name, r.start, 1.5));
    else ground.appendChild(EZ.render.hiddenNode(r) || h("span.fe-pv-hidden", "No label"));
    card.appendChild(ground);
    const pills = h("div.fe-row.fe-small", stateLine(r));
    if (r.cut.name) pills.appendChild(EZ.ui.pill(`The game cuts ${r.cut.name} letter${r.cut.name > 1 ? "s" : ""} (56 at most)`, "warn"));
    if (r.cut.copy) pills.appendChild(EZ.ui.pill(`The game copies 127 characters: ${r.cut.copy} more cut`, "warn"));
    if (r.maybe) pills.appendChild(EZ.ui.pill("Some rules ask what this preview leaves open (How it's built lists " +
      "them)", "info"));
    if (pills.childNodes.length) card.appendChild(pills);
    const dl = h("dl.fe-kv.fe-pvkv");
    const diff = (k) => other && JSON.stringify(k === "icons" ? boxes(other) : other[k]) !==
      JSON.stringify(k === "icons" ? boxes(r) : r[k]) ? "is-changed" : null;
    dl.appendChild(h("dt", "Minimap"));
    dl.appendChild(h("dd", {class: diff("icons")}, r.icons.length ? iconCanvas(r.icons) : h("span.fe-sub", "no icon")));
    dl.appendChild(h("dt", "Chat"));
    dl.appendChild(h("dd", {class: diff("chat")}, r.chat === null ? h("span.fe-sub", "no chat notification") :
      r.chat === "" ? h("span.fe-sub", "an empty line") : chatNode(r.chat, r.start)));
    dl.appendChild(h("dt", "Sound"));
    // the clip when the editor has it; the game's chat command to hear it either way, once, with what it is
    const clip = r.sound && EZ.sound.has(r.sound);
    dl.appendChild(h("dd", {class: diff("sound")}, r.sound ? h("span", "♪ " + soundName(r.sound) + " ",
      clip ? EZ.sound.button(r.sound, soundName(r.sound)) : null, " ", h("small.fe-sub", {title: "Type it in the " +
        "game's chat to hear the sound in game"}, (clip ? "in game: " : "to hear it, type in the game's chat: ") +
        ".playsound " + r.sound)) : h("span.fe-sub", "none")));
    let hoverDrawn = false;
    if (item) {
      const text = EZ.items.hoverText(item, r, ctx());
      const c = EZ.glyphs && EZ.glyphs.hover(text, {zoom: 1.2, tint: EZ.items.QUALITY_TINT[item.quality]});
      if (c) { card.appendChild(h("div.fe-pvhover", c)); hoverDrawn = true; }
      else if (EZ.glyphs && EZ.glyphs.available()) EZ.glyphs.want("hover", redraw);
    }
    // the hover box's filter lines: drawn above in the game's font; here only when that can't be drawn, or to say
    // that they differ from Erazure's
    if (r.desc && !hoverDrawn) {
      dl.appendChild(h("dt", "Hover"));
      dl.appendChild(h("dd", {class: diff("desc")}, h("div.fe-pvdesc", codedText(r.desc, "3"))));
    } else if (hoverDrawn && diff("desc")) {
      dl.appendChild(h("dt", "Hover"));
      dl.appendChild(h("dd", {class: "is-changed"}, h("span.fe-sub", "Its hover box lines differ from Erazure's.")));
    }
    card.appendChild(dl);
    return card;
  }

  /* ---------------------------------------------------------------- the settings */

  function levelNames(f) {
    const names = ["Show All Items"];
    for (const l of EZ.filter.levels(f.lines)) names.push(l.text.replace(/ÿc./g, "").trim());
    return names;
  }

  function select(options, value, onchange, label) {
    const s = h("select", {"aria-label": label, onchange: (e) => onchange(e.target.value)});
    for (const o of options) s.appendChild(h("option", {value: String(o.value), selected: String(o.value) === String(value)},
      o.text));
    return s;
  }

  function set(fn) {
    fn();
    save();
    draw();
    // the areas that show what the preview's item does (Erazure's rules) follow it
    try { document.dispatchEvent(new CustomEvent("fe-preview-item")); } catch (e) { /* an old browser */ }
  }

  /* The character and place also show in some areas (context()): a change here draws that area again (2026-11-15,
     audit FE-15: Quick Edits kept drawing level 90 after the preview was set to 50). */
  function setCtx(fn) {
    set(fn);
    const area = document.querySelector(".edit-map .fe-area");
    if (area && area.querySelector(".fe-ctxline") && EZ.app.drawArea) EZ.app.drawArea();
  }

  function settings(f) {
    const names = levelNames(f);
    const lv = select(names.map((n, i) => ({value: i, text: i + " · " + n})), state.filtlvl,
      (v) => set(() => { state.filtlvl = +v; }), "Filter level");
    lv.classList.add("fe-pv-level");
    const clvl = h("input.fe-pv-num", {type: "number", min: 1, max: 99, value: state.clvl, "aria-label": "Character level",
      onchange: (e) => setCtx(() => { state.clvl = Math.max(1, Math.min(99, +e.target.value || 1)); })});
    const cls = select(CLASSES.map((c, i) => ({value: i, text: c})), state.cls, (v) => setCtx(() => { state.cls = +v; }),
      "Class");
    // the class's whole name ("Sorcer" at a laptop's width, 2026-11-23, the additions audit LU-14): the select keeps
    // room for Necromancer, its field two of the grid's columns
    cls.style.minWidth = "8.5em";
    const diff = select(DIFFS.map((c, i) => ({value: i, text: c})), state.diff, (v) => setCtx(() => { state.diff = +v; }),
      "Difficulty");
    const where = select(WHERE, state.where, (v) => setCtx(() => { state.where = v; }), "Where you are");
    const o = state.opts;
    const opt = (label, k, sub) => toggle(label, !!o[k], (on) => set(() => { o[k] = on; }), {sub});
    const options = h("details.fe-pv-options", {open: state.open.options || null,
      ontoggle: (e) => { state.open.options = e.target.open; save(); }},
      h("summary", "The game's options"),
      h("div.fe-stack.fe-small",
        h("label.fe-row", "Detailed Notifications ", select([{value: 0, text: "Off"}, {value: 1, text: "All drops"},
          {value: 2, text: "New drops only"}], o.detailed, (v) => set(() => { o.detailed = +v; }), "Detailed Notifications")),
        opt("Drop Sounds", "dropSounds"),
        opt("Force Show Undiscovered", "forceUndiscovered", "on by default"),
        opt("Force Show Unowned", "forceUnowned"),
        opt("Hide Healing Potions", "hideHealing"),
        opt("Hide Mana Potions", "hideMana")));
    // where the character is (the item's own place is in The item); a scene has its own
    const sc = state.mode === "scene" ? SCENES.find((x) => x.id === state.scene) || SCENES[0] : null;
    const youAre = sc ? h("div.fe-pvfield", h("span", "You are"), h("span.fe-sub", {style: {padding: ".38em 0"}},
      sc.place[0].toUpperCase() + sc.place.slice(1) + " (the scene's own)")) : h("label.fe-pvfield", h("span", "You are"), where);
    // changes on other filter levels only: the preview says so, so an unchanged picture doesn't read as "it did
    // nothing" (2026-11-15, audit FE-03)
    const touched = EZ.touchedLevels ? EZ.touchedLevels(EZ.store.current().edits) : null;
    const away = touched && touched.length && touched.indexOf(state.filtlvl) < 0
      ? h("p.fe-note.fe-small.fe-pv-away", "Your changes are on filter level" + (touched.length > 1 ? "s " : " ") +
          touched.join(", ") + ", not on " + state.filtlvl + ". ",
          h("button.fe-linkbtn", {type: "button", style: {color: "var(--accent)", textDecoration: "underline"},
            onclick: () => set(() => { state.filtlvl = touched[0]; })}, "Show level " + touched[0]))
      : null;
    const box = h("div.fe-pvctx",
      h("label.fe-pvfield.wide", h("span", "Filter level"), lv),
      away,
      h("label.fe-pvfield", {style: {gridColumn: "span 2"}}, h("span", "Character"), h("span.fe-row", clvl, cls)),
      h("label.fe-pvfield", h("span", "Difficulty"), diff),
      youAre,
      options,
      character(() => {
        const area = document.querySelector(".edit-map .fe-area");
        if (area && area.querySelector(".fe-pv-char") && EZ.app.drawArea) EZ.app.drawArea();
      }));
    // on a phone the settings fold (one line), so the preview itself has the room
    if (EZ.app.isPhone && EZ.app.isPhone()) {
      const summary = `${state.filtlvl} · ${names[state.filtlvl] || ""}, level ${state.clvl} ${CLASSES[state.cls]}, ` +
        DIFFS[state.diff];
      return h("details.fe-pv-fold", {open: state.open.settings || null,
        ontoggle: (e) => { state.open.settings = e.target.open; save(); }},
        h("summary", "Settings: " + summary), box);
    }
    return box;
  }

  /* ---------------------------------------------------------------- the item */

  /* The item to look at (to change one, Items has its own search): the keyboard's combo box. opts.toItem: a pick also
     opens the Item view (the Item Lookup draws this box first, above the views: app.ownPicker). */
  function picker(opts) {
    const choose = (p) => set(() => {
      state.spec = Object.assign({}, p.spec);
      state.notes = [];
      const b = EZ.items.base(p.spec.code);
      if (b && !p.spec.quality && EZ.items.qualities(b)) state.spec.quality = EZ.items.qualityList(b)[0];
      if (opts && opts.toItem) state.mode = "item";
    });
    const search = EZ.ui.combo({placeholder: "Look at an item: Ber, Shako, Thresher…", label: "Look at an item",
      find: (q) => EZ.items.search(q, 14).map((p) => ({label: p.label, sub: p.sub, pick: () => choose(p)})),
      empty: () => "Nothing by that name"});
    search.box.style.flex = "1 1 auto";
    search.box.style.marginBottom = "0";
    const paste = h("button.fe-btn.small", {type: "button", title: "An item copied in the game (Ctrl+C)",
      onclick: pasteDialog}, "Paste from the game");
    return h("div.fe-row.fe-pv-pickrow", {style: {flexWrap: "nowrap", marginBottom: ".6em"}}, search.box, paste);
  }

  /* An item BH copied in the game: point at it, Ctrl+C, paste here. */
  function pasteDialog() {
    const ta = h("textarea", {rows: 9, placeholder: "{\n  \"type\": \"Shako\",\n  \"quality\": \"Unique\", …\n}",
      "aria-label": "The item copied in the game"});
    const msg = h("p.fe-sub", {role: "status"});
    EZ.ui.dialog({title: "Paste an item from the game", body: [
      h("p", "In game, point at an item and press ", h("kbd", "Ctrl"), " + ", h("kbd", "C"),
        ": the game copies it and the chat says “Copied item to clipboard”. Paste it here (", h("kbd", "Ctrl"), " + ",
        h("kbd", "V"), "). The preview shows it as it drops: on the ground, unidentified."),
      ta, msg],
      buttons: [{text: "Cancel"}, {text: "Use this item", primary: true, onclick: () => {
        try {
          const r = EZ.items.fromGame(ta.value);
          // shown as it dropped: on the ground and unidentified (hides only work there); The item is and Identified
          // change it
          const spec = Object.assign({}, r.spec), was = {place: spec.place, id: spec.id};
          spec.place = "GROUND";
          if (!EZ.items.alwaysId(EZ.items.base(spec.code), spec.quality)) spec.id = false;
          set(() => { state.spec = spec; state.notes = r.notes; state.pasted = was; state.mode = "item"; });
          return false;
        } catch (e) {
          msg.textContent = e.message + ".";
          msg.className = "fe-note bad";
          return true;
        }
      }}]});
    setTimeout(() => ta.focus(), 30);
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then((t) => { if (!ta.value && /"type"\s*:/.test(t)) ta.value = t; }).catch(() => {});
    }
  }

  function itemEditor() {
    const spec = state.spec, b = EZ.items.base(spec.code);
    if (!b) return h("p.fe-note.bad", "This item isn't in the game's tables.");
    const q = spec.quality || "NORM";
    const u = spec.uni != null ? EZ.items.unique(spec.uni) : null;
    const nmag = q === "NORM" || q === "SUP" || q === "INF";
    const change = (fn) => set(() => fn(state.spec));
    const rows = [];
    // the qualities the base drops in: a charm magic or unique, a T1-T4 map white, magic or rare (a unique map is a
    // base of its own)
    const qualities = u ? [u.kind] : EZ.items.qualityList(b);
    if (qualities.length > 1) {
      rows.push(h("label.fe-pvfield", h("span", "Quality"), select(qualities.map((x) => ({value: x,
        text: EZ.items.QUALITY_NAMES[x]})), q, (v) => change((s) => { s.quality = v; delete s.uni; }), "Quality")));
    }
    const flags = h("div.fe-row.fe-small");
    if (!EZ.items.alwaysId(b, q)) flags.appendChild(toggle("Identified", !!spec.id, (on) => change((s) => { s.id = on; })));
    if (b.canEth && !(u && u.eth)) flags.appendChild(toggle("Ethereal", !!spec.eth, (on) => change((s) => { s.eth = on; })));
    if (q === "UNI" || q === "SET") {
      flags.appendChild(toggle("Discovered", spec.discovered !== false, (on) => change((s) => { s.discovered = on; })));
    }
    if (flags.childNodes.length) rows.push(flags);
    // the corruption (and an amulet's desecration): the outcomes the cube gives this item as it is now; picking one
    // adds its stats (at the item's rolls), a socket outcome its sockets (an item pasted from the game keeps its own)
    if (!spec.noProps) {
      const list = EZ.items.corruptionsFor(spec);
      const field = (label, key, none) => {
        const cur = spec[key] || 0;
        const opts = [{value: 0, text: none}].concat(list.map((o) => ({value: o.n, text: o.name})));
        if (cur && !list.some((o) => o.n === cur)) {
          opts.push({value: cur, text: "Outcome " + cur + " (not one this item gets as it is now)"});
        }
        return h("label.fe-pvfield", h("span", label), select(opts, cur, (v) => change((s) => {
          const n = +v || 0;
          if (n) s[key] = n; else delete s[key];
          if (key === "corrupt" && !n) delete s.desecrate;
          const o = list.find((x) => x.n === n);
          if (o && o.sockets && !(s.sockets > 0)) {
            const ilvl = s.ilvl === undefined ? 85 : s.ilvl;
            const cap = b.maxsock ? (ilvl <= 25 ? b.maxsock[0] : ilvl <= 40 ? b.maxsock[1] : b.maxsock[2]) : 6;
            s.sockets = Math.max(1, Math.min(o.sockets, cap || o.sockets, 6));
          }
          // its stats are what an identified item shows: a magical item with them is identified
          if (o && o.stats.length && !EZ.items.alwaysId(b, s.quality) && !s.id) {
            s.id = true;
            EZ.ui.toast("Identified, so the loot filter can read the corruption's stats.");
          }
        }), label));
      };
      if (list.length || spec.corrupt) rows.push(field("Corruption", "corrupt", "Not corrupted"));
      if (spec.corrupt && b.code === "amu") rows.push(field("Desecration", "desecrate", "Not desecrated"));
    }
    const nums = h("div.fe-row.fe-small");
    const numField = (label, value, min, max, fn) => h("label.fe-row", label + " ",
      h("input.fe-pv-num", {type: "number", min, max, value, onchange: (e) => change((s) => fn(s,
        Math.max(min, Math.min(max, Math.round(+e.target.value || 0)))))}));
    if (b.sockets) nums.appendChild(numField("Sockets", spec.sockets || 0, 0, 6, (s, v) => { s.sockets = v; }));
    if (!b.misc || !nmag || b.map) nums.appendChild(numField("Item level", spec.ilvl === undefined ? 85 : spec.ilvl, 1, 99,
      (s, v) => { s.ilvl = v; }));
    if (b.code === "gld") nums.appendChild(numField("Gold", spec.gold || 1, 1, 1000000, (s, v) => { s.gold = v; }));
    else if (b.stack) nums.appendChild(numField("Quantity", spec.qty || 1, 1, 500, (s, v) => { s.qty = v; }));
    if (u && u.props.some(([, , lo, hi]) => lo !== hi)) {
      nums.appendChild(h("label.fe-row", "Rolls ", h("input", {type: "range", min: 0, max: 100, value:
        Math.round((spec.roll === undefined ? 1 : spec.roll) * 100), "aria-label": "Rolls, lowest to highest",
        onchange: (e) => change((s) => { s.roll = +e.target.value / 100; })})));
    }
    if (nums.childNodes.length) rows.push(nums);
    rows.push(h("div.fe-row.fe-small", h("label.fe-row", "The item is ", select(PLACES, spec.place || "GROUND",
      (v) => change((s) => { s.place = v; }), "Where the item is")),
      h("label.fe-row", "Sells for ", h("input.fe-pv-num.wide", {type: "number", min: 0, value: spec.sell === undefined ? "" : spec.sell,
        placeholder: "?", title: "The gold a vendor pays (Malah): rules about sell value ask it",
        onchange: (e) => change((s) => { s.sell = e.target.value === "" ? undefined : Math.max(0, +e.target.value); })}))));
    rows.push(statsEditor());
    const PLACE_NAME = {INVENTORY: "your inventory", STASH: "your stash", CUBE: "the Cube", EQUIPPED: "equipped",
                        GROUND: "on the ground"};
    const was = spec.noProps && state.pasted;
    const notes = spec.noProps ? h("div",
      was ? h("p.fe-note.fe-small", "Pasted from the game and shown as it drops: on the ground" +
        (spec.id === false && was.id ? " and unidentified" : "") + " (it was copied " + (PLACE_NAME[was.place] ?
        (was.place === "EQUIPPED" ? "equipped" : "in " + PLACE_NAME[was.place]) : "in your inventory") +
        (was.id ? ", identified" : "") + "). The item is and Identified below change it.") : null,
      state.notes && state.notes.length ? h("p.fe-note.fe-small", "From the game. Not in the game's copy: " +
        state.notes.join("; ") + ".") : null) : null;
    return h("div.fe-pv-item", h("div.fe-pv-itemname", EZ.items.describe(spec),
      spec.noProps ? h("span.fe-pill.info", {style: {marginLeft: ".5em"}}, "from the game") : null), notes, rows);
  }

  let everyStat = false;  // the picker lists every stat, not only the ones this kind of item can have
  function statsEditor() {
    const spec = state.spec;
    const wrap = h("div.fe-pv-stats");
    const list = spec.stats || [];
    const magical = !EZ.items.alwaysId(EZ.items.base(spec.code), spec.quality);
    if (magical && !spec.id && list.length) {
      wrap.appendChild(h("p.fe-note.warn.fe-small", "Unidentified: the game shows the loot filter none of its stats, " +
        "so these count only once it is identified (switch Identified on above)."));
    }
    // (an element's damage stats are one chip, the game's line: "+21 poison damage over 2 seconds")
    const chips = EZ.items.statChips(list);
    for (const c of chips) {
      wrap.appendChild(h("span.fe-chip", {title: c.title}, c.text,
        h("button.fe-btn.ghost.small", {type: "button", "aria-label": "Remove",
        onclick: () => set(() => { for (const i of c.at.slice().sort((x, y) => y - x)) spec.stats.splice(i, 1); })}, "✕")));
    }
    /* Adding one: a list that opens with one click (or as you type, every word found), each stat with its rolls on
       this kind of item; the stat picked shows under it with its value (its highest roll to start with) and, for a
       skill, class or tab, its parameter, then Add (or Enter). */
    const choices = EZ.items.statChoices(spec, everyStat);
    // the stats in sections: a map's by EZ.maps.pickGroups (map bonuses, extra drops, player bonuses, map contains,
    // player debuffs, monster buffs; players' attack and cast speed in both player sections, each with that side's
    // rolls), any other item's by EZ.items.statSection (skills, charges and procs, attributes, life and mana,
    // resistances, offense, speed, defense, find); anything else last, under "Other stats"
    const isMap = !!(EZ.items.base(spec.code) || {}).map && !!(EZ.maps && EZ.maps.pickGroups);
    const entries = [];
    for (const c of choices) {
      if (!isMap) { entries.push({c, group: EZ.items.statSection(c.id)}); continue; }
      for (const g of EZ.maps.pickGroups(c.id, c.name, c.range)) {
        entries.push({c: g.side ? Object.assign({}, c, {name: g.name || c.name, range: g.range || c.range}) : c,
                      group: g.group || "Other stats"});
      }
    }
    const G = isMap ? EZ.maps.PICK_GROUPS : EZ.items.GEAR_SECTIONS, order = (g) => (G.indexOf(g) < 0 ? G.length : G.indexOf(g));
    // within a section by the words after the number ("+X to Attack Rating" beside "X% Bonus to Attack Rating" and
    // "+X to Attack Rating against Demons"; a map's "Monsters have" / "Players have" left out)
    const words = (n) => n.replace(/^(?:Monsters? (?:have|take)|Players have|Monster's)\s+/i, "")
      .replace(/^(?:Adds\s+)?[+-]?X(?:-Y)?%?\s*/, "").replace(/^(?:to|of)\s+/i, "").toLowerCase();
    entries.sort((a, b) => order(a.group) - order(b.group) || words(a.c.name).localeCompare(words(b.c.name)) ||
      a.c.name.localeCompare(b.c.name));
    // (a stat whose line shows no number, "Map contains Ghosts", has no rolls to tell: its value is a monster's number;
    // an element's damage says its own: "minimum 1 to 4, maximum 2 to 13", "rolls 4 to 21 over 2 seconds")
    const rolls = (c) => c.damage ? c.rolls : !c.range || !/X/.test(c.name) ? "" : c.range[0] === c.range[1] ?
      "rolls " + c.range[0] : "rolls " + c.range[0] + " to " + c.range[1];
    const best = (c) => {
      if (c.range) return Math.abs(c.range[0]) > Math.abs(c.range[1]) ? c.range[0] : c.range[1];
      const roll = EZ.maps && EZ.maps.rollOf ? EZ.maps.rollOf(c.id) : undefined;
      return roll !== undefined ? roll : /X/.test(c.name) ? 10 : 1;
    };
    let chosen = null;
    const val = h("input.fe-pv-num", {type: "number", value: 10, "aria-label": "Its value"});
    const valLabel = h("span", "Value");
    const chosenName = h("b"), chosenRolls = h("span.fe-sub");
    /* A stat about a class, a skill tab or a skill: its parameter picked by name (2026-11-18, the author: "People
       aren't going to know what parameter to choose for class or tab skills"): the class, the tab (by class), the
       skill (searched, by class; the skills only items have last), and for a charge or a chance to cast the skill's
       level too (the game keeps skill × 64 + level). */
    const P = {kind: null, value: null};
    const paramBox = h("div.fe-row.fe-small.fe-pv-param", {hidden: true});
    const level = h("input.fe-pv-num", {type: "number", min: 1, max: 63, value: 1, "aria-label": "Skill level"});
    const R = EZ.rulesArea || {};
    const TABS = R.TABS || [];
    const classSelect = () => h("label.fe-row", "Class ", h("select", {"aria-label": "Class", onchange: (e) => {
      P.value = e.target.value === "" ? null : +e.target.value; }}, h("option", {value: ""}, "Pick a class"),
      EZ.items.CLASS_NAMES.map((n, i) => h("option", {value: String(i)}, n))));
    const tabSelect = () => h("label.fe-row", "Skill tab ", h("select", {"aria-label": "Skill tab", onchange: (e) => {
      P.value = e.target.value === "" ? null : +e.target.value; }}, h("option", {value: ""}, "Pick a skill tab"),
      EZ.items.CLASS_NAMES.map((n, ci) => h("optgroup", {label: n}, TABS.filter(([id]) => (id >> 3) === ci)
        .map(([id, t]) => h("option", {value: String(id)}, t.replace(/\s*\([^)]*\)\s*$/, "")))))));
    const skillPick = () => {
      const said = h("span.fe-sub");
      const box = EZ.ui.combo({placeholder: "Pick a skill: click here, or type to search", label: "Skill", all: true,
        find: (q) => {
          const w = q.toLowerCase().split(/\s+/).filter(Boolean);
          return EZ.items.skillChoices().filter((s) => w.every((x) => s.name.toLowerCase().indexOf(x) >= 0))
            .map((s) => ({label: s.name, group: s.group, pick: () => {
              P.value = s.id;
              said.textContent = s.name + " (" + s.group + ")";
            }}));
        }});
      return h("span.fe-row", h("span", "Skill "), h("span.fe-pv-skillpick", box.box), said);
    };
    const paramValue = () => P.kind === "skillLevel" ? (P.value << 6) | Math.max(1, Math.min(63, +level.value || 1))
      : P.value;
    /* An element's damage (its line, EZ.items damageChoice): Minimum and Maximum, or for poison the damage its line
       shows over a number of seconds; added as the game's stats (EZ.items.damageStats). */
    const minBox = h("input.fe-pv-num", {type: "number", min: 0, value: 1, "aria-label": "Minimum damage"});
    const secs = h("input.fe-pv-num", {type: "number", min: 1, max: 10, value: 2, "aria-label": "Seconds"});
    const minField = h("label.fe-row", {hidden: true}, "Minimum ", minBox);
    const secsField = h("label.fe-row", {hidden: true}, "over ", secs, " seconds");
    const addIt = () => {
      if (!chosen) return;
      const c = chosen;
      if (P.kind && P.value === null) {
        EZ.ui.toast(P.kind === "class" ? "Pick a class first." : P.kind === "tab" ? "Pick a skill tab first." :
          "Pick a skill first.", "warn");
        return;
      }
      const adds = c.damage ? EZ.items.damageStats(c, {min: +minBox.value, max: +val.value, damage: +val.value,
        seconds: +secs.value}) : [[c.id, P.kind ? paramValue() : 0, +val.value || 0]];
      if (!adds.length) { EZ.ui.toast("Give it some damage first.", "warn"); return; }
      set(() => {
        (spec.stats = spec.stats || []).push(...adds);
        // stats are what an identified item shows: a magical item with one is identified
        if (magical && !spec.id) { spec.id = true; EZ.ui.toast("Identified, so the loot filter can read its stats."); }
      });
    };
    const chosenRow = h("div.fe-pv-statchosen", {hidden: true},
      h("div.fe-row.fe-small", chosenName, chosenRolls),
      paramBox,
      h("div.fe-row.fe-small", minField, h("label.fe-row", valLabel, " ", val), secsField,
        h("button.fe-btn.small.primary", {type: "button", onclick: addIt}, "Add"),
        h("button.fe-btn.ghost.small", {type: "button", onclick: () => { chosen = null; chosenRow.hidden = true; }},
          "Cancel")));
    for (const box of [val, level, minBox, secs]) {
      box.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); addIt(); }
        else if (e.key === "Escape") { e.preventDefault(); chosen = null; chosenRow.hidden = true; }
      });
    }
    const choose = (c) => {
      chosen = c;
      chosenName.textContent = c.name;
      chosenRolls.textContent = rolls(c) ? "(" + rolls(c) + " on this kind of item)" : "";
      val.value = best(c);
      const k = EZ.items.paramKind(c.id);
      P.kind = k ? k.kind : null;
      P.value = null;
      valLabel.textContent = k ? k.value : "Value";
      level.value = 1;
      EZ.ui.fill(paramBox, !k ? null : k.kind === "class" ? classSelect() : k.kind === "tab" ? tabSelect() :
        [skillPick(), k.kind === "skillLevel" ? h("label.fe-row", "Skill level ", level) : null]);
      paramBox.hidden = !k;
      // an element's damage: its best rolls on this kind of item to start with
      const d = c.damage;
      minField.hidden = !d || d.poison;
      secsField.hidden = !d || !d.poison;
      if (d && d.poison) {
        valLabel.textContent = "Damage";
        val.value = d.total ? d.total[1] : 10;
        secs.value = d.seconds || 2;
      } else if (d) {
        valLabel.textContent = "Maximum";
        minBox.value = d.min ? d.min[1] : 1;
        val.value = d.max ? d.max[1] : Math.max(2, +minBox.value + 1);
      }
      chosenRow.hidden = false;
      setTimeout(() => {
        const first = paramBox.querySelector("select, input") || (d && !d.poison ? minBox : null);
        (first || val).focus();
        if (first === minBox) minBox.select();
        else if (!first) val.select();
      }, 0);
    };
    const pick = EZ.ui.combo({placeholder: "Pick a stat to add: click here, or type to search", label: "Pick a stat to add",
      all: true,
      find: (q) => {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        return entries.filter((e) => words.every((w) => e.c.name.toLowerCase().indexOf(w) >= 0))
          .map((e) => ({label: e.c.name, sub: rolls(e.c), group: e.group, pick: () => choose(e.c)}));
      },
      empty: (q) => `No stat matches "${q}"` + (everyStat ? "." : ": tick “List every stat” below to look further.")});
    const every = h("label.fe-row.fe-small", h("input", {type: "checkbox", checked: everyStat, onchange: (ev) => {
      everyStat = ev.target.checked; redraw(); }}), h("span.fe-sub", "List every stat (not only the ones this kind of " +
      "item can have)"));
    add(wrap, [h("div.fe-pv-statpick", pick.box), chosenRow, every]);
    return h("details.fe-pv-statsbox", {open: list.length ? true : null}, h("summary", "Stats" +
      (chips.length ? " (" + chips.length + ")" : "")), wrap);
  }

  /* ---------------------------------------------------------------- how it was built, and every level */

  function traceView(f, r) {
    if (!r) return null;
    const where = (i) => app.lineLink(f.lines, i);  // Erazure's lines as Erazure's rules numbers them, yours by name
    // the rules that ask what this preview leaves open (a stat, its sell price…) show too, dimmed: they may match
    const KIND = {stop: ["decides", "This rule decides the label: the rules after it don't change it"],
                  continue: ["adds to it", "This rule adds to the label (its tags, its colors), and the rules after it go on"],
                  maybe: ["may match", "This rule asks something the preview leaves open: add it under The item to know"],
                  notify: ["alert", "This rule gives an alert: a minimap icon, a chat notification, or a sound"]};
    const done = r.trace.filter((t) => t.kind !== "maybe").length, maybes = r.trace.length - done;
    const rows = r.trace.map((t) => {
      const rule = f.F.byLine.get(t.i);
      const [kind, tip] = KIND[t.kind] || KIND.notify;
      const tags = [];
      if (t.notify || t.kind === "notify") tags.push(r.chatRule === t.i ? "chat" : null, r.soundRule === t.i ? "sound" : null,
        r.icons.some((x) => x.i === t.i) ? "icon" : null);
      return h("li.fe-trace-row" + (t.kind === "maybe" ? ".maybe" : ""),
        h("span.fe-trace-where", where(t.i)), h("span.fe-pill", {title: tip}, kind),
        tags.filter(Boolean).map((x) => h("span.fe-pill.info", x)),
        h("code.fe-trace-text", rule ? (rule.cond.length > 90 ? rule.cond.slice(0, 88) + "…" : rule.cond) : ""));
    });
    return h("details.fe-pv-trace", {open: state.open.trace || null,
      ontoggle: (e) => { state.open.trace = e.target.open; save(); }},
      h("summary", "How it's built (" + done + " rule" + (done === 1 ? "" : "s") + (maybes ? ", " + maybes + " may match" : "") +
        ")"),
      maybes ? h("p.fe-sub.fe-small", "The dimmed rules ask what this preview leaves open, such as a stat or the price a " +
        "vendor pays: add it under The item (Stats, Sells for) to see whether they match.") : null,
      // a page's own line over the rules (the Item Lookup's, the additions audit, 2026-11-23, LU-02)
      app.traceNote ? h("p.fe-sub.fe-small", app.traceNote) : null,
      h("ol.fe-trace", rows.length ? rows : h("li.fe-sub", "No rule matched: the game's own name.")));
  }

  /* The item at every filter level: a row per run of neighboring levels that show it alike (its label, minimap icon,
     sound and chat notification, and in the editor whether yours differs there), so an item that looks the same
     everywhere is one row (the additions audit, 2026-11-23, MG-14: 13 like rows were about 860 px tall). A level alone
     shows its name, a run its levels ("Levels 8–12"; all of them "Levels 0–12 · the same label"), with the label at the
     size it reads (a long one scrolls in its row rather than shrinking) and a gold edge where the player's filter
     differs from Erazure's. A click shows the item at the row's first level, or keeps the level shown when the row holds
     it. */
  function levelsView(base, mine) {
    const f = mine || base;
    const names = levelNames(f);
    const strip = h("div.fe-pv-levelrows");
    let changedN = 0;
    const runs = [];
    for (let lv = 0; lv < names.length; lv++) {
      const r = run(f, state.spec, lv);
      const rb = mine ? run(base, state.spec, lv) : null;
      const changed = !!(mine && r && rb && outcome(r) !== outcome(rb));
      if (changed) changedN++;
      const key = JSON.stringify([r ? outcome(r) : null, !!(r && r.hidden), changed]);
      const last = runs[runs.length - 1];
      if (last && last.key === key) last.to = lv;
      else runs.push({key, from: lv, to: lv, r, changed});
    }
    for (const {from, to, r, changed} of runs) {
      const on = state.filtlvl >= from && state.filtlvl <= to;
      const shown = r && r.name && !r.invisible && !r.hidden;
      const all = from === 0 && to === names.length - 1;
      strip.appendChild(h("button.fe-pv-levelrow" + (on ? ".on" : "") + (changed ? ".is-changed" : ""),
        {type: "button", "aria-pressed": String(on),
          title: from === to ? "Show the item at " + from + " · " + names[from] :
            "Levels " + from + " to " + to + " show it alike: show the item at " + (on ? state.filtlvl : from),
          onclick: () => set(() => { if (state.filtlvl < from || state.filtlvl > to) state.filtlvl = from; })},
        from === to ? h("span.fe-pv-lv", h("b", String(from)), " " + names[from]) :
          h("span.fe-pv-lv", h("b", "Levels " + from + "–" + to), all ? " · the same label" : null),
        h("span.fe-pv-levellabel", shown ? labelNode(r.name, r.start, 1) : (EZ.render.hiddenNode(r) ||
          h("span.fe-pv-hidden", "No label"))),
        h("span.fe-row.fe-small.fe-pv-levelalerts", r && r.icons.length ? iconCanvas(r.icons, 2) : null,
          r && r.sound ? h("span.fe-pv-snd", {title: soundName(r.sound)}, "♪") : null,
          changed ? h("span.fe-pill.accent", {title: "Your filter differs from Erazure's here"}, "changed") : null)));
    }
    return h("details.fe-pv-levels", {open: state.open.levels || null,
      ontoggle: (e) => { state.open.levels = e.target.open; save(); }},
      h("summary", "At every filter level" + (mine ? changedN ? ` (yours differs on ${changedN} level${changedN === 1 ? "" :
        "s"})` : " (as Erazure's)" : "")),
      strip);
  }

  /* ---------------------------------------------------------------- views */

  function itemView(base, mine) {
    const rb = run(base, state.spec), rm = mine ? run(mine, state.spec) : null;
    const res = h("div.fe-pvres" + (mine ? ".two" : ""),
      resultCard(rb, mine ? "Erazure" : null, null, EZ.items.make(state.spec)),
      mine ? resultCard(rm, "Yours", rb, EZ.items.make(state.spec)) : null);
    const f = mine || base;
    return [app.ownPicker ? null : picker(), h("details.fe-pv-editor", {open: state.open.item || null,
      ontoggle: (e) => { state.open.item = e.target.open; save(); }}, h("summary", "The item"), itemEditor()),
      res, traceView(f, mine ? rm : rb), levelsView(base, mine)];
  }

  /* The drop scene: the pile of a scene on its floor, in the player's filter (or Erazure's), the alerts below. */
  function sceneView(base, mine) {
    const sc = SCENES.find((x) => x.id === state.scene) || SCENES[0];
    const side = mine && state.sceneSide !== "erazure" ? mine : base;
    const zoom = 1.5;
    const pick = seg(SCENES.map((x) => ({value: x.id, text: x.title})), sc.id,
      (v) => set(() => { state.scene = v; }), {label: "Scene"});
    const which = mine ? seg([{value: "yours", text: "Yours"}, {value: "erazure", text: "Erazure"}],
      state.sceneSide === "erazure" ? "erazure" : "yours", (v) => set(() => { state.sceneSide = v; }),
      {label: "Whose filter"}) : null;
    const head = h("div.fe-row.fe-small", pick, which,
      toggle("Show hidden", !!state.showHidden, (on) => set(() => { state.showHidden = on; })));
    // whose filter, at which level and where: first, under the scene's tabs
    const lvName = levelNames(side)[state.filtlvl] || "";
    const note = h("p.fe-sub.fe-small.fe-scene-note", (mine ? side === mine ? "Your filter" : "Erazure's filter" :
      "Erazure's filter (you have no changes yet)") + ` at ${state.filtlvl} · ${lvName}, ${sc.place}` +
      (mine && side === mine ? "; what your changes change is outlined, and marked \"changed\" among the alerts" : "") +
      ". Click a drop to look at it.");
    if (!EZ.scene.available() || !EZ.glyphs.available()) {
      return [head, h("p.fe-note", "The scene needs the game's pictures and font (Erazure-Filter-Editor-Assets); " +
        "they aren't with this page. The Item and Samples views work without them.")];
    }
    if (!EZ.glyphs.ready("label")) {
      EZ.glyphs.want("label", redraw);
      return [head, h("p.fe-sub", h("span.fe-spin"), " Loading the game's font…")];
    }
    const items = [], log = [];
    const c = Object.assign(ctx(), {mapid: sc.mapid});
    for (const spec of sc.items) {
      const it = EZ.items.make(spec);
      if (!it) continue;
      const r = EZ.engine.run(side.F, it, c, state.opts);
      let changed = false;
      if (mine && side === mine) {
        const rb = EZ.engine.run(base.F, it, c, state.opts);
        changed = outcome(rb) !== outcome(r);
      }
      const label = r.name && !r.invisible ? EZ.glyphs.label(r.name, {start: r.start, zoom}) : null;
      items.push({label, zoom, code: spec.code, hidden: r.hidden, invisible: r.invisible, spec, r, changed});
      if (r.chat !== null || r.sound || r.icons.length) log.push({spec, r, changed});
    }
    const holder = h("div.fe-scene", h("p.fe-sub", h("span.fe-spin"), " Drawing…"));
    EZ.scene.load(sc.floor).then((pics) => {
      const avail = Math.max(240, (holder.clientWidth || 480) / zoom);
      const out = EZ.scene.draw(pics, items, {zoom, seed: sc.id, showHidden: state.showHidden, fit: avail});
      const g = out.canvas.getContext("2d"), k = zoom * (window.devicePixelRatio || 1);
      g.strokeStyle = "#d8b45e";
      g.lineWidth = Math.max(1, k);
      for (const p of out.where) {
        if (p.item.changed) g.strokeRect(p.x * k - 2, p.y * k - 2, p.w * k + 4, (p.h - 30) * k + 4);
      }
      out.canvas.addEventListener("click", (e) => {
        const r = out.canvas.getBoundingClientRect(), sx = (e.clientX - r.left) / r.width * out.w,
              sy = (e.clientY - r.top) / r.height * out.h;
        const hit = out.where.find((p) => sx >= p.x && sx <= p.x + p.w && sy >= p.y && sy <= p.y + p.h);
        if (hit) set(() => { state.spec = Object.assign({}, hit.item.spec); state.mode = "item"; });
      });
      out.canvas.title = "Click an item to look at it";
      out.canvas.setAttribute("role", "img");
      out.canvas.setAttribute("aria-label", "The drops on the floor: " + items.filter((x) => !x.invisible)
        .map((x) => EZ.items.describe(x.spec)).join(", "));
      fill(holder, out.canvas);
    });
    // the alerts, each a button to the item (the scene's picture needs a mouse; this list doesn't)
    const open = (spec) => set(() => { state.spec = Object.assign({}, spec); state.mode = "item"; });
    const alerts = h("ul.fe-scene-log", log.map(({spec, r, changed}) => h("li" + (changed ? ".is-changed" : ""),
      h("button.fe-linkbtn.fe-scene-open", {type: "button", title: "Look at it in the Item view",
        "aria-label": "Look at " + EZ.items.describe(spec), onclick: () => open(spec)},
        r.icons.length ? iconCanvas(r.icons, 2) : h("span.fe-scene-noicon"),
        r.chat !== null ? chatNode(r.chat || EZ.items.describe(spec), r.start) : h("span.fe-sub", EZ.items.describe(spec))),
      r.sound ? h("span.fe-small", "♪ " + soundName(r.sound), " ", EZ.sound.button(r.sound, soundName(r.sound))) :
        null, changed ? EZ.ui.pill("changed", "accent") : null)));
    return [head, note, holder, log.length ? h("h4.fe-scene-h", "Alerts, in drop order") : null, alerts];
  }

  function samplesView(base, mine) {
    const grid = h("div.fe-pv-samples");
    for (const spec of SAMPLES) {
      if (!EZ.items.base(spec.code)) continue;
      const rb = run(base, spec), rm = mine ? run(mine, spec) : rb;
      const changed = mine && outcome(rb) !== outcome(rm);
      const shown = rm.name && !rm.invisible && !rm.hidden;
      // a long label takes two columns, so it reads at its size
      const longest = shown ? Math.max(...EZ.render.plain(rm.name).split("\n").map((x) => x.length)) : 0;
      grid.appendChild(h("button.fe-pv-sample" + (changed ? ".is-changed" : "") + (longest > 22 ? ".wide" : ""),
        {type: "button", title: "Open in the item view",
          onclick: () => set(() => { state.spec = Object.assign({}, spec); state.mode = "item"; })},
        h("small.fe-sub", EZ.items.describe(spec)),
        h("span.fe-pv-sample-label", shown ? labelNode(rm.name, rm.start, 1) : EZ.render.hiddenNode(rm) ||
          h("span.fe-pv-hidden", "No label")),
        h("span.fe-row.fe-small", rm.icons.length ? iconCanvas(rm.icons, 2) : null,
          rm.sound ? h("span", {title: soundName(rm.sound)}, "♪") : null,
          changed ? EZ.ui.pill("changed", "accent") : null)));
    }
    const lvName = levelNames(mine || base)[state.filtlvl] || "";
    return [h("p.fe-sub.fe-small", (mine ? "How these drops look with your filter" : "How these drops look with " +
      "Erazure's filter (you have no changes yet)") + ` at ${state.filtlvl} · ${lvName}` +
      (mine ? "; what your changes change is outlined and marked \"changed\"." : ".") + " Click one to look at it."), grid];
  }

  function draw() {
    if (!box || !app) return;
    EZ.items.init(app.data);
    // the item in a quality its base drops in (a charm picked by name, or kept from before, was a normal one)
    if (state.spec) EZ.items.fitQuality(state.spec);
    let base, mine;
    try {
      base = erazure();
      mine = yours();
    } catch (e) {
      fill(box, h("div.fe-pv-head", h("h3", "Preview")), h("div.fe-pv-body", h("p.fe-note.bad",
        "The preview couldn't read the filter: " + (e && e.message || e))));
      if (window.console) console.error(e);
      return;
    }
    if (!base) { fill(box, h("div.fe-pv-head", h("h3", "Preview"))); return; }
    const head = h("div.fe-pv-head",
      h("div.fe-row", h("h3", {style: {margin: 0}}, "Preview"),
        seg([{value: "scene", text: "Scene"}, {value: "item", text: "Item"}, {value: "samples", text: "Samples"}],
          state.mode,
          (v) => set(() => { state.mode = v; }), {label: "Preview view"})),
      settings(mine || base));
    let body;
    try {
      body = state.mode === "samples" ? samplesView(base, mine) : state.mode === "scene" ? sceneView(base, mine) :
        itemView(base, mine);
    } catch (e) {
      body = [h("p.fe-note.bad", "The preview failed: " + (e && e.message || e))];
      if (window.console) console.error(e);
    }
    fill(box, head, h("div.fe-pv-body", body));
  }

  const redraw = debounce(draw, 250);

  return {
    render(b, a) { box = b; app = a; draw(); },
    changed(ev, a) { app = a; redraw(); },
    state, run, pairs, erazure, yours, withEdits, context, ctx, iconCanvas, SAMPLES, levelNames,
    character, charstats, charSummary, CHAR_DEFAULTS, CLASSES, itemPicker: picker,
    saveState: () => save(),
  };
})();

/* ---- tools/editor/lookup.js ---- */
/* The Item Lookup page (the website ideas' #2, 2026-11-22): one item, how Erazure shows it at every filter level, for
   the player's version, character and place, the rule that decides in plain words, and links on (its row on the item
   pages, the Grail Planner, the Filter Editor, a report). It runs the Filter Editor's preview (preview.js, item view)
   on Erazure's own lines with no edits, through a small stand-in for the editor's app: the version is the page's own
   choice, the preview's settings and item are the editor's (the same browser storage). tools/editor_map.py writes the
   page (Erazure-Item-Lookup.html) with the modules it needs (LOOKUP_MODULES). #i=<code>.<quality>[.<unique>] in the
   address names the item. */
var EZ = typeof EZ !== "undefined" ? EZ : {};
EZ.areas = EZ.areas || [];
EZ.lookup = (function () {
  "use strict";
  const {h, fill} = EZ.ui;
  const SOURCE_FILE = "Erazure-Filter-Editor-Source.js";
  const VKEY = "erazure-item-lookup-version";
  const LIVE = "https://filtersby-erazure.github.io/PD2-Loot-Filter/";
  const site = () => (typeof __md_scope !== "undefined" ? __md_scope.href : LIVE);

  function sourceUrl(scriptSrc, v) {
    const q = v && !v.startsWith("__") ? "?v=" + v : "";
    if (scriptSrc) {
      try { return new URL("../../" + SOURCE_FILE + q, scriptSrc).href; } catch (e) { /* the file's own name */ }
    }
    return SOURCE_FILE + q;
  }
  function assetBase(scriptSrc) {
    if (scriptSrc) {
      try { return new URL("../../Erazure-Filter-Editor-Assets/", scriptSrc).href; } catch (e) { /* beside the page */ }
    }
    return "Erazure-Filter-Editor-Assets/";
  }
  function loadSource(url) {
    return new Promise((resolve, reject) => {
      if (window.ERAZURE_EDITOR_SOURCE) { resolve(window.ERAZURE_EDITOR_SOURCE); return; }
      const s = document.createElement("script");
      s.src = url;
      s.onload = () => window.ERAZURE_EDITOR_SOURCE ? resolve(window.ERAZURE_EDITOR_SOURCE)
                                                     : reject(new Error("the filter's data file is empty"));
      s.onerror = () => reject(new Error("the filter's data file didn't load"));
      document.head.appendChild(s);
    });
  }

  // the editor's app as the preview asks it: the page's version, its lines with no edits, never any changes
  const lines = new Map();
  let vname = "Erazure - Main";
  try { vname = localStorage.getItem(VKEY) || vname; } catch (e) { /* Main */ }
  const app = {src: null, data: null, els: {}};
  app.variant = () => app.src.variants.find((v) => v.name === vname) || app.src.variants[0];
  app.versionLines = (v) => {
    v = v || app.variant();
    if (!lines.has(v.name)) lines.set(v.name, EZ.core.variantLines(app.src, v));
    return lines.get(v.name);
  };
  app.changes = () => ({count: 0, warn: 0, byArea: {}});
  app.drawArea = () => {};
  app.isPhone = () => window.matchMedia("(max-width: 640px)").matches;
  // a rule in How it's built: its section and line, as the Filter Editor's Erazure's rules number them, a link there
  // (it opens on the rules the item can match: the preview's item is the editor's); only there, never in the answer
  // (2026-11-23, the additions audit LU-02: no line of a player's own filter file)
  app.lineLink = (ls, i) => {
    if (i === null || i === undefined || i < 0) return "no rule";
    const secs = EZ.filter.sections(app.src, ls), name = EZ.filter.sectionOf(secs, i);
    return h("a", {href: site() + "editor/#erazure", title: "See it in the Filter Editor's Erazure's rules"},
      name ? name.replace(/\.filter$/, "") + ":" + (i - secs[name][0] + 1) : "line " + (i + 1));
  };
  app.traceNote = "The filter's own text, for players who edit it by hand.";
  app.ownPicker = true;  // the item box is the page's first control, above the links and the settings (LU-03)
  EZ.app = app;  // the preview's own fallbacks
  if (!EZ.store) EZ.store = {current: () => ({name: "", edits: {}}), on: () => {}};  // no profiles here: no edits

  // ---- the item in the address
  function fromHash() {
    const m = /^#i=([a-z0-9]+)(?:\.([A-Z]+))?(?:\.(\d+))?$/.exec(location.hash || "");
    if (!m || !EZ.items.base(m[1])) return false;
    const spec = {code: m[1]};
    if (m[2]) spec.quality = m[2];
    if (m[3] !== undefined) { spec.uni = +m[3]; spec.id = false; }
    EZ.preview.state.spec = spec;
    EZ.preview.state.mode = "item";
    return true;
  }
  // ---- an item from the website's search (?h=<words>, the website ideas' #2, 2026-11-22): its best match, unidentified
  function fromSearch() {
    let h = null;
    try { h = new URLSearchParams(location.search).get("h"); } catch (e) { return false; }
    const hit = h ? EZ.items.search(h, 1)[0] : null;
    if (!hit) return false;
    const spec = Object.assign({}, hit.spec);
    if (spec.uni !== undefined) spec.id = false;
    EZ.preview.state.spec = spec;
    EZ.preview.state.mode = "item";
    return true;
  }
  function toHash() {
    const s = EZ.preview.state.spec || {};
    const want = "#i=" + s.code + (s.quality ? "." + s.quality : "") + (s.uni !== undefined && s.uni !== null ? "." + s.uni : "");
    if (location.hash !== want) { try { history.replaceState(null, "", location.pathname + location.search + want); } catch (e) { /* file: */ } }
  }

  // ---- the item's links and the deciding rule in words
  const PAGES = {UNI: "tiers", SET: "tiers", MAG: "magic", RARE: "rare"};
  function itemName(s) {
    const cat = EZ.items.catalog(), b = EZ.items.base(s.code);
    if ((s.quality === "UNI" || s.quality === "SET") && s.uni !== undefined) {
      const u = cat.uniques.find((x) => x.index === s.uni);
      if (u) return u.name;
    }
    return b ? b.name.replace(/ÿc./g, "") : s.code;
  }
  function links(box) {
    const s = EZ.preview.state.spec || {}, b = EZ.items.base(s.code);
    if (!b) { fill(box); return; }
    const q = s.quality || "NORM", name = itemName(s), out = [];
    const a = (href, text) => h("a", {href}, text);
    const page = PAGES[q] || (b.misc ? null : "bases");
    if (page) {
      const id = page === "tiers" ? (q === "UNI" ? "u-" : "s-") + s.code : "b-" + s.code;
      out.push(a(site() + page + "/#" + id, page === "tiers" ? "Its tier on Unique & Set Tiers" : page === "bases"
        ? "Its base on Non-magical Bases" : page === "magic" ? "Its base on Magic Items" : "Its base on Rare Items"));
    }
    if (q === "UNI" || q === "SET") out.push(a(site() + "grail/#gm-find=" + encodeURIComponent(name), "Where to find it (Grail Planner)"));
    const ed = new URLSearchParams({code: s.code});
    if (s.quality) ed.set("q", s.quality === "NORM" ? "NMAG" : s.quality);
    if ((q === "UNI" || q === "SET") && s.uni !== undefined) ed.set("name", name);
    out.push(a(site() + "editor/#items/new?" + ed.toString(), "Change how it shows (Filter Editor)"));
    const rep = h("button.fe-linkbtn", {type: "button", onclick: () => {
      const QN = {NORM: "Non-magical", SUP: "Non-magical", INF: "Non-magical", MAG: "Magic", RARE: "Rare", CRAFT: "Crafted",
        UNI: "Unique", SET: "Set"};
      const ctx = {item: name, quality: QN[q], level: String(EZ.preview.state.filtlvl), version: vname};
      if (window.ezFeedback) window.ezFeedback.open(ctx, "#tab-item");
      else location.href = site() + "feedback/#tab-item";
    }}, "Report a problem with it");
    out.push(rep);
    fill(box, h("span.fe-small", {style: {color: "var(--muted)"}}, "On " + name + ": "),
      ...out.flatMap((x, i) => (i ? [" · ", x] : [x])));
  }
  /* The look a unique's or set item's deciding rule gives, as Unique & Set Tiers names it (tier_map's LOOKS and
     look_of: the alias the rule's output uses): [its tier, or null for an item in no tier; the look's own words]. */
  const GRAIL = "the Grail look of an item you haven't discovered yet";
  const TIER_LOOKS = {
    UNI_DCLONE_RATHMA: ["Diablo Clone & Rathma"], FACET: ["High value", "the Rainbow Facet look"],
    UNI_HIGH_VALUE: ["High value"], SET_HIGH_VALUE: ["High value"],
    UNI_MEDIUM_VALUE: ["Medium value"], SET_MEDIUM_VALUE: ["Medium value"], SET_MEDIUM_GRAIL: ["Medium value", "with " + GRAIL],
    UNI_MINIMAL_VALUE: ["Minimal value"], UNI_MINIMAL_GRAIL: ["Minimal value", "with " + GRAIL],
    UNI_LLD: ["Low Level Duel"], SET_LLD: ["Low Level Duel"],
    UNI_NORMAL: [null, "the standard unique look"], SET: [null, "the standard set look"],
    SET_NORMAL: [null, "the dimmer set look"], UNI_GRAIL: [null, GRAIL], SET_GRAIL: [null, GRAIL],
  };
  function lookOf(out) {
    const m = /%((?:UNI|SET)_[A-Z_]+?)_LEFT%/.exec(out);
    if (m && TIER_LOOKS[m[1]]) return m[1];
    if (out.indexOf("%SET_LEFT%") >= 0) return "SET";
    if (out.indexOf("%FACET_LEFT%") >= 0) return "FACET";
    if (out.indexOf("%UNI_DCLONE_RATHMA%") >= 0) return "UNI_DCLONE_RATHMA";
    return null;
  }
  /* What decides the item, in a player's words (2026-11-23, the additions audit LU-02: "a rule for: rune 29-33
     (110-runes:132)"): a unique's or set item's tier, else the deciding rule's condition as Erazure writes it (its
     aliases by what they mean: "not in town"); the rule's place is How it's built's. */
  function why(box) {
    const P = EZ.preview, base = P.erazure();
    if (!base) { fill(box); return; }
    const s = P.state.spec || {}, lv = P.state.filtlvl;
    const r = P.run(base, s, lv);
    if (r && r.byOption) {  // the game's own option, before any rule
      fill(box, h("p.fe-small", h("b", "Hidden on level " + lv), " by the game's Hide Potions option (The game's options)."));
      return;
    }
    const stop = r && r.trace ? r.trace.find((t) => t.kind === "stop") : null;
    const raw = stop ? EZ.filter.rule(base.lines[stop.i] || "") : null;
    if (!raw) { fill(box, h("p.fe-small", "No rule decides it: it shows with the game's own name.")); return; }
    const hidden = !!(r.hidden || r.invisible);
    if (!raw.cond.trim()) {  // the filter's last rule: the name as the rules before it left it
      fill(box, h("p.fe-small", h("b", (hidden ? "Hidden" : "Shown") + " on level " + lv),
        " with what the rules before the last one added to its name: no rule of its own decides it."));
      return;
    }
    const lead = h("b", (hidden ? "Hidden" : "Decided") + " on level " + lv);
    const look = !hidden && (s.quality === "UNI" || s.quality === "SET") ? lookOf(raw.out) : null;
    if (look) {
      const [tier, words] = TIER_LOOKS[look];
      const tiers = h("a", {href: site() + "tiers/#" + (s.quality === "UNI" ? "u-" : "s-") + s.code}, "Unique & Set Tiers");
      fill(box, h("p.fe-small", lead, tier ? [" by its tier: ", h("b", tier), words ? ", " + words : ""]
        : [" by " + words + ": it's in no tier"], " (", tiers, ")."));
      return;
    }
    // (a version's switch it asks outside brackets holds in the version picked: "!POE_SOUNDS" said nothing to a player)
    let depth = 0;
    const cond = raw.cond.split(/(\s+)/).filter((tok) => {
      const keep = depth > 0 || !/^!?(BIG_GG|POE_SOUNDS|REVEALED)$/.test(tok);
      depth += (tok.match(/\(/g) || []).length - (tok.match(/\)/g) || []).length;
      return keep;
    }).join("").trim();
    let w = EZ.words.cond(cond, {levels: EZ.filter.levels(base.lines).length});
    if (w.length > 160) w = (EZ.words.items(cond, 3) || "this item") + " (How it's built shows all it asks)";
    fill(box, h("p.fe-small", lead, " by the rule for " + w + "."));
  }

  async function start(root, data, scriptSrc, sourceV) {
    app.data = data || {};
    EZ.ui.setHost(root.parentElement || root);
    if (EZ.glyphs) EZ.glyphs.init(app.data.assets, assetBase(scriptSrc));
    if (EZ.scene) EZ.scene.init(app.data.assets, assetBase(scriptSrc));
    if (EZ.sound) EZ.sound.init(app.data.assets, assetBase(scriptSrc));
    EZ.items.init(app.data);
    if (EZ.maps) EZ.maps.init(app.data);
    try {
      app.src = await loadSource(sourceUrl(scriptSrc, sourceV));
    } catch (e) {
      fill(root, h("div.fe-loading", h("p", "The lookup couldn't load Erazure's filter: " + e.message + "."),
        h("p", "Reload the page to try again.")));
      return;
    }
    if (!app.src.variants.some((v) => v.name === vname)) vname = app.src.variants[0].name;
    const versions = h("select", {"aria-label": "Version", onchange: (e) => {
      vname = e.target.value;
      try { localStorage.setItem(VKEY, vname); } catch (err) { /* this visit */ }
      EZ.preview.changed({}, app);
    }}, app.src.variants.map((v) => h("option", {value: v.name, selected: v.name === vname}, v.launcher || v.name)));
    const linkBox = h("p.fe-lk-links"), whyBox = h("div.fe-lk-why"), pv = h("div.fe-lk-preview");
    if (!fromHash() && !fromSearch()) EZ.preview.state.mode = "item";
    // the item box first, then the item's links and what decides it, then the settings: the version and the preview's
    // own (2026-11-23, the additions audit LU-03: the box came after every setting, below the first screen at 200% zoom)
    fill(root, h("div.fe-lk-pick", EZ.preview.itemPicker({toItem: true})), linkBox, whyBox,
      h("div.fe-lk-bar", h("label.fe-pvfield", h("span", "Version"), versions)), pv);
    EZ.preview.render(pv, app);
    // after each drawing of the preview (a new item, level or setting): the links, the words and the address
    let t = 0;
    const after = () => { clearTimeout(t); t = setTimeout(() => { links(linkBox); why(whyBox); toHash(); }, 50); };
    new MutationObserver(after).observe(pv, {childList: true, subtree: false});
    after();
    window.addEventListener("hashchange", () => { if (fromHash()) EZ.preview.changed({}, app); });
  }

  return {start, app};
})();

  EZ.lookup.start(document.querySelector("[data-lk-root]"), DATA, SCRIPT_SRC, SOURCE_V);
})();
