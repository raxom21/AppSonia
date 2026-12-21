/* Couche « niveau examen » : cas intégrés à plusieurs étapes et questions de raisonnement.
   lvl 2 = intermédiaire (appliquer une notion), lvl 3 = examen difficile (enchaîner plusieurs notions, calculer, trancher un diagnostic différentiel). */

BP.extend('acidobase', {
exercises: [
{ t: `Cas intégré : diabétique, vomissements et diurétiques`, q: `Diabétique de type 1 sous furosémide, vomit depuis 3 jours. pH 7,40 ; PaCO<sub>2</sub> 40 ; HCO<sub>3</sub><sup>-</sup> 24 ; Na 140 ; K 3,1 ; Cl 86 ; glycémie 480 mg/dL ; corps cétoniques urinaires +++. Le pH est normal : y a-t-il un trouble acide-base ?`,
  a: `Un pH normal n'exclut rien. <b>TA</b> = (140 + 3,1) &minus; (86 + 24) = <b>33 : très augmenté</b> : il y a une <b>acidose métabolique à TA augmenté</b> (acidocétose). Si elle était seule, le HCO<sub>3</sub><sup>-</sup> aurait baissé d'environ 33 &minus; 10 = 23 mEq/L (vers 1-2). Il est à 24 : une <b>alcalose métabolique</b> associée a « remonté » le HCO<sub>3</sub><sup>-</sup> (perte d'HCl par les vomissements, diurétique de l'anse, hypochlorémie 86 et hypokaliémie qui l'entretiennent). Diagnostic : <b>trouble mixte acidose métabolique + alcalose métabolique</b> à pH normal. Réflexe : toujours calculer le TA, même si le pH est normal.` },
{ t: `Cas : SIADH ou déshydratation ?`, q: `Patient de 70 ans, pneumonie, Na 124 mEq/L, osmolalité plasmatique 258 mOsm/kg, osmolalité urinaire 480 mOsm/kg, Na urinaire 62 mmol/L, pas d'œdème, pas de pli cutané, TSH et cortisol normaux, aucun diurétique. Diagnostic, mécanisme, traitement et vitesse de correction s'il convulse ?`,
  a: `Hyponatrémie <b>hypo-osmolaire</b>, patient <b>euvolémique</b>, urine <b>inadaptée</b> (480 &gt; 100) et natriurèse élevée, thyroïde, surrénale et diurétiques exclus : <b>SIADH</b> (pneumopathie). L'ADH maintient la réabsorption d'eau par les aquaporines du tube collecteur malgré l'hypo-osmolalité : rétention d'eau libre, dilution du Na. Traitement : <b>restriction hydrique</b>, puis urée per os ou vaptan. S'il convulse : <b>NaCl hypertonique</b>, +1 mEq/L/h pendant 6-8 h, sans dépasser la vitesse sûre ensuite (myélinolyse centropontine si correction trop rapide d'une forme chronique).` },
{ t: `Cas : quelle compensation attendre ?`, q: `BPCO connue : pH 7,36 ; PaCO<sub>2</sub> 65 ; HCO<sub>3</sub><sup>-</sup> 35. Quinze jours plus tard, après intubation et ventilation à PaCO<sub>2</sub> 40 : pH 7,58 ; HCO<sub>3</sub><sup>-</sup> 36. Expliquez les deux gazométries.`,
  a: `1re : acidose respiratoire. En aigu, +25 mmHg donnerait un pH &asymp; 7,40 &minus; 2,5 &times; 0,08 = 7,20 ; le pH est à 7,36 : <b>acidose respiratoire chronique compensée</b> (rein : HCO<sub>3</sub><sup>-</sup> retenu, Cl<sup>-</sup> éliminé, en 3-5 jours). 2e : la PaCO<sub>2</sub> a été normalisée brutalement mais le HCO<sub>3</sub><sup>-</sup> reste haut : <b>alcalose métabolique post-hypercapnique</b>. Traitement : apport de Cl<sup>-</sup> (KCl, NaCl) pour permettre l'excrétion du HCO<sub>3</sub><sup>-</sup>, acétazolamide, et baisser la ventilation progressivement.` }
],
short: [
{ lvl: 2, q: `HCO<sub>3</sub><sup>-</sup> 14 mEq/L : quelle PaCO<sub>2</sub> attendue si la compensation respiratoire est adaptée ?`, a: `40 &minus; 1,2 &times; (24 &minus; 14) = 40 &minus; 12 = <b>28 mmHg</b>. Plus haute : acidose respiratoire associée ; plus basse : alcalose respiratoire associée.` },
{ lvl: 2, q: `TA calculé 10 mEq/L avec une albumine à 20 g/L : interprétation ?`, a: `TA corrigé = 10 + 0,25 &times; (40 &minus; 20) = <b>15 : augmenté</b>. L'hypoalbuminémie masquait une acidose à TA augmenté.` },
{ lvl: 2, q: `Diarrhée profuse : TA sanguin 11, TA urinaire &minus;25. Interprétation ?`, a: `Acidose hyperchlorémique d'origine <b>digestive</b> : le rein répond bien en excrétant beaucoup de NH<sub>4</sub><sup>+</sup> (avec Cl<sup>-</sup>), d'où un TA urinaire négatif.` },
{ lvl: 2, q: `Patiente de 60 kg, Na 156 mEq/L : déficit en eau ?`, a: `0,6 &times; 60 &times; (156 &minus; 140)/140 = 36 &times; 0,114 &asymp; <b>4,1 L</b>, à corriger lentement.` },
{ lvl: 3, q: `pH 7,50 ; PaCO<sub>2</sub> 20 ; HCO<sub>3</sub><sup>-</sup> 15 ; Na 140 ; K 4 ; Cl 100 chez un patient ayant avalé de l'aspirine. Diagnostic ?`, a: `Alcalose respiratoire (stimulation centrale par les salicylés) + acidose métabolique à TA augmenté (TA = 144 &minus; 115 = 29). Le HCO<sub>3</sub><sup>-</sup> est trop bas pour une simple compensation (0,4 &times; 20 = 8 attendu, soit 16). Trouble mixte typique de l'intoxication salicylée.` },
{ lvl: 3, q: `Pourquoi l'organisme ne peut-il jamais « surcorriger » une acidose ?`, a: `La compensation est déclenchée par l'écart de pH lui-même : quand le pH revient vers 7,40, le stimulus disparaît. Un pH du côté opposé signe donc un second trouble primaire.` },
{ lvl: 3, q: `Alcalose métabolique avec Cl<sup>-</sup> urinaire à 10 mEq/L : origine et traitement ?`, a: `Alcalose <b>chlore-sensible</b> par hypovolémie (vomissements, aspiration gastrique, diurétiques anciens) : apport de NaCl (et de KCl si hypokaliémie), qui permet au rein d'excréter le HCO<sub>3</sub><sup>-</sup>.` },
{ lvl: 3, q: `Pourquoi un patient en acidose respiratoire chronique compensée garde-t-il un TA normal ?`, a: `La hausse du HCO<sub>3</sub><sup>-</sup> est exactement compensée par une baisse du Cl<sup>-</sup> (échange dans le GR, chlorurie) : (Na + K) &minus; (Cl + HCO<sub>3</sub>) ne change pas.` },
{ lvl: 3, q: `Acidose métabolique à TA augmenté avec lactate, cétones et créatinine normaux, trou osmolaire 25 : que suspecter ?`, a: `Une intoxication par le <b>méthanol</b> ou l'<b>éthylène glycol</b> (acides organiques et substance osmotiquement active non mesurée).` },
{ lvl: 3, q: `Pourquoi une hypokaliémie entretient-elle une alcalose métabolique ?`, a: `Le K<sup>+</sup> sort des cellules contre des H<sup>+</sup> (pH IC &darr;), la H<sup>+</sup>-K<sup>+</sup>-ATPase distale est stimulée et la réabsorption de Cl<sup>-</sup> diminue : le rein sécrète des H<sup>+</sup> et réabsorbe du HCO<sub>3</sub><sup>-</sup> au lieu de l'éliminer.` }
]
});

