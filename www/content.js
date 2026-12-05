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
]}
],

/* ---------- LÆSETEKSTER (forståeligt input) ---------- */
stories: [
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
  ['Hon er 28. og 29. juli.','Den er den 28. og 29. juli.','It is on 28 and 29 July.'],
  ['Tá koma nógv fólk til Havnar.','Så kommer mange mennesker til Havn.','Then many people come to Havn.'],
  ['Nógv fólk eru í føroyskum klæðum.','Mange mennesker har færøsk tøj på.','Many people wear Faroese clothes.'],
  ['Tey ganga eftir gøtunum og syngja.','De går gennem gaderne og synger.','They walk through the streets and sing.'],
  ['Um kvøldið er stórur dansur.','Om aftenen er der stor dans.','In the evening there is a big dance.'],
  ['Fólk dansa føroyskan dans og kvøða gomul kvæði.','Folk danser færøsk dans og kvæder gamle kvad.','People dance the Faroese dance and chant old ballads.'],
  ['Hetta er ein týdningarmikil dagur fyri føroyingar.','Det er en vigtig dag for færinger.','This is an important day for the Faroese.']],
  q:[{q:['Hvornår er Ólavsøka?','When is Ólavsøka?'],o:[['24. juni','24 June'],['28.–29. juli','28–29 July'],['1. maj','1 May']],a:1},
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
]
};
