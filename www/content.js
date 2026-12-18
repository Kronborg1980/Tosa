/* Tosa – indhold. Rediger frit her.
   Ord: [færøsk, dansk, engelsk, udtale]
   Udtale-notation: STORE BOGSTAVER = tryk (altid første stavelse). Se "Udtale" i Grammatik.
   Rækkefølge: mest brugte og mest nyttige ord først (frekvens + nytte). */
window.TOSA = {

units: [
/* ---------- 1. UDTALE ---------- */
{c:'#0b5cad', sh:'#073f78', t:['Udtale','Pronunciation'], d:['Færøsk staves ikke som det udtales – lær reglerne først','Faroese isn\'t spoken as it\'s spelled – learn the rules first'],
 scen:'practising pronunciation of simple Faroese words', pron:true, L:[
 {t:['Tryk og lange vokaler','Stress and long vowels'],
  tip:['Trykket ligger <b>altid på første stavelse</b>. En vokal er lang før én konsonant og kort før to. <b>á</b> lyder "oa", <b>ó</b> "ou", <b>ú</b> "uu", <b>í/ý</b> "uj".',
       'Stress is <b>always on the first syllable</b>. A vowel is long before one consonant and short before two. <b>á</b> sounds "oa", <b>ó</b> "ou", <b>ú</b> "uu", <b>í/ý</b> "uj".'],
  w:[['bátur','båd','boat','BOA-tur'],['hús','hus','house','huus'],['mjólk','mælk','milk','mjölk'],['tíð','tid','time','tuj'],['nátt','nat','night','noht'],['Tórshavn','Tórshavn','Tórshavn','TOURS-haun']]},
 {t:['Det stumme ð og g','The silent ð and g'],
  tip:['<b>ð</b> og <b>g</b> mellem vokaler er stumme. I stedet glider man med et lille "j" eller "v": dagur = "DEA-vur", siga = "SEE-ja". <b>eg</b> (jeg) siges bare "ee".',
       '<b>ð</b> and <b>g</b> between vowels are silent. Instead you glide with a small "j" or "v": dagur = "DEA-vur", siga = "SEE-ja". <b>eg</b> (I) is just "ee".'],
  w:[['dagur','dag','day','DEA-vur'],['veður','vejr','weather','VEE-vur'],['góður','god','good','GOU-ur'],['eg','jeg','I','ee'],['maður','mand','man','MEA-vur'],['siga','sige','say','SEE-ja']]},
 {t:['hv, kj, gj og sk','hv, kj, gj and sk'],
  tip:['<b>hv</b> siges "kv". <b>k</b> og <b>g</b> før e, i, y, ey bliver blødt "ch" (som engelsk church). <b>sk</b> før e, i, y bliver "sh". <b>hj</b> siges "ch".',
       '<b>hv</b> is said "kv". <b>k</b> and <b>g</b> before e, i, y, ey soften to "ch" (as in church). <b>sk</b> before e, i, y becomes "sh". <b>hj</b> is said "ch".'],
  w:[['hvat','hvad','what','kveat'],['kirkja','kirke','church','CHIR-cha'],['gera','gøre','do / make','CHEE-ra'],['skip','skib','ship','sheep'],['sjey','syv','seven','shei'],['hjálp','hjælp','help','cholp']]},
 {t:['ll, rn og skærpning','ll, rn and sharpening'],
  tip:['<b>ll</b> siges "dl" og <b>rn</b> siges "dn". "Skærpning": <b>ggj</b> bliver "dj", og <b>gv</b> efter ó/ú giver "egv"/"igv": nógv = "negv", búgvi = "BIG-vi".',
       '<b>ll</b> is said "dl" and <b>rn</b> is said "dn". "Sharpening": <b>ggj</b> becomes "dj", and <b>gv</b> after ó/ú gives "egv"/"igv": nógv = "negv", búgvi = "BIG-vi".'],
  w:[['fjall','fjeld','mountain','fjadl'],['barn','barn','child','badn'],['oyggj','ø','island','odj'],['nýggjur','ny','new','NUDJ-ur'],['búgvi','(jeg) bor','(I) live','BIG-vi'],['nógv','meget / mange','much / many','negv']]}
]},

/* ---------- 2. HILSNER ---------- */
{c:'#d72631', sh:'#9a1620', t:['Hilsner','Greetings'], d:['Sig hej, tak og farvel','Say hello, thanks and goodbye'],
 scen:'greeting someone new and making small talk', L:[
 {t:['Hej og farvel','Hello and goodbye'],
  tip:['Mange færøske ord ligner dansk – brug det! "Góðan" og "góða" er faste former, så lær dem bare som hele udtryk.',
       'Many Faroese words resemble the Scandinavian languages. "Góðan" and "góða" are fixed forms – just learn them as whole phrases.'],
  w:[['Hey','Hej','Hi','hei'],['Góðan morgun','Godmorgen','Good morning','GOU-an MOR-un'],['Góðan dag','Goddag','Good day','GOU-an DEA'],['Gott kvøld','Godaften','Good evening','goht KVØL'],['Góða nátt','Godnat','Good night','GOU-a NOHT'],['Farvæl','Farvel','Goodbye','FAR-veal']]},
 {t:['Tak og undskyld','Thanks and sorry'],
  tip:['Færøsk har intet ord for "please" i forespørgsler. Man bruger en venlig tone, eller "vinarliga" (venligst) på skrift.',
       'Faroese has no everyday word for "please" in requests. A friendly tone does the job, or "vinarliga" (kindly) in writing.'],
  w:[['Takk','Tak','Thanks','tahk'],['Takk fyri','Tak for det','Thank you','tahk FEE-ri'],['Orsaka','Undskyld','Sorry / Excuse me','OR-sa-ka'],['Ja','Ja','Yes','jea'],['Nei','Nej','No','nai'],['Vit síggjast','Vi ses','See you','veet SUDJ-ast']]},
 {t:['Hvordan går det?','How are you?'],
  tip:['"Hvussu hevur tú tað?" betyder ordret "Hvordan har du det?" – præcis som på dansk.',
       '"Hvussu hevur tú tað?" literally means "How have you it?" – the same pattern as Danish and Norwegian.'],
  w:[['Hvussu hevur tú tað?','Hvordan har du det?','How are you?','KVUSS-u HEE-vur tuu tea'],['Eg havi tað gott','Jeg har det godt','I\'m fine','ee HEA-vi tea GOHT'],['Hvussu gongur?','Hvordan går det?','How\'s it going?','KVUSS-u GONG-gur'],['Tað gongur væl','Det går godt','It\'s going well','tea GONG-gur VEAL'],['Og tú?','Og du?','And you?','o TUU'],['Vælkomin','Velkommen','Welcome','VEAL-koo-min']]}
]},

/* ---------- 3. OM MIG ---------- */
{c:'#e8590c', sh:'#a63c05', t:['Om mig','About me'], d:['Navn, land, sprog og arbejde','Name, country, language and work'],
 scen:'introducing yourself: name, where you are from, where you live and work', L:[
 {t:['Hvem er du?','Who are you?'],
  tip:['"Eg eiti" = jeg hedder. Verbet ændrer sig efter person: eg eiti, tú eitur, hon eitur.',
       '"Eg eiti" = my name is (lit. I am called). The verb changes by person: eg eiti, tú eitur, hon eitur.'],
  w:[['Eg eiti Anna','Jeg hedder Anna','My name is Anna','ee AI-ti AN-na'],['Hvussu eitur tú?','Hvad hedder du?','What\'s your name?','KVUSS-u AI-tur tuu'],['Hvaðani ert tú?','Hvor er du fra?','Where are you from?','KVEA-a-ni ert tuu'],['Eg eri úr Danmark','Jeg er fra Danmark','I\'m from Denmark','ee EE-ri uur DAN-mark'],['Eg búgvi í Tórshavn','Jeg bor i Tórshavn','I live in Tórshavn','ee BIG-vi uj TOURS-haun'],['Hugnaligt at hitta teg','Rart at møde dig','Nice to meet you','HUG-na-lit at HIH-ta tee']]},
 {t:['Sprog','Languages'],
  tip:['De her sætninger er dine redningsplanker. Færinger skifter hurtigt til dansk eller engelsk – bed dem blive på færøsk!',
       'These are your lifelines. Faroese people switch to English quickly – ask them to stay in Faroese!'],
  w:[['Tosar tú føroyskt?','Taler du færøsk?','Do you speak Faroese?','TOO-sar tuu FØ-roiskt'],['Eg tosi eitt sindur føroyskt','Jeg taler lidt færøsk','I speak a little Faroese','ee TOO-si aiht SIN-dur FØ-roiskt'],['Eg skilji ikki','Jeg forstår ikke','I don\'t understand','ee SHIL-yi IH-chi'],['Kanst tú siga tað aftur?','Kan du sige det igen?','Can you say that again?','kanst tuu SEE-ja tea AF-tur'],['Kanst tú tosa spakuligari?','Kan du tale langsommere?','Can you speak more slowly?','kanst tuu TOO-sa SPEA-ku-li-ga-ri'],['Hvat merkir tað?','Hvad betyder det?','What does that mean?','kveat MER-chir tea']]},
 {t:['Arbejde','Work'],
  tip:['Nationalitet bøjes efter køn: danskur (mand), donsk (kvinde). Det samme gælder de fleste tillægsord.',
       'Nationality words change with gender: danskur (male), donsk (female). Most adjectives work the same way.'],
  w:[['Hvat arbeiðir tú við?','Hvad arbejder du med?','What do you do for work?','kveat AR-bai-jir tuu vee'],['Eg arbeiði á einum skipi','Jeg arbejder på et skib','I work on a ship','ee AR-bai-ji oa AI-nun SHEE-pi'],['Eg eri lærari','Jeg er lærer','I\'m a teacher','ee EE-ri LEA-ra-ri'],['Eg eri lesandi','Jeg er studerende','I\'m a student','ee EE-ri LEE-san-di'],['Eg eri danskur','Jeg er dansk (mand)','I\'m Danish (male)','ee EE-ri DANS-kur'],['Eg eri donsk','Jeg er dansk (kvinde)','I\'m Danish (female)','ee EE-ri DONSK']]}
]},

/* ---------- 4. KERNEORD 1 ---------- */
{c:'#2b8a3e', sh:'#1b5e29', t:['Jeg, du, være, have','I, you, be, have'], d:['De mest brugte ord i sproget','The most used words in the language'],
 scen:'simple sentences about yourself using "vera" and "hava"', L:[
 {t:['Jeg, du, han, hun','I, you, he, she'],
  tip:['"De" findes i tre former: <b>teir</b> (mænd), <b>tær</b> (kvinder), <b>tey</b> (blandet/intetkøn). "I" (flertal) = <b>tit</b>.',
       '"They" has three forms: <b>teir</b> (men), <b>tær</b> (women), <b>tey</b> (mixed/neuter). Plural "you" = <b>tit</b>.'],
  w:[['eg','jeg','I','ee'],['tú','du','you','tuu'],['hann','han','he','han'],['hon','hun','she','hoon'],['vit','vi','we','veet'],['tey','de','they','tei']]},
 {t:['At være','To be'],
  tip:['Færøske verber bøjes efter person – modsat dansk: eg <b>eri</b>, tú <b>ert</b>, hann <b>er</b>, vit <b>eru</b>.',
       'Faroese verbs change with the person: eg <b>eri</b>, tú <b>ert</b>, hann <b>er</b>, vit <b>eru</b>.'],
  w:[['Eg eri','Jeg er','I am','ee EE-ri'],['Tú ert','Du er','You are','tuu ERT'],['Hann er','Han er','He is','han EER'],['Vit eru','Vi er','We are','veet EE-ru'],['Hon er glað','Hun er glad','She is happy','hoon eer GLEA'],['Eg eri móður','Jeg er træt','I\'m tired','ee EE-ri MOU-ur']]},
 {t:['At have','To have'],
  tip:['eg <b>havi</b>, tú <b>hevur</b>, hann <b>hevur</b>, vit <b>hava</b>. "Ikki" står samme sted som "ikke" på dansk.',
       'eg <b>havi</b>, tú <b>hevur</b>, hann <b>hevur</b>, vit <b>hava</b>. "Ikki" (not) goes right after the verb.'],
  w:[['Eg havi','Jeg har','I have','ee HEA-vi'],['Tú hevur','Du har','You have','tuu HEE-vur'],['Vit hava','Vi har','We have','veet HEA-va'],['Eg havi ein hund','Jeg har en hund','I have a dog','ee HEA-vi ain HUNT'],['Hevur tú tíð?','Har du tid?','Do you have time?','HEE-vur tuu TUJ'],['Eg havi ikki pengar','Jeg har ikke penge','I don\'t have money','ee HEA-vi IH-chi PENG-gar']]}
]},

/* ---------- 5. SMÅ ORD ---------- */
{c:'#7048e8', sh:'#4b2bb0', t:['Små ord','Little words'], d:['Bindeord og forholdsord – de bruges hele tiden','Linking words and prepositions – used all the time'],
 scen:'everyday chat that uses small linking words like og, men, eisini, kanska', L:[
 {t:['Og, men, ikke','And, but, not'],
  tip:['Disse seks ord står for en stor del af al tale. Lær dem udenad, så forstår du langt mere.',
       'These six words make up a big share of all speech. Learn them by heart and you\'ll understand far more.'],
  w:[['og','og','and','o'],['men','men','but','men'],['ella','eller','or','ED-la'],['ikki','ikke','not','IH-chi'],['eisini','også','also','AI-si-ni'],['bara','bare','only / just','BEA-ra']]},
 {t:['Her og der','Here and there'],w:[['her','her','here','heer'],['har','der','there','hear'],['nú','nu','now','nuu'],['kanska','måske','maybe','KANS-ka'],['sjálvandi','selvfølgelig','of course','SHOL-van-di'],['nógv','meget / mange','much / many','negv']],
  tip:['"Nógv" bruges både om mængde og antal: nógv fólk (mange mennesker), nógv vatn (meget vand).','"Nógv" covers both "much" and "many": nógv fólk (many people), nógv vatn (much water).']},
 {t:['Forholdsord','Prepositions'],
  tip:['Forholdsord styrer kasus. <b>í</b> og <b>á</b> + dativ = hvor noget er (í húsinum). + akkusativ = hvorhen (í húsið).',
       'Prepositions govern case. <b>í</b> and <b>á</b> + dative = where something is (í húsinum). + accusative = where to (í húsið).'],
  w:[['í','i','in','uj'],['á','på','on','oa'],['til','til','to','til'],['við','med','with','vee'],['frá','fra','from','froa'],['um','om','about','um']]}
]},

/* ---------- 6. SPØRGSMÅL ---------- */
{c:'#0c8599', sh:'#075e6b', t:['Spørgsmål','Questions'], d:['Hvad, hvor, hvornår og hvordan','What, where, when and how'],
 scen:'asking for directions and prices in Tórshavn', L:[
 {t:['Spørgeord','Question words'],
  tip:['Næsten alle spørgeord starter med <b>hv</b> – som siges "kv". Undtagelse: <b>nær</b> = hvornår.',
       'Almost all question words start with <b>hv</b> – said "kv". Exception: <b>nær</b> = when.'],
  w:[['hvat','hvad','what','kveat'],['hvør','hvem','who','kvøør'],['hvar','hvor','where','kvear'],['nær','hvornår','when','near'],['hví','hvorfor','why','kvuj'],['hvussu','hvordan','how','KVUSS-u']]},
 {t:['Nyttige spørgsmål','Useful questions'],
  tip:['Ordstillingen i spørgsmål er som på dansk: spørgeord – verbum – subjekt.','Word order in questions: question word – verb – subject, just like Danish.'],
  w:[['Hvar er vesið?','Hvor er toilettet?','Where is the toilet?','kvear eer VEE-si'],['Hvat kostar tað?','Hvad koster det?','How much is it?','kveat KOS-tar tea'],['Hvussu gamal ert tú?','Hvor gammel er du?','How old are you?','KVUSS-u GEA-mal ert tuu'],['Nær fer bussurin?','Hvornår kører bussen?','When does the bus leave?','near feer BUS-su-rin'],['Hví ikki?','Hvorfor ikke?','Why not?','kvuj IH-chi'],['Hvussu nógv?','Hvor meget?','How much?','KVUSS-u negv']]}
]},

/* ---------- 7. TAL OG TID ---------- */
{c:'#1971c2', sh:'#0f4c86', t:['Tal og tid','Numbers and time'], d:['Tæl, sig klokken og ugedage','Count, tell the time and say the days'],
 scen:'making a plan to meet: days and times', L:[
 {t:['Tal 1–6','Numbers 1–6'],
  tip:['Tallene 1–4 bøjes efter køn: ein/ein/eitt, tveir/tvær/tvey, tríggir/tríggjar/trý. Når man tæller, bruger man hankøn.',
       'Numbers 1–4 change with gender: ein/ein/eitt, tveir/tvær/tvey, tríggir/tríggjar/trý. When counting, use the masculine.'],
  w:[['ein','en','one','ain'],['tveir','to','two','tvair'],['tríggir','tre','three','TRUDJ-ir'],['fýra','fire','four','FUJ-ra'],['fimm','fem','five','fimm'],['seks','seks','six','seks']]},
 {t:['Tal 7–20','Numbers 7–20'],
  tip:['Færøsk tæller i tiere: tríati (30), fjøruti (40), fimmti (50) – meget lettere end dansk "halvtreds".',
       'Faroese counts in tens: tríati (30), fjøruti (40), fimmti (50).'],
  w:[['sjey','syv','seven','shei'],['átta','otte','eight','OH-ta'],['níggju','ni','nine','NUDJ-u'],['tíggju','ti','ten','TUDJ-u'],['tólv','tolv','twelve','tölv'],['tjúgu','tyve','twenty','CHUU-vu']]},
 {t:['Hvornår?','When?'],
  tip:['Klokken bruger intetkøn: "Klokkan er <b>trý</b>" (ikke tríggir).','Clock times use the neuter: "Klokkan er <b>trý</b>" (not tríggir).'],
  w:[['í dag','i dag','today','uj DEA'],['í morgin','i morgen','tomorrow','uj MOR-in'],['í gjár','i går','yesterday','uj CHOAR'],['seinni','senere','later','SAIN-ni'],['Hvat er klokkan?','Hvad er klokken?','What time is it?','kveat eer KLOH-kan'],['Klokkan er trý','Klokken er tre','It\'s three o\'clock','KLOH-kan eer TRUJ']]},
 {t:['Ugedage','Days of the week'],
  tip:['Alle ugedage ender på <b>-dagur</b>. Hósdagur (torsdag) kaldes også tórsdagur.','All days end in <b>-dagur</b>. Hósdagur (Thursday) is also called tórsdagur.'],
  w:[['mánadagur','mandag','Monday','MOA-na-dea-vur'],['týsdagur','tirsdag','Tuesday','TUJS-dea-vur'],['mikudagur','onsdag','Wednesday','MEE-ku-dea-vur'],['hósdagur','torsdag','Thursday','HOUS-dea-vur'],['fríggjadagur','fredag','Friday','FRUDJ-a-dea-vur'],['leygardagur','lørdag','Saturday','LEI-ar-dea-vur'],['sunnudagur','søndag','Sunday','SUNN-u-dea-vur']]}
]},

/* ---------- 8. FAMILIEN ---------- */
{c:'#c2255c', sh:'#87163f', t:['Familien','Family'], d:['Personer tæt på dig','The people close to you'],
 scen:'talking about your family', L:[
 {t:['Forældre og søskende','Parents and siblings'],
  tip:['"Beiggi" (bror) er det almindelige ord i hverdagen; "bróðir" er mere formelt.','"Beiggi" (brother) is the everyday word; "bróðir" is more formal.'],
  w:[['mamma','mor','mum','MAM-ma'],['pápi','far','dad','POA-pi'],['beiggi','bror','brother','BAI-dji'],['systir','søster','sister','SIS-tir'],['sonur','søn','son','SOO-nur'],['dóttir','datter','daughter','DÖH-tir']]},
 {t:['Flere personer','More people'],w:[['barn','barn','child','badn'],['børn','børn','children','bödn'],['maður','mand','man / husband','MEA-vur'],['kona','kone / kvinde','woman / wife','KOO-na'],['omma','bedstemor','grandma','OM-ma'],['abbi','bedstefar','grandpa','AB-bi']],
  tip:['Bemærk "rn" = "dn": barn siges "badn".','Remember "rn" = "dn": barn is said "badn".']},
 {t:['Min familie','My family'],
  tip:['Ejestedord står <b>efter</b> navneordet: systir <b>mín</b> (min søster), beiggi <b>mín</b> (min bror).',
       'Possessives go <b>after</b> the noun: systir <b>mín</b> (my sister), beiggi <b>mín</b> (my brother).'],
  w:[['systir mín','min søster','my sister','SIS-tir MUJN'],['beiggi mín','min bror','my brother','BAI-dji MUJN'],['Eg havi tvey børn','Jeg har to børn','I have two children','ee HEA-vi tvei BÖDN'],['Hon eitur Sólja','Hun hedder Sólja','Her name is Sólja','hoon AI-tur SOUL-ya'],['Ert tú giftur?','Er du gift? (til en mand)','Are you married? (to a man)','ert tuu CHIF-tur'],['Vit eru ein stór familja','Vi er en stor familie','We are a big family','veet EE-ru ain STOUR fa-MIL-ya']]}
]},

/* ---------- 9. MAD OG DRIKKE ---------- */
{c:'#2f9e44', sh:'#1f6e2f', t:['Mad og drikke','Food and drink'], d:['Bestil på café og sig hvad du kan lide','Order at a café and say what you like'],
 scen:'ordering food and drink at a café in Tórshavn where Sólja is the waitress', L:[
 {t:['Drikkevarer','Drinks'],w:[['vatn','vand','water','vahtn'],['kaffi','kaffe','coffee','KAF-fi'],['te','te','tea','tee'],['mjólk','mælk','milk','mjölk'],['øl','øl','beer','øl'],['vín','vin','wine','vujn']],
  tip:['Mange madord ligner dansk. Fokusér på udtalen: vatn = "vahtn", vín = "vujn".','Many food words look familiar. Focus on pronunciation: vatn = "vahtn", vín = "vujn".']},
 {t:['Mad','Food'],w:[['breyð','brød','bread','brei'],['fiskur','fisk','fish','FIS-kur'],['kjøt','kød','meat','chøt'],['ostur','ost','cheese','OS-tur'],['egg','æg','egg','ekk'],['súrepli','æble','apple','SUU-rep-li']],
  tip:['Navneord ender ofte på <b>-ur</b> i hankøn: fiskur, ostur, bilur. Endelsen falder bort i andre kasus: Eg eti fisk.','Masculine nouns often end in <b>-ur</b>: fiskur, ostur, bilur. The ending drops in other cases: Eg eti fisk.']},
 {t:['På caféen','At the café'],
  tip:['"Eg vil fegin hava" = jeg vil gerne have. Det er den høflige måde at bestille på.','"Eg vil fegin hava" = I\'d like to have. It\'s the polite way to order.'],
  w:[['Eg vil fegin hava kaffi','Jeg vil gerne have kaffe','I\'d like coffee','ee vil FEE-jin HEA-va KAF-fi'],['Kann eg fáa rokningina?','Kan jeg få regningen?','Can I have the bill?','kann ee FOA-a ROHK-ning-i-na'],['Eg eri svangur','Jeg er sulten','I\'m hungry','ee EE-ri SVANG-gur'],['Eg eri tystur','Jeg er tørstig','I\'m thirsty','ee EE-ri TIS-tur'],['Tað smakkar væl','Det smager godt','It tastes good','tea SMAH-kar VEAL'],['Skál!','Skål!','Cheers!','skoal']]},
 {t:['Jeg kan lide','I like'],
  tip:['"Mær dámar" betyder ordret "mig behager". Personen står i dativ: <b>mær</b> (mig), <b>tær</b> (dig), <b>honum</b> (ham), <b>henni</b> (hende).',
       '"Mær dámar" literally means "(it) pleases me". The person is in the dative: <b>mær</b> (me), <b>tær</b> (you), <b>honum</b> (him), <b>henni</b> (her).'],
  w:[['Mær dámar fisk','Jeg kan lide fisk','I like fish','mear DOA-mar FISK'],['Mær dámar ikki kjøt','Jeg kan ikke lide kød','I don\'t like meat','mear DOA-mar IH-chi CHØT'],['Dámar tær kaffi?','Kan du lide kaffe?','Do you like coffee?','DOA-mar tear KAF-fi'],['morgunmatur','morgenmad','breakfast','MOR-un-mea-tur'],['døgurði','middagsmad','lunch / main meal','DØ-vu-ri'],['kvøldmatur','aftensmad','supper','KVØL-mea-tur']]}
]},

/* ---------- 10. STEDER OG REJSE ---------- */
{c:'#5f3dc4', sh:'#3f2687', t:['Steder og rejse','Places and travel'], d:['Øer, bygder, færger og vejen','Islands, villages, ferries and directions'],
 scen:'asking the way and travelling between islands', L:[
 {t:['Landskab','Landscape'],w:[['oyggj','ø','island','odj'],['bygd','bygd / landsby','village','bigd'],['býur','by','town','BUJ-ur'],['hús','hus','house','huus'],['fjall','fjeld','mountain','fjadl'],['sjógvur','hav','sea','SHEG-vur']],
  tip:['Færøerne har 18 øer. "Oyggjar" er flertal af oyggj.','The Faroes have 18 islands. "Oyggjar" is the plural of oyggj.']},
 {t:['Transport','Transport'],w:[['skip','skib','ship','sheep'],['ferja','færge','ferry','FER-ja'],['bussur','bus','bus','BUS-sur'],['bilur','bil','car','BEE-lur'],['flogvøllur','lufthavn','airport','FLOO-vöd-lur'],['havn','havn','harbour','haun']],
  tip:['Bestemt form sættes på enden: bussur → bussur<b>in</b> (bussen), ferja → ferj<b>an</b> (færgen), skip → skip<b>ið</b> (skibet).','The definite article is a suffix: bussur → bussur<b>in</b>, ferja → ferj<b>an</b>, skip → skip<b>ið</b>.']},
 {t:['Find vej','Find your way'],
  tip:['"Hvar er …?" + et sted. Peg og smil – det virker overalt.','"Hvar er …?" + a place. Point and smile – it works everywhere.'],
  w:[['Hvar er bussurin?','Hvor er bussen?','Where is the bus?','kvear eer BUS-su-rin'],['til høgru','til højre','to the right','til HØK-ru'],['til vinstru','til venstre','to the left','til VINS-tru'],['beint fram','ligeud','straight ahead','baint FRAM'],['Tað er tætt við','Det er tæt på','It\'s close by','tea eer TAHT vee'],['Tað er langt burturi','Det er langt væk','It\'s far away','tea eer LANGT BUR-tu-ri']]},
 {t:['Om bord','On board'],w:[['Vælkomin umborð','Velkommen om bord','Welcome aboard','VEAL-koo-min UM-bor'],['káeta','kahyt','cabin','KOA-e-ta'],['dekk','dæk','deck','dekk'],['matstova','restaurant / kantine','restaurant / canteen','MEA-stoo-va'],['lykil','nøgle','key','LEE-chil'],['Hvar er káetan?','Hvor er kahytten?','Where is the cabin?','kvear eer KOA-e-tan']],
  tip:['Perfekt til færgen: "Vælkomin umborð!"','Perfect for the ferry: "Vælkomin umborð!"']}
]},

/* ---------- 11. VERBER ---------- */
{c:'#e67700', sh:'#a35400', t:['Hverdagsverber','Everyday verbs'], d:['De verber du bruger hver dag','The verbs you use every day'],
 scen:'talking about what you do during the day', L:[
 {t:['Gå, komme, se','Go, come, see'],
  tip:['Navnemåden har "at" foran, som på dansk: at fara (at tage af sted), at koma (at komme).','The infinitive takes "at", like English "to": at fara (to go), at koma (to come).'],
  w:[['at fara','at tage af sted / gå','to go','at FEA-ra'],['at koma','at komme','to come','at KOO-ma'],['at síggja','at se','to see','at SUDJ-a'],['at gera','at gøre','to do / make','at CHEE-ra'],['at siga','at sige','to say','at SEE-ja'],['at vita','at vide','to know','at VEE-ta']]},
 {t:['Spise, sove, arbejde','Eat, sleep, work'],w:[['at eta','at spise','to eat','at EE-ta'],['at drekka','at drikke','to drink','at DREH-ka'],['at sova','at sove','to sleep','at SOO-va'],['at arbeiða','at arbejde','to work','at AR-bai-ja'],['at lesa','at læse','to read / study','at LEE-sa'],['at keypa','at købe','to buy','at CHEI-pa']],
  tip:['k før ey bliver "ch": keypa = "CHEI-pa".','k before ey becomes "ch": keypa = "CHEI-pa".']},
 {t:['Vil, kan, skal','Want, can, must'],
  tip:['Efter vil/kann/skal kommer navnemåde uden "at": Eg vil <b>fara</b> heim.','After vil/kann/skal the verb comes without "at": Eg vil <b>fara</b> heim.'],
  w:[['Eg vil','Jeg vil','I want','ee VIL'],['Eg kann','Jeg kan','I can','ee KANN'],['Eg skal','Jeg skal','I have to / will','ee SKEAL'],['Eg fari heim','Jeg tager hjem','I\'m going home','ee FEA-ri HAIM'],['Hvat gert tú?','Hvad laver du?','What are you doing?','kveat CHERT tuu'],['Eg veit ikki','Jeg ved ikke','I don\'t know','ee VAIT IH-chi']]},
 {t:['Bøjning af verber','Verb endings'],
  tip:['Mønster for de fleste verber: eg tos<b>i</b>, tú tos<b>ar</b>, hann tos<b>ar</b>, vit/tit/tey tos<b>a</b>.','Pattern for most verbs: eg tos<b>i</b>, tú tos<b>ar</b>, hann tos<b>ar</b>, vit/tit/tey tos<b>a</b>.'],
  w:[['Eg tosi','Jeg taler','I speak','ee TOO-si'],['Tú tosar','Du taler','You speak','tuu TOO-sar'],['Vit tosa','Vi taler','We speak','veet TOO-sa'],['Eg síggi teg','Jeg ser dig','I see you','ee SUDJ-i TEE'],['Hann kemur í morgin','Han kommer i morgen','He\'s coming tomorrow','han CHEE-mur uj MOR-in'],['Vit eta saman','Vi spiser sammen','We eat together','veet EE-ta SEA-man']]}
]},

/* ---------- 12. TILLÆGSORD ---------- */
{c:'#1098ad', sh:'#0b6b7a', t:['Beskriv ting','Describing things'], d:['Stor, lille, god, gammel …','Big, small, good, old …'],
 scen:'describing your home, town and things you see', L:[
 {t:['Stor og lille','Big and small'],w:[['stórur','stor','big','STOU-rur'],['lítil','lille','small','LUJ-til'],['góður','god','good','GOU-ur'],['ringur','dårlig','bad','RING-gur'],['nýggjur','ny','new','NUDJ-ur'],['gamal','gammel','old','GEA-mal']],
  tip:['Ordbogsformen er hankøn (stórur). Hunkøn mister -ur (stór), intetkøn får -t (stórt).','The dictionary form is masculine (stórur). Feminine drops -ur (stór), neuter adds -t (stórt).']},
 {t:['Smuk og dyr','Beautiful and expensive'],w:[['vakur','smuk','beautiful','VEA-kur'],['dýrur','dyr','expensive','DUJ-rur'],['bíligur','billig','cheap','BUJ-li-jur'],['heitur','varm / het','hot / warm','HAI-tur'],['kaldur','kold','cold','KAL-dur'],['glaður','glad','happy','GLEA-vur']],
  tip:['Bemærk: glaður siges "GLEA-vur" – ð er stumt.','Note: glaður is said "GLEA-vur" – the ð is silent.']},
 {t:['Køn og bøjning','Gender and agreement'],
  tip:['Tillægsordet følger navneordets køn: ein stór<b>ur</b> bilur, ein stór oyggj, eitt stór<b>t</b> hús. I hunkøn skifter a ofte til ø: vakur → vøkur.',
       'The adjective follows the noun\'s gender: ein stór<b>ur</b> bilur, ein stór oyggj, eitt stór<b>t</b> hús. In the feminine, a often becomes ø: vakur → vøkur.'],
  w:[['ein stórur bilur','en stor bil','a big car','ain STOU-rur BEE-lur'],['ein stór oyggj','en stor ø','a big island','ain STOUR ODJ'],['eitt stórt hús','et stort hus','a big house','aiht STOURT HUUS'],['Húsið er gamalt','Huset er gammelt','The house is old','HUU-si eer GEA-malt'],['Veðrið er gott','Vejret er godt','The weather is good','VEG-ri eer GOHT'],['Hon er vøkur','Hun er smuk','She is beautiful','hoon eer VØ-kur']]}
]},

/* ---------- 13. VEJRET ---------- */
{c:'#495057', sh:'#2b3035', t:['Vejret','Weather'], d:['Det vigtigste samtaleemne på Færøerne','The most important small-talk topic in the Faroes'],
 scen:'chatting about the Faroese weather', L:[
 {t:['Hvordan er vejret?','What\'s the weather like?'],
  tip:['"Tað" bruges som "det" i vejrudtryk: Tað regnar, Tað er kalt.','"Tað" works like "it": Tað regnar (it\'s raining), Tað er kalt (it\'s cold).'],
  w:[['veður','vejr','weather','VEE-vur'],['Hvussu er veðrið?','Hvordan er vejret?','What\'s the weather like?','KVUSS-u eer VEG-ri'],['Tað regnar','Det regner','It\'s raining','tea REK-nar'],['Sólin skínur','Solen skinner','The sun is shining','SOU-lin SKUJ-nur'],['Tað er kalt','Det er koldt','It\'s cold','tea eer KALT'],['Tað er hvast','Det blæser','It\'s windy','tea eer KVAST']]},
 {t:['Tåge og sne','Fog and snow'],w:[['mjørki','tåge','fog','MJØR-chi'],['kavi','sne','snow','KEA-vi'],['Tað kavar','Det sner','It\'s snowing','tea KEA-var'],['Tað blæsur','Det blæser','The wind is blowing','tea BLEA-sur'],['summar','sommer','summer','SUM-mar'],['vetur','vinter','winter','VEE-tur']],
  tip:['"Mjørki" (tåge) hører du ofte i radioen – det lukker lufthavnen.','You\'ll hear "mjørki" (fog) often – it closes the airport.']}
]},

/* ---------- 14. SAMTALE ---------- */
{c:'#d6336c', sh:'#99204b', t:['Samtale og følelser','Conversation and feelings'], d:['Hold samtalen i gang','Keep the conversation going'],
 scen:'a relaxed chat about how you feel and what you think', L:[
 {t:['Svar og reaktioner','Replies and reactions'],
  tip:['Korte reaktioner gør, at du lyder flydende, selv med få ord.','Short reactions make you sound fluent, even with few words.'],
  w:[['Eg haldi','Jeg synes','I think','ee HAL-di'],['Tað er rætt','Det er rigtigt','That\'s right','tea eer RAHT'],['Tað veit eg ikki','Det ved jeg ikke','I don\'t know that','tea VAIT ee IH-chi'],['Einki problem','Intet problem','No problem','AIN-chi pro-BLEEM'],['Gott!','Godt!','Good!','goht'],['Tað er fínt','Det er fint','That\'s fine','tea eer FUJNT']]},
 {t:['Følelser','Feelings'],
  tip:['"Mær leiðist" bruger dativ ligesom "mær dámar".','"Mær leiðist" uses the dative, just like "mær dámar".'],
  w:[['Eg eri glaður','Jeg er glad','I\'m happy','ee EE-ri GLEA-vur'],['Eg eri keddur','Jeg er ked af det','I\'m sad','ee EE-ri CHED-dur'],['Eg eri sjúkur','Jeg er syg','I\'m ill','ee EE-ri SHUU-kur'],['Eg elski teg','Jeg elsker dig','I love you','ee EL-ski TEE'],['Mær leiðist','Jeg keder mig','I\'m bored','mear LAI-ist'],['Eg gleði meg','Jeg glæder mig','I\'m looking forward to it','ee GLEE-i MEE']]}
]},

/* ---------- 15. KULTUR ---------- */
{c:'#a61e4d', sh:'#701233', t:['Færøsk kultur','Faroese culture'], d:['Ord du hører i hverdagen på øerne','Words you hear in everyday island life'],
 scen:'talking about Faroese food, Ólavsøka and nature', L:[
 {t:['Land og fest','Country and celebration'],w:[['Føroyar','Færøerne','the Faroe Islands','FØ-roi-jar'],['føroyingur','færing','Faroese person','FØ-roi-jing-gur'],['føroyskt','færøsk (sprog)','Faroese (language)','FØ-roiskt'],['Ólavsøka','olaifest (nationaldag)','St. Olaf\'s Day (national day)','OU-lavs-ø-ka'],['kvæði','kvad (ballade)','ballad','KVEA-i'],['dansur','dans','dance','DAN-sur']],
  tip:['Ólavsøka fejres 28.–29. juli med kædedans og kvad i Tórshavn.','Ólavsøka is celebrated on 28–29 July with chain dancing and ballads in Tórshavn.']},
 {t:['Natur og mad','Nature and food'],w:[['skerpikjøt','skærpekød','wind-dried mutton','SHER-pi-chøt'],['ræst kjøt','gæret kød','fermented meat','RAST chøt'],['seyður','får','sheep','SEI-jur'],['fuglur','fugl','bird','FUK-lur'],['lundi','lunde','puffin','LUN-di'],['grind','grindehval','pilot whale','grint']],
  tip:['Der er flere får end mennesker på Færøerne – navnet betyder måske "fåreøerne".','There are more sheep than people in the Faroes – the name may mean "sheep islands".']}
]},
/* ================= TIL ARBEJDET (servicefag) =================
   role: all | waiter | bar | clean | reception | shop */
{work:true, role:'all', c:'#0b7a75', sh:'#06514e', t:['Tag imod gæsten','Welcoming guests'], d:['Goddag, velkommen og farvel – til alle gæster','Hello, welcome and goodbye – for every guest'],
 scen:'ROLEPLAY: you are a Faroese guest arriving at the information desk on MS Norröna (Smyril Line). The learner is the staff member who greets and helps you. Ask one simple question, then say goodbye', L:[
 {t:['Velkommen','Welcome'],
  tip:['"Vælkomin" passer til én gæst og til en hel gruppe. Smil og sig det først – det er det, gæsten husker.','"Vælkomin" works for one guest and for a whole group. Smile and say it first – that is what the guest remembers.'],
  w:[['Góðan dag','Goddag','Good day','GOU-an DEA'],['Gott kvøld','Godaften','Good evening','goht KVØL'],['Vælkomin!','Velkommen!','Welcome!','VEAL-koo-min'],['Hjartaliga vælkomin','Hjertelig velkommen','A warm welcome','CHAR-ta-li-a VEAL-koo-min'],['Vælkomin umborð á Norrønu','Velkommen om bord på Norröna','Welcome aboard Norröna','VEAL-koo-min UM-bor oa NOR-rø-nu'],['Vælkomin á Hotel Hafnia','Velkommen til Hotel Hafnia','Welcome to Hotel Hafnia','VEAL-koo-min oa ho-TEL HAF-ni-a']]},
 {t:['Kan jeg hjælpe?','Can I help?'],
  tip:['Færøsk har intet "De". Man siger <b>tú</b> til én person – også til gæster – og <b>tit / tykkum</b> til flere.','Faroese has no formal "you". Say <b>tú</b> to one person – guests too – and <b>tit / tykkum</b> to several.'],
  w:[['Hvat kann eg hjálpa tær við?','Hvad kan jeg hjælpe dig med?','How can I help you?','kveat kann ee CHOL-pa tear vee'],['Kann eg hjálpa tykkum?','Kan jeg hjælpe jer?','Can I help you (all)?','kann ee CHOL-pa TICH-chun'],['Eitt augnablik, takk','Et øjeblik, tak','One moment, please','aiht OIK-na-bleek tahk'],['Sjálvandi!','Selvfølgelig!','Of course!','SHOL-van-di'],['Ger so væl','Værsgo','Here you are','cheer so VEAL'],['Einki at takka fyri','Selv tak','You\'re welcome','AIN-chi at TAH-ka FEE-ri']]},
 {t:['Farvel og god tur','Goodbye and safe travels'],
  tip:['"Góða ferð" bruges, når gæsten skal videre – perfekt på færgen og i lufthavnen.','"Góða ferð" is used when the guest is travelling on – perfect on the ferry and at the airport.'],
  w:[['Takk fyri vitjanina','Tak for besøget','Thank you for visiting','tahk FEE-ri VICH-a-ni-na'],['Góða ferð!','God rejse!','Have a good trip!','GOU-a FEER'],['Hav ein góðan dag!','Hav en god dag!','Have a nice day!','heav ain GOU-an DEA'],['Góða nátt og sov væl','Godnat og sov godt','Good night, sleep well','GOU-a NOHT o soov VEAL'],['Góða dvøl!','Godt ophold!','Enjoy your stay!','GOU-a DVØL'],['Vælkomin aftur!','Velkommen igen!','Welcome back!','VEAL-koo-min AF-tur']]},
 {t:['Når du ikke forstår','When you don\'t understand'],
  tip:['Det er helt i orden at sige, at du kun taler lidt færøsk. Gæsterne sætter pris på, at du prøver.','It is fine to say you only speak a little Faroese. Guests appreciate that you try.'],
  w:[['Orsaka, eg skilji ikki','Undskyld, jeg forstår ikke','Sorry, I don\'t understand','OR-sa-ka ee SHIL-yi IH-chi'],['Kanst tú siga tað aftur?','Kan du sige det igen?','Can you say that again?','kanst tuu SEE-ja tea AF-tur'],['Tosar tú danskt?','Taler du dansk?','Do you speak Danish?','TOO-sar tuu DANSKT'],['Tosar tú enskt?','Taler du engelsk?','Do you speak English?','TOO-sar tuu ENSKT'],['Eg tosi bara eitt sindur føroyskt','Jeg taler kun lidt færøsk','I only speak a little Faroese','ee TOO-si BEA-ra aiht SIN-dur FØ-roiskt'],['Eg skal hoyra eftir','Jeg skal høre efter','I\'ll check','ee skeal HOI-ra EF-tir']]}
]},

{work:true, role:'all', c:'#1864ab', sh:'#0f4277', t:['Tal og betaling','Numbers and paying'], d:['Tæl til 100, sig priser og tag imod betaling','Count to 100, say prices and take payment'],
 scen:'ROLEPLAY: you are a Faroese guest paying at a counter on MS Norröna. Ask the price, choose how to pay and ask for a receipt. The learner is the staff member', L:[
 {t:['Tæl til 10','Count to 10'],
  tip:['Når man tæller, bruger man: ein, tveir, tríggir, fýra … Til ting i intetkøn (fx øl, herbergi) hedder 1–3 <b>eitt, tvey, trý</b>.','When counting, use: ein, tveir, tríggir, fýra … For neuter things (e.g. øl, herbergi) 1–3 are <b>eitt, tvey, trý</b>.'],
  w:[['ein','en','one','ain'],['tveir','to','two','tvair'],['tríggir','tre','three','TRUDJ-ir'],['fýra','fire','four','FUJ-ra'],['fimm','fem','five','fimm'],['seks','seks','six','seks'],['sjey','syv','seven','shei'],['átta','otte','eight','OH-ta'],['níggju','ni','nine','NUDJ-u'],['tíggju','ti','ten','TUDJ-u']]},
 {t:['11–20','11–20'],
  tip:['13–19 ender på <b>-tan</b> eller <b>-jan</b>, ligesom "-ten" på engelsk.','13–19 end in <b>-tan</b> or <b>-jan</b>, like "-teen" in English.'],
  w:[['ellivu','elleve','eleven','ED-li-vu'],['tólv','tolv','twelve','tölv'],['trettan','tretten','thirteen','TRET-tan'],['fjúrtan','fjorten','fourteen','FJÜR-tan'],['fimtan','femten','fifteen','FIM-tan'],['sekstan','seksten','sixteen','SEKS-tan'],['seytjan','sytten','seventeen','SEI-chan'],['átjan','atten','eighteen','OHT-chan'],['nítjan','nitten','nineteen','NUJT-chan'],['tjúgu','tyve','twenty','CHUU-vu']]},
 {t:['Tiere og hundrede','Tens and hundreds'],
  tip:['Færøsk tæller i tiere – meget lettere end dansk "halvtreds". 25 = <b>fimm og tjúgu</b> (som "fem-og-tyve").','Faroese counts in tens. 25 = <b>fimm og tjúgu</b> ("five and twenty").'],
  w:[['tríati','tredive','thirty','TRUJ-a-ti'],['fjøruti','fyrre','forty','FJØ-ru-ti'],['fimmti','halvtreds','fifty','FIM-ti'],['seksti','tres','sixty','SEKS-ti'],['sjeyti','halvfjerds','seventy','SHEI-ti'],['áttati','firs','eighty','OH-ta-ti'],['níti','halvfems','ninety','NUJ-ti'],['hundrað','hundrede','a hundred','HUN-dra'],['túsund','tusind','a thousand','TUU-sunt']]},
 {t:['Betaling','Payment'],
  tip:['"Tað verður …" = "det bliver …" – den mest naturlige måde at sige prisen på ved kassen.','"Tað verður …" = "that\'ll be …" – the most natural way to say the price at the till.'],
  w:[['Tað kostar hundrað krónur','Det koster hundrede kroner','That costs a hundred krónur','tea KOS-tar HUN-dra KROU-nur'],['Tað verður fimmti krónur','Det bliver halvtreds kroner','That\'ll be fifty krónur','tea VER-ur FIM-ti KROU-nur'],['Vilt tú gjalda við korti?','Vil du betale med kort?','Would you like to pay by card?','vilt tuu CHAL-da vee KOR-ti'],['Kort ella kontant?','Kort eller kontant?','Card or cash?','KORT ED-la kon-TANT'],['Vilt tú hava kvittan?','Vil du have en kvittering?','Would you like a receipt?','vilt tuu HEA-va KVIT-tan'],['Skulu tit gjalda saman ella hvør sær?','Betaler I samlet eller hver for sig?','Paying together or separately?','SKUU-lu teet CHAL-da SEA-man ED-la kvøør SEAR']]}
]},

{work:true, role:'waiter', c:'#c92a2a', sh:'#8c1c1c', t:['Tjener','Waiter'], d:['Restauranten: bord, bestilling, velbekomme og regning','The restaurant: table, ordering, enjoy your meal and the bill'],
 scen:'ROLEPLAY: you are a Faroese guest having dinner in the restaurant on MS Norröna (or at Hotel Hafnia / Hotel Brandan). The learner is your waiter. Arrive, get seated, order a drink and food, ask what the chef recommends, and ask for the bill', L:[
 {t:['Ved bordet','At the table'],
  tip:['Til et selskab bruger du flertal: <b>tit</b> (I) og <b>vilja</b> (vil): "Hvat vilja tit drekka?"','For a group use the plural: <b>tit</b> (you all) and <b>vilja</b> (want): "Hvat vilja tit drekka?"'],
  w:[['Hava tit bílagt borð?','Har I bestilt bord?','Have you booked a table?','HEA-va teet BUJ-lakt BOR'],['Hvussu nógv eru tit?','Hvor mange er I?','How many are you?','KVUSS-u negv EE-ru teet'],['Gerið so væl at seta tykkum','Værsgo at sidde ned','Please take a seat','CHEE-ri so VEAL at SEE-ta TICH-chun'],['Her er matseðilin','Her er menukortet','Here is the menu','heer eer MEA-see-lin'],['Hvat vilja tit drekka?','Hvad vil I drikke?','What would you like to drink?','kveat VIL-ja teet DREH-ka'],['Vilja tit bíleggja nú?','Vil I bestille nu?','Would you like to order now?','VIL-ja teet BUJ-led-ja NUU']]},
 {t:['Velbekomme','Enjoy your meal'],
  tip:['<b>Væl gagnist!</b> er det færøske "velbekomme". Sig det, når du sætter maden på bordet.','<b>Væl gagnist!</b> is the Faroese "enjoy your meal". Say it as you put the food on the table.'],
  w:[['Væl gagnist!','Velbekomme!','Enjoy your meal!','veal GAK-nist'],['Ein løta, so kemur maturin','Et øjeblik, så kommer maden','One moment, your food is coming','ain LØ-ta so CHEE-mur MEA-tu-rin'],['Kokkurin mælir við fiskinum','Kokken anbefaler fisken','The chef recommends the fish','KOH-ku-rin MEA-lir vee FIS-chi-nun'],['Hevur tú onkra allergi?','Har du nogen allergier?','Do you have any allergies?','HEE-vur tuu ON-kra AL-ler-gee'],['Smakkaði tað væl?','Smagte det godt?','Did you enjoy it?','SMAH-ka-i tea VEAL'],['Ynskja tit okkurt meira?','Ønsker I noget mere?','Would you like anything else?','INSH-a teet OH-kurt MAI-ra']]},
 {t:['Kaffe og regning','Coffee and the bill'],
  tip:['"Takk fyri í kvøld" er en varm afslutning på aftenen.','"Takk fyri í kvøld" is a warm way to end the evening.'],
  w:[['Vilja tit hava kaffi?','Vil I have kaffe?','Would you like coffee?','VIL-ja teet HEA-va KAF-fi'],['Kann eg taka tallerkin?','Må jeg tage tallerkenen?','May I take your plate?','kann ee TEA-ka TAL-ler-chin'],['Her er rokningin','Her er regningen','Here is the bill','heer eer ROHK-ning-in'],['Skulu tit gjalda saman?','Betaler I samlet?','Are you paying together?','SKUU-lu teet CHAL-da SEA-man'],['Takk fyri í kvøld','Tak for i aften','Thank you for this evening','tahk FEE-ri uj KVØL'],['Vælkomin aftur!','Velkommen igen!','Welcome back!','VEAL-koo-min AF-tur']]}
]},

{work:true, role:'bar', c:'#862e9c', sh:'#5c1f6b', t:['Bartender','Bartender'], d:['Baren: bestilling, skål og sidste omgang','The bar: orders, cheers and last round'],
 scen:'ROLEPLAY: you are a Faroese guest in the bar on MS Norröna in the evening. The learner is the bartender. Order drinks, chat briefly, and pay', L:[
 {t:['Hvad skal det være?','What will it be?'],
  tip:['<b>Øl</b> er intetkøn: eitt øl, tvey øl. Derfor "stórt ella lítið?" om én øl.','<b>Øl</b> (beer) is neuter: eitt øl, tvey øl – so "stórt ella lítið?" for one beer.'],
  w:[['Hvat skal tað vera?','Hvad skal det være?','What will it be?','kveat skeal tea VEE-ra'],['Eitt øl, takk','En øl, tak','A beer, please','aiht ØL tahk'],['Stórt ella lítið?','Stor eller lille?','Large or small?','STOURT ED-la LUJ-ti'],['Við ísi?','Med is?','With ice?','vee UJ-si'],['Vilt tú smakka?','Vil du smage?','Would you like a taste?','vilt tuu SMAH-ka'],['Skál!','Skål!','Cheers!','skoal']]},
 {t:['Sidste omgang','Last round'],
  tip:['"Samleikaprógv" er det færøske ord for ID-kort. Aldersgrænsen for alkohol er 18 år.','"Samleikaprógv" is the Faroese word for ID card. The age limit for alcohol is 18.'],
  w:[['Seinasta umfar!','Sidste omgang!','Last round!','SAI-nas-ta UM-far'],['Barrin letur aftur um tíggju minuttir','Baren lukker om ti minutter','The bar closes in ten minutes','BAR-rin LEE-tur AF-tur um TUDJ-u mi-NUT-tir'],['Kann eg síggja samleikaprógv?','Må jeg se ID?','May I see your ID?','kann ee SUDJ-a SAM-lai-ka-pregv'],['Tú mást vera átjan ár','Du skal være 18 år','You must be eighteen','tuu MOAST VEE-ra OHT-chan OAR'],['Eg kann ikki selja tær meira','Jeg kan ikke sælge dig mere','I can\'t serve you any more','ee kann IH-chi SEL-ja tear MAI-ra'],['Vatn er ókeypis','Vand er gratis','Water is free','VAHTN eer OU-chei-pis']]}
]},

{work:true, role:'clean', c:'#2b8a3e', sh:'#1b5e29', t:['Rengøring','Housekeeping'], d:['Kahytter og værelser: høflig, kort og venlig','Cabins and rooms: polite, short and friendly'],
 scen:'ROLEPLAY: you are a Faroese guest in your cabin on MS Norröna (or a room at Hotel Hafnia). The learner is from housekeeping and knocks on the door. Answer, ask for clean towels, and thank them', L:[
 {t:['Ved døren','At the door'],
  tip:['Bank på, vent, og start altid med en hilsen. "Orsaka órógvið" = undskyld forstyrrelsen.','Knock, wait, and always start with a greeting. "Orsaka órógvið" = sorry to disturb.'],
  w:[['Góðan morgun, kann eg reingera nú?','Godmorgen, må jeg gøre rent nu?','Good morning, may I clean now?','GOU-an MOR-un kann ee RAIN-chee-ra NUU'],['Skal eg koma aftur seinni?','Skal jeg komme igen senere?','Shall I come back later?','skeal ee KOO-ma AF-tur SAIN-ni'],['Orsaka órógvið','Undskyld forstyrrelsen','Sorry to disturb','OR-sa-ka OU-reg-vi'],['Ynskir tú nýggj handklæði?','Ønsker du nye håndklæder?','Would you like fresh towels?','INSH-ir tuu NUDJ HAND-klea-i'],['Eg skifti handklæðini','Jeg skifter håndklæderne','I\'ll change the towels','ee SHIF-ti HAND-klea-i-ni'],['Káetan er reingjørd','Kahytten er gjort ren','The cabin has been cleaned','KOA-e-tan eer RAIN-chørd']]},
 {t:['Ting i værelset','Things in the room'],
  tip:['Mange ord ligner dansk: handklæði (håndklæde), sápa (sæbe).','Many words resemble Scandinavian: handklæði (towel), sápa (soap).'],
  w:[['handklæði','håndklæde','towel','HAND-klea-i'],['sápa','sæbe','soap','SOA-pa'],['vesipappír','toiletpapir','toilet paper','VEE-si-pap-pujr'],['ruskspann','skraldespand','bin','RUSK-spann'],['støvsúgvari','støvsuger','vacuum cleaner','STØV-sig-va-ri'],['Ikki órógva','Forstyr ikke','Do not disturb','IH-chi OU-reg-va']]}
]},

{work:true, role:'reception', c:'#e67700', sh:'#a35400', t:['Reception','Reception'], d:['Check-ind, nøglekort, morgenmad og information','Check-in, key cards, breakfast and information'],
 scen:'ROLEPLAY: you are a Faroese guest checking in at the reception of Hotel Hafnia in Tórshavn (or the information desk on MS Norröna). The learner is the receptionist. Give your name, ask about breakfast and Wi-Fi', L:[
 {t:['Check-ind','Check-in'],
  tip:['Værelsesnumre siges som tal i intetkøn: herbergi <b>tvey</b> hundrað og tólv (212).','Room numbers use the neuter: herbergi <b>tvey</b> hundrað og tólv (212).'],
  w:[['Hevur tú bílagt herbergi?','Har du bestilt værelse?','Do you have a reservation?','HEE-vur tuu BUJ-lakt HER-ber-chi'],['Hvat er navnið?','Hvad er navnet?','What is the name?','kveat eer NAU-ni'],['Kann eg síggja passið?','Må jeg se passet?','May I see your passport?','kann ee SUDJ-a PAS-si'],['Her er lykilkortið','Her er nøglekortet','Here is your key card','heer eer LEE-chil-kor-ti'],['Tú býrt í herbergi tvey hundrað og tólv','Du bor i værelse 212','You\'re in room 212','tuu BUJRT uj HER-ber-chi TVEI HUN-dra o TÖLV'],['Lyftan er til høgru','Elevatoren er til højre','The lift is on the right','LIF-tan eer til HØK-ru']]},
 {t:['Information','Information'],
  tip:['"Klokkan sjey" = klokken syv. Tider siges med intetkøn: klokkan <b>trý</b>.','"Klokkan sjey" = seven o\'clock. Times use the neuter: klokkan <b>trý</b>.'],
  w:[['Morgunmaturin er frá klokkan sjey til tíggju','Morgenmaden er fra kl. 7 til 10','Breakfast is from 7 to 10','MOR-un-mea-tu-rin eer froa KLOH-kan SHEI til TUDJ-u'],['Tú skalt fara úr herberginum klokkan ellivu','Du skal forlade værelset kl. 11','Check-out is at eleven','tuu skalt FEA-ra uur HER-ber-chi-nun KLOH-kan ED-li-vu'],['Her er loyniorðið til netið','Her er koden til nettet','Here is the Wi-Fi password','heer eer LOI-ni-or-i til NEE-ti'],['Matstovan er á fjórða dekki','Restauranten er på dæk 4','The restaurant is on deck four','MEA-stoo-van eer oa FJOR-a DEH-chi'],['Góða dvøl!','Godt ophold!','Enjoy your stay!','GOU-a DVØL'],['Eg skal hoyra eftir','Jeg skal høre efter','I\'ll check','ee skeal HOI-ra EF-tir']]}
]},

{work:true, role:'shop', c:'#c2255c', sh:'#87163f', t:['Butik','Shop'], d:['Butikken om bord og i land: hjælp, tilbud og pose','The shop on board and ashore: help, offers and bags'],
 scen:'ROLEPLAY: you are a Faroese customer in the duty-free shop on MS Norröna. The learner is the shop assistant. Look for a gift, ask about the price and pay', L:[
 {t:['Kan jeg hjælpe?','Can I help?'],
  tip:['"Tilboð" = tilbud. "Á tilboði" = på tilbud.','"Tilboð" = offer. "Á tilboði" = on offer.'],
  w:[['Leitar tú eftir nøkrum?','Leder du efter noget?','Are you looking for something?','LAI-tar tuu EF-tir NØK-run'],['Vit hava tað ikki','Det har vi ikke','We don\'t have that','veet HEA-va tea IH-chi'],['Tað er á tilboði í dag','Det er på tilbud i dag','It\'s on offer today','tea eer oa TIL-bo-i uj DEA'],['Alt í búðini er tollfrítt','Alt i butikken er toldfrit','Everything in the shop is duty-free','ALT uj BUU-i-ni eer TOL-fruht'],['Vilt tú hava ein posa?','Vil du have en pose?','Would you like a bag?','vilt tuu HEA-va ain POO-sa'],['Kann eg pakka tað inn?','Skal jeg pakke det ind?','Shall I gift-wrap it?','kann ee PAH-ka tea IN']]},
 {t:['Tøj og gaver','Clothes and gifts'],
  tip:['"Stødd" = størrelse. "Royna" = prøve.','"Stødd" = size. "Royna" = try.'],
  w:[['Hvørja stødd brúkar tú?','Hvilken størrelse bruger du?','What size do you take?','KVØR-ja STØD BRUU-kar tuu'],['Tú kanst royna tað har','Du kan prøve det der','You can try it on over there','tuu kanst ROI-na tea HEAR'],['Tað er ein góð gáva','Det er en god gave','That\'s a nice gift','tea eer ain GOU GOA-va'],['Tað verður fimmti krónur','Det bliver halvtreds kroner','That\'ll be fifty krónur','tea VER-ur FIM-ti KROU-nur'],['Vilt tú hava kvittan?','Vil du have en kvittering?','Would you like a receipt?','vilt tuu HEA-va KVIT-tan'],['Takk fyri og góða ferð!','Tak og god rejse!','Thank you and have a good trip!','tahk FEE-ri o GOU-a FEER']]}
]}
,
{work:true, role:'all', level:2, c:'#5f3dc4', sh:'#3f2687', t:['Small talk med gæsten','Small talk with guests'], d:['Niveau 2 · Hvor kommer I fra, turen og vejret','Level 2 · Where from, the trip and the weather'],
 scen:'ROLEPLAY: you are a friendly Faroese guest on MS Norröna chatting with a staff member (the learner) about where you are from, your trip and the weather', L:[
 {t:['Hvor kommer I fra?','Where are you from?'],
  tip:['Et lille spørgsmål til gæsten gør en stor forskel. "Tit" = I (flere personer).','A small question to the guest makes a big difference. "Tit" = you (several people).'],
  w:[['Hvaðani eru tit?','Hvor er I fra?','Where are you from?','KVEA-a-ni EE-ru teet'],['Eru tit í frítíð?','Er I på ferie?','Are you on holiday?','EE-ru teet uj FRUJ-tuj'],['Hevur ferðin verið góð?','Har turen været god?','Has the trip been good?','HEE-vur FEE-rin VEE-ri GOU'],['Hvussu leingi verða tit í Føroyum?','Hvor længe bliver I på Færøerne?','How long are you staying in the Faroes?','KVUSS-u LAIN-chi VER-a teet uj FØ-roi-yun'],['Hava tit verið í Føroyum áður?','Har I været på Færøerne før?','Have you been to the Faroes before?','HEA-va teet VEE-ri uj FØ-roi-yun OA-vur'],['Eg arbeiði her umborð','Jeg arbejder her om bord','I work here on board','ee AR-bai-ji heer UM-bor']]},
 {t:['Vejret og turen','The weather and the trip'],
  tip:['Vejret er altid et godt emne på Færøerne – og på færgen.','The weather is always a good topic in the Faroes – and on the ferry.'],
  w:[['Veðrið er gott í dag','Vejret er godt i dag','The weather is good today','VEG-ri eer GOHT uj DEA'],['Sjógvurin er stillur í dag','Havet er roligt i dag','The sea is calm today','SHEG-vu-rin eer STID-lur uj DEA'],['Tað blæsur nógv í dag','Det blæser meget i dag','It\'s very windy today','tea BLEA-sur NEGV uj DEA'],['Njót ferðina!','Nyd turen!','Enjoy the trip!','NJOUT FEE-ri-na'],['Tað var hugnaligt at tosa við teg','Det var hyggeligt at snakke med dig','It was nice talking to you','tea vear HUG-na-lit at TOO-sa vee TEE'],['Hav tað gott!','Ha\' det godt!','Take care!','heav tea GOHT']]}
]},

{work:true, role:'all', level:2, c:'#0c8599', sh:'#075e6b', t:['Vis vej og sig tider','Directions and times'], d:['Niveau 2 · Dæk, elevator, trappe og ankomsttider','Level 2 · Decks, lift, stairs and arrival times'],
 scen:'ROLEPLAY: you are a Faroese passenger on MS Norröna asking the staff member (the learner) where things are on the ship and when you arrive in Tórshavn', L:[
 {t:['Vis vej','Show the way'],
  tip:['Bydeform: <b>tak</b> (tag), <b>gakk</b> (gå), <b>fylg</b> (følg) – korte og venlige.','Imperatives: <b>tak</b> (take), <b>gakk</b> (go), <b>fylg</b> (follow) – short and friendly.'],
  w:[['Vesið er beint fram til vinstru','Toilettet er ligeud til venstre','The toilet is straight ahead on the left','VEE-si eer baint FRAM til VINS-tru'],['Tað er á dekki fimm','Det er på dæk 5','It\'s on deck five','tea eer oa DEH-chi FIMM'],['Tak lyftuna upp','Tag elevatoren op','Take the lift up','teak LIF-tu-na UPP'],['Gakk niður trappuna','Gå ned ad trappen','Go down the stairs','gakk NEE-vur TRAP-pu-na'],['Eg skal vísa tær vegin','Jeg skal vise dig vejen','I\'ll show you the way','ee skeal VUJ-sa tear VEE-in'],['Fylg við mær','Følg med mig','Follow me','filg vee MEAR']]},
 {t:['Tider','Times'],
  tip:['"Til Tórshavnar" – stednavne får ofte en endelse efter "til".','"Til Tórshavnar" – place names often get an ending after "til".'],
  w:[['Vit koma til Tórshavnar klokkan tíggju','Vi ankommer til Tórshavn kl. 10','We arrive in Tórshavn at ten','veet KOO-ma til TOURS-hau-nar KLOH-kan TUDJ-u'],['Skipið fer klokkan átta','Skibet sejler kl. 8','The ship leaves at eight','SHEE-pi feer KLOH-kan OH-ta'],['Um tveir tímar','Om to timer','In two hours','um TVAIR TUJ-mar'],['Í morgin um morgunin','I morgen tidlig','Tomorrow morning','uj MOR-in um MOR-u-nin'],['Matstovan opnar klokkan sjey','Restauranten åbner kl. 7','The restaurant opens at seven','MEA-stoo-van OP-nar KLOH-kan SHEI'],['Hon letur aftur klokkan tíggju','Den lukker kl. 10','It closes at ten','hoon LEE-tur AF-tur KLOH-kan TUDJ-u']]}
]},

{work:true, role:'all', level:2, c:'#a61e4d', sh:'#701233', t:['Problemer og klager','Problems and complaints'], d:['Niveau 2 · Lyt, beklag og løs det','Level 2 · Listen, apologise and fix it'],
 scen:'ROLEPLAY: you are a slightly annoyed Faroese guest on MS Norröna or at Hotel Hafnia with a small problem (cold food, cabin not cleaned, long wait). The learner is the staff member who must listen, apologise and solve it. Become friendly when they handle it well', L:[
 {t:['Lyt og beklag','Listen and apologise'],
  tip:['Rækkefølgen ved en klage: spørg, beklag, løs. "Orsaka" virker altid.','The order for a complaint: ask, apologise, fix. "Orsaka" always works.'],
  w:[['Hvat er galið?','Hvad er der galt?','What\'s wrong?','kveat eer GEA-li'],['Tað er leiðinligt at hoyra','Det er kedeligt at høre','I\'m sorry to hear that','tea eer LAI-in-lit at HOI-ra'],['Orsaka, tað er mín feilur','Undskyld, det er min fejl','Sorry, that\'s my mistake','OR-sa-ka tea eer MUJN FAI-lur'],['Eg loysi tað beinanvegin','Jeg ordner det med det samme','I\'ll fix it right away','ee LOI-si tea BAI-nan-vee-in'],['Eg skal kalla á ein starvsfelaga','Jeg henter en kollega','I\'ll get a colleague','ee skeal KAD-la oa ain STARVS-fee-la-a'],['Vit fáa tað í lag','Vi får det ordnet','We\'ll sort it out','veet FOA-a tea uj LEAG']]},
 {t:['Løs det','Fix it'],
  tip:['Afslut altid med at tjekke, at gæsten er tilfreds.','Always finish by checking that the guest is happy.'],
  w:[['Gott, at tú sigur frá','Godt at du siger det','Good that you let us know','goht at tuu SEE-yur FROA'],['Eg skilji','Jeg forstår','I understand','ee SHIL-yi'],['Tað tekur um tíggju minuttir','Det tager omkring ti minutter','It takes about ten minutes','tea TEE-kur um TUDJ-u mi-NUT-tir'],['Vit hava ikki fleiri','Vi har ikke flere','We have no more','veet HEA-va IH-chi FLAI-ri'],['Takk fyri, at tú bíðaði','Tak fordi du ventede','Thanks for waiting','tahk FEE-ri at tuu BUJ-a-i'],['Ert tú nøgdur nú?','Er du tilfreds nu?','Are you happy with it now?','ert tuu NØG-dur NUU']]}
]},

{work:true, role:'waiter', level:2, c:'#e8590c', sh:'#a63c05', t:['Menuen','The menu'], d:['Niveau 2 · Retter, drikkevarer og særlige ønsker','Level 2 · Dishes, drinks and special requests'],
 scen:'ROLEPLAY: you are a Faroese guest in the restaurant asking the waiter (the learner) about the menu: starters, fish, lamb, dessert, wine and allergies', L:[
 {t:['Retter','Dishes'],
  tip:['"Rættur" = ret. Forrættur, høvuðsrættur og eftirmatur = forret, hovedret og dessert.','"Rættur" = dish. Forrættur, høvuðsrættur, eftirmatur = starter, main, dessert.'],
  w:[['forrættur','forret','starter','FOR-rat-tur'],['høvuðsrættur','hovedret','main course','HØ-vus-rat-tur'],['eftirmatur','dessert','dessert','EF-tir-mea-tur'],['suppa','suppe','soup','SUP-pa'],['laksur','laks','salmon','LAK-sur'],['toskur','torsk','cod','TOS-kur'],['seyðakjøt','fårekød','lamb / mutton','SEI-ja-chøt'],['salat','salat','salad','sa-LEAT']]},
 {t:['Drikkevarer','Drinks'],
  tip:['Vín er intetkøn: eitt glas av hvítvíni.','Vín (wine) is neuter: eitt glas av hvítvíni.'],
  w:[['hvítvín','hvidvin','white wine','KVUJT-vujn'],['reyðvín','rødvin','red wine','REI-vujn'],['sodavatn','sodavand','soft drink','SOO-da-vahtn'],['djús','juice','juice','djuus'],['Eitt glas av vatni','Et glas vand','A glass of water','aiht GLEAS av VAHT-ni'],['te við mjólk','te med mælk','tea with milk','TEE vee MJÖLK']]},
 {t:['Særlige ønsker','Special requests'],
  tip:['Spørg altid om allergier, før du anbefaler en ret.','Always ask about allergies before you recommend a dish.'],
  w:[['Hvussu vilt tú hava kjøtið?','Hvordan vil du have kødet?','How would you like the meat?','KVUSS-u vilt tuu HEA-va CHØ-ti'],['Tað er sterkt','Det er stærkt','It\'s spicy','tea eer STERKT'],['Vilt tú hava breyð afturat?','Vil du have brød til?','Would you like bread with it?','vilt tuu HEA-va BREI AF-tu-reat'],['Hesin rætturin er vegetariskur','Denne ret er vegetarisk','This dish is vegetarian','HEE-sin RAH-tu-rin eer ve-ge-TEA-ris-kur'],['Tað er uttan gluten','Det er uden gluten','It\'s gluten-free','tea eer UT-tan GLUU-ten'],['Her er barnamatseðilin','Her er børnemenuen','Here is the children\'s menu','heer eer BAD-na-mea-see-lin']]}
]},

{work:true, role:'clean', level:2, c:'#2f9e44', sh:'#1f6e2f', t:['Rengøring 2','Housekeeping 2'], d:['Niveau 2 · Hittegods, affald og aftaler','Level 2 · Lost property, rubbish and arrangements'],
 scen:'ROLEPLAY: you are a Faroese guest returning to your cabin on MS Norröna while housekeeping (the learner) is finishing. You have forgotten something in the cabin', L:[
 {t:['I kahytten','In the cabin'],
  tip:['"Kann eg koma inn?" – spørg altid, før du går ind.','"Kann eg koma inn?" – always ask before you go in.'],
  w:[['Kann eg koma inn?','Må jeg komme ind?','May I come in?','kann ee KOO-ma IN'],['Tað er reint','Det er rent','It\'s clean','tea eer RAINT'],['Skal eg tøma ruskspannin?','Skal jeg tømme skraldespanden?','Shall I empty the bin?','skeal ee TØ-ma RUSK-span-nin'],['Eg komi aftur um ein tíma','Jeg kommer igen om en time','I\'ll come back in an hour','ee KOO-mi AF-tur um ain TUJ-ma'],['Hevur tú gloymt nakað?','Har du glemt noget?','Have you forgotten something?','HEE-vur tuu GLOIMT NEA-ka'],['Vit hava funnið hetta','Vi har fundet det her','We found this','veet HEA-va FUN-ni HEH-ta']]}
]},

{work:true, role:'reception', level:2, c:'#d9480f', sh:'#9c3209', t:['Reception 2','Reception 2'], d:['Niveau 2 · Ventetid, bagage og ekstra ønsker','Level 2 · Waiting, luggage and extra requests'],
 scen:'ROLEPLAY: you are a Faroese guest arriving early at Hotel Brandan in Tórshavn. Your room is not ready yet. The learner is the receptionist', L:[
 {t:['Når værelset ikke er klar','When the room isn\'t ready'],
  tip:['"Við í prísinum" = med i prisen (inkluderet).','"Við í prísinum" = included in the price.'],
  w:[['Herbergið er ikki klárt enn','Værelset er ikke klar endnu','The room isn\'t ready yet','HER-ber-chi eer IH-chi KLOART ENN'],['Tú kanst seta taskuna her','Du kan stille tasken her','You can leave your bag here','tuu kanst SEE-ta TAS-ku-na HEER'],['Vilt tú hava eitt annað herbergi?','Vil du have et andet værelse?','Would you like another room?','vilt tuu HEA-va aiht AN-na HER-ber-chi'],['Morgunmaturin er við í prísinum','Morgenmaden er inkluderet','Breakfast is included','MOR-un-mea-tu-rin eer VEE uj PRUJ-si-nun'],['Takk fyri, at tú bíðaði','Tak fordi du ventede','Thanks for waiting','tahk FEE-ri at tuu BUJ-a-i'],['Vælkomin á Hotel Brandan','Velkommen til Hotel Brandan','Welcome to Hotel Brandan','VEAL-koo-min oa ho-TEL BRAN-dan']]}
]},

{work:true, role:'shop', level:2, c:'#9c36b5', sh:'#6c2580', t:['Butik 2','Shop 2'], d:['Niveau 2 · Færøske varer og bytte','Level 2 · Faroese products and exchanges'],
 scen:'ROLEPLAY: you are a tourist-friendly Faroese customer in the shop on MS Norröna asking about Faroese wool sweaters and whether you can exchange them. The learner is the shop assistant', L:[
 {t:['Færøske varer','Faroese products'],
  tip:['"Troyggja" = trøje. En færøsk troyggja er en populær gave.','"Troyggja" = sweater. A Faroese sweater is a popular gift.'],
  w:[['Hetta er gjørt í Føroyum','Det er lavet på Færøerne','This is made in the Faroes','HEH-ta eer CHØRT uj FØ-roi-yun'],['Ullin er úr Føroyum','Ulden er fra Færøerne','The wool is from the Faroes','UD-lin eer uur FØ-roi-yun'],['Ein føroysk troyggja','En færøsk trøje','A Faroese sweater','ain FØ-roisk TROI-dja'],['Tú kanst býta tað innan fjúrtan dagar','Du kan bytte det inden 14 dage','You can exchange it within 14 days','tuu kanst BUJ-ta tea IN-nan FJÜR-tan DEA-var'],['Tað er ein góð gáva','Det er en god gave','That\'s a nice gift','tea eer ain GOU GOA-va'],['Kann eg pakka tað inn?','Skal jeg pakke det ind?','Shall I gift-wrap it?','kann ee PAH-ka tea IN']]}
]}

],

/* ---------- LÆSETEKSTER (forståeligt input) ---------- */
stories: [
 {work:true,t:['I restauranten på Norröna','In the restaurant on Norröna'], lvl:'A1', s:[
  ['– Gott kvøld og vælkomin!','– Godaften og velkommen!','– Good evening and welcome!'],
  ['– Takk. Vit hava bílagt borð til tvey.','– Tak. Vi har bestilt bord til to.','– Thanks. We have booked a table for two.'],
  ['– Hvat er navnið?','– Hvad er navnet?','– What is the name?'],
  ['– Hansen.','– Hansen.','– Hansen.'],
  ['– Gerið so væl, her er borðið og matseðilin.','– Værsgo, her er bordet og menukortet.','– Here is your table and the menu.'],
  ['– Hvat vilja tit drekka?','– Hvad vil I drikke?','– What would you like to drink?'],
  ['– Eitt glas av reyðvíni og eitt vatn, takk.','– Et glas rødvin og et vand, tak.','– A glass of red wine and a water, please.'],
  ['– Kokkurin mælir við fiskinum í dag.','– Kokken anbefaler fisken i dag.','– The chef recommends the fish today.'],
  ['– Tá taka vit fiskin.','– Så tager vi fisken.','– Then we\'ll have the fish.'],
  ['– Væl gagnist!','– Velbekomme!','– Enjoy your meal!']],
  q:[{q:['Hvor mange gæster er der?','How many guests are there?'],o:[['En','One'],['To','Two'],['Fire','Four']],a:1},
     {q:['Hvad anbefaler kokken?','What does the chef recommend?'],o:[['Kød','Meat'],['Fisk','Fish'],['Suppe','Soup']],a:1}]},
 {work:true,t:['I receptionen på Hotel Hafnia','At the reception of Hotel Hafnia'], lvl:'A1', s:[
  ['– Góðan dag og vælkomin á Hotel Hafnia.','– Goddag og velkommen til Hotel Hafnia.','– Good day and welcome to Hotel Hafnia.'],
  ['– Góðan dag. Eg havi bílagt eitt herbergi.','– Goddag. Jeg har bestilt et værelse.','– Good day. I have booked a room.'],
  ['– Hvat er navnið?','– Hvad er navnet?','– What is the name?'],
  ['– Jensen.','– Jensen.','– Jensen.'],
  ['– Takk. Tú býrt í herbergi trý hundrað og fimm.','– Tak. Du bor i værelse 305.','– Thanks. You are in room 305.'],
  ['– Her er lykilkortið.','– Her er nøglekortet.','– Here is your key card.'],
  ['– Nær er morgunmaturin?','– Hvornår er morgenmaden?','– When is breakfast?'],
  ['– Frá klokkan sjey til tíggju.','– Fra klokken syv til ti.','– From seven to ten.'],
  ['– Takk fyri.','– Tak.','– Thank you.'],
  ['– Einki at takka fyri. Góða dvøl!','– Selv tak. Godt ophold!','– You\'re welcome. Enjoy your stay!']],
  q:[{q:['Hvilket værelse får gæsten?','Which room does the guest get?'],o:[['212','212'],['305','305'],['503','503']],a:1},
     {q:['Hvornår er der morgenmad?','When is breakfast?'],o:[['6–9','6–9'],['7–10','7–10'],['8–11','8–11']],a:1}]},
 {work:true,t:['I baren om bord','In the bar on board'], lvl:'A1', s:[
  ['– Gott kvøld! Hvat skal tað vera?','– Godaften! Hvad skal det være?','– Good evening! What will it be?'],
  ['– Tvey øl, takk.','– To øl, tak.','– Two beers, please.'],
  ['– Stór ella lítil?','– Store eller små?','– Large or small?'],
  ['– Stór, takk.','– Store, tak.','– Large, please.'],
  ['– Tað verður hundrað og tjúgu krónur.','– Det bliver hundrede og tyve kroner.','– That\'ll be a hundred and twenty krónur.'],
  ['– Kann eg gjalda við korti?','– Kan jeg betale med kort?','– Can I pay by card?'],
  ['– Sjálvandi. Skál og góða ferð!','– Selvfølgelig. Skål og god rejse!','– Of course. Cheers and have a good trip!']],
  q:[{q:['Hvor mange øl bestiller gæsten?','How many beers does the guest order?'],o:[['En','One'],['To','Two'],['Tre','Three']],a:1},
     {q:['Hvad koster det?','How much does it cost?'],o:[['100 kr.','100 kr.'],['120 kr.','120 kr.'],['200 kr.','200 kr.']],a:1}]},
 {t:['En dag i Havn','A day in Havn'], lvl:'A1', s:[
  ['Eg eiti Anna.','Jeg hedder Anna.','My name is Anna.'],
  ['Eg búgvi í Tórshavn.','Jeg bor i Tórshavn.','I live in Tórshavn.'],
  ['Í dag er leygardagur.','I dag er det lørdag.','Today is Saturday.'],
  ['Veðrið er gott, og sólin skínur.','Vejret er godt, og solen skinner.','The weather is good, and the sun is shining.'],
  ['Eg fari í býin við systur míni.','Jeg tager ind til byen med min søster.','I go into town with my sister.'],
  ['Vit drekka kaffi saman.','Vi drikker kaffe sammen.','We drink coffee together.'],
  ['Síðani ganga vit niður á havnina.','Bagefter går vi ned til havnen.','Then we walk down to the harbour.'],
  ['Har eru nógv skip.','Der er mange skibe.','There are many ships.'],
  ['Um kvøldið eta vit fisk heima.','Om aftenen spiser vi fisk derhjemme.','In the evening we eat fish at home.'],
  ['Tað var ein góður dagur.','Det var en god dag.','It was a good day.']],
  q:[{q:['Hvilken dag er det?','What day is it?'],o:[['Lørdag','Saturday'],['Mandag','Monday'],['Søndag','Sunday']],a:0},
     {q:['Hvad spiser de om aftenen?','What do they eat in the evening?'],o:[['Kød','Meat'],['Fisk','Fish'],['Brød','Bread']],a:1}]},
 {t:['På færgen','On the ferry'], lvl:'A1', s:[
  ['Jógvan og Marjun fara til Danmarkar.','Jógvan og Marjun rejser til Danmark.','Jógvan and Marjun are travelling to Denmark.'],
  ['Tey sigla við ferjuni.','De sejler med færgen.','They sail on the ferry.'],
  ['Ferðin tekur tveir dagar.','Turen tager to dage.','The trip takes two days.'],
  ['Tey hava eina káetu við vindeyga.','De har en kahyt med vindue.','They have a cabin with a window.'],
  ['Um kvøldið eta tey í matstovuni.','Om aftenen spiser de i restauranten.','In the evening they eat in the restaurant.'],
  ['Marjun etur fisk, og Jógvan etur kjøt.','Marjun spiser fisk, og Jógvan spiser kød.','Marjun eats fish, and Jógvan eats meat.'],
  ['Síðani ganga tey út á dekkið.','Bagefter går de ud på dækket.','Then they go out on deck.'],
  ['Har er kalt, men vakurt.','Der er koldt, men smukt.','It\'s cold there, but beautiful.'],
  ['Tey síggja havið og nógvar fuglar.','De ser havet og mange fugle.','They see the sea and many birds.'],
  ['"Hetta er ein góð ferð," sigur Marjun.','"Det her er en god tur," siger Marjun.','"This is a good trip," says Marjun.']],
  q:[{q:['Hvor lang er turen?','How long is the trip?'],o:[['En dag','One day'],['To dage','Two days'],['En uge','One week']],a:1},
     {q:['Hvordan er det på dækket?','What is it like on deck?'],o:[['Varmt','Warm'],['Koldt, men smukt','Cold but beautiful'],['Tåget','Foggy']],a:1}]},
 {t:['Rúnis familie','Rúni\'s family'], lvl:'A2', s:[
  ['Rúni er tjúgu ára gamal.','Rúni er tyve år gammel.','Rúni is twenty years old.'],
  ['Hann býr í Klaksvík.','Han bor i Klaksvík.','He lives in Klaksvík.'],
  ['Hann arbeiðir á einum skipi.','Han arbejder på et skib.','He works on a ship.'],
  ['Rúni hevur eina systur og tveir beiggjar.','Rúni har en søster og to brødre.','Rúni has a sister and two brothers.'],
  ['Systir hansara eitur Sólja.','Hans søster hedder Sólja.','His sister is called Sólja.'],
  ['Hon er lærari.','Hun er lærer.','She is a teacher.'],
  ['Mamma og pápi búgva í eini lítlari bygd.','Mor og far bor i en lille bygd.','Mum and dad live in a small village.'],
  ['Um summarið vitjar Rúni tey.','Om sommeren besøger Rúni dem.','In the summer Rúni visits them.'],
  ['Tá eta tey skerpikjøt og drekka te.','Så spiser de skærpekød og drikker te.','Then they eat wind-dried mutton and drink tea.'],
  ['Rúna dámar væl at vera heima.','Rúni kan godt lide at være hjemme.','Rúni really likes being at home.']],
  q:[{q:['Hvad arbejder Sólja som?','What does Sólja do?'],o:[['Lærer','Teacher'],['Fisker','Fisher'],['Læge','Doctor']],a:0},
     {q:['Hvor mange brødre har Rúni?','How many brothers does Rúni have?'],o:[['En','One'],['To','Two'],['Tre','Three']],a:1}]},
 {t:['Vejret på Færøerne','Faroese weather'], lvl:'A2', s:[
  ['Í Føroyum broytist veðrið skjótt.','På Færøerne skifter vejret hurtigt.','In the Faroes the weather changes quickly.'],
  ['Um morgunin skínur sólin.','Om morgenen skinner solen.','In the morning the sun shines.'],
  ['Seinni kemur mjørki.','Senere kommer der tåge.','Later the fog comes.'],
  ['Síðani regnar tað.','Så regner det.','Then it rains.'],
  ['Og so blæsur tað!','Og så blæser det!','And then it gets windy!'],
  ['Tí hava føroyingar altíð ein jakka við.','Derfor har færinger altid en jakke med.','That\'s why Faroese people always bring a jacket.'],
  ['Summarið er ikki heitt.','Sommeren er ikke varm.','The summer isn\'t hot.'],
  ['Men veturin er heldur ikki so kaldur.','Men vinteren er heller ikke så kold.','But the winter isn\'t so cold either.'],
  ['Tað kavar sjáldan í Havn.','Det sner sjældent i Havn.','It rarely snows in Havn.']],
  q:[{q:['Hvad har færinger altid med?','What do Faroese people always bring?'],o:[['En paraply','An umbrella'],['En jakke','A jacket'],['En hat','A hat']],a:1},
     {q:['Hvordan er vinteren?','What is the winter like?'],o:[['Meget kold','Very cold'],['Ikke så kold','Not so cold'],['Varm','Warm']],a:1}]},
 {t:['I butikken','In the shop'], lvl:'A1', s:[
  ['– Góðan dag! Kann eg hjálpa tær?','– Goddag! Kan jeg hjælpe dig?','– Good day! Can I help you?'],
  ['– Ja, takk. Eg skal hava breyð og mjólk.','– Ja tak. Jeg skal have brød og mælk.','– Yes, thanks. I need bread and milk.'],
  ['– Breyðið er har, og mjólkin er her.','– Brødet er der, og mælken er her.','– The bread is there, and the milk is here.'],
  ['– Hvat kostar tað?','– Hvad koster det?','– How much is it?'],
  ['– Tað kostar fjøruti krónur.','– Det koster fyrre kroner.','– It costs forty krónur.'],
  ['– Kann eg gjalda við korti?','– Kan jeg betale med kort?','– Can I pay by card?'],
  ['– Ja, sjálvandi.','– Ja, selvfølgelig.','– Yes, of course.'],
  ['– Takk fyri. Farvæl!','– Tak. Farvel!','– Thank you. Goodbye!']],
  q:[{q:['Hvad køber kunden?','What does the customer buy?'],o:[['Fisk og øl','Fish and beer'],['Brød og mælk','Bread and milk'],['Kaffe og ost','Coffee and cheese']],a:1},
     {q:['Hvad koster det?','How much does it cost?'],o:[['14 kr.','14 kr.'],['40 kr.','40 kr.'],['400 kr.','400 kr.']],a:1}]},
 {t:['Ólavsøka','Ólavsøka'], lvl:'A2', s:[
  ['Ólavsøka er tjóðhátíð føroyinga.','Ólavsøka er færingernes nationalfest.','Ólavsøka is the national festival of the Faroese.'],
  ['Hon er seint í juli.','Den er sidst i juli.','It is in late July.'],
  ['Tá koma nógv fólk til Havnar.','Så kommer mange mennesker til Havn.','Then many people come to Havn.'],
  ['Nógv fólk eru í føroyskum klæðum.','Mange mennesker har færøsk tøj på.','Many people wear Faroese clothes.'],
  ['Tey ganga eftir gøtunum og syngja.','De går gennem gaderne og synger.','They walk through the streets and sing.'],
  ['Um kvøldið er stórur dansur.','Om aftenen er der stor dans.','In the evening there is a big dance.'],
  ['Fólk dansa føroyskan dans og kvøða gomul kvæði.','Folk danser færøsk dans og kvæder gamle kvad.','People dance the Faroese dance and chant old ballads.'],
  ['Hetta er ein týdningarmikil dagur fyri føroyingar.','Det er en vigtig dag for færinger.','This is an important day for the Faroese.']],
  q:[{q:['Hvornår er Ólavsøka?','When is Ólavsøka?'],o:[['Midt i juni','Mid-June'],['Sidst i juli','Late July'],['Først i maj','Early May']],a:1},
     {q:['Hvad gør folk om aftenen?','What do people do in the evening?'],o:[['Spiser fisk','Eat fish'],['Danser','Dance'],['Sejler','Sail']],a:1}]}
],

/* ---------- GRAMMATIK-OPSLAG ---------- */
grammar: [
 {t:['Udtale-nøgle','Pronunciation key'], b:[
  '<p>Udtalen i appen er skrevet med enkle bogstaver. <b>STORE BOGSTAVER</b> = tryk, og trykket er altid på første stavelse.</p><ul><li><b>oa</b> – á (som "oa" i engelsk "oar")</li><li><b>ou</b> – ó (som engelsk "go")</li><li><b>uu</b> – ú (et "u" der glider mod "y")</li><li><b>uj</b> – í og ý (kort "u" + "j")</li><li><b>ai</b> – ei · <b>ei</b> – ey · <b>oi</b> – oy</li><li><b>ea</b> – langt a og æ (som "æa")</li><li><b>ch</b> – som engelsk "church" · <b>dj</b> – som engelsk "jam" · <b>sh</b> – "sj"</li><li><b>h</b> før p/t/k – et lille pust: takk = "tahk"</li><li><b>dl</b> = ll · <b>dn</b> = rn</li></ul><p>b, d og g er ustemte (næsten som p, t og k). r er et blødt engelsk r. Udtalen er en tilnærmelse – lyt til færinger, når du kan.</p>',
  '<p>Pronunciation in the app uses simple letters. <b>CAPITALS</b> = stress, and stress is always on the first syllable.</p><ul><li><b>oa</b> – á (as in "oar")</li><li><b>ou</b> – ó (as in "go")</li><li><b>uu</b> – ú (an "oo" gliding towards "ü")</li><li><b>uj</b> – í and ý (short "oo" + "y")</li><li><b>ai</b> – ei (as in "eye") · <b>ei</b> – ey (as in "day") · <b>oi</b> – oy (as in "boy")</li><li><b>ea</b> – long a and æ (like "air" without the r)</li><li><b>ø</b> – like the vowel in "fur" with rounded lips · <b>ö</b> – short ø</li><li><b>ch</b> – as in "church" · <b>dj</b> – as in "jam" · <b>sh</b> – as in "ship"</li><li><b>j</b> – like English "y" in "yes"</li><li><b>h</b> before p/t/k – a small puff of air: takk = "tahk"</li><li><b>dl</b> = ll · <b>dn</b> = rn</li></ul><p>b, d and g are unvoiced (close to p, t, k). r is a soft English r. The pronunciation is an approximation – listen to Faroese speakers when you can.</p>']},
 {t:['Køn og bestemt form','Gender and "the"'], b:[
  '<p>Færøsk har tre køn: hankøn, hunkøn og intetkøn. "En/et" hedder <b>ein</b> (hk, huk) og <b>eitt</b> (itk). Bestemt form sættes på enden:</p><ul><li>hankøn: maður → maður<b>in</b> (manden)</li><li>hunkøn: kona → kon<b>an</b> (konen)</li><li>intetkøn: hús → hús<b>ið</b> (huset)</li></ul>',
  '<p>Faroese has three genders: masculine, feminine and neuter. "A/an" is <b>ein</b> (m, f) and <b>eitt</b> (n). "The" is a suffix:</p><ul><li>masculine: maður → maður<b>in</b> (the man)</li><li>feminine: kona → kon<b>an</b> (the woman)</li><li>neuter: hús → hús<b>ið</b> (the house)</li></ul>']},
 {t:['De fire kasus','The four cases'], b:[
  '<p>Navneord ændrer form efter deres rolle i sætningen – som i tysk og islandsk.</p><ul><li><b>Nominativ</b> (subjekt): maður, kona, hús</li><li><b>Akkusativ</b> (objekt): mann, konu, hús</li><li><b>Dativ</b> (efter fx við, frá, hjá): manni, konu, húsi</li><li><b>Genitiv</b> (sjælden i tale): mans, konu, hús</li></ul><p>Tip: Du bliver forstået, selvom du bruger nominativ. Lær kasus gradvist gennem faste udtryk som "í húsinum" og "við systur míni".</p>',
  '<p>Nouns change form depending on their role in the sentence – as in German and Icelandic.</p><ul><li><b>Nominative</b> (subject): maður, kona, hús</li><li><b>Accusative</b> (object): mann, konu, hús</li><li><b>Dative</b> (after e.g. við, frá, hjá): manni, konu, húsi</li><li><b>Genitive</b> (rare in speech): mans, konu, hús</li></ul><p>Tip: you\'ll be understood even if you use the nominative. Pick up cases gradually through set phrases like "í húsinum" and "við systur míni".</p>']},
 {t:['Verber bøjes efter person','Verbs change by person'], b:[
  '<p>Modsat dansk ændrer verbet endelse efter hvem der gør noget:</p><ul><li>eg tos<b>i</b> · tú tos<b>ar</b> · hann/hon tos<b>ar</b></li><li>vit / tit / tey tos<b>a</b></li></ul><p>Vigtige uregelmæssige: <b>vera</b> (eri, ert, er, eru), <b>hava</b> (havi, hevur, hava), <b>fara</b> (fari, fert, fer, fara).</p>',
  '<p>The verb ending changes with who does the action:</p><ul><li>eg tos<b>i</b> · tú tos<b>ar</b> · hann/hon tos<b>ar</b></li><li>vit / tit / tey tos<b>a</b></li></ul><p>Key irregulars: <b>vera</b> (eri, ert, er, eru), <b>hava</b> (havi, hevur, hava), <b>fara</b> (fari, fert, fer, fara).</p>']},
 {t:['Mær dámar – dativ som subjekt','Mær dámar – dative subjects'], b:[
  '<p>Nogle verber har personen i dativ: <b>Mær dámar</b> fisk (jeg kan lide fisk), <b>Mær leiðist</b> (jeg keder mig).</p><p>Dativ af stedordene: mær (mig), tær (dig), honum (ham), henni (hende), okkum (os), tykkum (jer), teimum (dem).</p>',
  '<p>Some verbs put the person in the dative: <b>Mær dámar</b> fisk (I like fish), <b>Mær leiðist</b> (I\'m bored).</p><p>Dative pronouns: mær (me), tær (you), honum (him), henni (her), okkum (us), tykkum (you pl.), teimum (them).</p>']},
 {t:['Tillægsord','Adjectives'], b:[
  '<p>Tillægsord følger navneordets køn: ein stór<b>ur</b> bilur, ein stór oyggj, eitt stór<b>t</b> hús. I hunkøn bliver a ofte til ø: gamal → gomul, vakur → vøkur.</p>',
  '<p>Adjectives follow the noun\'s gender: ein stór<b>ur</b> bilur, ein stór oyggj, eitt stór<b>t</b> hús. In the feminine, a often becomes ø: gamal → gomul, vakur → vøkur.</p>']},
 {t:['Ordstilling','Word order'], b:[
  '<p>Som på dansk står verbet altid på plads 2: <b>Í dag fari eg</b> heim (I dag tager jeg hjem). "Ikki" står efter verbet: Eg havi <b>ikki</b> tíð. Ejestedord står efter navneordet: systir <b>mín</b>.</p>',
  '<p>The verb always comes second: <b>Í dag fari eg</b> heim (Today go I home). "Ikki" (not) follows the verb: Eg havi <b>ikki</b> tíð. Possessives follow the noun: systir <b>mín</b> (my sister).</p>']},
 {t:['Fordel for danskere','The Danish advantage'], b:[
  '<p>Som dansker kender du allerede tusindvis af færøske ord i forklædning: hús/hus, skip/skib, fiskur/fisk, koma/komme. Kig efter ligheden i skriften – udtalen er det, du skal øve mest.</p>',
  '<p>Knowing English helps too: Faroese and English share Germanic roots (hús/house, skip/ship, koma/come, drekka/drink). Look for the similarity in spelling – pronunciation is what you need to practise most.</p>']}
],
/* Guldkorn: praktiske råd om god service. fo = sætninger fra lektionerne (har lyd). */
tipCats: [
 {k:'first', c:'#0b7a75', t:['Det første indtryk','First impressions']},
 {k:'body',  c:'#1864ab', t:['Kropssprog og stemme','Body language and voice']},
 {k:'guest', c:'#5f3dc4', t:['Gæsten i centrum','The guest comes first']},
 {k:'serve', c:'#c92a2a', t:['Ved bordet og i baren','At the table and the bar']},
 {k:'sell',  c:'#c2255c', t:['Salg uden at sælge','Selling without selling']},
 {k:'fix',   c:'#a61e4d', t:['Når noget går galt','When something goes wrong']},
 {k:'fo',    c:'#e67700', t:['Færøske gæster','Faroese guests']},
 {k:'ship',  c:'#0c8599', t:['Om bord og på hotellet','On board and at the hotel']},
 {k:'team',  c:'#2b8a3e', t:['Dig og dine kollegaer','You and your colleagues']}
],
tips: [
 {k:'first', t:['De første 10 sekunder','The first 10 seconds'], b:['Gæsten beslutter sig hurtigt for, om du er venlig. Se op, smil og hils <b>før</b> gæsten siger noget – også selvom du har travlt.','Guests decide fast whether you are friendly. Look up, smile and greet <b>before</b> the guest speaks – even when you are busy.'], fo:['Góðan dag','Vælkomin!']},
 {k:'first', t:['10-5-reglen','The 10-5 rule'], b:['10 meter væk: øjenkontakt og et smil. 5 meter væk: sig goddag. Så føler ingen gæst sig overset.','At 10 metres: eye contact and a smile. At 5 metres: say hello. That way no guest feels overlooked.'], fo:['Góðan dag','Gott kvøld']},
 {k:'first', t:['Anerkend ventende gæster','Acknowledge waiting guests'], b:['Er du optaget, så nik og sig "et øjeblik". En gæst, der er set, venter gerne. En gæst, der er overset, bliver sur.','If you are busy, nod and say "one moment". A guest who has been seen will happily wait. One who is ignored gets annoyed.'], fo:['Eitt augnablik, takk']},
 {k:'first', t:['Prøv færøsk først','Try Faroese first'], b:['Selv to ord på færøsk gør et stort indtryk. Start på færøsk – og skift gerne til dansk eller engelsk bagefter. Det er indsatsen, gæsten husker.','Even two words of Faroese make a big impression. Start in Faroese – and switch to Danish or English afterwards. The effort is what the guest remembers.'], fo:['Hjartaliga vælkomin','Eg tosi bara eitt sindur føroyskt']},
 {k:'first', t:['Uniform og hygiejne','Uniform and hygiene'], b:['Rent tøj, navneskilt synligt, håret sat op og rene hænder. Gæsten ser det, før du siger noget.','Clean uniform, visible name badge, hair tied back and clean hands. The guest notices before you say a word.']},
 {k:'first', t:['Sidste indtryk tæller lige så meget','The last impression counts too'], b:['Gæster husker starten og slutningen bedst. Sig farvel med navn eller et ønske om god tur – det er det, de tager med hjem.','Guests remember the start and the end best. Say goodbye with their name or a wish for a good trip – that is what they take home.'], fo:['Góða ferð!','Vælkomin aftur!']},

 {k:'body', t:['Åbent kropssprog','Open body language'], b:['Vend kroppen mod gæsten, armene ned, ingen hænder i lommen. Læn dig ikke op ad disken eller væggen.','Turn your body towards the guest, arms down, no hands in pockets. Do not lean on the counter or the wall.']},
 {k:'body', t:['Telefonen væk','Phone away'], b:['En mobil i hånden siger "jeg har ikke tid til dig". Den skal være ude af syne, når der er gæster.','A phone in your hand says "I have no time for you". Keep it out of sight when guests are around.']},
 {k:'body', t:['Ægte smil','A real smile'], b:['Et ægte smil kan ses i øjnene og høres i stemmen – også i telefonen. Tænk på noget godt, lige før du siger goddag.','A real smile shows in the eyes and is heard in the voice – even on the phone. Think of something nice just before you say hello.']},
 {k:'body', t:['Tal roligt og tydeligt','Speak calmly and clearly'], b:['Mange gæster taler dansk eller engelsk som andetsprog. Tal lidt langsommere, brug korte sætninger og spørg, om de forstod.','Many guests speak Danish or English as a second language. Speak a little slower, use short sentences and check that they understood.'], fo:['Kanst tú siga tað aftur?']},
 {k:'body', t:['Øjenhøjde med børn','Eye level with children'], b:['Gå ned i knæ, når du taler med børn. Forældre husker personalet, der var søde ved deres børn.','Crouch down when you talk to children. Parents remember the staff who were kind to their kids.'], fo:['Her er barnamatseðilin']},

 {k:'guest', t:['Brug gæstens navn','Use the guest\'s name'], b:['Har du navnet fra booking eller kort, så brug det – én gang i starten og én gang til sidst. Det er den nemmeste vej til en personlig oplevelse.','If you have the name from the booking or card, use it – once at the start and once at the end. It is the easiest way to make service personal.'], fo:['Hvat er navnið?']},
 {k:'guest', t:['Vær et skridt foran','Be one step ahead'], b:['Fyld vand op, før glasset er tomt. Tilbyd en barnestol, før de spørger. Den bedste service er den, gæsten ikke behøver at bede om.','Refill water before the glass is empty. Offer a high chair before they ask. The best service is the one the guest never has to ask for.'], fo:['Ynskja tit okkurt meira?']},
 {k:'guest', t:['Sig aldrig bare "nej"','Never just say "no"'], b:['Har I det ikke, så tilbyd et alternativ: "Det har vi ikke – men vi har …". Gæsten skal gå fra dig med en løsning.','If you do not have it, offer an alternative: "We do not have that – but we have …". The guest should leave you with a solution.'], fo:['Vit hava tað ikki']},
 {k:'guest', t:['Følg gæsten derhen','Walk the guest there'], b:['Spørger en gæst om vej, så gå et stykke med i stedet for bare at pege. Det tager 30 sekunder og bliver husket længe.','When a guest asks the way, walk part of the way with them instead of just pointing. It takes 30 seconds and is remembered for a long time.'], fo:['Eg skal vísa tær vegin','Fylg við mær']},
 {k:'guest', t:['Husk stamgæsten','Remember the regular'], b:['Kan du huske, hvad gæsten fik sidst? "Det samme som i går?" får gæsten til at føle sig hjemme.','Can you remember what the guest had last time? "The same as yesterday?" makes the guest feel at home.'], fo:['Vælkomin aftur!']},
 {k:'guest', t:['Gør løfter små og hold dem','Make small promises and keep them'], b:['Sig "om 10 minutter" kun hvis du er sikker. Kommer du før tid, er gæsten glad – kommer du for sent, er tilliden væk.','Only say "in 10 minutes" if you are sure. Arrive early and the guest is pleased – arrive late and the trust is gone.'], fo:['Tað tekur um tíggju minuttir']},

 {k:'serve', t:['Velkommen til bordet inden 1 minut','Welcome at the table within 1 minute'], b:['Kig forbi bordet inden for et minut – også selvom det kun er for at sige "jeg kommer lige med menukortet".','Stop by the table within a minute – even if it is only to say "I will be right back with the menu".'], fo:['Gerið so væl at seta tykkum','Her er matseðilin']},
 {k:'serve', t:['Spørg altid om allergier','Always ask about allergies'], b:['Spørg om allergier, når I tager bestillingen. Er du i tvivl om en ret, så spørg køkkenet – gæt aldrig.','Ask about allergies when you take the order. If you are unsure about a dish, ask the kitchen – never guess.'], fo:['Hevur tú onkra allergi?','Tað er uttan gluten']},
 {k:'serve', t:['Tjek efter to bidder','Check back after two bites'], b:['Kom forbi, når gæsten har smagt maden. Så kan et problem løses, mens maden stadig er varm.','Check back once the guest has tasted the food. That way a problem can be fixed while the food is still hot.'], fo:['Smakkaði tað væl?']},
 {k:'serve', t:['Kend menuen','Know the menu'], b:['Smag retterne, når du kan, og kend to favoritter. "Kokken anbefaler fisken" sælger bedre end "det er alt sammen godt".','Taste the dishes when you can and know two favourites. "The chef recommends the fish" sells better than "everything is good".'], fo:['Kokkurin mælir við fiskinum']},
 {k:'serve', t:['Regningen på det rigtige tidspunkt','The bill at the right moment'], b:['Lad ikke gæsten vente på regningen. Hold øje med bordet – når kaffen er drukket, så kom forbi.','Do not make guests wait for the bill. Keep an eye on the table – when the coffee is finished, stop by.'], fo:['Her er rokningin','Takk fyri í kvøld']},
 {k:'serve', t:['Ansvarlig udskænkning','Responsible serving'], b:['Du må gerne sige nej til en beruset gæst – sig det roligt, privat og venligt, og tilbyd vand. Tjek ID hvis du er i tvivl.','You may refuse a drunk guest – say it calmly, privately and kindly, and offer water. Check ID if in doubt.'], fo:['Eg kann ikki selja tær meira','Vatn er ókeypis','Kann eg síggja samleikaprógv?']},

 {k:'sell', t:['Foreslå – lad være med at presse','Suggest – do not push'], b:['"Vil I have en dessert?" giver et nej. "Vores rabarberdessert er rigtig god i dag" giver lyst. Beskriv, så sælger det sig selv.','"Would you like dessert?" gets a no. "Our rhubarb dessert is really good today" makes people want it. Describe it and it sells itself.']},
 {k:'sell', t:['Tilbyd smagsprøver','Offer a taste'], b:['En lille smagsprøve af øl eller vin gør valget nemt og trygt for gæsten – og ender tit med et salg.','A small taste of beer or wine makes choosing easy and safe for the guest – and often ends in a sale.'], fo:['Vilt tú smakka?']},
 {k:'sell', t:['Fortæl historien','Tell the story'], b:['Færøsk uld, lokal øl, fisk fanget i nærheden – gæster elsker en lille historie om varen. Det gør en souvenir til en oplevelse.','Faroese wool, local beer, fish caught nearby – guests love a short story about the product. It turns a souvenir into an experience.'], fo:['Hetta er gjørt í Føroyum','Ullin er úr Føroyum']},
 {k:'sell', t:['Nævn tilbuddet','Mention the offer'], b:['Fortæl om dagens tilbud eller toldfri priser – mange gæster ved det ikke og bliver glade for tippet.','Mention today\'s offer or the duty-free prices – many guests do not know and appreciate the tip.'], fo:['Tað er á tilboði í dag','Alt í búðini er tollfrítt']},

 {k:'fix', t:['Lyt, beklag, løs, tak','Listen, apologise, solve, thank'], b:['<b>Lyt</b> uden at afbryde. <b>Beklag</b> oprigtigt – også når det ikke er din skyld. <b>Løs</b> problemet eller find en, der kan. <b>Tak</b> gæsten, fordi de sagde det.','<b>Listen</b> without interrupting. <b>Apologise</b> sincerely – even if it is not your fault. <b>Solve</b> it or find someone who can. <b>Thank</b> the guest for telling you.'], fo:['Tað er leiðinligt at hoyra','Eg loysi tað beinanvegin','Gott, at tú sigur frá']},
 {k:'fix', t:['En klage er en gave','A complaint is a gift'], b:['De fleste utilfredse gæster siger ingenting – de kommer bare ikke igen. Den, der klager, giver dig en chance for at rette det.','Most unhappy guests say nothing – they just never come back. The one who complains gives you a chance to fix it.'], fo:['Gott, at tú sigur frá']},
 {k:'fix', t:['Tag det ikke personligt','Do not take it personally'], b:['Gæsten er sur på situationen, ikke på dig. Træk vejret, tal lavt og roligt – så falder gæsten oftest selv ned.','The guest is angry at the situation, not at you. Breathe, speak low and calmly – the guest usually calms down too.'], fo:['Eg skilji']},
 {k:'fix', t:['Hent hjælp i tide','Get help in time'], b:['Kan du ikke løse det, så sig det ærligt og hent en kollega eller din leder med det samme. Det er professionelt, ikke et nederlag.','If you cannot fix it, say so honestly and get a colleague or your manager right away. That is professional, not a failure.'], fo:['Eg skal kalla á ein starvsfelaga']},
 {k:'fix', t:['Følg op bagefter','Follow up afterwards'], b:['Kig forbi gæsten igen lidt senere: "Er alt i orden nu?" Det vender en dårlig oplevelse til en god historie.','Check on the guest again a little later: "Is everything alright now?" It turns a bad experience into a good story.'], fo:['Ert tú nøgdur nú?','Takk fyri, at tú bíðaði']},

 {k:'fo', t:['"Tú" til alle','"Tú" to everyone'], b:['Færinger siger <b>tú</b> til alle – også til gæster og chefer. Det er ikke uhøfligt, det er helt normalt.','Faroese people say <b>tú</b> to everyone – guests and bosses included. It is not rude, it is completely normal.'], fo:['Hvat kann eg hjálpa tær við?']},
 {k:'fo', t:['Færinger elsker, at du prøver','Faroese people love that you try'], b:['Der er kun omkring 80.000, der taler færøsk. Når du prøver, bliver de fleste rørte og glade – også hvis udtalen ikke er perfekt.','Only about 80,000 people speak Faroese. When you try, most are touched and happy – even if your pronunciation is not perfect.'], fo:['Eg tosi bara eitt sindur føroyskt']},
 {k:'fo', t:['Færøsk er ikke dansk','Faroese is not Danish'], b:['De fleste færinger taler godt dansk, men begynd ikke at tale dansk, som om det er det samme sprog. Spørg hellere venligt.','Most Faroese people speak Danish well, but do not assume it is the same language. Ask kindly instead.'], fo:['Tosar tú danskt?']},
 {k:'fo', t:['Rolig og direkte','Calm and direct'], b:['Færøske gæster er ofte rolige og siger tingene kort. Det er ikke surt ment. Svar venligt og kort tilbage.','Faroese guests are often calm and brief. It is not meant rudely. Reply kindly and briefly.']},
 {k:'fo', t:['Ólavsøka og højtider','Ólavsøka and holidays'], b:['Omkring Ólavsøka (sidst i juli) og jul rejser mange færinger hjem. Spørg gerne, om de skal hjem til fest – det giver god small talk.','Around Ólavsøka (late July) and Christmas many Faroese travel home. Ask if they are going home to celebrate – it makes great small talk.'], fo:['Eru tit í frítíð?']},

 {k:'ship', t:['Søsyge gæster','Seasick guests'], b:['Er havet uroligt, så vær ekstra opmærksom. Tilbyd vand, en plads midt i skibet eller hjælp til kahytten – og vær diskret.','When the sea is rough, pay extra attention. Offer water, a seat mid-ship or help to the cabin – and be discreet.'], fo:['Tað blæsur nógv í dag','Eitt glas av vatni']},
 {k:'ship', t:['Kend skibet','Know the ship'], b:['Lær de vigtigste steder udenad: dæk for restaurant, bar, butik, info og toiletter. "Det ved jeg ikke" er det værste svar om bord.','Learn the key places by heart: deck numbers for restaurant, bar, shop, info and toilets. "I do not know" is the worst answer on board.'], fo:['Tað er á dekki fimm','Matstovan er á fjórða dekki']},
 {k:'ship', t:['Kend tiderne','Know the times'], b:['Gæster spørger hele tiden: Hvornår er vi fremme? Hvornår åbner restauranten? Hav svarene klar.','Guests ask all the time: When do we arrive? When does the restaurant open? Have the answers ready.'], fo:['Vit koma til Tórshavnar klokkan tíggju','Matstovan opnar klokkan sjey']},
 {k:'ship', t:['Respekter "Forstyr ikke"','Respect "Do not disturb"'], b:['Banker du på, så vent, sig hvem du er, og gå ikke ind, før der er svar. Kom igen senere, hvis gæsten er der.','When you knock, wait, say who you are, and do not enter until you get an answer. Come back later if the guest is in.'], fo:['Ikki órógva','Skal eg koma aftur seinni?']},
 {k:'ship', t:['Hittegods – med det samme','Lost property – right away'], b:['Fundne ting afleveres straks og registreres. Gæsten, der får sin telefon igen, glemmer det aldrig.','Found items are handed in right away and logged. The guest who gets their phone back never forgets it.'], fo:['Vit hava funnið hetta']},
 {k:'ship', t:['Sikkerhed går forud','Safety comes first'], b:['Ved alarm eller øvelse er det dit job at være rolig og vise vej. Kend din station og nødudgangene.','During an alarm or drill your job is to stay calm and show the way. Know your station and the emergency exits.'], fo:['Fylg við mær']},

 {k:'team', t:['Hjælp hinanden','Help each other'], b:['Ser du en kollega have travlt, så tag et bord, en bakke eller en telefon. Gæsten er hele holdets gæst.','If a colleague is busy, take a table, a tray or a phone. The guest belongs to the whole team.']},
 {k:'team', t:['Ingen interne snakke foran gæsten','No staff talk in front of guests'], b:['Diskuter vagtplaner og problemer back-stage – aldrig foran gæster. Og tal et sprog, gæsterne kan forstå, når de er tæt på.','Discuss rotas and problems backstage – never in front of guests. And speak a language guests understand when they are close by.']},
 {k:'team', t:['Lær 3 nye sætninger om ugen','Learn 3 new phrases a week'], b:['Små skridt virker. Tag en lydlektion på vej til arbejde og brug sætningerne samme dag – så sidder de fast.','Small steps work. Do an audio lesson on your way to work and use the phrases the same day – then they stick.']},
 {k:'team', t:['Pas på dig selv','Look after yourself'], b:['Spis, drik vand og hold dine pauser. Et ægte smil kræver, at du har energi.','Eat, drink water and take your breaks. A real smile needs energy.']}
]


};