BP.extend('foie', {
exercises: [
{ t: `Cas intégré : ictère et anémie`, q: `Jeune homme : ictère après une grippe. Bilirubine totale 4 mg/dL (non conjuguée 3,6), Hb 9 g/dL, réticulocytes &uarr;, LDH &uarr;, haptoglobine indosable, transaminases normales, urines sans bilirubine. Orientez et justifiez chaque marqueur ; quels diagnostics évoquer ?`,
  a: `Bilirubine surtout <b>non conjuguée</b>, liée à l'albumine (donc absente des urines) : origine <b>préhépatique</b>. Anémie régénérative (réticulocytes), LDH élevée et haptoglobine indosable (elle a capté l'Hb libre) : <b>hémolyse</b>. Transaminases normales : pas d'atteinte hépatocellulaire. Après une infection chez un homme : <b>déficit en G6PD</b> (stress oxydant), ou sphérocytose. Un Gilbert donnerait une hyperbilirubinémie non conjuguée <b>sans</b> anémie ni haptoglobine basse.` },
{ t: `Cas : coma qui persiste`, q: `Insuffisance hépatique aiguë, coma stade 4 de West Haven ; ammoniémie normalisée en 48 h par le traitement mais le patient reste comateux. Expliquez par la biochimie.`,
  a: `L'ammoniac a été métabolisé dans les astrocytes en <b>glutamine</b> (glutamine synthétase), osmolyte qui retient l'eau : l'<b>œdème cérébral</b> persiste au-delà de la normalisation de l'ammoniémie. La formation de glutamate a consommé l'<b>&alpha;-cétoglutarate</b> : le cycle de Krebs reste ralenti, la production d'ATP effondrée. D'autres neurotoxiques et la baisse de la neurotransmission excitatrice interviennent. Risque : hypertension intracrânienne et engagement.` }
],
short: [
{ lvl: 2, q: `Bilirubine conjuguée élevée, selles décolorées, urines foncées : niveau de l'atteinte et explication des urines ?`, a: `Posthépatique (cholestase). La bilirubine conjuguée, hydrosoluble, reflue dans le sang et passe dans les urines ; elle n'atteint plus l'intestin (pas de stercobiline).` },
{ lvl: 2, q: `Pourquoi la protoporphyrie érythropoïétique donne-t-elle des porphyrines urinaires normales ?`, a: `La protoporphyrine est peu hydrosoluble : captée par le foie, elle est excrétée dans la bile.` },
{ lvl: 2, q: `Pourquoi un jeûne ou un inducteur du P450 déclenche-t-il une crise de porphyrie aiguë ?`, a: `Le P450 consomme de l'hème et le jeûne augmente l'ALAS1 : le pool d'hème libre baisse, le rétrocontrôle sur l'ALAS1 est levé, les précurseurs ALA et PBG s'accumulent en amont du bloc.` },
{ lvl: 3, q: `Paracétamolémie élevée à 8 h chez un alcoolique chronique dénutri : pourquoi est-il plus à risque ?`, a: `L'alcool induit le cytochrome P450 (plus de NAPQI) et la dénutrition comme l'alcool épuisent le glutathion : la NAPQI n'est plus détoxifiée. Traitement par N-acétylcystéine sans attendre.` },
{ lvl: 3, q: `Cirrhotique : citez 4 anomalies biologiques attendues et la fonction hépatique correspondante.`, a: `Albumine &darr; (synthèse protéique), TP allongé (facteurs II, V, VII, X), bilirubine &uarr; (conjugaison/excrétion), ammoniac &uarr; et urée &darr; (cycle de l'urée) ; aussi hypoglycémie (néoglucogenèse), demi-vie des médicaments &uarr;.` },
{ lvl: 3, q: `Pourquoi le lactulose diminue-t-il l'ammoniémie ?`, a: `Non absorbé, il est fermenté par les bactéries coliques (pH acide, NH<sub>3</sub> piégé en NH<sub>4</sub><sup>+</sup>), accélère le transit et change le microbiote vers des bactéries sans uréase : moins d'ammoniac produit et absorbé.` },
{ lvl: 3, q: `Bilirubine non conjuguée à 22 mg/dL chez un nouveau-né de 4 jours, albumine basse : risque et pourquoi l'albumine compte ?`, a: `Risque d'encéphalopathie bilirubinique (&gt; 17 mg/dL). L'albumine transporte la bilirubine : basse ou saturée, elle laisse plus de bilirubine libre, la fraction neurotoxique qui franchit la BHE.` },
{ lvl: 3, q: `Pourquoi une hépatite alcoolique donne-t-elle une stéatose ET une hypoglycémie ?`, a: `Le NADH en excès inhibe la &beta;-oxydation et favorise la synthèse de TG (stéatose, VLDL) ; il bloque aussi le passage lactate &rarr; pyruvate, privant la néoglucogenèse de son substrat (hypoglycémie, acidose lactique).` }
]
});

