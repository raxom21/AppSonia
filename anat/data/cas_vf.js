/* Cas cliniques au format de l'examen 2027 : quatre affirmations Vrai/Faux par cas (il n'y a plus de question ouverte).
   Clé = identifiant du cas déjà présent dans les données (le scénario et la progression sont conservés). [vrai ?, affirmation, explication] */
(function () {
  const C = {
    /* ---------------------------------------------------------------- THORAX */
    tc01: [
      [1, "Le corps étranger s'est le plus probablement logé dans la bronche principale droite, qui est plus courte, plus large et plus verticale que la gauche.", "La bronche droite mesure environ 2,5 cm et prolonge presque l'axe de la trachée. Un objet qui tombe suit donc ce chemin."],
      [0, "La bronche principale gauche est protégée parce qu'elle est plus courte que la droite et presque horizontale.", "Elle est bien presque horizontale, mais elle est plus <b>longue</b> que la droite : environ 5 cm contre 2,5 cm."],
      [1, "Si l'enfant avait été couché sur le dos, le corps étranger aurait pu gagner le segment apical du lobe inférieur (segment 6, de Nelson), car sa bronche se dirige vers l'arrière.", "La bronche de Nelson naît de la face dorsale. En position couchée, elle devient la plus basse, et la pesanteur y conduit les corps étrangers et les liquides."],
      [0, "La bronche lobaire supérieure droite passe sous l'artère pulmonaire droite, ce qui la rend plus exposée que la bronche lobaire inférieure.", "Elle passe <b>au-dessus</b> de l'artère : on la dit épartérielle. De plus, un corps étranger descend surtout vers le lobe inférieur."]],
    tc02: [
      [1, "Le nerf en cause est le nerf laryngé récurrent gauche, qui naît du nerf vague gauche et passe sous l'arc aortique, à gauche du ligament artériel.", "L'anévrisme étire le nerf dans sa boucle sous l'arc. La corde vocale gauche se paralyse, d'où la voix rauque."],
      [0, "Le nerf laryngé récurrent droit peut être étiré par un anévrisme de la crosse, puisqu'il passe sous l'arc aortique.", "Le récurrent droit passe sous l'<b>artère subclavière droite</b>, à la base du cou. L'arc aortique ne le concerne pas."],
      [1, "Le nerf laryngé récurrent gauche remonte vers le larynx dans l'angle formé par la trachée et l'œsophage, du côté gauche.", "Cet angle trachéo-œsophagien gauche est son trajet normal jusqu'au larynx."],
      [0, "Un cancer du poumon gauche avec des ganglions médiastinaux envahis ne pourrait pas donner cette voix rauque, car le nerf laryngé récurrent gauche reste dans le cou.", "Le récurrent gauche a justement un trajet <b>intrathoracique</b>. Des ganglions envahis près de l'arc aortique peuvent le comprimer."]],
    tc03: [
      [1, "Le sang s'accumule dans la cavité péricardique, entre le feuillet pariétal et le feuillet viscéral du péricarde séreux.", "C'est un hémopéricarde. Cet espace ne contient normalement qu'un mince film de liquide."],
      [0, "La compression du cœur s'explique par le caractère inextensible du péricarde viscéral, ou épicarde.", "La couche inextensible est le péricarde <b>fibreux</b>. L'épicarde est une fine séreuse collée au myocarde."],
      [1, "Les veines jugulaires sont turgescentes parce que le cœur comprimé se remplit mal et que le sang veineux s'accumule en amont.", "L'atrium droit ne peut plus se dilater. La pression monte dans la veine cave supérieure, puis dans les jugulaires."],
      [0, "Une accumulation lente du même volume de liquide serait plus dangereuse qu'une accumulation rapide.", "C'est l'inverse. Quand le liquide s'accumule <b>lentement</b>, le péricarde a le temps de se distendre."]],
    tc04: [
      [1, "L'aiguille doit être introduite au bord supérieur de la côte inférieure de l'espace intercostal.", "On s'éloigne ainsi du paquet vasculo-nerveux principal, logé sous la côte du dessus."],
      [0, "Le paquet vasculo-nerveux intercostal chemine dans la gouttière du bord supérieur de chaque côte.", "Il se trouve dans la gouttière du bord <b>inférieur</b> de la côte."],
      [1, "De haut en bas, les éléments du paquet intercostal sont la veine, l'artère, puis le nerf.", "Le moyen de le retenir est VAN : Veine, Artère, Nerf."],
      [0, "Chez une patiente assise, le liquide se collecte d'abord dans le récessus costo-médiastinal, qui est la partie la plus basse de la cavité pleurale.", "La partie la plus basse est le récessus <b>costo-diaphragmatique</b>. Le costo-médiastinal est situé en avant."]],
    tc05: [
      [1, "L'occlusion de l'artère coronaire droite explique l'atteinte de la face inférieure du cœur et le trouble de conduction.", "Elle donne en général l'interventriculaire postérieure et l'artère du nœud atrio-ventriculaire."],
      [0, "L'artère interventriculaire postérieure vascularise les deux tiers postérieurs du septum interventriculaire.", "Elle ne vascularise que le <b>tiers</b> postérieur. Les deux tiers antérieurs dépendent de l'interventriculaire antérieure."],
      [1, "Le nœud atrio-ventriculaire, privé de sang, est situé dans le septum interatrial, près de l'ostium du sinus coronaire.", "Il se trouve juste en avant de cet ostium et près de la cuspide septale de la valve tricuspide."],
      [0, "L'artère interventriculaire postérieure chemine dans le sillon coronaire avec la grande veine cardiaque.", "Elle chemine dans le sillon <b>interventriculaire postérieur</b>, avec la veine cardiaque <b>moyenne</b>."]],
    tc06: [
      [1, "L'artère en cause est l'interventriculaire antérieure, branche de l'artère coronaire gauche.", "Elle descend dans le sillon interventriculaire antérieur et irrigue la face antérieure et la plus grande partie du septum."],
      [1, "Un trouble de conduction est possible, car les deux tiers antérieurs du septum contiennent le faisceau de His et ses branches.", "L'ischémie du septum menace donc aussi le tissu conducteur."],
      [0, "Le territoire atteint concerne davantage le ventricule droit que le ventricule gauche.", "L'interventriculaire antérieure irrigue davantage le ventricule <b>gauche</b>."],
      [0, "L'artère interventriculaire antérieure naît directement du sinus aortique droit, puis passe entre le tronc pulmonaire et l'auricule droite.", "Elle naît de la coronaire <b>gauche</b>, issue du sinus aortique gauche. Le passage se fait entre le tronc pulmonaire et l'auricule <b>gauche</b>."]],
    tc07: [
      [1, "Le nerf lésé est le nerf phrénique droit, qui passe en avant de la racine du poumon droit.", "Il commande l'hémicoupole droite. Quand il est coupé, elle remonte et ne bouge plus."],
      [0, "Le nerf lésé longeait la veine brachio-céphalique droite, la veine cave supérieure, puis la face postérieure du hile pulmonaire.", "Le début du trajet est juste, mais le phrénique passe <b>en avant</b> du hile. C'est le nerf vague qui passe en arrière."],
      [0, "L'hémicoupole gauche devrait être paralysée en même temps que la droite, car chaque nerf phrénique innerve les deux coupoles.", "Chaque nerf commande <b>une seule</b> hémicoupole. La gauche reste mobile."],
      [1, "Le nerf phrénique droit atteint le diaphragme près de l'orifice de la veine cave inférieure, au niveau de T8.", "Il traverse le centre tendineux par cet orifice ou juste à côté."]],
    tc08: [
      [1, "La masse comprime la veine cave supérieure, formée par la réunion des deux veines brachio-céphaliques derrière le premier cartilage costal droit.", "Le sang de la tête, du cou et des bras ne redescend plus correctement, d'où l'œdème « en pèlerine »."],
      [0, "La veine azygos ne peut pas servir de voie de secours, car elle se jette dans la veine cave inférieure.", "Elle se jette dans la veine cave <b>supérieure</b>, mais elle communique avec le territoire de la veine cave inférieure. C'est une voie de dérivation entre les deux."],
      [1, "La veine cave supérieure est située en avant et à droite de la trachée ; l'espace qui les sépare est la loge de Barety.", "Le nerf vague droit et des ganglions s'y trouvent. Une tumeur ganglionnaire peut donc comprimer la veine."],
      [0, "La veine comprimée se jette normalement dans l'atrium droit au niveau du premier cartilage costal droit.", "Elle <b>naît</b> au premier cartilage costal droit, mais entre dans l'atrium au niveau du <b>troisième</b>."]],
    tc09: [
      [1, "La complication la plus probable est un pneumothorax : de l'air est entré dans la cavité pleurale et le poumon s'est rétracté.", "L'aiguille a perforé la plèvre. La pression négative qui tenait le poumon ouvert a disparu."],
      [1, "La pose d'un cathéter sub-clavier expose à une blessure de la plèvre, parce que le dôme pleural et l'apex du poumon dépassent la clavicule de 2 à 3 cm.", "La veine subclavière passe juste devant le dôme pleural."],
      [0, "L'air se trouve entre la plèvre viscérale et le tissu pulmonaire.", "Il se trouve entre la plèvre <b>pariétale</b> et la plèvre <b>viscérale</b>. La plèvre viscérale est indissociable du poumon."],
      [0, "La plèvre viscérale perforée est la source principale de la douleur, car elle est innervée par les nerfs intercostaux.", "Les nerfs intercostaux et le phrénique innervent la plèvre <b>pariétale</b>, qui est douloureuse. La viscérale est insensible à la douleur."]],
    tc10: [
      [1, "Une tumeur du quadrant supéro-latéral diffuse d'abord vers les ganglions axillaires.", "Les ganglions axillaires reçoivent plus de 75 % de la lymphe du sein, surtout celle des quadrants latéraux."],
      [0, "Une tumeur des quadrants médiaux ne peut diffuser que vers les ganglions axillaires.", "Elle peut aussi gagner les ganglions <b>parasternaux</b>, le long de l'artère thoracique interne, et même le sein opposé."],
      [1, "Le sein repose surtout sur le muscle grand pectoral, et en dehors sur le muscle dentelé antérieur.", "Environ deux tiers reposent sur le grand pectoral et un tiers sur le dentelé antérieur."],
      [0, "Le quadrant supéro-latéral est celui qui contient le moins de tissu glandulaire.", "C'est au contraire le plus riche en glande, avec un prolongement vers l'aisselle."]],
    tc11: [
      [1, "Les varices se forment parce que les veines du tiers inférieur de l'œsophage communiquent avec la veine gastrique gauche, qui appartient au système porte.", "Quand la pression monte dans la veine porte, le sang passe par ces veines, qui se dilatent."],
      [0, "Les deux tiers supérieurs de l'œsophage se drainent, comme le tiers inférieur, dans la veine porte.", "Ils se drainent dans le système <b>azygos</b>, donc vers la veine cave supérieure."],
      [1, "Le sang dévié rejoint la veine cave supérieure en passant par la veine azygos.", "C'est l'anastomose porto-cave œsophagienne."],
      [0, "L'œsophage traverse le diaphragme au niveau de T8, avec les nerfs phréniques.", "Il le traverse en <b>T10</b>, avec les nerfs <b>vagues</b>. En T8 passe la veine cave inférieure."]],
    tc12: [
      [1, "La sonde a probablement été enfoncée trop loin, dans la bronche principale droite : le poumon gauche n'est plus ventilé.", "C'est une intubation sélective. La bronche droite prolonge l'axe de la trachée."],
      [0, "La carina, que la sonde ne doit pas dépasser, se trouve au niveau de C6.", "En C6 se trouve le cartilage cricoïde, où <b>commence</b> la trachée. La carina est au niveau de l'angle sternal, en <b>T4-T5</b>."],
      [0, "La bronche principale gauche est contournée par la crosse de la veine azygos, ce qui la rend plus horizontale.", "La crosse de l'azygos contourne la bronche <b>droite</b>. La gauche passe sous l'<b>arc aortique</b>."],
      [1, "La bronche principale gauche croise la face antérieure de l'œsophage.", "Ce croisement correspond au rétrécissement bronchique de l'œsophage."]],
    tc13: [
      [1, "Le nerf lésé est le nerf thoracique long, qui innerve le muscle dentelé antérieur.", "Il descend sur la face externe du muscle, dans la paroi médiale de l'aisselle, où il peut être blessé."],
      [0, "Le muscle paralysé s'insère sur le bord latéral de la scapula, ce qui explique le décollement.", "Il s'insère sur le bord <b>médial</b> (spinal) de la scapula, et c'est bien ce bord qui se soulève."],
      [1, "Le muscle paralysé plaque normalement la scapula contre le thorax et la tire vers l'avant.", "Sans lui, la scapula se décolle : c'est la scapula alata."],
      [0, "La paralysie du muscle petit pectoral donnerait exactement le même signe.", "Le petit pectoral s'insère sur le processus coracoïde. Il ne maintient pas le bord médial contre le thorax."]],
    tc14: [
      [1, "L'éruption suit un dermatome, c'est-à-dire la bande de peau innervée par un seul nerf spinal.", "Le virus se réveille dans un ganglion spinal et suit le nerf correspondant."],
      [0, "Le virus se réactive dans la corne antérieure de la moelle, qui contient les neurones sensitifs.", "Les corps cellulaires des neurones sensitifs sont dans le <b>ganglion spinal</b>, sur la racine dorsale. La corne antérieure est motrice."],
      [0, "L'éruption devrait normalement dépasser la ligne médiane, car chaque nerf intercostal innerve les deux côtés.", "Chaque nerf innerve <b>un seul</b> côté. L'éruption s'arrête donc à la ligne médiane."],
      [1, "Le dermatome T4 passe par le mamelon et le dermatome T10 par l'ombilic.", "Ces deux repères permettent d'estimer le niveau du nerf atteint."]],
    tc15: [
      [1, "Le caillot est passé de l'atrium droit à l'atrium gauche par un foramen ovale resté ouvert.", "Il a ainsi évité les poumons, puis a gagné le cerveau par le ventricule gauche et l'aorte."],
      [0, "L'anomalie en cause est une communication interventriculaire, située sur la paroi médiale de l'atrium droit.", "La paroi médiale est la bonne, mais la communication est <b>interatriale</b>. L'examen de 2025 a utilisé ce piège."],
      [1, "Chez l'adulte, le vestige normal du foramen ovale est la fosse ovale, bordée par un limbe.", "Le foramen, ou trou de Botal, se ferme à la naissance."],
      [0, "Le limbe de la fosse ovale se trouve sur la paroi latérale de l'atrium gauche.", "Il se trouve sur la paroi <b>médiale</b> (septale) de l'atrium <b>droit</b>. Dans l'atrium gauche, on ne voit qu'une zone translucide sur le septum."]],
    tc16: [
      [1, "Le liquide laiteux est de la lymphe riche en graisses : le conduit thoracique a été blessé.", "Il transporte les graisses absorbées par l'intestin. Sa fuite dans la plèvre est un chylothorax."],
      [0, "Le conduit thoracique monte entre l'aorte à droite et la veine azygos à gauche.", "Les côtés sont inversés : l'aorte est à <b>gauche</b> et l'azygos à <b>droite</b>."],
      [1, "Le conduit thoracique est menacé pendant une œsophagectomie, parce qu'il chemine en arrière de l'œsophage.", "Il croise la ligne médiane vers la gauche entre T6 et T4, toujours derrière l'œsophage."],
      [0, "Le conduit thoracique se termine dans le confluent jugulo-subclavier droit et draine tout le corps, sauf le quart supérieur gauche.", "Il se termine à <b>gauche</b> et draine tout le corps, sauf le quart supérieur <b>droit</b>."]],
    tc17: [
      [1, "La douleur est projetée : les fibres sensitives du cœur entrent dans la moelle aux mêmes niveaux que celles du bord interne du bras.", "Le cerveau localise mal l'origine du message. Il l'attribue à la peau du même segment."],
      [0, "Les fibres de la douleur cardiaque suivent le nerf vague jusqu'aux segments S2 à S4.", "Elles suivent le <b>sympathique</b> et entrent dans la moelle entre <b>T1 et T5</b>."],
      [0, "Pendant l'effort, le parasympathique accélère le cœur et augmente ses besoins en oxygène.", "C'est le <b>sympathique</b> qui accélère. Le parasympathique, par le nerf vague, ralentit."],
      [1, "Les artères coronaires se remplissent surtout pendant la diastole, quand la valve aortique est fermée.", "Elles naissent dans les sinus aortiques, juste au-dessus de la valve."]],
    tc20: [
      [1, "À environ 25 cm des arcades dentaires, l'os est bloqué dans la zone où l'œsophage est croisé par l'arc aortique et la bronche principale gauche.", "C'est le rétrécissement aortico-bronchique."],
      [0, "Le rétrécissement bronchique est dû à la bronche principale droite, qui croise l'œsophage en arrière.", "Il est dû à la bronche principale <b>gauche</b>, qui croise l'œsophage <b>en avant</b>."],
      [1, "Une perforation de l'œsophage près de la crosse de l'aorte peut provoquer une infection du médiastin ou une hémorragie par atteinte de l'aorte.", "L'aorte est au contact direct de l'œsophage."],
      [0, "Au-dessous de la crosse de l'aorte, l'œsophage se place derrière l'aorte thoracique.", "C'est l'<b>aorte</b> qui passe derrière l'œsophage et le repousse vers l'avant et la droite. L'examen de 2024 a utilisé ce piège."]],
    tc21: [
      [1, "Ce patient présente un pneumothorax spontané, souvent dû à la rupture d'une petite bulle située sous la plèvre.", "L'air passe du poumon à la cavité pleurale, sans aucun traumatisme."],
      [0, "La cavité pleurale contient normalement une petite quantité d'air, qui a ici augmenté.", "Elle ne contient normalement <b>pas d'air</b>, seulement un film de liquide. C'est un espace virtuel."],
      [1, "La douleur vient de la plèvre pariétale, innervée par les nerfs intercostaux et le nerf phrénique.", "La plèvre viscérale est insensible à la douleur."],
      [0, "Sur la radiographie, un pneumothorax se reconnaît à l'émoussement du récessus costo-diaphragmatique.", "L'émoussement traduit du <b>liquide</b>. L'air donne une zone sans trame pulmonaire, bordée par une fine ligne pleurale."]],
    tc22: [
      [1, "Le nerf laryngé récurrent est exposé parce qu'il remonte dans l'angle trachéo-œsophagien, contre la face postérieure de la thyroïde.", "Il croise aussi l'artère thyroïdienne inférieure, que le chirurgien doit ligaturer."],
      [0, "À droite, le nerf laryngé récurrent naît sous l'arc aortique et a donc un trajet plus long qu'à gauche.", "À droite, il contourne l'<b>artère subclavière droite</b>. C'est le <b>gauche</b> qui passe sous l'arc et qui est plus long."],
      [0, "Les nerfs laryngés récurrents sont des branches du nerf phrénique.", "Ce sont des branches du nerf <b>vague</b> (X)."],
      [1, "Une lésion d'un seul nerf récurrent paralyse la corde vocale du même côté.", "Une corde immobile suffit à donner une voix bitonale et des fausses routes."]],
    tc23: [
      [1, "L'aorte thoracique commence sur le flanc gauche de T4 et traverse le diaphragme au niveau de T12.", "Elle prolonge l'arc aortique et devient l'aorte abdominale après l'hiatus."],
      [0, "Dans le médiastin postérieur, la veine azygos et le conduit thoracique sont à gauche de l'aorte.", "Ils sont à sa <b>droite</b>."],
      [1, "L'aorte descendante passe derrière la racine du poumon gauche, puis derrière le péricarde.", "Sa position proche de la colonne explique la douleur dans le dos."],
      [0, "Les trois branches de l'arc aortique sont les artères subclavière droite, carotide commune gauche et subclavière gauche.", "La première branche est le <b>tronc brachio-céphalique</b>, qui donne ensuite la subclavière droite et la carotide commune droite."]],
    tc24: [
      [1, "La peau est rétractée parce que la tumeur raccourcit les ligaments suspenseurs du sein, tendus entre la glande et le derme.", "Ce sont les ligaments de Cooper."],
      [0, "L'aspect en « peau d'orange » est dû à une obstruction des artères du sein.", "Il est dû à un <b>œdème lymphatique</b> : la lymphe du derme ne s'évacue plus."],
      [1, "Les premiers ganglions à explorer sont axillaires, mais les ganglions parasternaux drainent aussi les quadrants médiaux.", "Les deux voies existent, et l'axillaire est la principale."],
      [0, "Le sein est séparé de la peau par le muscle grand pectoral.", "Le sein est situé <b>devant</b> le grand pectoral, juste sous la peau."]],
    xct01: [
      [1, "La respiration sifflante est probablement à droite, car la bronche principale droite est dans le prolongement de la trachée.", "Le corps étranger bouche en partie cette bronche, d'où le sifflement."],
      [0, "La bronche principale gauche est plus horizontale parce qu'elle passe au-dessus de l'arc aortique.", "Elle passe <b>sous</b> l'arc aortique."],
      [1, "À droite, on compte trois bronches lobaires ; à gauche, on en compte deux.", "Droite : supérieure, moyenne, inférieure. Gauche : supérieure et inférieure."],
      [0, "Les anneaux cartilagineux de la trachée sont ouverts en avant, ce qui permet à l'œsophage de se dilater.", "Ils sont ouverts <b>en arrière</b>, là où se trouve l'œsophage."]],
    xct02: [
      [1, "La dissociation entre les ondes P et les complexes QRS indique que l'influx ne passe plus des atriums aux ventricules.", "C'est un bloc atrio-ventriculaire. Les ventricules battent alors à leur propre rythme, plus lent."],
      [0, "Le nœud atteint est le nœud sinu-atrial, situé près de l'ostium du sinus coronaire.", "Près de l'ostium du sinus coronaire se trouve le nœud <b>atrio-ventriculaire</b>. Le sinu-atrial est à la jonction avec la veine cave supérieure."],
      [1, "Le faisceau de His est normalement le seul passage électrique entre les atriums et les ventricules, car le squelette fibreux les isole.", "Il traverse le trigone fibreux droit, puis la partie membraneuse du septum."],
      [0, "La branche gauche du faisceau de His emprunte la trabécule septo-marginale.", "C'est la branche <b>droite</b>, car cette trabécule se trouve dans le ventricule droit."]],

    /* --------------------------------------------------------------- ABDOMEN */
    ac01: [
      [1, "La douleur s'explique par l'irritation du muscle psoas droit, au contact d'un appendice enflammé.", "L'appendice, surtout s'il est rétro-cæcal, touche le psoas."],
      [0, "L'extension de la cuisse soulage le psoas, puisqu'il est extenseur de la hanche.", "Le psoas est <b>fléchisseur</b> de la hanche. L'extension l'étire, donc augmente la douleur."],
      [1, "La face postérieure du cæcum est en rapport avec les muscles iliaque et psoas.", "Ce rapport explique que l'inflammation atteigne le muscle."],
      [0, "Le cæcum est situé dans la fosse iliaque gauche et se continue par le côlon descendant.", "Il est dans la fosse iliaque <b>droite</b> et se continue par le côlon <b>ascendant</b>."]],
    ac02: [
      [1, "Le chirurgien peut réduire l'hémorragie en pinçant le ligament hépato-duodénal, bord libre du petit omentum.", "C'est la manœuvre de Pringle. Elle arrête l'arrivée du sang au foie."],
      [0, "Le ligament hépato-duodénal contient l'artère hépatique propre, le conduit cholédoque et la veine cave inférieure.", "Il contient la veine <b>porte</b>. La veine cave inférieure est plus en arrière, derrière le foramen omental."],
      [1, "Pour pincer le ligament hépato-duodénal, on introduit un doigt dans le foramen omental, situé juste derrière lui.", "Le foramen omental fait communiquer la grande cavité et la bourse omentale."],
      [0, "Si le foie saigne encore quand le ligament hépato-duodénal est pincé, le sang vient forcément de l'artère hépatique propre.", "Cette artère est pincée. Le sang vient alors plutôt des <b>veines hépatiques</b> ou de la veine cave inférieure."]],
    ac03: [
      [1, "La douleur commence autour de l'ombilic parce que les fibres sensitives de l'appendice rejoignent le segment T10.", "Le dermatome T10 correspond à la région de l'ombilic : c'est une douleur projetée."],
      [1, "La douleur se fixe dans la fosse iliaque droite quand le péritoine pariétal est irrité.", "Le péritoine pariétal a une innervation somatique, qui localise précisément la douleur."],
      [0, "Le point de McBurney se situe à l'union du tiers médial et des deux tiers latéraux de la ligne qui joint l'épine iliaque antéro-supérieure droite à l'ombilic.", "Il se situe à l'union du tiers <b>latéral</b> et des deux tiers <b>médiaux</b>. Il est donc plus proche de l'épine iliaque."],
      [0, "L'artère appendiculaire est une branche de l'artère mésentérique inférieure.", "Elle vient de l'artère iléo-colique, branche de la mésentérique <b>supérieure</b>."]],
    ac04: [
      [1, "L'artère érodée est probablement l'artère gastroduodénale, qui descend derrière la première partie du duodénum.", "Un ulcère de la face postérieure du bulbe l'atteint directement."],
      [0, "L'artère gastroduodénale est une branche directe du tronc cœliaque.", "Elle naît de l'artère <b>hépatique commune</b>, elle-même branche du tronc cœliaque."],
      [1, "L'artère gastroduodénale donne l'artère gastro-épiploïque droite, qui suit la grande courbure de l'estomac.", "Elle donne aussi les artères pancréatico-duodénales supérieures."],
      [0, "Un ulcère de la face antérieure du bulbe aurait autant saigné, car l'artère gastroduodénale passe devant le duodénum.", "L'artère passe seulement <b>derrière</b>. Un ulcère antérieur risque surtout de perforer dans la cavité péritonéale."]],
    ac05: [
      [1, "Le calcul est bloqué au niveau du col de la vésicule, qui est étroit et sinueux.", "Il se prolonge par le conduit cystique, dont la muqueuse forme une valve spirale."],
      [0, "La douleur de l'omoplate droite est transmise par le nerf vague droit.", "Elle est projetée par le nerf <b>phrénique</b> droit, qui vient des racines C3 à C5, comme la peau de l'épaule."],
      [1, "Le conduit cystique rejoint le conduit hépatique commun pour former le conduit cholédoque.", "Un calcul limité au cystique ne donne donc en général pas d'ictère."],
      [0, "Le fond de la vésicule est en rapport avec la rate et se projette sous le rebord costal gauche.", "Il dépasse le bord inférieur du <b>foie</b>, à <b>droite</b>, au contact de la paroi antérieure."]],
    ac06: [
      [1, "La tumeur comprime le conduit cholédoque, qui passe à la face postérieure de la tête du pancréas.", "La bile ne s'écoule plus vers le duodénum, d'où l'ictère."],
      [0, "La vésicule est palpable parce que la tumeur envahit directement son fond.", "Elle est dilatée car la bile s'accumule <b>en amont</b> de l'obstacle."],
      [1, "Le cholédoque et le conduit pancréatique principal s'ouvrent dans la deuxième partie du duodénum, à la papille majeure.", "Ils se rejoignent le plus souvent dans l'ampoule hépato-pancréatique."],
      [0, "Une tumeur de la queue du pancréas donnerait un ictère encore plus précoce.", "La queue est vers la rate, <b>loin du cholédoque</b>. L'ictère y est rare ou tardif."]],
    ac07: [
      [1, "L'organe le plus probablement lésé est la rate, située sous les 9e, 10e et 11e côtes gauches.", "Une côte cassée à ce niveau peut la déchirer."],
      [0, "L'axe de la rate suit la 7e côte et son extrémité antérieure dépasse normalement le rebord costal.", "Son axe suit la <b>10e</b> côte. Une rate normale ne dépasse <b>pas</b> le rebord costal gauche."],
      [1, "L'artère splénique, issue du tronc cœliaque, suit le bord supérieur du pancréas avant d'atteindre le hile.", "Son fort débit explique la gravité du saignement."],
      [0, "Le sang reste dans l'espace rétropéritonéal, car la rate est un organe rétropéritonéal.", "La rate est <b>intrapéritonéale</b> : le sang se répand dans la cavité péritonéale (hémopéritoine)."]],
    ac08: [
      [1, "Les trois signes s'expliquent par une hypertension portale, qui dévie le sang vers le système cave.", "La cirrhose gêne le passage du sang dans le foie. Il emprunte alors les anastomoses porto-caves."],
      [0, "Les varices œsophagiennes se forment entre la veine splénique et les veines rénales.", "Elles se forment entre la veine <b>gastrique gauche</b> (porte) et les veines <b>œsophagiennes</b>, qui vont vers l'azygos."],
      [1, "Au rectum, l'anastomose relie la veine rectale supérieure, tributaire de la veine porte, aux veines rectales moyennes et inférieures.", "La rectale supérieure rejoint la mésentérique inférieure ; les autres rejoignent l'iliaque interne."],
      [0, "Le réseau péri-ombilical se forme parce que les veines para-ombilicales se jettent dans la veine cave inférieure.", "Les veines para-ombilicales sont reliées à la veine <b>porte</b> et communiquent avec les veines de la paroi."]],
    ac09: [
      [1, "Il s'agit d'une hernie inguinale directe, car le sac est médial aux vaisseaux épigastriques inférieurs.", "Elle traverse la paroi postérieure du canal, dans une zone faible."],
      [0, "Le sac a pénétré par l'anneau inguinal profond, puis parcouru tout le canal inguinal.", "Ce trajet est celui de la hernie <b>indirecte</b>."],
      [1, "La hernie de ce patient est acquise, favorisée par la toux chronique et les efforts.", "La pression abdominale repousse le fascia transversalis affaibli."],
      [0, "La hernie de ce patient est due à la persistance du canal péritonéo-vaginal.", "Cette persistance explique la hernie <b>indirecte</b>, congénitale."]],
    ac10: [
      [1, "C'est une hernie inguinale indirecte, dont le sac passe par l'anneau inguinal profond.", "L'anneau profond est latéral aux vaisseaux épigastriques inférieurs."],
      [0, "L'origine de cette hernie est une faiblesse acquise de la paroi postérieure du canal inguinal.", "Chez le nourrisson, elle est <b>congénitale</b> : le canal péritonéo-vaginal ne s'est pas fermé."],
      [1, "Le sac peut descendre jusque dans le scrotum, car il suit le cordon spermatique.", "Il sort par l'anneau inguinal superficiel et prolonge le trajet du testicule."],
      [0, "Le canal inguinal est limité en avant par le fascia transversalis.", "Le fascia transversalis forme la paroi <b>postérieure</b>. En avant se trouve l'aponévrose de l'oblique externe."]],
    ac11: [
      [1, "La douleur est due à un calcul qui bloque l'uretère droit et met sous tension les voies urinaires.", "C'est une colique néphrétique."],
      [1, "Le calcul s'arrête souvent à la jonction pyélo-urétérale, au croisement des vaisseaux iliaques ou dans la paroi de la vessie.", "Ce sont les trois rétrécissements de l'uretère."],
      [0, "L'uretère droit descend en avant du péritoine, dans la cavité péritonéale.", "L'uretère est <b>rétropéritonéal</b> : il descend derrière le péritoine, sur le psoas."],
      [0, "La veine rénale droite croise l'aorte en avant avant d'atteindre la veine cave inférieure.", "C'est la veine rénale <b>gauche</b> qui croise l'aorte. La droite est courte et rejoint directement la VCI."]],
    ac12: [
      [1, "La veine rénale gauche est comprimée entre l'aorte, en arrière, et l'artère mésentérique supérieure, en avant.", "C'est le syndrome du casse-noisette."],
      [0, "La varicocèle est à gauche parce que la veine testiculaire gauche se jette dans la veine cave inférieure.", "Elle se jette dans la <b>veine rénale gauche</b>. C'est la droite qui rejoint la VCI."],
      [1, "La troisième partie du duodénum passe entre l'aorte et l'artère mésentérique supérieure et peut être comprimée.", "Elle passe un peu plus bas que la veine rénale gauche."],
      [0, "La veine surrénale gauche échappe à cette hyperpression, car elle se jette directement dans la veine cave inférieure.", "La veine surrénale gauche se jette dans la <b>veine rénale gauche</b>. L'examen de 2025 a utilisé ce piège."]],
    ac13: [
      [1, "L'anomalie est un diverticule de Meckel, reste du canal qui reliait l'intestin au sac vitellin.", "Il peut contenir de la muqueuse gastrique, qui ulcère l'intestin voisin et le fait saigner."],
      [0, "Le diverticule de Meckel est situé sur le bord mésentérique du jéjunum, près de l'angle duodéno-jéjunal.", "Il est sur le bord <b>anti-mésentérique</b> de l'<b>iléum</b>, à environ un mètre au plus de la valve iléo-cæcale."],
      [1, "L'inflammation d'un diverticule de Meckel peut imiter une appendicite, car il siège souvent près de la fosse iliaque droite.", "L'iléum terminal se trouve dans cette région."],
      [0, "L'iléum se distingue du jéjunum par des plis circulaires plus hauts et des arcades vasculaires moins nombreuses.", "C'est le <b>jéjunum</b> qui a ces caractères. L'iléum a des plis plus bas et des arcades plus nombreuses."]],
    ac14: [
      [1, "Le côlon transverse droit reste vascularisé parce qu'il dépend de l'artère mésentérique supérieure.", "Cette artère irrigue le côlon jusqu'aux deux tiers droits du transverse."],
      [0, "L'artère mésentérique inférieure irrigue le cæcum, le côlon ascendant et l'angle colique droit.", "Ce territoire est celui de la mésentérique <b>supérieure</b>. L'inférieure irrigue la partie gauche du côlon et le haut du rectum."],
      [1, "Le côlon gauche peut être suppléé par l'artère marginale, qui relie les deux artères mésentériques le long du côlon.", "Cette arcade amène le sang de la mésentérique supérieure."],
      [0, "Après la ligature de l'artère mésentérique inférieure, le rectum n'est plus vascularisé du tout.", "Il reçoit encore les artères rectales <b>moyennes et inférieures</b>, issues du territoire iliaque interne."]],
    ac15: [
      [1, "Le liquide a circulé par la gouttière paracolique droite, qui relie l'espace sub-phrénique droit au pelvis.", "Elle longe le bord externe du côlon ascendant."],
      [0, "La gouttière paracolique gauche communique largement avec l'espace sub-phrénique gauche.", "Le ligament <b>phrénico-colique</b> gauche limite ce passage."],
      [1, "Chez l'homme, le cul-de-sac recto-vésical est le point le plus bas de la cavité péritonéale.", "Le liquide s'y collecte en position debout ou assise."],
      [0, "Chez la femme, le point le plus bas serait le cul-de-sac vésico-utérin.", "Ce serait le cul-de-sac <b>recto-utérin</b> (de Douglas), plus profond."]],
    ac20: [
      [1, "La collection se trouve dans le récessus sub-phrénique droit, entre le foie et le diaphragme.", "Le ligament falciforme sépare ce récessus de celui de gauche."],
      [1, "La douleur est projetée à l'épaule, car le nerf phrénique vient des segments C3 à C5.", "Ces segments reçoivent aussi la sensibilité de la peau de l'épaule."],
      [0, "Les derniers nerfs intercostaux assurent la sensibilité du centre du diaphragme.", "Ils assurent celle de la <b>périphérie</b>. Le centre dépend du nerf phrénique."],
      [0, "L'aire nue du foie est recouverte par le péritoine viscéral et baigne dans cette collection.", "L'aire nue est la zone du foie <b>sans</b> péritoine, au contact direct du diaphragme."]],
    ac21: [
      [1, "Le liquide se collecte d'abord dans la bourse omentale, située derrière l'estomac et le petit omentum.", "Il peut ensuite gagner la grande cavité par le foramen omental."],
      [0, "La bourse omentale est située en avant de l'estomac et du foie.", "Elle est en <b>arrière</b> de l'estomac. L'examen de 2025 a utilisé ce piège."],
      [1, "Un ulcère qui creuse la face postérieure de l'estomac peut atteindre le pancréas et l'artère splénique.", "Le pancréas fait partie des organes situés derrière l'estomac."],
      [0, "Le foramen omental est limité en avant par la veine cave inférieure.", "En avant se trouve le ligament <b>hépato-duodénal</b>. La veine cave inférieure est en arrière."]],
    ac22: [
      [1, "Le pancréas est surtout rétropéritonéal et se situe devant la colonne, ce qui explique la douleur dans le dos.", "La position penchée en avant l'écarte un peu de la paroi postérieure."],
      [0, "Le col du pancréas est situé en avant de la veine cave inférieure et en arrière de la veine porte.", "Le col est <b>en avant</b> de l'origine de la veine porte, formée par la mésentérique supérieure et la splénique."],
      [0, "Le processus unciné prolonge la queue du pancréas vers le hile de la rate.", "Il prolonge la partie basse de la <b>tête</b>, derrière les vaisseaux mésentériques supérieurs."],
      [1, "Une collection due à la pancréatite peut se former dans la bourse omentale, juste devant le pancréas.", "La bourse omentale sépare l'estomac du pancréas."]],
    ac23: [
      [1, "La fissure est très douloureuse car la zone située sous la ligne pectinée reçoit une innervation somatique, par le nerf rectal inférieur.", "Ce nerf est une branche du nerf honteux (pudendal)."],
      [0, "Les hémorroïdes internes sont peu douloureuses parce qu'elles se trouvent sous la ligne pectinée.", "Elles se trouvent <b>au-dessus</b>, dans une zone d'innervation autonome."],
      [1, "Le sphincter anal externe est un muscle strié volontaire, tandis que le sphincter interne est un muscle lisse.", "La douleur provoque un spasme, qui entretient la fissure."],
      [0, "Au-dessus de la ligne pectinée, la lymphe gagne les ganglions inguinaux superficiels.", "C'est la zone située <b>sous</b> la ligne qui se draine vers les ganglions inguinaux superficiels."]],
    ac24: [
      [1, "Une partie de l'estomac est passée dans le thorax par l'hiatus œsophagien, situé au niveau de T10.", "C'est une hernie hiatale, le plus souvent par glissement."],
      [0, "L'hiatus œsophagien est creusé dans le centre tendineux du diaphragme.", "Il est <b>musculaire</b>, formé surtout par le pilier droit. L'orifice du centre tendineux est celui de la veine cave inférieure."],
      [1, "Les nerfs vagues traversent le diaphragme par le même orifice que l'œsophage.", "Le tronc antérieur et le tronc postérieur l'accompagnent."],
      [0, "La hernie favorise le reflux car elle ferme davantage l'angle de His.", "Elle l'<b>ouvre</b> : l'angle entre l'œsophage et l'estomac disparaît et ne freine plus le reflux."]],
    ac25: [
      [1, "Une hernie située sous le ligament inguinal, chez une femme âgée, évoque une hernie fémorale.", "Les hernies inguinales, elles, apparaissent au-dessus du ligament."],
      [0, "Le sac passe par l'anneau fémoral, en dehors de l'artère fémorale.", "Il passe <b>en dedans</b> de la <b>veine</b> fémorale."],
      [1, "Le risque d'étranglement est élevé, car l'anneau est étroit et bordé en dedans par le ligament lacunaire, rigide.", "L'anse serrée n'est plus vascularisée : c'est une urgence."],
      [0, "De dehors en dedans, sous le ligament inguinal, on trouve la veine, l'artère, puis le nerf fémoral.", "L'ordre est <b>nerf, artère, veine</b>."]],
    ac26: [
      [1, "Le risque existe parce que le récessus costo-diaphragmatique descend derrière la partie haute du rein.", "La plèvre descend jusqu'au niveau de L1 près de la colonne."],
      [0, "Le risque est plus grand à droite, car le rein droit est plus haut que le gauche.", "Le rein <b>gauche</b> est plus haut. Le foie repousse le rein droit vers le bas."],
      [1, "La face postérieure du rein est en rapport avec le diaphragme en haut, puis avec le psoas et le carré des lombes.", "Le psoas est médial et le carré des lombes plus latéral."],
      [0, "Au hile du rein, d'avant en arrière, on trouve l'artère, le bassinet, puis la veine.", "L'ordre est <b>veine, artère, bassinet</b>."]],
    xca01: [
      [1, "Le nerf comprimé est le nerf cutané latéral de la cuisse, qui passe sous le ligament inguinal près de l'épine iliaque antéro-supérieure.", "La grossesse augmente la pression à cet endroit : c'est la méralgie paresthésique."],
      [1, "L'absence de faiblesse musculaire s'explique : le nerf atteint est uniquement sensitif.", "Il n'innerve que la peau de la face antéro-latérale de la cuisse."],
      [0, "Le nerf atteint est formé par les racines S2 à S4 du plexus sacré.", "Il vient des racines <b>L2-L3</b> du plexus <b>lombaire</b>."],
      [0, "Une compression du nerf fémoral donnerait les mêmes signes, sans trouble moteur.", "Le nerf fémoral est aussi <b>moteur</b> : il commande le quadriceps, qui étend le genou."]],

    /* ---------------------------------------------------- APPAREIL UROGÉNITAL */
    uc01: [
      [1, "L'absence d'urine et l'urine dans l'abdomen indiquent une lésion chirurgicale des deux uretères.", "L'urine produite par les reins s'écoule dans l'abdomen au lieu d'atteindre la vessie."],
      [0, "Le danger vient du fait que l'artère utérine passe sous l'uretère, près du col.", "L'artère utérine passe <b>au-dessus et en avant</b> de l'uretère. On dit que « l'eau passe sous le pont »."],
      [1, "Le croisement se trouve à environ 1,5 cm du cul-de-sac latéral du vagin, dans le paramètre.", "Le chirurgien ligature l'artère utérine à cet endroit : l'uretère peut être pris dans la ligature."],
      [0, "Au détroit supérieur du bassin, l'uretère passe en arrière des vaisseaux iliaques.", "Il les croise <b>en avant</b>."]],
    uc02: [
      [1, "Les nerfs caverneux, issus du plexus prostatique, ont probablement été lésés pendant l'opération.", "Ils longent la prostate, dans les bandelettes neuro-vasculaires. L'examen de 2024 a posé cette notion."],
      [0, "Les nerfs caverneux contiennent les fibres sympathiques nécessaires à l'érection.", "L'érection dépend du <b>parasympathique</b>, issu des segments S2 à S4. Le sympathique commande surtout l'éjaculation."],
      [1, "Le plexus prostatique dépend du plexus hypogastrique inférieur.", "Ce dernier reçoit les nerfs splanchniques pelviens, parasympathiques."],
      [0, "Le nerf honteux, seul responsable de l'érection, est enlevé avec la prostate.", "Le nerf honteux chemine dans la fosse ischio-anale, <b>à distance</b> de la prostate. Il est surtout sensitif et moteur du périnée."]],
    uc03: [
      [1, "Le jet est faible parce que la prostate augmentée de volume comprime l'urètre qui la traverse.", "La vessie se vide mal, d'où les mictions fréquentes."],
      [0, "L'hypertrophie bénigne se développe surtout dans la zone périphérique de la prostate.", "Elle se développe dans la zone de <b>transition</b>, autour de l'urètre. Le <b>cancer</b> naît surtout dans la zone périphérique."],
      [1, "La prostate est palpable au toucher rectal, car elle est située juste en avant du rectum.", "On palpe sa face postérieure."],
      [0, "Les conduits éjaculateurs s'ouvrent dans l'urètre membraneux, sous la prostate.", "Ils s'ouvrent dans l'urètre <b>prostatique</b>, sur le colliculus séminal (veru montanum)."]],
    uc04: [
      [1, "On peut placer un cathéter juste au-dessus de la symphyse pubienne, car la vessie pleine la dépasse.", "La vessie vient alors au contact de la paroi abdominale."],
      [0, "Un cathéter placé au-dessus du pubis traverse forcément la cavité péritonéale, car le péritoine recouvre la face antérieure de la vessie.", "Le péritoine recouvre surtout la face <b>supérieure</b>. Quand la vessie se remplit, elle le repousse vers le haut."],
      [1, "L'espace situé entre la vessie et la symphyse pubienne est l'espace rétropubien, extrapéritonéal.", "On l'appelle aussi espace de Retzius."],
      [0, "Quand elle est vide, la vessie de l'adulte se trouve normalement dans l'abdomen, au-dessus du pubis.", "Vide, elle est dans le <b>petit bassin</b>, derrière la symphyse."]],
    uc05: [
      [1, "Il faut évoquer une grossesse extra-utérine rompue, le plus souvent située dans l'ampoule de la trompe.", "L'utérus vide et le liquide dans le bassin vont dans ce sens."],
      [0, "La fécondation a normalement lieu dans l'isthme de la trompe, partie la plus proche de l'ovaire.", "Elle a lieu dans l'<b>ampoule</b>. L'isthme est la partie proche de l'<b>utérus</b>."],
      [1, "Le sang se collecte dans le cul-de-sac recto-utérin, point le plus bas de la cavité péritonéale.", "La trompe s'ouvre dans la cavité péritonéale, donc le sang s'y répand."],
      [0, "Le cul-de-sac recto-utérin est en rapport avec le cul-de-sac antérieur du vagin.", "Il est en rapport avec le cul-de-sac <b>postérieur</b> du vagin."]],
    uc06: [
      [1, "Il s'agit d'une urgence, car la torsion du cordon spermatique interrompt la vascularisation du testicule.", "Le tissu meurt en quelques heures."],
      [0, "L'artère testiculaire gauche est une branche de l'artère rénale gauche.", "Les deux artères testiculaires naissent de l'<b>aorte abdominale</b>. C'est la <b>veine</b> gauche qui rejoint le rein."],
      [1, "Le muscle crémaster, responsable du réflexe, provient du muscle oblique interne.", "Il est innervé par la branche génitale du nerf génito-fémoral."],
      [0, "Le cordon spermatique contient le conduit déférent, l'artère testiculaire et l'uretère.", "L'uretère n'est <b>pas</b> dans le cordon. On y trouve aussi le plexus pampiniforme, des nerfs et des lymphatiques."]],
    uc07: [
      [1, "La masse correspond à une dilatation du plexus veineux pampiniforme, appelée varicocèle.", "Elle augmente debout, car la pesanteur gêne le retour du sang."],
      [1, "La varicocèle est plus fréquente à gauche, car la veine testiculaire gauche rejoint la veine rénale gauche à angle droit.", "Cet abouchement freine le retour veineux."],
      [0, "La veine testiculaire droite se jette dans la veine rénale droite.", "Elle se jette directement dans la <b>veine cave inférieure</b>. L'examen de 2024 a utilisé ce piège."],
      [0, "La lymphe du testicule gagne les ganglions inguinaux superficiels.", "Elle gagne les ganglions <b>lombaires (para-aortiques)</b>. Les inguinaux drainent la peau du scrotum."]],
    uc08: [
      [1, "L'urètre spongieux est rompu au niveau du bulbe, écrasé contre le pubis.", "La chute à califourchon touche la partie située sous la membrane du périnée."],
      [0, "L'urine se répand dans la fosse ischio-anale et la remplit rapidement.", "Elle reste dans l'espace <b>superficiel du périnée</b>, que le fascia de Colles ferme en arrière."],
      [1, "L'urine peut remonter dans la paroi abdominale, car le fascia de Colles se continue avec le fascia de Scarpa.", "Les deux fascias forment un même plan."],
      [0, "Les cuisses sont épargnées parce que l'urine est arrêtée par le muscle élévateur de l'anus.", "Elles sont épargnées car le <b>fascia</b> s'attache aux branches ischio-pubiennes et au fascia lata."]],
    uc09: [
      [1, "L'abcès se développe dans la fosse ischio-anale, un espace rempli de graisse situé à côté du canal anal.", "Cette graisse, peu vascularisée, se défend mal contre l'infection."],
      [0, "La paroi latérale de la fosse ischio-anale est formée par le muscle élévateur de l'anus.", "L'élévateur forme la paroi <b>médiale</b> et le toit. La paroi latérale est le muscle <b>obturateur interne</b>."],
      [1, "L'infection peut passer d'un côté à l'autre en arrière du canal anal.", "Les deux fosses communiquent en arrière, d'où l'abcès « en fer à cheval »."],
      [0, "Le canal pudendal, qui contient le nerf honteux, est situé dans la paroi médiale de la fosse.", "Il est dans la paroi <b>latérale</b>, dans le fascia de l'obturateur interne."]],
    uc10: [
      [1, "Le prolapsus s'explique par un affaiblissement du muscle élévateur de l'anus et du centre tendineux du périnée.", "L'accouchement difficile a lésé ces soutiens."],
      [0, "Le ligament rond est le principal soutien de l'utérus.", "Il oriente l'utérus vers l'avant. Le soutien vient surtout de l'<b>élévateur de l'anus</b>, du paracervix et des ligaments utéro-sacraux."],
      [1, "Un défaut du septum recto-vaginal peut faire saillir le rectum dans le vagin.", "Cette saillie s'appelle une rectocèle."],
      [0, "Le muscle élévateur de l'anus appartient au diaphragme uro-génital, situé au-dessus du diaphragme pelvien.", "Il forme, avec le coccygien, le diaphragme <b>pelvien</b>, situé <b>au-dessus</b> du plan uro-génital."]],
    uc11: [
      [1, "Cette anomalie s'appelle une cryptorchidie : le testicule s'est arrêté pendant sa descente.", "Il est ici bloqué à la sortie du canal inguinal."],
      [0, "L'absence de descente du testicule s'appelle un hypospadias.", "L'hypospadias est une ouverture anormale de l'urètre à la face inférieure du pénis. L'examen de 2024 a utilisé ce piège."],
      [1, "Le testicule se forme dans la région lombaire, ce qui explique l'origine haute de son artère.", "L'artère testiculaire naît de l'aorte abdominale."],
      [0, "Le testicule descend normalement dans le scrotum par le canal fémoral.", "Il descend par le canal <b>inguinal</b>, guidé par le gubernaculum."]],
    uc12: [
      [1, "Pleine, la vessie dépasse la symphyse pubienne et n'est plus protégée par le bassin osseux.", "L'examen de 2025 a compté cette affirmation comme vraie."],
      [1, "Si le dôme de la vessie se rompt, l'urine se répand dans la cavité péritonéale.", "La face supérieure est la seule largement recouverte de péritoine."],
      [0, "Une rupture de la face antérieure donne une péritonite immédiate.", "L'urine reste <b>hors du péritoine</b>, dans l'espace rétropubien."],
      [0, "Le trigone vésical est limité par les deux orifices urétéraux et par l'ouraque.", "Son sommet inférieur est l'<b>orifice interne de l'urètre</b>. L'ouraque part de l'apex de la vessie."]],
    uc20: [
      [1, "L'abcès touche la glande vestibulaire majeure (de Bartholin), située à l'extrémité postérieure du bulbe vestibulaire.", "Son conduit s'est bouché et l'infection s'est développée."],
      [0, "Le conduit de la glande vestibulaire majeure s'ouvre dans le vagin, au-dessus de l'hymen.", "Il s'ouvre dans le <b>vestibule</b>, entre la petite lèvre et l'hymen."],
      [1, "L'homologue masculin de la glande atteinte est la glande bulbo-urétrale (de Cowper).", "Les deux glandes ont la même origine embryologique."],
      [0, "La glande vestibulaire majeure est située dans la partie antérieure de la grande lèvre, près du clitoris.", "Elle est dans la partie <b>postérieure</b>."]],
    uc21: [
      [1, "Les artères profondes du pénis, qui remplissent les corps caverneux, viennent de l'artère honteuse interne.", "L'artère honteuse interne est une branche de l'iliaque interne."],
      [0, "L'érection est commandée par le sympathique des segments T1 à T4.", "Elle est commandée par le <b>parasympathique</b> des segments <b>S2 à S4</b>."],
      [1, "Pendant l'érection, le remplissage des corps caverneux comprime les veines, ce qui freine la sortie du sang.", "Les muscles ischio-caverneux renforcent cet effet."],
      [0, "L'urètre traverse les deux corps caverneux du pénis.", "Il traverse le corps <b>spongieux</b>, unique, situé à la face inférieure."]],
    uc22: [
      [1, "La vessie ne se vide plus car le détrusor est commandé par le parasympathique des segments S2 à S4.", "Sans cette commande, le muscle ne se contracte plus."],
      [0, "Les fibres parasympathiques rejoignent la vessie par les nerfs splanchniques lombaires.", "Elles passent par les nerfs splanchniques <b>pelviens</b>. Les lombaires sont sympathiques."],
      [0, "Le nerf honteux commande le sphincter interne de l'urètre, qui est un muscle strié.", "Il commande le sphincter <b>externe</b>, strié. Le sphincter interne est lisse et dépend du sympathique."],
      [1, "Le sympathique favorise le remplissage de la vessie en relâchant le détrusor.", "Il contracte aussi le col chez l'homme. Il agit donc pour la continence."]],
    uc23: [
      [1, "La torsion menace l'ovaire car elle étrangle les vaisseaux contenus dans son ligament suspenseur.", "Le ligament suspenseur, ou lombo-ovarien, contient l'artère et la veine ovariques."],
      [0, "L'artère ovarique gauche naît de l'artère rénale gauche.", "Les deux artères ovariques naissent de l'<b>aorte abdominale</b>. L'examen de 2025 a utilisé ce piège."],
      [1, "L'ovaire reçoit du sang de l'artère utérine, par une anastomose dans le mésovarium.", "Cette seconde source ne suffit pas toujours en cas de torsion."],
      [0, "Le ligament propre de l'ovaire relie l'ovaire à la paroi latérale du bassin.", "Il relie l'ovaire à l'<b>utérus</b>. C'est le ligament suspenseur qui le relie à la paroi."]],
    uc24: [
      [1, "Le nerf comprimé est le nerf honteux, formé par les racines S2 à S4.", "Il assure la sensibilité du périnée et des organes génitaux externes."],
      [1, "Le nerf honteux quitte le bassin par le grand foramen sciatique, contourne l'épine sciatique et revient par le petit foramen sciatique.", "Il gagne ainsi le périnée en passant sous le plancher pelvien."],
      [0, "Le canal pudendal est creusé dans le fascia du muscle élévateur de l'anus.", "Il est dans le fascia du muscle <b>obturateur interne</b>."],
      [0, "L'artère qui accompagne le nerf honteux est une branche de l'artère utérine.", "L'artère honteuse interne est une branche de l'<b>iliaque interne</b>. L'examen de 2025 a utilisé ce piège."]],
    xcu01: [
      [1, "Le toucher vaginal est douloureux en arrière parce que du sang remplit le cul-de-sac recto-utérin.", "Ce cul-de-sac est juste derrière le cul-de-sac postérieur du vagin."],
      [0, "La ponction du sang collecté dans le bassin doit passer par la paroi antérieure du vagin.", "Elle passe par le cul-de-sac <b>postérieur</b>. En avant se trouvent la vessie et l'urètre."],
      [1, "Le sang peut se répandre dans l'abdomen car la trompe s'ouvre dans la cavité péritonéale.", "Son ostium abdominal est situé près de l'ovaire."],
      [0, "Le cul-de-sac recto-utérin est un espace extrapéritonéal rempli de graisse.", "C'est un repli de la <b>cavité péritonéale</b>, entre l'utérus et le rectum."]],
    xcu02: [
      [1, "L'urine s'infiltre dans le scrotum, puis dans la paroi abdominale, car ces régions partagent un même plan sous-fascial.", "Le fascia de Colles, au périnée, se continue avec le fascia de Scarpa."],
      [0, "La partie rompue est l'urètre prostatique, au-dessus du plancher pelvien.", "C'est l'urètre <b>spongieux</b>, au niveau du bulbe, sous la membrane du périnée."],
      [0, "L'urètre membraneux est la partie la plus longue et la plus mobile de l'urètre masculin.", "Il est <b>court</b> et fixé dans le plan uro-génital. La partie la plus longue est l'urètre spongieux."],
      [1, "Une fracture du bassin menace plutôt l'urètre membraneux, juste sous la prostate.", "L'urine se répandrait alors plus haut, autour de la prostate et de la vessie."]],
    xcu03: [
      [1, "La dilatation des cavités rénales indique un obstacle sur l'uretère droit, en aval du rein.", "L'urine s'accumule en amont de la ligature."],
      [0, "L'uretère a été pris dans la ligature parce qu'il passe au-dessus de l'artère utérine.", "Il passe <b>sous</b> l'artère utérine, près du col."],
      [1, "L'artère utérine est une branche de l'artère iliaque interne et chemine à la base du ligament large.", "Elle rejoint le bord latéral de l'utérus au niveau du col, puis monte le long du corps."],
      [0, "Une lésion de l'artère utérine gauche expliquerait la dilatation du rein droit.", "Les cavités se dilatent à cause d'un obstacle sur l'<b>uretère</b> du même côté, pas d'une lésion artérielle."]],
    xcu04: [
      [1, "Les cellules cancéreuses gagnent les vertèbres par les veines qui relient le plexus prostatique aux plexus vertébraux.", "Ce chemin évite les poumons."],
      [0, "Les valvules des plexus veineux prostatique et vertébral empêchent tout reflux du sang vers les vertèbres.", "Ces plexus <b>n'ont pas</b> de valvules. Un effort de toux peut inverser le courant."],
      [1, "Le plexus prostatique se draine vers les veines iliaques internes.", "C'est sa voie normale vers la veine cave inférieure."],
      [0, "Le cancer de la prostate naît le plus souvent dans la zone de transition, autour de l'urètre.", "Il naît le plus souvent dans la zone <b>périphérique</b>, en arrière, donc accessible au toucher rectal."]]
  };
  ANAT.clinical.forEach(q => {
    const l = C[q.id]; if (!l) return;
    q.vf = l.map(([a, s, e], i) => ({ id: q.id + '-' + (i + 1), a: !!a, s, exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${e}</p>` }));
  });
})();
