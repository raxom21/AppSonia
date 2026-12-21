/* Compléments (audit de couverture) : chapitres « cocci » et « bgp ».
   Ce fichier n'altère aucun fichier data existant : il ajoute un bloc de synthèse et une série de QCM. */
(function () {
  var ch = MB.get('cocci');
  if (ch) {
    ch.synth += `
<h2>Compléments du cours</h2>
<h3>Autres cocci à Gram positif catalase négative</h3>
<p>À côté des streptocoques et des entérocoques, le cours cite un dernier groupe de cocci à Gram positif <b>catalase négative</b>, d'<b>identification plus difficile</b>. Il faut savoir les citer et retenir la particularité de chaque sous-groupe.</p>
<div class="tbl-wrap"><table class="tbl">
<tr><th>Sous-groupe</th><th>Genres</th><th>Particularité retenue par le cours</th></tr>
<tr><td>Streptocoques « déficients »</td><td><i>Abiotrophia</i>, <i>Granulicatella</i></td><td>Croissance dépendante de la <b>vitamine B6</b> : ils ne poussent pas sur les milieux usuels sans supplémentation</td></tr>
<tr><td>Cocci naturellement résistants</td><td><i>Leuconostoc</i>, <i>Pediococcus</i></td><td><b>Résistance à la vancomycine</b></td></tr>
<tr><td>Autres genres</td><td><i>Lactococcus</i>, <i>Aerococcus</i></td><td>Cités comme genres d'identification difficile</td></tr>
</table></div>
<div class="callout mnemo"><b>Repère</b>Tous ces genres restent <b>catalase négative</b> : ils se placent donc du côté « streptocoques » de la clé, jamais du côté des staphylocoques. Deux détails suffisent à les séparer : la <b>vitamine B6</b> (<i>Abiotrophia</i>, <i>Granulicatella</i>) et la <b>résistance à la vancomycine</b> (<i>Leuconostoc</i>, <i>Pediococcus</i>).</div>
<div class="callout trap"><b>Attention</b>La résistance à la vancomycine n'appartient pas qu'aux entérocoques VRE : <i>Leuconostoc</i> et <i>Pediococcus</i> y sont <b>naturellement</b> résistants. Devant un coque à Gram positif catalase négative résistant à la vancomycine, ces deux genres font partie des hypothèses.</div>
`;
    ch.series.push([
      { k: 'fausse', q: 'Au sujet des autres cocci à Gram positif catalase négative :', src: 'Cours 1, diapositive 49',
        o: ['<i>Abiotrophia</i> et <i>Granulicatella</i> sont des streptocoques dits « déficients », dont la croissance dépend de la vitamine B6.',
            '<i>Leuconostoc</i> et <i>Pediococcus</i> sont naturellement résistants à la vancomycine.',
            '<i>Lactococcus</i> et <i>Aerococcus</i> font partie des genres cités par le cours.',
            'Ces genres sont d\'identification plus difficile que les streptocoques usuels.',
            'Leur catalase positive permet de les rattacher au groupe des staphylocoques.'],
        a: 4, exp: '<b>Faux</b> : il s\'agit précisément de cocci à Gram positif <b>catalase négative</b>. Ils se situent donc du même côté de la clé que les streptocoques et les entérocoques. Les quatre autres propositions reprennent la diapositive 49 : déficience en vitamine B6 pour <i>Abiotrophia</i> et <i>Granulicatella</i>, résistance naturelle à la vancomycine pour <i>Leuconostoc</i> et <i>Pediococcus</i>, <i>Lactococcus</i> et <i>Aerococcus</i> dans les « autres », identification plus difficile pour l\'ensemble du groupe.' },
      { k: 'une', q: 'Une hémoculture pousse en coques à Gram positif disposés en chaînettes, catalase négative. La souche ne cultive pas sur les milieux usuels et n\'est obtenue qu\'après supplémentation du milieu en vitamine B6. Quel genre évoquer en premier lieu ?', src: 'Cours 1, diapositive 49',
        o: ['<i>Abiotrophia</i>', '<i>Pediococcus</i>', '<i>Aerococcus</i>', '<i>Lactococcus</i>', '<i>Enterococcus faecalis</i>'],
        a: 0, exp: 'La dépendance à la <b>vitamine B6</b> définit les streptocoques « déficients » : <i>Abiotrophia</i> et <i>Granulicatella</i>. C\'est ce caractère qui explique leur culture difficile et les hémocultures longtemps négatives. <i>Leuconostoc</i> et <i>Pediococcus</i> se signalent par leur résistance à la vancomycine, <i>Lactococcus</i> et <i>Aerococcus</i> sont cités sans ce caractère, et <i>E. faecalis</i> pousse sans difficulté sur milieu usuel (bile-esculine positive, NaCl 6,5 %).' },
      { k: 'fausse', q: 'Un coque à Gram positif catalase négative est isolé d\'une hémoculture et se révèle résistant à la vancomycine. À ce sujet :', src: 'Cours 1, diapositives 46 à 49',
        o: ['<i>Leuconostoc</i> et <i>Pediococcus</i> figurent parmi les hypothèses, car ils sont naturellement résistants à la vancomycine.',
            '<i>Enterococcus faecium</i> doit être évoqué : des souches VRE sont décrites.',
            'La catalase négative exclut d\'emblée <i>Staphylococcus aureus</i>.',
            'Un entérocoque serait confirmé par la croissance en présence de bile et de NaCl 6,5 % et l\'hydrolyse de l\'esculine.',
            'La résistance à la vancomycine permet à elle seule de conclure à un <i>Enterococcus faecium</i> VRE.'],
        a: 4, exp: '<b>Faux</b> : la résistance à la vancomycine n\'est pas spécifique des VRE. <i>Leuconostoc</i> et <i>Pediococcus</i>, cocci à Gram positif catalase négative, y sont <b>naturellement</b> résistants (diapositive 49). Les autres propositions sont exactes : les VRE concernent surtout <i>E. faecium</i>, la catalase négative écarte les staphylocoques, et le trio bile, NaCl 6,5 % et esculine identifie l\'entérocoque.' },
      { k: 'vraie', q: 'Concernant la place des autres cocci à Gram positif dans la démarche d\'identification :', src: 'Cours 1, diapositives 4 à 49',
        o: ['<i>Micrococcus</i>, <i>Kocuria</i> et <i>Kytococcus</i> sont catalase négative et se disposent en chaînettes.',
            '<i>Abiotrophia</i>, <i>Granulicatella</i>, <i>Leuconostoc</i> et <i>Pediococcus</i> sont réputés d\'identification plus difficile.',
            'La catalase est le test qui sépare les streptocoques des entérocoques au sein des cocci à Gram positif.',
            'La sensibilité à l\'optochine distingue <i>Leuconostoc</i> de <i>Pediococcus</i>, tous deux résistants à la vancomycine.',
            'Les streptocoques « déficients » doivent leur nom à une déficience en facteur V (NAD).'],
        a: 1, exp: '<b>Vrai</b> : la diapositive 49 regroupe ces genres sous l\'intitulé « d\'identification plus difficile ». Les autres propositions sont fausses : <i>Micrococcus</i>, <i>Kocuria</i> et <i>Kytococcus</i> sont catalase <b>positive</b> et se disposent en <b>tétrades</b> ; la catalase sépare les staphylocoques des streptocoques, pas les streptocoques des entérocoques (bile-esculine et NaCl 6,5 %) ; l\'optochine distingue le pneumocoque des streptocoques « viridans » ; les streptocoques déficients dépendent de la <b>vitamine B6</b>, le facteur V concerne <i>Haemophilus</i>.' },
      { k: 'fausse', q: 'Parmi les affirmations suivantes sur les cocci à Gram positif catalase négative :', src: 'Cours 1, diapositives 40 à 49',
        o: ['Les entérocoques résistent 30 minutes à 60 °C et croissent entre 10 et 40 °C.',
            'Les entérocoques sont naturellement résistants à toutes les céphalosporines.',
            '<i>Abiotrophia</i> et <i>Granulicatella</i> sont des streptocoques « déficients ».',
            '<i>Aerococcus</i> et <i>Lactococcus</i> sont cités parmi les autres genres catalase négative.',
            '<i>Pediococcus</i> appartient aux streptocoques « déficients » dépendants de la vitamine B6.'],
        a: 4, exp: '<b>Faux</b> : <i>Pediococcus</i> n\'est pas un streptocoque « déficient ». Il est cité, avec <i>Leuconostoc</i>, pour sa <b>résistance à la vancomycine</b> ; ce sont <i>Abiotrophia</i> et <i>Granulicatella</i> qui dépendent de la <b>vitamine B6</b>. Les quatre autres propositions sont celles des diapositives 47 à 49.' }
    ]);
  }

  var bg = MB.get('bgp');
  if (bg) {
    bg.synth += `
<h2>Compléments du cours</h2>
<h3>Diphtérie : repères historiques</h3>
<div class="tl">
<div class="ev"><span class="when">Antiquité</span> Maladie connue de longue date ; le nom vient du grec <i>diphthera</i>, « membrane »</div>
<div class="ev"><span class="when">1821</span> Description par <b>Bretonneau</b></div>
<div class="ev"><span class="when">XIX<sup>e</sup> siècle</span> <b>1 personne sur 20</b> atteinte ; <b>40 % des cas avant 5 ans</b>, <b>70 % avant 15 ans</b></div>
<div class="ev"><span class="when">1824</span> Isolement de la bactérie ; <b>Émile Roux</b> met au point la <b>sérothérapie</b> (anticorps produits chez le cheval)</div>
<div class="ev"><span class="when">1923</span> Vaccin de <b>Gaston Ramon</b> (<b>anatoxine</b> diphtérique), généralisé en France en <b>1938</b></div>
<div class="ev red"><span class="when">1943</span> <b>Pic</b> épidémique : <b>16 000 décès</b></div>
<div class="ev"><span class="when">1990</span> Recrudescence en <b>ex-URSS</b></div>
<div class="ev"><span class="when">2011-2015</span> Asie du Sud-Est, Madagascar, Nigéria, Russie, Ukraine, zones de conflit</div>
<div class="ev"><span class="when">2017</span> <b>Venezuela</b> et <b>Bangladesh</b></div>
</div>
<h3>Situation belge</h3>
<ul>
<li><b>Vaccination généralisée en 1959</b>. Elle <b>prévient l'infection mais pas le portage</b>, et elle est <b>recommandée, non obligatoire</b> (environ <b>99 % des bébés</b> sont vaccinés).</li>
<li><b>1976</b> : 5 cas. <b>2000 à 2009</b> : aucun cas. <b>Depuis</b> : une dizaine de cas, surtout des <b>formes cutanées</b> dues à <i>C. ulcerans</i>, chez des patients <b>autochtones</b>, avec une prédominance <b>féminine</b>.</li>
<li><b>Maladie à déclaration obligatoire</b> : tout <i>Corynebacterium</i> <b>toxinogène</b>.</li>
</ul>
<h3>Recrudescence européenne récente</h3>
<ul>
<li><b>92 cas depuis septembre 2022</b> dans <b>7 pays</b>, contre environ <b>50 cas par an</b> entre 2016 et 2020 en Europe.</li>
<li><b>66 % de formes cutanées</b>, à souche <b>toxinogène</b>.</li>
<li>Diagnostiqués <b>à l'accueil dans les centres de réfugiés</b>, plus un membre du personnel.</li>
<li>Causes probables : augmentation du nombre de migrants venant de pays d'endémie, augmentation de la circulation dans les pays d'origine, augmentation du risque de transmission dans les structures d'accueil.</li>
</ul>
<h3>Prise en charge</h3>
<div class="grid2">
<div class="box"><h4>Diagnostic et traitement</h4><ul>
<li><b>Prélèvement de gorge et de plaie</b>, envoyés au <b>centre national de référence</b> (UZ)</li>
<li><b>Antitoxine</b> à discuter</li>
<li>Antibiothérapie : <b>84 % de résistance à la pénicilline</b>, <b>6 % de résistance à l'érythromycine</b>, <b>rifampicine</b> efficace</li></ul></div>
<div class="box"><h4>Mesures collectives</h4><ul>
<li><b>Isolement respiratoire et/ou contact</b></li>
<li><b>Déclaration</b> obligatoire</li>
<li><b>Vaccination</b></li>
<li><b>Recherche de la source</b></li></ul></div>
</div>
<div class="callout key"><b>Sujets à risque</b>Personnes <b>non vaccinées ou mal protégées</b>, situation de <b>précarité</b> ou terrain débilité, <b>voyageurs</b> en pays d'endémie, <b>vétérinaires</b>, <b>personnel de santé</b>, patients <b>immunodéprimés</b>.</div>
`;
    bg.series.push([
      { k: 'fausse', q: 'Au sujet de l\'historique de la diphtérie :', src: 'Cours 1, diapositives 65 et 66',
        o: ['La maladie a été décrite par Bretonneau en 1821.',
            'Au XIX<sup>e</sup> siècle, environ 1 personne sur 20 était atteinte, 40 % des cas avant 5 ans et 70 % avant 15 ans.',
            'Émile Roux a développé la sérothérapie à partir d\'anticorps produits chez le cheval.',
            'Gaston Ramon a mis au point en 1923 un vaccin constitué d\'une anatoxine diphtérique.',
            'La recrudescence de 1990 a été observée en Amérique du Sud, avant celle de l\'ex-URSS en 2017.'],
        a: 4, exp: '<b>Faux</b> : la recrudescence de <b>1990</b> concerne l\'<b>ex-URSS</b>. Les épisodes sud-américains sont plus tardifs : <b>Venezuela</b> et <b>Bangladesh en 2017</b>. Entre les deux, 2011 à 2015 : Asie du Sud-Est, Madagascar, Nigéria, Russie, Ukraine et zones de conflit. Les quatre autres propositions reprennent les diapositives 65 et 66.' },
      { k: 'fausse', q: 'Concernant la situation de la diphtérie en Belgique :', src: 'Cours 1, diapositive 67',
        o: ['La vaccination antidiphtérique a été généralisée en Belgique en 1959.',
            'La vaccination prévient l\'infection mais pas le portage de la bactérie.',
            'Aucun cas de diphtérie n\'a été enregistré en Belgique entre 2000 et 2009.',
            'Les cas observés depuis sont surtout des formes cutanées dues à <i>C. ulcerans</i>, chez des patients autochtones.',
            'La vaccination antidiphtérique est obligatoire en Belgique, d\'où 99 % de nourrissons vaccinés.'],
        a: 4, exp: '<b>Faux</b> : la vaccination antidiphtérique est <b>recommandée, pas obligatoire</b> en Belgique, même si environ <b>99 % des bébés</b> sont effectivement vaccinés (diapositives 67 et 68). Seule la vaccination contre la <b>poliomyélite</b> est obligatoire. Les autres propositions sont exactes : généralisation en 1959, protection contre l\'infection mais pas contre le portage, aucun cas de 2000 à 2009, puis une dizaine de cas surtout cutanés à <i>C. ulcerans</i> chez des autochtones.' },
      { k: 'fausse', q: 'À propos de la prise en charge d\'une infection à <i>C. diphtheriae</i> complexe :', src: 'Cours 1, diapositive 69',
        o: ['Les prélèvements de gorge et de plaie sont adressés au centre national de référence.',
            'Une antitoxine peut être administrée, après discussion au cas par cas.',
            'Environ 84 % des souches sont résistantes à la pénicilline.',
            'La rifampicine conserve son activité sur les souches isolées.',
            'Environ 84 % des souches résistent à l\'érythromycine, qui devient inutilisable.'],
        a: 4, exp: '<b>Faux</b> : c\'est la <b>pénicilline</b> qui atteint <b>84 % de résistance</b>. Pour l\'<b>érythromycine</b>, le taux est de <b>6 %</b> seulement. La <b>rifampicine</b> reste efficace. Les autres éléments de la prise en charge figurent sur la diapositive 69 : prélèvements de gorge et de plaie vers le centre de référence, antitoxine, isolement respiratoire et/ou contact, déclaration, vaccination et recherche de la source.' },
      { k: 'vraie', q: 'Concernant la recrudescence récente de la diphtérie en Europe :', src: 'Cours 1, diapositive 72',
        o: ['Il s\'agit de 92 cas depuis septembre 2022, répartis dans 7 pays.',
            'Les cas sont majoritairement des formes respiratoires avec fausses membranes.',
            'Les souches isolées sont en majorité non toxinogènes, ce qui limite la gravité.',
            'Entre 2016 et 2020, l\'Europe déclarait environ 500 cas par an.',
            'Les cas ont été diagnostiqués exclusivement chez des voyageurs de retour de zones d\'endémie.'],
        a: 0, exp: '<b>Vrai</b> : <b>92 cas depuis septembre 2022</b> dans <b>7 pays</b>, contre environ <b>50 cas par an</b> entre 2016 et 2020. Les autres propositions sont fausses : <b>66 % de formes cutanées</b> et non respiratoires, souches <b>toxinogènes</b>, et diagnostics posés <b>à l\'accueil dans les centres de réfugiés</b> (plus un membre du personnel), et non chez des voyageurs. Les causes avancées sont l\'augmentation du nombre de migrants venant de pays d\'endémie, de la circulation dans les pays d\'origine et du risque de transmission dans les structures d\'accueil.' },
      { k: 'fausse', q: 'Parmi les sujets considérés comme à risque d\'infection à <i>C. diphtheriae</i> complexe par le cours :', src: 'Cours 1, diapositive 70',
        o: ['Les personnes non vaccinées ou mal protégées par leur vaccination.',
            'Les personnes en situation de précarité ou au terrain débilité.',
            'Les voyageurs en pays d\'endémie et les vétérinaires.',
            'Le personnel de santé et les patients immunodéprimés.',
            'Les nourrissons de moins de 6 mois, pas encore vaccinés.'],
        a: 4, exp: '<b>Faux</b> : la liste de la diapositive 70 ne mentionne pas les nourrissons de moins de 6 mois. Elle retient les personnes <b>non vaccinées ou mal protégées</b>, la <b>précarité</b> et le terrain débilité, les <b>voyageurs</b> en pays d\'endémie, les <b>vétérinaires</b> (réservoir animal de <i>C. ulcerans</i>), le <b>personnel de santé</b> et les patients <b>immunodéprimés</b>.' }
    ]);
  }
})();