BP.extend('glucides', {
exercises: [
{ t: `Cas : distinguer trois glycogénoses`, q: `Trois enfants : (A) hypoglycémie sévère de jeûne, lactate et urate élevés, pas de réponse au glucagon ; (B) hépatomégalie, hypoglycémie modérée, néoglucogenèse normale ; (C) nourrisson hypotonique, cardiomégalie, glycémie normale. Enzyme et raisonnement.`,
  a: `(A) <b>Von Gierke</b>, glucose-6-phosphatase : ni le glycogène ni la néoglucogenèse ne peuvent libérer de glucose ; le G6P part vers le lactate, les purines (urate) et la lipogenèse. (B) <b>Cori</b>, enzyme débranchante : seules les branches externes sont dégradées, mais la néoglucogenèse est intacte, d'où une hypoglycémie modérée. (C) <b>Pompe</b>, &alpha;-1,4-glucosidase lysosomale : le glycogène lysosomal n'intervient pas dans la glycémie, d'où une glycémie normale, mais il surcharge cœur et muscles.` },
{ t: `Cas : effort et lactate`, q: `Deux sportifs font un test d'effort ischémique de l'avant-bras. Chez A, le lactate ne monte pas et l'ammoniac monte ; chez B, le lactate monte normalement mais il a une anémie hémolytique chronique bien tolérée avec 2,3-DPG élevé. Diagnostics et mécanismes ?`,
  a: `A : <b>McArdle</b> (phosphorylase musculaire) : le glycogène musculaire n'alimente pas la glycolyse, pas de lactate. B : <b>déficit en pyruvate kinase</b> du GR : ATP &darr;, hémolyse ; les intermédiaires en amont (dont le 2,3-DPG) s'accumulent et diminuent l'affinité de l'Hb pour l'O<sub>2</sub>, d'où une anémie bien tolérée. Le muscle de B est normal.` }
],
short: [
{ lvl: 2, q: `Pourquoi le glucagon inhibe-t-il la glycolyse hépatique mais pas la glycolyse cardiaque sous adrénaline ?`, a: `Dans le foie, l'AMPc-PKA active la F-2,6-bisphosphatase : F-2,6-bisP &darr;, PFK-1 moins active. Dans le cœur, l'isoenzyme de la PFK-2 est activée par la PKA : F-2,6-bisP &uarr;, glycolyse &uarr;.` },
{ lvl: 2, q: `Pourquoi les AG à nombre pair de carbones ne donnent-ils pas de glucose ?`, a: `Ils donnent de l'acétyl-CoA, qui ne peut pas redonner du pyruvate (PDH irréversible) ; seul le propionyl-CoA des AG impairs est glucoformateur.` },
{ lvl: 2, q: `Comment le citrate fait-il le lien entre oxydation des AG et épargne du glucose ?`, a: `L'oxydation des AG et des CC élève le citrate cytosolique, inhibiteur allostérique de la PFK-1 : moins de glucose consommé, gardé pour le cerveau.` },
{ lvl: 3, q: `Pourquoi l'intolérance héréditaire au fructose donne-t-elle une hypoglycémie alors que le patient vient de manger des fruits ?`, a: `Le fructose-1-P accumulé séquestre le phosphate (ATP &darr;) et inhibe la glycogène phosphorylase hépatique : le foie ne libère plus de glucose.` },
{ lvl: 3, q: `Déficitaire en G6PD : pourquoi doser l'enzyme à distance d'une crise ?`, a: `Après la crise, les GR les plus déficitaires ont été détruits et les réticulocytes (riches en enzyme) dominent : l'activité paraît faussement normale.` },
{ lvl: 3, q: `Pourquoi l'hyperglycémie lèse-t-elle d'abord la rétine, le rein et les nerfs ?`, a: `Ces cellules ne limitent pas l'entrée du glucose ; l'excès de superoxyde mitochondrial active la PARP qui inactive la GAPDH : intermédiaires déviés vers les voies toxiques (polyols, AGE, PKC, hexosamines).` },
{ lvl: 3, q: `Dans le Von Gierke, pourquoi le glucagon augmente-t-il le lactate au lieu de la glycémie ?`, a: `Le glucagon mobilise le glycogène en G6P, que l'absence de G6Pase oblige à passer en glycolyse : lactate au lieu de glucose.` },
{ lvl: 3, q: `Fabry chez une femme hétérozygote : pourquoi le diagnostic est-il génétique d'emblée ?`, a: `Selon l'inactivation de l'X, son activité enzymatique peut être normale : le dosage ne suffit pas, il faut rechercher le variant du gène GLA.` }
]
});

