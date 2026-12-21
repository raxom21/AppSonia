BP.chapter({
id: 'fer', num: '11.1', order: 14, prio: 1, freq: 11,
title: 'Sang (1) : métabolisme du fer, anémie inflammatoire, hémochromatose',
src: 'Chap 11.1 Fer (74 diapositives)',
synth: `
<p class="lead">Court chapitre mais <b>grande question récurrente</b> : « décrivez et schématisez de façon chronologique le métabolisme du fer dans le cancer / l'anémie inflammatoire » (2011, 2025), plus des petites questions sur l'<b>hepcidine</b> (2014, 2015) et le diagnostic différentiel des anémies (ratio récepteur soluble / log ferritine). Il faut savoir raconter la séquence <b>cytokines &rarr; hepcidine &rarr; ferroportine &rarr; fer séquestré</b> et prévoir l'évolution de chaque marqueur.</p>

<h3>1. Rôle et répartition du fer</h3>
<ul>
<li>Indispensable au transport de l'O<sub>2</sub> (hémoglobine, myoglobine) et aux cytochromes. Selon le cours, l'<b>hémoglobine contient ~80 %</b> du fer de l'organisme ; il sert surtout à la synthèse de l'hème dans les cellules érythroïdes (dernière étape : <b>ferrochélatase</b> + Fe<sup>2+</sup>), qui captent le fer de la <b>transferrine</b> via son récepteur.</li>
<li>Seule une petite fraction du fer alimentaire est absorbée (de l'ordre de 1-2 mg/j) : l'absorption est le seul point de contrôle, car il n'existe pas de voie d'excrétion régulée.</li>
</ul>

<h3>2. Les acteurs</h3>
<figure class="fig">
<svg viewBox="0 0 680 300" role="img" aria-label="Absorption et recyclage du fer, rôle de l'hepcidine">
<rect class="bx" x="10" y="10" width="120" height="170" rx="10" fill-opacity=".4"/><text class="tb" x="20" y="28">DUODÉNUM</text>
<rect class="bC" x="140" y="10" width="200" height="170" rx="14"/><text class="tb" x="240" y="28" text-anchor="middle">ENTÉROCYTE</text>
<rect class="bA" x="350" y="10" width="320" height="170" rx="10" fill-opacity=".5"/><text class="tb" x="510" y="28" text-anchor="middle">PLASMA</text>
<g text-anchor="middle">
<text class="t" x="70" y="80">Fe&#179;&#8314;</text><text class="ts" x="70" y="96">réduit en</text><text class="t" x="70" y="112">Fe&#178;&#8314;</text>
<circle class="bB" cx="140" cy="105" r="16"/><text class="ts" x="140" y="109">DMT1</text>
<line class="ar" x1="90" y1="108" x2="122" y2="108"/>
<line class="ar" x1="158" y1="105" x2="210" y2="105"/>
<rect class="bD" x="200" y="128" width="90" height="36" rx="6"/><text class="ts" x="245" y="143">stocké :</text><text class="ts" x="245" y="156">ferritine</text>
<line class="ar" x1="240" y1="112" x2="240" y2="126"/>
<line class="ar" x1="250" y1="98" x2="322" y2="98"/>
<circle class="bB" cx="340" cy="98" r="18"/><text class="ts" x="340" y="95">ferro-</text><text class="ts" x="340" y="106">portine</text>
<line class="ar" x1="358" y1="98" x2="420" y2="98"/>
<rect class="bx" x="422" y="76" width="140" height="44" rx="8"/><text class="tb" x="492" y="95">Transferrine-Fe&#179;&#8314;</text><text class="ts" x="492" y="110">(foie, 80 kDa)</text>
<line class="ar" x1="562" y1="98" x2="600" y2="98"/>
<rect class="bx" x="602" y="62" width="64" height="72" rx="8"/><text class="ts" x="634" y="82">moelle</text><text class="ts" x="634" y="96">(récepteur</text><text class="ts" x="634" y="108">TfR, 80 %</text><text class="ts" x="634" y="120">du TfR)</text>
<rect class="bD" x="380" y="138" width="200" height="36" rx="8"/><text class="ts" x="480" y="153">Macrophage : recycle le fer des GR</text><text class="ts" x="480" y="166">sénescents (export par ferroportine)</text>
<rect class="bA" x="200" y="214" width="280" height="76" rx="10"/><text class="tb tw" x="340" y="234">HEPCIDINE (foie)</text><text class="ts" x="340" y="252">induite par : fer &#8593;, inflammation (IL-6)</text><text class="ts" x="340" y="266">freinée par : carence en fer, hypoxie,</text><text class="ts" x="340" y="280">érythropoïèse active (EPO)</text>
<path class="arw" d="M300 214 L 340 122"/><path class="arw" d="M420 214 L 470 176"/>
<text class="ts tw" x="250" y="196">se lie à la ferroportine :</text><text class="ts tw" x="250" y="208">internalisation, dégradation</text>
<text class="ts tw" x="600" y="210">blocage = fer piégé</text><text class="ts tw" x="600" y="222">dans entérocytes</text><text class="ts tw" x="600" y="234">et macrophages</text><text class="ts tw" x="600" y="246">&#8594; fer sérique &#8595;</text>
</g>
</svg>
<figcaption>Diapositives 10-23 : DMT1 (transporteur des métaux divalents) fait entrer le fer dans l'entérocyte, la ferroportine le fait sortir vers la transferrine. L'hepcidine, hormone hépatique, est le régulateur de l'absorption : en bloquant la ferroportine, elle ferme l'entrée intestinale et la sortie macrophagique.</figcaption>
</figure>
<table class="tbl"><tr><th>Protéine</th><th>Ce qu'il faut retenir</th></tr>
<tr><td><b>Hepcidine</b></td><td>« Régulateur de l'absorption intestinale du fer ». Synthèse hépatique. Elle dégrade la ferroportine : absorption &darr; et rétention macrophagique : <b>fer sérique &darr;</b>. <b>Protéine de la phase aiguë positive</b> (IL-6). Rôle : priver les bactéries de fer.</td></tr>
<tr><td><b>Ferritine</b></td><td>Protéine de <b>stockage</b> : sous-unité <b>H</b> (activité ferroxydase : Fe<sup>2+</sup> soluble &rarr; hydroxydes ferriques inertes) et <b>L</b> (nucléation et minéralisation). Synthèse régulée par les <b>IRP1/IRP2</b> : fer bas, les IRP se fixent sur les IRE de l'ARNm et bloquent sa traduction ; fer haut, IRP1 devient aconitase cytosolique et IRP2 est dégradée : ferritine &uarr;. <b>APP positive</b> : augmente aussi dans l'inflammation.</td></tr>
<tr><td><b>Transferrine</b></td><td>Glycoprotéine de <b>transport</b> (80 kDa), hépatique ; plusieurs formes de sialylation (tétrasialo majoritaire ; demi-vie 16 j ; désialylation accrue dans le sepsis). <b>APP négative</b> : diminue dans l'inflammation, augmente dans la carence martiale.</td></tr>
<tr><td><b>Récepteur de la transferrine</b></td><td>Sur presque toutes les cellules, 80 % dans la moelle érythroïde. Très affin pour la transferrine diferrique à pH neutre ; endocytose, l'acidification de l'endosome libère le fer (3 à 16 min).</td></tr>
<tr><td><b>Récepteur soluble (sTfR)</b></td><td>Forme tronquée circulante (5000 &plusmn; 1100 ng/mL). Augmente quand la moelle manque de fer ; <b>non modifié par l'inflammation</b> : marqueur précieux.</td></tr>
<tr><td><b>EPO</b></td><td>90 % cortex rénal (aussi foie, cerveau, utérus), stimulée par l'hypoxie et l'anémie. Déficit : insuffisance rénale chronique, inflammation, maladies chroniques (cancer, insuffisance cardiaque).</td></tr></table>

<h3>3. Fer et inflammation : la séquence chronologique</h3>
<p>But de l'organisme : <b>priver les bactéries (et les cellules tumorales) de fer circulant</b>. C'est la base de l'<b>anémie inflammatoire</b> (anémie des maladies chroniques), y compris dans le cancer.</p>
<figure class="fig">
<svg viewBox="0 0 680 320" role="img" aria-label="Chronologie du métabolisme du fer dans l'inflammation et le cancer">
<g text-anchor="middle">
<rect class="bA" x="10" y="10" width="200" height="58" rx="8"/><text class="tb" x="110" y="30">1. Agression</text><text class="ts" x="110" y="46">infection, cancer, sepsis</text><text class="ts" x="110" y="60">LPS, nécrose</text>
<line class="ar" x1="210" y1="39" x2="238" y2="39"/>
<rect class="bA" x="240" y="10" width="200" height="58" rx="8"/><text class="tb" x="340" y="30">2. Cytokines</text><text class="ts" x="340" y="46">TNF-&#945;, IL-1&#946;, IL-6, INF-&#947;</text><text class="ts" x="340" y="60">(macrophages)</text>
<line class="ar" x1="440" y1="39" x2="468" y2="39"/>
<rect class="bA" x="470" y="10" width="200" height="58" rx="8"/><text class="tb" x="570" y="30">3. Foie : hepcidine &#8593;</text><text class="ts" x="570" y="46">(IL-6) ; ferritine &#8593;</text><text class="ts" x="570" y="60">transferrine &#8595; (APP)</text>
<line class="ar" x1="570" y1="68" x2="570" y2="94"/>
<rect class="bD" x="470" y="96" width="200" height="72" rx="8"/><text class="tb" x="570" y="116">4. Ferroportine dégradée</text><text class="ts" x="570" y="132">absorption duodénale &#8595;</text><text class="ts" x="570" y="146">fer retenu dans les</text><text class="ts" x="570" y="160">macrophages (DMT1 &#8593;)</text>
<line class="ar" x1="470" y1="132" x2="442" y2="132"/>
<rect class="bD" x="240" y="96" width="200" height="72" rx="8"/><text class="tb" x="340" y="116">5. Stockage &#8593;</text><text class="ts" x="340" y="132">ferritine induite (cytokines,</text><text class="ts" x="340" y="146">IRP modulées) ; TfR &#8595;</text><text class="ts" x="340" y="160">fer dans le système réticulo-endothélial</text>
<line class="ar" x1="240" y1="132" x2="212" y2="132"/>
<rect class="bD" x="10" y="96" width="200" height="72" rx="8"/><text class="tb" x="110" y="116">6. Hypoferrémie</text><text class="ts" x="110" y="132">fer sérique &#8595;, saturation &#8595;</text><text class="ts" x="110" y="146">hyperferritinémie</text><text class="ts" x="110" y="160">fer indisponible pour la moelle</text>
<line class="ar" x1="110" y1="168" x2="110" y2="194"/>
<rect class="bB" x="10" y="196" width="320" height="58" rx="8"/><text class="tb" x="170" y="216">7. Érythropoïèse freinée</text><text class="ts" x="170" y="232">INF-&#947; inhibe la transcription de l'EPO et ses récepteurs ;</text><text class="ts" x="170" y="246">progéniteurs érythroïdes inhibés ; GR plus fragiles</text>
<line class="ar" x1="330" y1="225" x2="358" y2="225"/>
<rect class="bA" x="360" y="196" width="310" height="58" rx="8"/><text class="tb tw" x="515" y="216">8. ANÉMIE INFLAMMATOIRE</text><text class="ts" x="515" y="232">normo- puis microcytaire, arégénérative</text><text class="ts" x="515" y="246">sTfR normal, ratio sTfR / log ferritine &lt; 1</text>
<text class="ts" x="340" y="282">Dans le cancer : même séquence (cytokines tumorales et inflammatoires), aggravée par les saignements</text><text class="ts" x="340" y="296">(carence martiale associée : ratio &gt; 2) et par la chimiothérapie.</text>
</g>
</svg>
<figcaption>Schéma de réponse à la grande question « métabolisme du fer dans le cancer / dans l'anémie inflammatoire » (examens 2011 et 2025), construit à partir des diapositives 24-38 et 60-71 : à reproduire dans cet ordre.</figcaption>
</figure>
<ul>
<li>LPS et INF-&gamma; augmentent la DMT1 et diminuent la ferroportine des macrophages : moins de fer relargué. TNF-&alpha;, IL-1&beta;, IL-6 induisent la transcription et la traduction de la ferritine, modulent la fixation des IRP aux IRE et diminuent l'ARNm du récepteur de la transferrine : <b>fer sérique &darr;</b>.</li>
<li>Bilan biologique typique : <b>hypoferrémie + hyperferritinémie</b>, transferrine basse, saturation basse.</li>
</ul>

<h3>4. Diagnostic différentiel des anémies par carence en fer</h3>
<p><b>Anémie</b> (OMS) : Hb &lt; 11 g/dL avant 5 ans ; &lt; 12 g/dL chez l'enfant de 6 à 14 ans et chez la femme ; &lt; 13 g/dL chez l'homme.</p>
<table class="tbl"><tr><th>Marqueur</th><th>Carence martiale (ferriprive)</th><th>Anémie inflammatoire</th><th>Inflammatoire + carence</th></tr>
<tr><td>Fer sérique</td><td>&darr;</td><td>&darr;</td><td>&darr;</td></tr>
<tr><td>Transferrine</td><td><b>&uarr;</b></td><td>&darr; à normale</td><td>&darr;</td></tr>
<tr><td>Saturation de la transferrine</td><td>&darr;</td><td>&darr;</td><td>&darr;</td></tr>
<tr><td>Ferritine</td><td><b>&darr;</b> (&lt; 30 ng/mL)</td><td>Normale à <b>&uarr;</b> (&gt; 100)</td><td>Abaissée à normale</td></tr>
<tr><td>Récepteur soluble (sTfR)</td><td>&uarr;</td><td>Normal</td><td>&uarr;</td></tr>
<tr><td><b>sTfR / log ferritine</b></td><td>Élevé (&gt; 2)</td><td><b>&lt; 1</b></td><td><b>&gt; 2</b></td></tr>
<tr><td>Cytokines</td><td>Normales</td><td>&uarr;</td><td>&uarr;</td></tr></table>
<div class="tip"><b>Algorithme</b> (Weiss, NEJM 2005) : ferritine basse &rarr; carence martiale ; ferritine élevée &rarr; anémie inflammatoire ; ferritine intermédiaire &rarr; calculer le ratio sTfR / log ferritine : &lt; 1 = anémie inflammatoire pure ; &gt; 2 = anémie inflammatoire <b>avec</b> carence martiale.</div>
<div class="trap"><b>Examen 2012 :</b> transferrine et saturation basses, ferritine normale, ratio sTfR / log ferritine &gt; 2 : <b>anémie inflammatoire associée à une carence martiale</b>. <b>Examen 2014 :</b> anémie microcytaire : carence martiale (saignement), anémie inflammatoire chronique, thalassémie.</div>
<ul>
<li><b>Fer IV et infection</b> : le fer inhibe la phagocytose, la bactéricidie intracellulaire et le burst oxydatif des neutrophiles (corrélé à la ferritine) : <b>risque infectieux</b> accru. Donner du fer pendant un sepsis va à l'encontre de la défense de l'hôte.</li>
</ul>

<h3>5. Surcharge en fer</h3>
<ul>
<li>Causes : <b>hémochromatose</b> et transfusions itératives.</li>
<li><b>Hémochromatose de type 1 (génétique, gène HFE)</b>, la plus fréquente : <b>hyperabsorption intestinale</b> du fer (hepcidine inadaptée), accumulation dans le <b>foie</b>, le <b>cœur</b> et la <b>peau</b> (le fer catalyse la production de radicaux libres : lésions, inflammation).</li>
<li>Diagnostic : <b>fer sérique &uarr;, saturation de la transferrine très &uarr;, ferritine &uarr;</b>, biopsie hépatique, recherche de la mutation HFE.</li>
<li>Traitement : <b>phlébotomies</b> (saignées), chélateur du fer (<b>déferoxamine</b>).</li>
<li>Les surcharges sévères avec atteinte cardiaque ou hépatique compliquent l'accès à la transplantation (le fer se redéposerait).</li>
</ul>

<h3>6. Perspectives thérapeutiques</h3>
<ul>
<li><b>Inhibiteurs de la dégradation de HIF</b> (inhibiteurs des prolyl-hydroxylases) : EPO &uarr; dans les limites physiologiques, absorption et transport du fer vers la moelle &uarr;, <b>hepcidine &darr;</b> : production de GR &uarr;.</li>
<li><b>Inhibiteurs de l'hepcidine</b> (en développement). EPO : effets pléiotropes étudiés (infarctus, traumatisme crânien, post-arrêt cardiaque).</li>
</ul>
`,
exercises: [
{ t: 'Interpréter un bilan martial (examen 2012)', q: 'Anémie chez un patient atteint d\'une polyarthrite : fer sérique bas, transferrine basse, saturation basse, ferritine dans les normes du laboratoire, ratio sTfR / log ferritine = 2,4. Diagnostic ?', a: 'La transferrine basse et la ferritine non effondrée orientent vers une <b>anémie inflammatoire</b> ; mais le ratio &gt; 2 traduit un <b>déficit martial associé</b> (la ferritine « normale » est faussement rassurante car augmentée par l\'inflammation). Diagnostic : <b>anémie inflammatoire avec carence martiale</b>.' },
{ t: 'Trois profils à reconnaître', q: '(A) Fer &darr;, transferrine &uarr;, ferritine 8 ng/mL. (B) Fer &darr;, transferrine &darr;, ferritine 450 ng/mL, CRP élevée, ratio 0,7. (C) Fer &uarr;, saturation 85 %, ferritine 1500 ng/mL chez un homme de 45 ans avec hépatomégalie et peau bronzée.', a: '(A) <b>carence martiale</b> (chercher un saignement). (B) <b>anémie inflammatoire</b>. (C) <b>hémochromatose</b> : rechercher la mutation HFE ; traitement par saignées.' }
],
open: [
{ q: 'Décrivez et schématisez de manière chronologique le métabolisme du fer dans le cancer (ou dans l\'anémie inflammatoire) : protéines impliquées, évolution de leurs concentrations et du fer sérique.', src: 'Examens avril 2011 et août 2025',
  grid: ['But : priver bactéries/cellules tumorales de fer circulant', 'Cytokines pro-inflammatoires : TNF-α, IL-1β, IL-6, INF-γ', 'Hepcidine hépatique augmentée (IL-6)', 'Hepcidine dégrade la ferroportine : absorption duodénale ↓', 'Fer retenu dans les macrophages (DMT1 ↑, ferroportine ↓), stockage RES', 'Ferritine augmentée (APP positive, induction par cytokines/IRP)', 'Transferrine diminuée (APP négative), récepteur TfR ↓', 'Fer sérique et saturation diminués', 'EPO et progéniteurs érythroïdes inhibés (INF-γ) : anémie inflammatoire', 'Biologie : sTfR normal, ratio sTfR/log ferritine < 1 (> 2 si carence associée)'] },
{ q: 'Quel est le rôle de l\'hepcidine ? Décrivez sa régulation et les conséquences d\'un excès ou d\'un défaut.', src: 'Examens 2014 et 2015',
  grid: ['Hormone peptidique hépatique, régulatrice de l\'absorption du fer', 'Se lie à la ferroportine, internalisation et dégradation', 'Diminue l\'absorption intestinale', 'Bloque la libération du fer par les macrophages', 'Induite par la surcharge en fer et l\'inflammation (IL-6, APP)', 'Freinée par la carence en fer, l\'hypoxie, l\'érythropoïèse', 'Excès : hypoferrémie, anémie inflammatoire', 'Défaut : hyperabsorption, surcharge (hémochromatose)', 'Cible thérapeutique : inhibiteurs de HIF-PH diminuent l\'hepcidine'] },
{ q: 'Comment distinguer une carence martiale, une anémie inflammatoire et une anémie inflammatoire avec carence martiale ? Présentez les marqueurs et l\'algorithme.', src: 'Diapositives 43-46',
  grid: ['Fer sérique bas dans les trois', 'Transferrine ↑ dans la carence, ↓ dans l\'inflammation', 'Ferritine ↓ dans la carence (< 30), normale ou ↑ dans l\'inflammation (> 100)', 'Récepteur soluble ↑ dans la carence, normal dans l\'inflammation pure', 'Ratio sTfR/log ferritine < 1 : inflammation pure', 'Ratio > 2 : carence martiale (associée ou non)', 'Cytokines augmentées dans l\'inflammation', 'Algorithme selon la ferritine puis le ratio'] },
{ q: 'Hémochromatose : mécanisme, organes atteints, diagnostic biologique et traitements.', src: 'Diapositives 53-59',
  grid: ['Type 1 génétique, mutation du gène HFE, la plus fréquente', 'Hyperabsorption intestinale du fer', 'Accumulation dans le foie, le cœur, la peau', 'Toxicité par radicaux libres (lésions, inflammation)', 'Fer sérique élevé', 'Saturation de la transferrine très élevée', 'Ferritine élevée', 'Biopsie hépatique, recherche de la mutation HFE', 'Traitement : phlébotomies, chélateur (déferoxamine)'] }
],
short: [
{ q: 'Rôle de l\'hepcidine ?', a: 'Régulatrice de l\'absorption du fer : elle dégrade la ferroportine, diminue l\'absorption intestinale et piège le fer dans les macrophages.' },
{ q: 'Quel transporteur fait entrer le fer dans l\'entérocyte ? Lequel le fait sortir ?', a: 'DMT1 (transporteur des métaux divalents) à l\'entrée, ferroportine à la sortie.' },
{ q: 'Quelles sont les deux sous-unités de la ferritine et leur rôle ?', a: 'H : activité ferroxydase ; L : nucléation et minéralisation du fer.' },
{ q: 'Comment la synthèse de ferritine est-elle régulée par le fer ?', a: 'Par les IRP qui se fixent aux IRE de l\'ARNm quand le fer est bas (traduction bloquée) ; fer haut : IRP1 devient aconitase, IRP2 est dégradée.' },
{ q: 'Évolution de la ferritine et de la transferrine dans l\'inflammation ?', a: 'Ferritine &uarr; (APP positive), transferrine &darr; (APP négative).' },
{ q: 'Pourquoi l\'organisme diminue-t-il le fer sérique pendant une infection ?', a: 'Pour priver les bactéries du fer nécessaire à leur croissance.' },
{ q: 'Quel marqueur du bilan martial n\'est pas modifié par l\'inflammation ?', a: 'Le récepteur soluble de la transferrine (sTfR).' },
{ q: 'Signification d\'un ratio sTfR / log ferritine &gt; 2 ?', a: 'Carence martiale (associée à une inflammation si la ferritine n\'est pas effondrée).' },
{ q: 'Profil de l\'anémie ferriprive ?', a: 'Fer &darr;, transferrine &uarr;, saturation &darr;, ferritine &darr;, sTfR &uarr;.' },
{ q: 'Quelle pathologie évoquer devant une anémie microcytaire ?', a: 'Une carence martiale (saignement) ; aussi anémie inflammatoire chronique, thalassémie.' },
{ q: 'Bilan d\'une hémochromatose ?', a: 'Fer &uarr;, saturation de la transferrine très &uarr;, ferritine &uarr; ; mutation HFE ; biopsie hépatique.' },
{ q: 'Traitements de l\'hémochromatose ?', a: 'Phlébotomies et chélateur du fer (déferoxamine).' },
{ q: 'Où est produite l\'EPO et ce qui la stimule ?', a: '90 % dans le cortex rénal ; stimulée par l\'hypoxie et l\'anémie.' },
{ q: 'Pourquoi l\'administration de fer est-elle risquée en cas d\'infection ?', a: 'Le fer altère la phagocytose, la bactéricidie et le burst oxydatif des neutrophiles.' },
{ q: 'Comment la cellule libère-t-elle le fer de la transferrine ?', a: 'Endocytose du complexe transferrine-récepteur puis acidification de l\'endosome (3 à 16 min).' },
{ q: 'Effets des inhibiteurs de la dégradation de HIF sur l\'érythropoïèse ?', a: 'EPO &uarr;, absorption et transport du fer &uarr;, hepcidine &darr; : production de GR &uarr;.' },
{ q: 'Quelle cytokine inhibe la transcription de l\'EPO et ses récepteurs ?', a: 'L\'interféron-&gamma;.' },
{ q: 'Seuil d\'anémie chez l\'homme adulte selon l\'OMS ?', a: 'Hb &lt; 13 g/dL (&lt; 12 chez la femme).' }
]
});
