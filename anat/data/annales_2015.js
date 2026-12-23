/* Examen de splanchnologie du 25 août 2015 (bac 2 pharmacie et biomédical), 20 affirmations Vrai/Faux.
   Réponses contrôlées avec le cours. Les items 12, 14 et 19 existaient déjà mot pour mot (aa086, ta144, aa110) :
   on complète seulement leur source, pour ne pas poser deux fois la même phrase. */
(function () {
  const E15 = n => `Examen de splanchnologie, 25 août 2015, item ${n}`;
  const lots = { thorax: [], abdomen: [], urogenital: [] };
  const v = (mod, n, ch, a, trap, s, exp) => lots[mod].push({ id: 'an15' + String(n).padStart(2, '0'), ch, a, trap, annale: E15(n), s,
    exp: `<p><b>${a ? 'Vrai' : 'Faux'}.</b> ${exp}</p>` });

  v('thorax', 1, 'trachee', true, 'num', "La bifurcation trachéale en deux bronches souches droite et gauche se fait en regard de T4-T5.", "C'est le niveau de la carina et de l'angle sternal.");
  v('abdomen', 2, 'vaisseaux', false, 'rap', "La veine porte se forme derrière le col de la vésicule biliaire.", "Elle se forme derrière le col du <b>pancréas</b>, par la réunion des veines splénique et mésentérique supérieure. Le mot « col » est juste, mais l'organe a été changé.");
  v('urogenital', 3, 'vaisseaux', false, 'vasc', "L'artère iliaque externe vascularise les viscères pelviens.", "C'est l'artère iliaque <b>interne</b>. L'iliaque externe passe sous le ligament inguinal et devient l'artère fémorale.");
  v('thorax', 4, 'medpost', true, 'num', "L'aorte traverse le diaphragme à hauteur de T12.", "La veine cave inférieure passe en T8 et l'œsophage en T10.");
  v('thorax', 5, 'coeur', false, 'def', "Les valves artérielles semi-lunaires sont reliées au myocarde par des cordages tendineux.", "Les valves aortique et pulmonaire n'ont <b>ni cordages ni muscles papillaires</b>. Seules les valves tricuspide et mitrale en ont.");
  v('abdomen', 6, 'peritoine', true, 'perit', "Le ligament hépato-duodénal est la réflexion du petit omentum autour de la triade portale.", "La triade portale réunit la veine porte, l'artère hépatique propre et le conduit cholédoque. Elle chemine dans le bord libre du petit omentum.");
  v('abdomen', 7, 'duodenum', true, 'def', "La papille duodénale mineure est l'abouchement du conduit pancréatique accessoire.", "La papille <b>majeure</b>, située environ 2 cm plus bas, reçoit le cholédoque et le conduit pancréatique principal.");
  v('thorax', 8, 'medpost', false, 'vasc', "La veine azygos se draine dans la face postérieure de la veine cave supérieure, créant ainsi une anastomose porto-cave.", "Le début est juste. Mais l'azygos relie les territoires des deux veines caves : l'anastomose est <b>intercave</b>.");
  v('thorax', 9, 'vaisseaux', false, 'rap', "Le nerf vague gauche croise la face antérieure des différents constituants du hile pulmonaire gauche.", "Il passe <b>en arrière</b> du hile. C'est le nerf phrénique qui passe en avant.");
  v('thorax', 10, 'poumons', false, 'def', "Le trépied basal est composé de tous les segments du lobe pulmonaire inférieur gauche.", "Il comprend seulement les <b>trois derniers</b> : 8, 9 et 10. Le segment apical de Nelson (6) n'en fait pas partie.");
  v('abdomen', 11, 'vaisseaux', false, 'vasc', "Le côlon droit, l'iléum et le jéjunum sont vascularisés par l'artère mésentérique inférieure.", "Ils dépendent de l'artère mésentérique <b>supérieure</b>. L'inférieure irrigue le côlon gauche et le haut du rectum.");
  v('abdomen', 13, 'vaisseaux', false, 'vasc', "L'artère gastro-duodénale est une branche de l'artère splénique.", "Elle naît de l'artère <b>hépatique commune</b>.");
  v('abdomen', 15, 'colon', true, 'rap', "L'angle colique gauche est en rapport direct avec la rate.", "L'angle colique droit, lui, est en rapport avec le foie.");
  v('thorax', 16, 'conduction', true, 'def', "Le tissu cardionecteur se termine par le réseau sous-endocardique de Purkinje.", "C'est la dernière étape de la conduction, dans la paroi des ventricules.");
  v('thorax', 17, 'medpost', false, 'lymph', "Le conduit thoracique naît au niveau du confluent veineux jugulo-subclavier gauche et se draine dans la citerne du chyle.", "C'est l'inverse : il <b>naît</b> de la citerne du chyle, dans l'abdomen, et <b>se termine</b> au confluent gauche.");
  v('abdomen', 18, 'foie', true, 'perit', "Les ligaments triangulaires du foie sont des prolongements du ligament coronaire.", "Les feuillets antérieur et postérieur du ligament coronaire se rejoignent de chaque côté et forment les ligaments triangulaires droit et gauche.");
  v('thorax', 20, 'coronaires', true, 'vasc', "L'artère interventriculaire antérieure vascularise davantage le ventricule gauche que le ventricule droit.", "Elle vient de la coronaire gauche et irrigue surtout la paroi antérieure du ventricule gauche.");

  Object.keys(lots).forEach(m => ANAT.register(m, { vf: lots[m] }));
  [['aa086', 12], ['ta144', 14], ['aa110', 19]].forEach(([id, n]) => { const q = ANAT.byId(id); if (q) q.annale += ` ; repris à l'examen du 25 août 2015, item ${n}`; });
})();