BP.extend('digestif', {
exercises: [
{ t: `Cas : du prédiabète à l'acidocétose`, q: `Adolescente de 14 ans : polyurie, perte de 5 kg, puis vomissements et dyspnée. Glycémie 520 mg/dL, pH 7,12, HCO<sub>3</sub><sup>-</sup> 7, PaCO<sub>2</sub> 20, Na 132, K 5,6, Cl 98. (1) Type de diabète ? (2) Trouble acide-base complet. (3) Pourquoi K 5,6 alors que le stock de K est effondré ? (4) Traitement et piège.`,
  a: `(1) <b>Type 1</b> inaugural (âge, perte de poids, cétose). (2) Acidose métabolique, TA = 137,6 &minus; 105 = <b>32,6</b> augmenté (corps cétoniques) ; PaCO<sub>2</sub> attendue 40 &minus; 1,2 &times; 17 &asymp; 20 : compensation adaptée (Kussmaul). (3) L'acidose et le manque d'insuline font sortir le K<sup>+</sup> des cellules, tandis que la diurèse osmotique l'élimine dans les urines : kaliémie haute, stock bas. (4) <b>Insuline + réhydratation</b> ; l'insuline fait rentrer le K<sup>+</sup> dans les cellules : risque d'<b>hypokaliémie</b>, donc surveiller et supplémenter.` },
{ t: `Cas : diarrhée et lipides`, q: `Patient opéré d'une résection de 1 m d'iléon terminal : diarrhée grasse, calculs biliaires, carence en vitamines liposolubles. Expliquez par le cycle entérohépatique.`,
  a: `Les acides biliaires sont réabsorbés activement dans l'<b>iléon terminal</b>. Sans lui, ils sont perdus dans les selles : le pool (3-5 g) s'épuise malgré la synthèse hépatique ; moins de micelles, mauvaise absorption des lipides (<b>stéatorrhée</b>) et des vitamines A, D, E, K ; la bile, pauvre en sels biliaires, est sursaturée en cholestérol : <b>lithiase</b>. Les acides biliaires dans le côlon aggravent aussi la diarrhée.` }
],
short: [
{ lvl: 2, q: `Pourquoi les cellules endothéliales sont-elles la cible principale de la glucotoxicité ?`, a: `Leur entrée de glucose n'est pas régulée par l'insuline (GLUT1) : leur glucose intracellulaire suit l'hyperglycémie.` },
{ lvl: 2, q: `Expliquez le lien entre voie des polyols et baisse des défenses antioxydantes.`, a: `L'aldose réductase consomme du NADPH, indispensable à la glutathion réductase : moins de GSH, et moins de NO (la NO synthase utilise aussi le NADPH).` },
{ lvl: 2, q: `Pourquoi l'effet incrétine est-il diminué dans le diabète de type 2 et comment le restaurer ?`, a: `La réponse au GIP/GLP-1 est altérée ; analogues du GLP-1 résistants à la DPP-4 (sémaglutide) ou inhibiteurs de la DPP-4.` },
{ lvl: 3, q: `Pourquoi le coma hyperosmolaire touche-t-il le type 2 et non l'acidocétose ?`, a: `Le diabétique de type 2 garde un peu d'insuline, suffisante pour freiner la lipolyse et la cétogenèse, mais pas l'hyperglycémie : déshydratation majeure sans cétose.` },
{ lvl: 3, q: `Quel lien entre lipotoxicité et passage du prédiabète au diabète ?`, a: `Les AG excédentaires entraînent insulinorésistance musculaire (DAG-PKC), production hépatique de glucose (NADH, ATP) et apoptose des cellules &beta; (NO, moins de GLUT2 et glucokinase) : les trois mécanismes à la fois.` },
{ lvl: 3, q: `Pourquoi la mucoviscidose donne-t-elle à la fois une maldigestion et une trypsine sanguine élevée ?`, a: `Les canaux pancréatiques bouchés empêchent le suc d'atteindre l'intestin (maldigestion) et retiennent les enzymes dans le pancréas qui s'autodigère et les libère dans le sang.` },
{ lvl: 3, q: `Insuline : pourquoi le foie est-il exposé à des concentrations plus élevées que les autres organes ?`, a: `L'insuline est sécrétée dans la veine pancréatique puis porte : le foie, premier organe traversé, en dégrade ~50 % avant la circulation générale.` },
{ lvl: 3, q: `Maladie de Hartnup : pourquoi une pellagre ?`, a: `Le tryptophane (AA neutre) n'est pas absorbé et est perdu dans les urines ; or il sert à synthétiser la nicotinamide (vitamine B3).` }
]
});

BP.extend('fer', {
exercises: [
{ t: `Cas : cancer du côlon et anémie`, q: `Patient avec cancer colique saignant, CRP 80 mg/L. Hb 9 g/dL, VGM 74, fer sérique bas, transferrine basse, ferritine 140 ng/mL, sTfR élevé, ratio sTfR / log ferritine 2,6. (1) Démarche. (2) Pourquoi la ferritine est-elle trompeuse ? (3) Faut-il donner du fer per os ?`,
  a: `(1) Microcytose, fer bas : déficit en fer disponible. Transferrine basse et CRP élevée : composante <b>inflammatoire</b> ; sTfR élevé et ratio &gt; 2 : <b>carence martiale vraie associée</b> (saignement). (2) La ferritine est une protéine de phase aiguë : l'inflammation la gonfle et masque la carence. (3) L'hepcidine élevée (IL-6) dégrade la ferroportine de l'entérocyte : le fer oral est <b>mal absorbé</b> ; on préfère le fer IV en dehors d'une infection active, en traitant la cause.` },
{ t: `Cas : surcharge`, q: `Homme de 50 ans, diabète récent, peau grise, hépatomégalie, saturation de la transferrine 88 %, ferritine 2200 ng/mL. Mécanisme, organes, traitement, et pourquoi un diabète ?`,
  a: `<b>Hémochromatose HFE</b> : hepcidine inadaptée, ferroportine active en permanence, hyperabsorption ; le fer libre catalyse les radicaux libres (Fenton) et lèse foie, cœur, peau et <b>pancréas endocrine</b> (cellules &beta; : diabète). Traitement : phlébotomies, chélateur (déferoxamine).` }
],
short: [
{ lvl: 2, q: `Pourquoi la transferrine augmente-t-elle dans la carence martiale mais baisse dans l'inflammation ?`, a: `Carence : synthèse hépatique stimulée pour capter plus de fer. Inflammation : protéine de phase aiguë négative (synthèse réprimée par les cytokines).` },
{ lvl: 2, q: `Rôle du système IRP/IRE quand le fer cellulaire baisse ?`, a: `Les IRP se fixent sur les IRE : ils bloquent la traduction de la ferritine (moins de stockage) et stabilisent l'ARNm du récepteur de la transferrine (plus de captation).` },
{ lvl: 3, q: `Pourquoi l'anémie inflammatoire est-elle arégénérative ?`, a: `Fer séquestré (hepcidine), EPO et réponse des progéniteurs freinées par l'INF-&gamma; et le TNF : la moelle ne peut pas compenser.` },
{ lvl: 3, q: `Prédisez fer, ferritine et transferrine 48 h après le début d'un sepsis.`, a: `Fer sérique &darr; (hepcidine, rétention macrophagique), ferritine &uarr; (APP positive), transferrine &darr; (APP négative).` },
{ lvl: 3, q: `Pourquoi les inhibiteurs de HIF-prolyl-hydroxylase corrigent-ils mieux l'anémie de l'insuffisant rénal inflammatoire que l'EPO seule ?`, a: `En plus de stimuler l'EPO, ils diminuent l'hepcidine et augmentent l'absorption et le transport du fer : ils lèvent aussi le blocage martial.` },
{ lvl: 3, q: `Hémochromatose et infections : pourquoi des germes « sidérophiles » sont-ils plus dangereux ?`, a: `Le fer circulant abondant favorise leur croissance : l'organisme ne peut plus les priver de fer.` }
]
});

BP.extend('poumons', {
exercises: [
{ t: `Cas : stress oxydant et G6PD`, q: `Un patient déficitaire en G6PD reçoit un médicament oxydant pendant une pneumonie. Reliez les voies : NADPH, glutathion, catalase, fer libre. Pourquoi l'hémolyse aggrave-t-elle encore le stress oxydant ?`,
  a: `Sans G6PD, pas de NADPH, la GSH réductase ne régénère plus le glutathion : la GPx ne neutralise plus le H<sub>2</sub>O<sub>2</sub> (le GR n'a pas d'autre source de NADPH). L'Hb s'oxyde (méthémoglobine, corps de Heinz), les membranes se peroxydent : <b>hémolyse</b>. L'Hb et le fer libérés catalysent la réaction de <b>Fenton</b> (Fe<sup>2+</sup> + H<sub>2</sub>O<sub>2</sub> &rarr; &bull;OH) : cercle vicieux, d'où l'intérêt de l'haptoglobine et de la transferrine (séquestration, 1re ligne de défense).` }
],
short: [
{ lvl: 2, q: `Pourquoi le radical hydroxyle est-il le plus dangereux ?`, a: `Très réactif, il attaque immédiatement lipides, protéines et ADN ; aucune enzyme ne le neutralise : on prévient sa formation (séquestration du fer, élimination du H<sub>2</sub>O<sub>2</sub>).` },
{ lvl: 2, q: `Pourquoi le déficit en NADPH oxydase (granulomatose septique) donne-t-il des infections sévères ?`, a: `Pas de burst respiratoire : pas d'O<sub>2</sub>&bull;<sup>-</sup>, de H<sub>2</sub>O<sub>2</sub> ni de HOCl : bactéricidie du phagocyte défaillante.` },
{ lvl: 3, q: `Pourquoi l'hypoxie et l'inflammation s'entretiennent-elles mutuellement ?`, a: `HIF active NF-&kappa;B et les TLR ; NF-&kappa;B active HIF ; l'inflammation consomme l'O<sub>2</sub> et lèse les tissus : boucle d'amplification.` },
{ lvl: 3, q: `Mucoviscidose : pourquoi l'association correcteur + potentialisateur ?`, a: `F508del donne une protéine mal repliée, peu présente à la membrane (le correcteur l'y amène) et qui s'ouvre mal (le potentialisateur augmente son ouverture) : deux défauts, deux médicaments.` },
{ lvl: 3, q: `SDRA : pourquoi l'hypercapnie ou l'hypoxie ralentissent-elles la résorption de l'œdème ?`, a: `Elles provoquent l'endocytose de la Na<sup>+</sup>/K<sup>+</sup>-ATPase alvéolaire : moins de Na<sup>+</sup> expulsé, l'eau ne suit plus.` }
]
});

BP.extend('gr', {
short: [
{ lvl: 2, q: `Pourquoi une transfusion de sang conservé longtemps améliore-t-elle peu l'oxygénation tissulaire immédiate ?`, a: `Les GR stockés ont perdu leur 2,3-DPG : affinité élevée, ils libèrent mal l'O<sub>2</sub> jusqu'à ce que le 2,3-DPG se reconstitue.` },
{ lvl: 3, q: `Intoxication au CO : pourquoi la SpO<sub>2</sub> peut-elle paraître normale ?`, a: `L'oxymètre de pouls confond carboxyhémoglobine et oxyhémoglobine ; il faut doser l'HbCO (co-oxymétrie). Le CO déplace aussi la courbe vers la gauche.` },
{ lvl: 3, q: `Pourquoi la drépanocytose est-elle fréquente en zone palustre ?`, a: `L'hétérozygotie AS protège du paludisme grave : avantage sélectif.` },
{ lvl: 3, q: `Pourquoi l'hydroxyurée réduit-elle les crises drépanocytaires ?`, a: `L'HbF augmentée ne participe pas à la polymérisation de l'HbS et la dilue : moins de falciformation.` }
]
});

BP.extend('lipides', {
exercises: [
{ t: `Cas : trois bilans à classer`, q: `(A) CT 380, LDL 300, TG 110, HDL 50, arc cornéen à 35 ans, père infarctus à 42 ans. (B) CT 260, TG 450, HDL 32, IMC 33, glycémie à jeun 130. (C) CT 120, HDL 3 mg/dL, amygdales orange, hépatosplénomégalie. Diagnostic, mécanisme, traitement.`,
  a: `(A) <b>Hypercholestérolémie familiale hétérozygote</b> (LDL &gt; 190, TG normaux) : récepteur LDL déficient ; statine + ézétimibe &plusmn; anti-PCSK9, dépistage familial. (B) Dyslipidémie du <b>syndrome métabolique / diabète</b> (type IV) : afflux d'AG au foie, VLDL &uarr;, HDL &darr;, LDL petites et denses ; hygiène de vie, traitement du diabète, fibrate si TG restent élevés, statine selon le risque. (C) <b>Maladie de Tangier</b> : ABCA1 déficient, HDL absentes, esters de cholestérol dans les macrophages.` },
{ t: `Cas : statine et douleurs`, q: `Patient sous simvastatine 80 mg, à qui on ajoute de la clarithromycine : douleurs musculaires, urines brunes, CK à 60 fois la normale, créatinine en hausse. Diagnostic, mécanisme et alternatives pour son LDL.`,
  a: `<b>Rhabdomyolyse</b> (CK &gt; 40 N, myoglobinurie, insuffisance rénale). La clarithromycine inhibe le CYP3A4 qui métabolise la simvastatine : concentration musculaire de statine excessive. Arrêt, hydratation. Alternatives : statine non métabolisée par le CYP3A4 (pravastatine, rosuvastatine) à dose réduite, ézétimibe, anti-PCSK9, acide bempédoïque (inactif dans le muscle).` }
],
short: [
{ lvl: 2, q: `Pourquoi la formule de Friedewald divise-t-elle les TG par 5 ?`, a: `Elle estime le cholestérol des VLDL, environ 1/5 de leurs TG (en mg/dL) ; faux si TG &gt; 400.` },
{ lvl: 2, q: `Pourquoi les statines augmentent-elles le nombre de récepteurs LDL ?`, a: `La baisse du cholestérol hépatique active SREBP, qui induit la transcription du gène du récepteur LDL.` },
{ lvl: 2, q: `Pourquoi le déficit en LPL donne-t-il un sérum lactescent mais peu de risque coronarien ?`, a: `Les chylomicrons (gros, très riches en TG) ne sont pas hydrolysés : TG énormes ; ils ne pénètrent pas dans la paroi artérielle et les LDL restent basses.` },
{ lvl: 3, q: `Déficit en CPT2 musculaire partiel : pourquoi les symptômes apparaissent-ils lors d'un effort prolongé ou d'un jeûne et non au sprint ?`, a: `Le sprint utilise la phosphocréatine et le glycogène ; l'effort prolongé et le jeûne reposent sur l'oxydation des AG longs, qui exigent la CPT2 : déficit énergétique, rhabdomyolyse.` },
{ lvl: 3, q: `Pourquoi les TG à chaîne moyenne traitent-ils les déficits du transport carnitine ?`, a: `Leurs AG (&le; 10-12 C) entrent dans la mitochondrie sans carnitine ni CPT et sont oxydés directement.` },
{ lvl: 3, q: `Hypothyroïdie et LDL : mécanisme ?`, a: `Les hormones thyroïdiennes stimulent l'expression du récepteur LDL ; leur manque diminue la clairance des LDL.` },
{ lvl: 3, q: `Pourquoi des TG élevés rendent-ils un LDL « normal » plus athérogène ?`, a: `La CETP échange TG et esters de cholestérol, puis la lipase hépatique hydrolyse : naissent des LDL petites et denses, plus oxydables et plus pénétrantes, et les HDL baissent.` },
{ lvl: 3, q: `Sepsis : pourquoi une PCSK9 élevée est-elle associée à une mortalité accrue ?`, a: `Elle dégrade les récepteurs LDL hépatiques qui épurent aussi le LPS bactérien : moins de clairance des LDL et des endotoxines.` },
{ lvl: 3, q: `Pourquoi la niacine augmente-t-elle les HDL ?`, a: `En bloquant la lipolyse adipeuse, elle diminue les AG apportés au foie, donc les VLDL ; moins d'échanges CETP vers les VLDL : les HDL restent riches et augmentent.` },
{ lvl: 3, q: `Souris dépourvues de PEPCK adipocytaire : quelle voie est touchée et pourquoi maigrissent-elles ?`, a: `La glycéronéogenèse : sans glycérol-3-P, les AG libérés ne sont pas réestérifiés en TG ; le stockage adipeux diminue.` }
]
});

BP.extend('regulation', {
exercises: [
{ t: `Cas : jeûne de 5 jours`, q: `Une personne en grève de la faim depuis 5 jours. Décrivez l'origine de sa glycémie, le carburant du cerveau, le devenir des protéines musculaires, la place du glycérol et prédisez sa cétonémie et son pH.`,
  a: `Glycogène hépatique épuisé en ~24 h : la glycémie vient de la <b>néoglucogenèse hépatique et rénale</b> (lactate via Cori, alanine et glutamine des muscles, <b>glycérol</b> de la lipolyse via la glycérokinase). Le cerveau passe progressivement aux <b>corps cétoniques</b> (phase 4-5), ce qui <b>épargne les protéines</b> (moins de néoglucogenèse depuis les AA). Cétonémie de l'ordre de 2-5 mM (6-8 mM à 2-3 semaines) : légère acidose métabolique à TA augmenté, bien tolérée, sans commune mesure avec les 25 mM de l'acidocétose.` }
],
short: [
{ lvl: 2, q: `Pourquoi l'inflammation n'accélère-t-elle pas la cétogenèse malgré le catabolisme ?`, a: `L'hyperglycémie de stress maintient de l'insuline (freine lipolyse et cétogenèse) et les cytokines la modulent : l'énergie vient surtout de la protéolyse et du glucose.` },
{ lvl: 2, q: `Pourquoi le muscle cesse-t-il de consommer les CC après quelques jours de jeûne ?`, a: `Il passe à l'oxydation des AG et laisse les CC au cerveau.` },
{ lvl: 3, q: `Pourquoi un rapport &beta;-hydroxybutyrate / acétoacétate élevé reflète-t-il un état réduit de la mitochondrie hépatique ?`, a: `La &beta;-hydroxybutyrate déshydrogénase est à l'équilibre ; plus le NADH est élevé, plus l'acétoacétate est réduit en &beta;-hydroxybutyrate.` },
{ lvl: 3, q: `Pourquoi la bandelette urinaire peut-elle sous-estimer une acidocétose ?`, a: `Elle détecte surtout l'acétoacétate, or le &beta;-hydroxybutyrate domine quand le NADH est élevé.` },
{ lvl: 3, q: `Grossesse : pourquoi la femme enceinte développe-t-elle vite une cétose au jeûne ?`, a: `Le fœtus consomme glucose et AA ; lactogène placentaire et hormones stéroïdiennes induisent lipolyse et insulinorésistance : la cétogenèse démarre plus tôt.` },
{ lvl: 3, q: `Perfusion de corps cétoniques après un traumatisme crânien : intérêt et limites ?`, a: `Substrat efficace pour un cerveau lésé dont la captation de CC augmente ; limites : hypernatrémie (sels sodiques), acidose métabolique, hyperglycémie.` }
]
});

BP.extend('adipeux', {
short: [
{ lvl: 2, q: `Pourquoi l'adiponectine est-elle basse chez l'obèse alors que son tissu adipeux est abondant ?`, a: `Le TNF-&alpha; et l'IL-6 produits par le tissu adipeux inflammatoire (macrophages) répriment sa synthèse.` },
{ lvl: 3, q: `Reliez adiponectine et stéatose hépatique non alcoolique.`, a: `Via l'AMPK, elle inhibe l'ACC (moins de lipogenèse, plus de &beta;-oxydation) et diminue la production hépatique de glucose : moins de TG hépatiques. Basse, elle favorise la stéatose.` },
{ lvl: 3, q: `Pourquoi l'obèse résistant à la leptine ne répond-il pas à une leptine supplémentaire, contrairement au déficit congénital ?`, a: `Sa leptine est déjà élevée : le défaut est en aval (transport, signalisation hypothalamique). Dans le déficit congénital, l'hormone manque : la métreleptine la remplace.` },
{ lvl: 3, q: `Pourquoi la graisse brune « gaspille »-t-elle l'énergie ?`, a: `UCP1 laisse les protons revenir dans la matrice sans passer par l'ATP synthase : la respiration n'est plus contrôlée par la demande en ATP et l'énergie part en chaleur.` }
]
});

BP.extend('reinionique', {
short: [
{ lvl: 2, q: `Hyperglycémie à 900 mg/dL et Na 126 : pourquoi la natrémie est-elle basse ?`, a: `Le glucose osmotiquement actif attire l'eau hors des cellules : il dilue le Na (hyponatrémie hyperosmolaire, « de translocation »).` },
{ lvl: 3, q: `Pourquoi la créatinine sérique sous-estime-t-elle une insuffisance rénale débutante ?`, a: `Elle ne double qu'après une perte de 50 % du DFG : une perte modérée laisse la créatinine dans les normes.` },
{ lvl: 3, q: `Addison : pourquoi l'hyperkaliémie et non le Cushing ?`, a: `Le manque d'aldostérone diminue la sécrétion de K<sup>+</sup> au tube collecteur ; dans le Cushing, l'excès de cortisol agit comme un minéralocorticoïde : hypokaliémie et alcalose.` },
{ lvl: 3, q: `Pourquoi les IEC et les sartans augmentent-ils la kaliémie ?`, a: `Ils diminuent l'effet de l'angiotensine II, donc l'aldostérone : moins de sécrétion rénale de K<sup>+</sup>.` }
]
});

BP.extend('hemostase', {
short: [
{ lvl: 2, q: `Pourquoi le fibrinogène baisse-t-il dans la CIVD alors qu'il augmente dans une inflammation simple ?`, a: `Protéine de phase aiguë, il augmente dans l'inflammation ; dans la CIVD, la thrombine le consomme plus vite qu'il n'est produit.` },
{ lvl: 3, q: `Pourquoi les D-dimères sont-ils élevés dans la CIVD mais aussi après une chirurgie ?`, a: `Ils reflètent toute formation puis lyse de fibrine : peu spécifiques, ils servent surtout à exclure une thrombose quand ils sont normaux.` },
{ lvl: 3, q: `Pourquoi la grossesse augmente-t-elle le PAI-1 et quel est l'intérêt ?`, a: `Elle prépare l'accouchement en freinant la fibrinolyse (limite l'hémorragie) ; revers : risque thromboembolique, surtout en post-partum.` }
]
});

BP.extend('membrane', {
short: [
{ lvl: 2, q: `Pourquoi l'exposition de la phosphatidylsérine sur le feuillet externe est-elle un signal ?`, a: `Normalement interne, elle signale aux macrophages une cellule apoptotique ou un GR sénescent à éliminer ; elle favorise aussi la coagulation.` },
{ lvl: 3, q: `Toxine cholérique et sildénafil : quel point commun de mécanisme ?`, a: `Tous deux augmentent un nucléotide cyclique : la toxine bloque G&alpha;s en position active (AMPc &uarr;), le sildénafil empêche la dégradation du GMPc (PDE5).` },
{ lvl: 3, q: `Pourquoi l'insuline et le glucagon ont-ils des effets opposés sur le même hépatocyte ?`, a: `Le glucagon (RCPG-Gs) élève l'AMPc et active la PKA ; l'insuline (tyrosine kinase, PKB) active une phosphodiestérase qui détruit l'AMPc et déphosphoryle les enzymes cibles.` }
]
});
