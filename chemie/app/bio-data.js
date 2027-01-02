// Biologie-Inhalte (eigene Formulierungen). Gerüst nach Themenkatalog, gefüllt Tag für Tag mit Toms Textbook-Stand.
window.BCHAPTERS = [
  { id: 'b-zelle', sym: 'Zy', nr: 1, name: 'Zelle: Pro- & Eukaryoten', short: 'Organellen, Membran, Zellwand, Ribosomen', color: 'var(--c1)' },
  { id: 'b-teilung', sym: 'Mi', nr: 2, name: 'Zellteilung, Mitose, Meiose', short: 'Zellzyklus, n und C, Keimzellen', color: 'var(--c4)' },
  { id: 'b-viren', sym: 'Vi', nr: 3, name: 'Viren', short: 'Aufbau, Retroviren, Phagen, Krankheiten', color: 'var(--c3)' },
  { id: 'b-stoff', sym: 'En', nr: 4, name: 'Prinzipien des Stoffwechsels', short: 'Enzyme, Hemmung, Regulation, ATP', color: 'var(--c2)' },
  { id: 'b-atmung', sym: 'At', nr: 5, name: 'Zellatmung', short: 'NAD⁺, Glykolyse, Citratzyklus, Atmungskette', color: 'var(--c1)', soon: 1 },
  { id: 'b-sinne', sym: 'Ne', nr: 6, name: 'Sinne & Signale', short: 'Nerven, Aktionspotenzial, Hormone, Auge, Ohr', color: 'var(--c4)', soon: 1 },
  { id: 'b-genetik', sym: 'Ge', nr: 7, name: 'Klassische Genetik', short: 'Mendel, Erbgänge, Stammbäume, Blutgruppen', color: 'var(--c3)', soon: 1 },
  { id: 'b-molgen', sym: 'DN', nr: 8, name: 'Molekulargenetik', short: 'DNA, Replikation, Proteinbiosynthese, Mutationen', color: 'var(--c2)', soon: 1 },
  { id: 'b-gentech', sym: 'Gt', nr: 9, name: 'Gentechnik', short: 'PCR, cDNA, Klonierung', color: 'var(--c1)', soon: 1 },
  { id: 'b-evo', sym: 'Ev', nr: 10, name: 'Evolution', short: 'Darwin, Endosymbiontentheorie', color: 'var(--c4)', soon: 1 },
  { id: 'b-mix', sym: 'Mx', nr: 11, name: 'Gemischtes Training', short: 'Alle gelernten Bio-Themen durcheinander', color: 'var(--c5)' }
];

const bSoon = items => [['Kommt, sobald du es lernst', `<p>Dieses Kapitel fülle ich, wenn du mir deinen Textbook-Stand dazu schickst. Laut Themenkatalog gehört dazu:</p><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`]];

Object.assign(window.THEORY, {
  'b-zelle': [
    ['Prokaryoten vs. Eukaryoten', `<table class="tbl"><tr><th></th><th>Prokaryoten</th><th>Eukaryoten</th></tr>
      <tr><td>Wer?</td><td>nur Bakterien und Archaeen</td><td>Menschen, Tiere, Pflanzen, Pilze (auch Hefe!)</td></tr>
      <tr><td>Zellkern</td><td>nein: ringförmige DNA frei im Plasma (Kernäquivalent, Nukleoid)</td><td>ja, mit Doppelmembran und Kernporen</td></tr>
      <tr><td>Ribosomen</td><td>70S, nur frei</td><td>80S (60S + 40S), frei oder am rauen ER</td></tr>
      <tr><td>Organellen mit Membran</td><td>keine</td><td>ER, Golgi, Mitochondrien, Lysosomen, Peroxisomen, Vakuolen …</td></tr>
      <tr><td>Zytoskelett, Zentrosom</td><td>kein echtes</td><td>ja</td></tr>
      <tr><td>Vermehrung</td><td>Zweiteilung (asexuell)</td><td>Mitose, bei Keimzellen Meiose</td></tr></table>
      <p><b>Altfrage:</b> Welcher Organismus steht dem Menschen evolutiv am nächsten: Bakterien, Archaeen oder Hefe? → <b>Hefe</b>, denn sie ist ein Pilz und damit Eukaryot.</p>`],
    ['Besonderheiten der Bakterien', `<ul><li><b>Plasmide:</b> kleine Extra-DNA-Ringe, optional, replizieren sich selbst, tragen z. B. Antibiotika-Resistenzen. In der Gentechnik wichtig.</li>
      <li><b>Konjugation:</b> Plasmid-Weitergabe zwischen Bakterien über einen Pilus. Das ist genetische Rekombination, ein <i>parasexueller</i> Vorgang.</li>
      <li><b>Zellwand aus Murein</b> (Zucker + Aminosäuren). Danach teilt man Bakterien per <b>Gramfärbung</b> ein: grampositiv = dicke Mureinschicht, bleibt violett; gramnegativ = dünne Schicht, wird entfärbt und rot gegengefärbt. Abgefragt wurde nur, <i>dass</i> man sie so unterscheidet.</li>
      <li>Optional eine <b>Schleimkapsel</b> (Schutz, Anheften), <b>Flagellen</b> (Geißeln, Fortbewegung), <b>Pili</b> (Anheften, Konjugation).</li>
      <li><b>Altfrage:</b> Prokaryoten vermehren sich durch <b>Zweiteilung</b>.</li></ul>`],
    ['Zellmembran', `<p>Jede Zelle hat eine Membran aus einer <b>Phospholipid-Doppelschicht</b>. Phospholipide sind <b>amphiphil</b>: hydrophiler Phosphat-Kopf (negativ geladen), zwei lipophile Fettsäure-Schwänze, meist auf Glycerin-Gerüst (Phosphoglyceride).</p>
      <p>Die Köpfe zeigen nach außen und zum Zytoplasma (beides wässrig), die Schwänze nach innen. Andere Formen: <b>Liposom</b> (Doppelschicht-Bläschen mit Wasser innen, Vesikel) und <b>Mizelle</b> (Einzelschicht, Schwänze innen; so wirkt auch Seife auf Fett).</p>
      <p>Die Membran ist <b>flüssig</b> (nur Van-der-Waals-Kräfte), Proteine „schwimmen“ darin. Kohlenhydrat-Ketten dienen der Erkennung. <b>Cholesterin</b> macht die Membran stabil und verformbar, kommt bei Tieren vor, aber <b>nicht bei Pflanzen und Pilzen</b>.</p>
      <p><b>Semipermeabel:</b> Wasser geht durch, gelöste Teilchen meist nicht → Osmose. Hyperton außen → Zelle schrumpft; hypoton außen → Zelle schwillt an, kann platzen; isoton = gleicher osmotischer Druck wie Blut.</p>
      <p><b>Frei durch die Membran:</b> lipophile Stoffe (Fettsäuren, Steroide), kleine Gase (O₂, CO₂, N₂), Ethanol. <b>Nicht frei:</b> Ionen, Glucose, ATP, Proteine wie Albumin. Die brauchen Kanäle oder Transporter.</p>
      <p><b>Altfrage:</b> Was diffundiert am leichtesten durch eine proteinfreie Lipid-Doppelschicht: ATP, Glucose, Na⁺, Albumin, Palmitinsäure? → <b>Palmitinsäure</b> (Fettsäure, lipophil).</p>`],
    ['Zellwand', `<p>Gibt es bei <b>Bakterien (Murein), Pflanzen (Cellulose) und Pilzen (Chitin)</b>, aber <b>nicht bei Menschen und Tieren</b> (Altfrage). Cellulose und Chitin sind Polysaccharide.</p>`],
    ['Organellen der Eukaryoten', `<table class="tbl"><tr><th>Struktur</th><th>Merkmal / Aufgabe</th></tr>
      <tr><td>Ribosomen</td><td>Keine Organellen (keine Membran), sondern RNA + Protein („Ribozym“). Translation. Bestehen aus <b>zwei Untereinheiten</b>. S-Werte addieren sich nicht: 80S = 60S + 40S, 70S = 50S + 30S.</td></tr>
      <tr><td>Raues ER</td><td>Mit Ribosomen besetzt: Proteine für Export und Membran, posttranslationale Modifikation (z. B. N-Glykosylierung).</td></tr>
      <tr><td>Glattes ER</td><td>Ohne Ribosomen: Steroidhormone, Phospholipide, Entgiftung, Speicher (z. B. Ca²⁺). <b>Größte Membranoberfläche aller Organellen</b> (Altfrage).</td></tr>
      <tr><td>Golgi-Apparat</td><td>„Postamt“: sortiert, verändert und schleust Exportproteine aus; bildet z. T. Lysosomen.</td></tr>
      <tr><td>Mitochondrien</td><td>Doppelmembran, Citratzyklus und Atmungskette. Eigene ringförmige DNA, 70S-Ribosomen, Zweiteilung → früher Bakterien (Endosymbiontentheorie). Fehlen in Erythrozyten.</td></tr>
      <tr><td>Zellkern</td><td>Doppelmembran mit Poren, schützt die DNA. Nukleolus bildet Ribosomen. Erythrozyten stoßen den Kern aus.</td></tr>
      <tr><td>Lysosomen</td><td>„Recyclinghof“: saurer pH, Enzyme spalten Makromoleküle durch <b>Hydrolyse</b>. Abbau endozytierter Makromoleküle (Altfrage).</td></tr>
      <tr><td>Peroxisomen</td><td>Abbau von Alkoholen, langen Fettsäuren, Radikalen; Katalase spaltet H₂O₂ in Wasser und O₂.</td></tr>
      <tr><td>Vakuolen</td><td>Bei Pflanzen groß (Zellsaft, Wasserhaushalt), bei Tieren klein, ähnlich wie Lysosomen.</td></tr>
      <tr><td>Zytoskelett, Zentrosom</td><td>Mikrotubuli, Mikrofilamente, Intermediärfilamente; Zentrosom organisiert die Zellteilung.</td></tr>
      <tr><td>Plastiden</td><td>Nur Pflanzen, z. B. Chloroplasten (Photosynthese), ebenfalls aus Endosymbiose.</td></tr></table>
      <p><b>Altfrage zur Größe:</b> Welcher Bestandteil ist am kleinsten: Kern, Mitochondrium, ER, Golgi oder Ribosom? → <b>Ribosom</b>. Mitochondrien enthalten selbst Ribosomen, und am rauen ER sitzen sie als kleine Punkte.</p>`],
    ['Autotroph und heterotroph', `<p><b>Autotroph:</b> stellt sich Energie und Baustoffe selbst her, z. B. Pflanzen mit Photosynthese. <b>Heterotroph:</b> ist auf Stoffe anderer Lebewesen angewiesen: Tiere, fast alle Bakterien und Archaeen, und auch <b>Pilze</b> (Altfrage!).</p>`]
  ],
  'b-teilung': [
    ['Begriffe', `<ul><li><b>Zytokinese</b> = eigentliche Zellteilung (Pro- und Eukaryoten).</li><li><b>Mitose</b> = nur die <b>Kernteilung</b>, nur bei Eukaryoten, kommt vor der Zytokinese.</li>
      <li>Mensch: <b>46 Chromosomen = 23 Paare</b>, je eines von Mutter und Vater → jedes Gen doppelt = <b>diploid (2n)</b>. Homologe Chromosomen tragen dieselben Gene, die Ausprägung kann verschieden sein.</li>
      <li>Euchromatin = locker (Arbeitsform), Heterochromatin = kondensiert (vor der Teilung).</li>
      <li>Ein-Chromatid-Chromosom → nach der Verdopplung <b>Zwei-Chromatid-Chromosom</b>, die beiden identischen Chromatiden hängen am <b>Zentromer</b>.</li></ul>`],
    ['n und C richtig zählen', `<p><b>n</b> = wie viele Varianten jedes Chromosoms (Ploidie), <b>C</b> = Chromatiden pro Chromosomen-Typ.</p>
      <table class="tbl"><tr><th>Zeitpunkt</th><th>Mensch</th></tr><tr><td>G1-Phase</td><td>2n 2C</td></tr><tr><td>nach S-Phase, G2, Metaphase der Mitose</td><td>2n 4C</td></tr><tr><td>Tochterzelle nach Mitose</td><td>2n 2C</td></tr><tr><td>nach Meiose I</td><td>1n 2C</td></tr><tr><td>nach Meiose II (Keimzelle)</td><td>1n 1C</td></tr></table>
      <p>Bei der Mitose bleibt der Ploidiegrad gleich, jede Tochterzelle bekommt alle 46 Chromosomen.</p>`],
    ['Phasen der Mitose', `<p><b>Pro – Meta – Ana – Telophase</b> (Merkwort z. B. „ProMeAnTe“).</p><ul>
      <li><b>Prophase:</b> Chromosomen kondensieren, Zentrosomen wandern zu den Polen, Spindelapparat (Mikrotubuli) entsteht. Dann (Prometaphase) löst sich die Kernhülle auf.</li>
      <li><b>Metaphase:</b> alle Chromosomen stehen in der <b>Äquatorialebene</b>. Hier sind sie am besten sichtbar → Karyogramm.</li>
      <li><b>Anaphase:</b> Chromatiden werden getrennt und zu den Polen gezogen.</li>
      <li><b>Telophase:</b> Spindel weg, neue Kernhülle, Chromosomen lockern sich. Danach Zytokinese.</li></ul>
      <p>Trick: Werden Chromatiden schon auseinandergezogen, ist es nach der Metaphase, also Anaphase.</p>`],
    ['Zellzyklus', `<p>M-Phase (Mitose + Zytokinese) und <b>Interphase</b> = alles dazwischen: <b>G1</b> (wachsen, arbeiten) → <b>S</b> (DNA-Synthese, 2C → 4C) → <b>G2</b> (Mitose vorbereiten). Aus G1 kann eine Zelle in <b>G0</b> gehen und ruhen; viele Nervenzellen bleiben für immer in G0.</p>
      <p>In den G-Phasen gibt es <b>Kontrollpunkte</b> (Nährstoffe, DNA-Schäden). Schäden werden repariert oder die Zelle stirbt programmiert (Apoptose). Versagt das → Krebs.</p>
      <p><b>Altfrage:</b> Schäden, die bei der Replikation (S-Phase) entstanden sind, werden in der darauffolgenden <b>G2-Phase</b> repariert.</p>`],
    ['Meiose', `<p>Bildet <b>Keimzellen</b> (nur Eukaryoten mit sexueller Fortpflanzung) und <b>halbiert</b> den Chromosomensatz: 46 → 23. Merkhilfe: in M<b>ei</b>ose steckt „Ei“. Auch davor wird die DNA verdoppelt.</p><ul>
      <li><b>Meiose I = Reduktionsteilung:</b> homologe Chromosomen werden getrennt, zufällig verteilt: 2n 4C → 1n 2C. In der <b>Prophase I</b>: <b>Crossing-over</b> (Stückaustausch zwischen Homologen).</li>
      <li><b>Meiose II</b> wie eine Mitose: Chromatiden werden getrennt: 1n 2C → 1n 1C.</li>
      <li>Ergebnis: 4 genetisch verschiedene haploide Zellen.</li>
      <li>Prophase I im Detail: <b>L</b>eptotän (kondensieren), <b>Z</b>ygotän (Homologe paaren), <b>P</b>achytän (Crossing-over), <b>D</b>iplotän, <b>D</b>iakinese. Merkspruch nach den Anfangsbuchstaben L-Z-P-D-D bauen.</li></ul>`],
    ['Spermien, Eizellen, Rekombination', `<ul><li><b>Spermatogenese:</b> ab der Pubertät lebenslang, aus einer Zelle 4 Spermien. In Meiose I trennen sich X und Y → hier entscheidet sich das Geschlecht.</li>
      <li><b>Oogenese:</b> fast das ganze Zytoplasma geht an <b>eine</b> Eizelle, die anderen 3 werden <b>Polkörperchen</b>. Beginnt schon vor der Geburt und ruht in der <b>Prophase I</b> bis kurz vor dem Eisprung, also bis zu Jahrzehnte. Deshalb steigt mit dem Alter der Mutter das Risiko für Fehlverteilungen (z. B. Trisomie 21).</li>
      <li><b>Genetische Rekombination</b> = Neuordnung des Erbguts: zufällige Verteilung in Meiose I, Crossing-over, Verschmelzung von Ei und Spermium. Bei Bakterien über parasexuelle Vorgänge: <b>Konjugation</b> (wichtig), Transduktion, Transformation.</li>
      <li>Kombinationen ohne Crossing-over: 2ⁿ (n = Chromosomenpaare), beim Menschen 2²³ ≈ 8 Millionen pro Keimzelle.</li></ul>`]
  ],
  'b-viren': [
    ['Was Viren sind', `<p>Infektiöse Partikel, <b>keine Lebewesen</b> (Altfrage): kein eigener Stoffwechsel, keine Organellen, keine eigene Vermehrung. Außerhalb einer Zelle heißen sie <b>Virionen</b>.</p>
      <p>Vermehrung: Erbgut (DNA <i>oder</i> RNA) in die Wirtszelle bringen, die Zelle baut Virusproteine und kopiert das Virus-Erbgut, neue Viren werden zusammengesetzt und freigesetzt, oft unter Zerstörung der Zelle (<b>lytischer Zyklus</b>).</p>
      <p>Ablauf: <b>Adsorption</b> (anheften) → <b>Uncoating</b> (Hülle ablegen) → Produktion → Freisetzung.</p>`],
    ['Aufbau', `<p>Immer <b>Kapsid</b> aus Proteinen um das Erbgut. <b>Behüllte</b> Viren haben zusätzlich eine Lipidhülle aus der Wirtsmembran. Gegenintuitiv: behüllte Viren sind <b>leichter</b> zu zerstören (Seife und Desinfektionsmittel lösen die Hülle). Unbehüllte muss man vor allem abwaschen.</p>
      <p>Einteilung nach Erbgut: DNA- oder RNA-Virus, jeweils einzel- oder doppelsträngig (alle Kombinationen kommen vor).</p>
      <p><b>Bakteriophagen</b> befallen Bakterien: Kopf mit Erbgut, Schwanz, Spikes; sie injizieren ihr Erbgut.</p>`],
    ['RNA-Viren und Retroviren', `<ul><li><b>Retroviren</b> schreiben ihre RNA mit der <b>Reverse Transkriptase</b> in DNA um (RNA → DNA, „rückwärts“), die DNA wird ins Wirtsgenom eingebaut.</li>
      <li>Wichtigstes Beispiel: <b>HIV</b> (Altfrage), ein <b>einzelsträngiges RNA-Virus</b>. Viele HIV-Medikamente hemmen die Reverse Transkriptase.</li>
      <li>Andere RNA-Viren lassen ihre RNA direkt im Zytoplasma von den Ribosomen ablesen und vermehren sie mit eigenen Enzymen, ohne Reverse Transkriptase: z. B. <b>Coronaviren</b> (Altfrage).</li></ul>`],
    ['Viruserkrankungen', `<p>Abgefragt wurde, welche Krankheiten von Viren kommen: <b>Influenza</b> (Grippe, Typ A und B) und <b>Hepatitis A–E</b> (Leberentzündung, jede Form mit eigenem Virus). Weitere Viruserkrankungen: Masern, Herpes, Windpocken, Mumps, Röteln, HIV/AIDS, COVID-19, RSV, Erkältung.</p>
      <p>Die falschen Antworten waren bakterielle oder parasitäre Krankheiten (z. B. Tuberkulose, Cholera, Malaria). DNA/RNA musst du hier nicht wissen.</p>`]
  ],
  'b-stoff': [
    ['Enzyme als Biokatalysatoren', `<p>Enzyme sind meist Proteine und senken die <b>Aktivierungsenergie</b>, sodass Reaktionen bei Körpertemperatur ablaufen. Sie <b>stabilisieren den Übergangszustand</b> (Enzym-Substrat-Komplex im <b>aktiven Zentrum</b>).</p>
      <ul><li><b>Substratspezifisch</b> (Schlüssel-Schloss, mit Anpassung: <i>induced fit</i>) und <b>wirkungsspezifisch</b> (aus einem Substrat ein bestimmtes Produkt).</li>
      <li>Sie verschieben das <b>Gleichgewicht nicht</b>, sondern beschleunigen Hin- und Rückreaktion gleich.</li>
      <li>Nicht-Protein-Anteile heißen <b>Cofaktoren</b> (z. B. Metallionen, Coenzyme).</li>
      <li>Jedes Enzym hat ein <b>pH- und Temperaturoptimum</b>.</li></ul>`],
    ['Enzymhemmung', `<table class="tbl"><tr><th></th><th>kompetitiv</th><th>nicht-kompetitiv (allosterisch)</th></tr>
      <tr><td>Wo bindet der Hemmstoff?</td><td>im aktiven Zentrum, konkurriert mit dem Substrat</td><td>an anderer Stelle, verändert die Form (Konformation)</td></tr>
      <tr><td>Mehr Substrat hilft?</td><td>ja, verdrängt den Hemmstoff</td><td>nein</td></tr>
      <tr><td>v<sub>max</sub></td><td>bleibt gleich (braucht nur mehr Substrat)</td><td>sinkt</td></tr></table>
      <p>Zusätzlich reversibel (löst sich wieder) oder irreversibel (Enzym muss neu gebildet werden). Der Körper reguliert meist <b>reversibel allosterisch</b>; viele Medikamente sind kompetitive Hemmstoffe.</p>
      <p>Beispiel <b>Methanolvergiftung:</b> Methanol und Ethanol konkurrieren um dasselbe Enzym → Gegenmittel oder Ethanol hemmen den giftigen Abbau kompetitiv, Methanol wird unverändert ausgeschieden.</p>`],
    ['Regulation', `<ul><li><b>Endprodukthemmung</b> (Feedback-Hemmung): Das Endprodukt einer Reaktionskette hemmt das <b>erste</b> Enzym, meist allosterisch. Reaktionskette aus mehreren Genen/Enzymen = Genwirkkette. Bei Hormonen: negative Rückkopplung auf Hypothalamus und Hypophyse.</li>
      <li><b>Phosphorylierung:</b> <b>Kinasen</b> hängen Phosphat an (aus ATP), <b>Phosphatasen</b> nehmen es ab. Die negative Ladung ändert die Form → Enzym an oder aus (je nach Enzym).</li>
      <li><b>Lac-Operon</b> (Bakterien): Regulatorgen → Repressor sitzt am <b>Operator</b> und blockiert die RNA-Polymerase am <b>Promotor</b>. Ist Laktose da, bindet sie den Repressor, er wird inaktiv, das Laktase-Gen wird abgelesen (<b>Substratinduktion</b>). Umgekehrt gibt es Repressoren, die erst durch einen Stoff aktiv werden.</li>
      <li>Eukaryoten: <b>Transkriptionsfaktoren</b> (z. B. Steroidhormon-Rezeptoren) binden an DNA, auch weit entfernt: <b>Enhancer</b> verstärken, <b>Silencer</b> schwächen die Transkription.</li></ul>`],
    ['ATP', `<p><b>Adenosintriphosphat</b> = Adenin + Ribose + 3 Phosphate, universeller Energieträger (z. B. Muskel, Na⁺/K⁺-Pumpe).</p>
      <ul><li>ATP → ADP + Pᵢ ist eine <b>Hydrolyse</b> und setzt ca. <b>30 kJ/mol</b> frei.</li>
      <li>Die Bindungen zwischen den Phosphaten sind <b>Säureanhydridbindungen</b> (Altfrage): zwei Säuregruppen unter Wasserabspaltung verbunden.</li>
      <li>Durch <b>Kopplung</b> mit der ATP-Spaltung laufen endergone Reaktionen ab.</li>
      <li>ADP wird in der Zellatmung wieder zu ATP. AMP gibt es auch, meist pendelt es aber zwischen ATP und ADP.</li></ul>`]
  ],
  'b-atmung': bSoon(['Elektronenübertragung durch NAD⁺', 'Glykolyse', 'Citratzyklus', 'Atmungskette']),
  'b-sinne': bSoon(['Auge, Ohr, Gleichgewichtsorgan', 'Prinzipien hormoneller Signalweiterleitung', 'Nerven: Reizleitung, Ruhe- und Aktionspotenzial, Ionenleitfähigkeit']),
  'b-genetik': bSoon(['Gene und Vererbung', 'Mendelsche Regeln, Hardy-Weinberg-Gesetz', 'Erbgänge, Stammbäume', 'Vererbung der Blutgruppen']),
  'b-molgen': bSoon(['Aufbau von DNA, Genen und Genom', 'DNA-Replikation und -reparatur', 'Konjugation', 'Proteinbiosynthese: Transkription, Translation', 'Mutationen']),
  'b-gentech': bSoon(['Polymerasekettenreaktion (PCR)', 'Reverse Transkriptase, cDNA', 'Klonierung']),
  'b-evo': bSoon(['Darwinsche Theorie', 'Endosymbiontentheorie'])
});

window.BQUIZ = {
  'b-zelle': [
    { q: 'Welcher dieser Organismen ist mit dem Menschen am nächsten verwandt?', o: ['Bäckerhefe', 'aerobe Bakterien', 'Archaeen', 'photosynthetische Bakterien', 'anaerobe Bakterien'], a: 0, e: 'Hefe ist ein Pilz und damit wie der Mensch ein Eukaryot. Bakterien und Archaeen sind Prokaryoten.', alt: 1 },
    { q: 'Wie vermehren sich Prokaryoten?', o: ['Durch Zweiteilung', 'Durch Mitose und Meiose', 'Nur durch Konjugation', 'Durch Knospung mit Kernteilung'], a: 0, e: 'Prokaryoten haben keinen Kern, also keine Mitose. Konjugation tauscht Gene aus, vermehrt aber nicht.', alt: 1 },
    { q: 'Welcher Stoff diffundiert am leichtesten durch eine proteinfreie Phospholipid-Doppelschicht?', o: ['Palmitinsäure', 'Glucose', 'ATP', 'Natrium-Ionen', 'Albumin'], a: 0, e: 'Fettsäuren sind lipophil und lösen sich in der Lipidschicht. Ionen, Glucose, ATP und Proteine brauchen Kanäle oder Transporter.', alt: 1 },
    { q: 'Welche Zellen besitzen KEINE Zellwand?', o: ['Menschliche Zellen', 'Bakterien', 'Pflanzenzellen', 'Pilzzellen'], a: 0, e: 'Zellwände: Bakterien (Murein), Pflanzen (Cellulose), Pilze (Chitin). Tiere und Menschen haben keine.', alt: 1 },
    { q: 'Welches Organell hat die größte Membranoberfläche?', o: ['Endoplasmatisches Retikulum', 'Golgi-Apparat', 'Zellkern', 'Mitochondrium', 'Lysosom'], a: 0, e: 'Das ER ist ein stark verzweigtes Kanalsystem mit vielen Einstülpungen.', alt: 1 },
    { q: 'Welcher Zellbestandteil ist am kleinsten?', o: ['Ribosom', 'Mitochondrium', 'Golgi-Apparat', 'Zellkern', 'Endoplasmatisches Retikulum'], a: 0, e: 'Mitochondrien enthalten selbst Ribosomen, am rauen ER sitzen sie als kleine Punkte.', alt: 1 },
    { q: 'Was ist eine Aufgabe der Lysosomen?', o: ['Abbau endozytierter Makromoleküle', 'Synthese von Exportproteinen', 'ATP-Bildung', 'Speicherung der DNA', 'Abbau von H₂O₂ durch Katalase'], a: 0, e: 'Lysosomen spalten mit sauren Enzymen Makromoleküle durch Hydrolyse. Katalase sitzt im Peroxisom.', alt: 1 },
    { q: 'Welche Aussage über Pilze trifft zu?', o: ['Sie sind heterotroph.', 'Sie betreiben Photosynthese.', 'Sie sind Prokaryoten.', 'Ihre Membran enthält viel Cholesterin.', 'Ihre Zellwand besteht aus Cellulose.'], a: 0, e: 'Pilze nehmen organische Stoffe anderer Lebewesen auf. Zellwand aus Chitin, kein Cholesterin.', alt: 1 },
    { q: 'Welche Ribosomen besitzen Eukaryoten im Zytoplasma?', o: ['80S aus 60S und 40S', '70S aus 50S und 30S', '100S aus 60S und 40S', '80S aus 50S und 30S'], a: 0, e: 'S-Werte addieren sich nicht einfach. 70S findet man bei Prokaryoten und in Mitochondrien.' },
    { q: 'Welche Eigenschaft spricht dafür, dass Mitochondrien früher Bakterien waren?', o: ['Eigene ringförmige DNA und 70S-Ribosomen', 'Sie fehlen in Erythrozyten', 'Sie bilden ATP', 'Sie haben ein Zentrosom'], a: 0, e: 'Dazu Doppelmembran und Zweiteilung: Belege der Endosymbiontentheorie.' },
    { q: 'Was kommt NICHT bei Prokaryoten vor?', o: ['Golgi-Apparat', 'Ribosomen', 'Plasmide', 'Zellmembran', 'Flagellen'], a: 0, e: 'Membranumhüllte Organellen gibt es nur bei Eukaryoten.' },
    { q: 'Wie heißt die Weitergabe von Plasmiden zwischen Bakterien?', o: ['Konjugation', 'Transkription', 'Zweiteilung', 'Crossing-over', 'Endozytose'], a: 0, e: 'Über einen Pilus; ein parasexueller Vorgang, der zu genetischer Rekombination führt.' },
    { q: 'Wo werden Exportproteine synthetisiert?', o: ['An Ribosomen des rauen ER', 'Im Golgi-Apparat', 'An freien Ribosomen', 'Im Nukleolus', 'Im glatten ER'], a: 0, e: 'Danach sortiert und verschickt sie der Golgi-Apparat.' },
    { q: 'Welche Aufgabe hat das glatte ER NICHT?', o: ['Translation von Exportproteinen', 'Synthese von Steroidhormonen', 'Entgiftung', 'Bildung von Phospholipiden'], a: 0, e: 'Das glatte ER trägt keine Ribosomen.' },
    { q: 'In welchen Zellen kommt Cholesterin in der Membran vor?', o: ['Tierische Zellen', 'Pflanzenzellen', 'Pilzzellen', 'In allen drei gleich'], a: 0, e: 'Pflanzen und Pilze haben (bis auf Ausnahmen) kein Cholesterin.' },
    { q: 'Wonach teilt man Bakterien mit der Gramfärbung ein?', o: ['Nach dem Aufbau ihrer Zellwand', 'Nach ihrer DNA-Menge', 'Nach der Zahl der Flagellen', 'Nach ihrem Stoffwechsel'], a: 0, e: 'Grampositiv = dicke Mureinschicht (violett), gramnegativ = dünn (rot gegengefärbt).' },
    { q: 'Eine Zelle liegt in einer hypertonen Lösung. Was passiert?', o: ['Sie verliert Wasser und schrumpft.', 'Sie nimmt Wasser auf und platzt.', 'Nichts, Salz strömt ein.', 'Sie bleibt gleich groß.'], a: 0, e: 'Außen höherer osmotischer Druck → Wasser strömt nach außen.' }
  ],
  'b-teilung': [
    { q: 'In welcher Phase des Zellzyklus werden Schäden repariert, die bei der DNA-Replikation entstanden sind?', o: ['G2-Phase', 'G1-Phase', 'G0-Phase', 'Metaphase', 'Anaphase'], a: 0, e: 'Replikation = S-Phase. Danach folgt G2, dort kann repariert werden.', alt: 1 },
    { q: 'Was ist die Mitose genau?', o: ['Die Kernteilung', 'Die Teilung des Zytoplasmas', 'Die Bildung von Keimzellen', 'Die DNA-Verdopplung'], a: 0, e: 'Die Zellteilung selbst heißt Zytokinese und folgt auf die Mitose.' },
    { q: 'In welcher Phase stehen alle Chromosomen in der Äquatorialebene?', o: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase', 'Interphase'], a: 0, e: 'In der Metaphase sieht man die Chromosomen am besten (Karyogramm).' },
    { q: 'Wann werden die Schwester-Chromatiden zu den Polen gezogen?', o: ['Anaphase', 'Metaphase', 'Prophase', 'Telophase', 'S-Phase'], a: 0, e: 'Merke: nach der Metaphase beginnt das Auseinanderziehen.' },
    { q: 'Wann findet Crossing-over statt?', o: ['In der Prophase I der Meiose', 'In der Prophase II', 'In der Anaphase der Mitose', 'In der S-Phase', 'In der Telophase I'], a: 0, e: 'Genauer im Pachytän, wenn die homologen Chromosomen gepaart sind.' },
    { q: 'Was wird in der Meiose I getrennt?', o: ['Homologe Chromosomen', 'Schwester-Chromatiden', 'Plasmide', 'Zentrosomen'], a: 0, e: 'Meiose I = Reduktionsteilung (2n → 1n). Meiose II trennt die Chromatiden.' },
    { q: 'In welcher Phase ruhen unreife Eizellen oft über Jahrzehnte?', o: ['Prophase I', 'Metaphase II', 'G0-Phase', 'Telophase I', 'S-Phase'], a: 0, e: 'Deshalb steigt mit dem Alter der Mutter das Risiko für Fehlverteilungen.' },
    { q: 'Wann entscheidet sich bei der Spermienbildung das Geschlecht der späteren Spermien?', o: ['In der Meiose I', 'In der Meiose II', 'In der Mitose davor', 'Bei der Befruchtung'], a: 0, e: 'In Meiose I werden X und Y als homologes Paar getrennt.' },
    { q: 'Wie viele reife Eizellen entstehen aus einer Oozyte?', o: ['Eine, dazu Polkörperchen', 'Vier', 'Zwei', 'Acht'], a: 0, e: 'Die anderen drei Zellen werden Polkörperchen mit wenig Zytoplasma.' },
    { q: 'In welche Phase können Zellen wechseln, die sich nicht mehr teilen?', o: ['G0', 'G2', 'S', 'M'], a: 0, e: 'Viele Nervenzellen bleiben dauerhaft in G0.' },
    { q: 'Welche Reihenfolge der Prophase-I-Stadien stimmt?', o: ['Leptotän, Zygotän, Pachytän, Diplotän, Diakinese', 'Zygotän, Leptotän, Pachytän, Diakinese, Diplotän', 'Pachytän, Leptotän, Zygotän, Diplotän, Diakinese', 'Leptotän, Pachytän, Zygotän, Diakinese, Diplotän'], a: 0, e: 'Anfangsbuchstaben L-Z-P-D-D.' },
    { q: 'Was gehört NICHT zur genetischen Rekombination?', o: ['Mitose einer Hautzelle', 'Crossing-over', 'Zufällige Verteilung der Homologen in Meiose I', 'Verschmelzung von Ei und Spermium', 'Konjugation bei Bakterien'], a: 0, e: 'Die Mitose erzeugt identische Tochterzellen.' }
  ],
  'b-viren': [
    { q: 'Welches Virus ist ein Retrovirus?', o: ['HIV', 'Coronavirus', 'Influenzavirus', 'Herpesvirus', 'Bakteriophage T4'], a: 0, e: 'Retroviren schreiben RNA mit der Reversen Transkriptase in DNA um.', alt: 1 },
    { q: 'Welche Aussage über Coronaviren trifft zu?', o: ['RNA-Virus ohne Reverse Transkriptase', 'Retrovirus', 'Doppelsträngiges DNA-Virus', 'Sie befallen nur Bakterien'], a: 0, e: 'Ihre RNA wird direkt im Zytoplasma abgelesen und mit eigenen Enzymen vervielfältigt.', alt: 1 },
    { q: 'Welche Krankheit wird durch Viren ausgelöst?', o: ['Hepatitis B', 'Tuberkulose', 'Malaria', 'Cholera', 'Borreliose'], a: 0, e: 'Hepatitis A–E und Influenza sind Viruserkrankungen. Die anderen sind bakteriell oder parasitär.', alt: 1 },
    { q: 'Welche Krankheit wird durch Viren ausgelöst?', o: ['Influenza', 'Scharlach', 'Tetanus', 'Syphilis', 'Malaria'], a: 0, e: 'Grippe (Influenza A und B) ist viral.', alt: 1 },
    { q: 'Warum gelten Viren nicht als Lebewesen?', o: ['Kein eigener Stoffwechsel und keine eigene Vermehrung', 'Sie haben keine Erbinformation', 'Sie bestehen nur aus Lipiden', 'Sie sind kleiner als 1 µm'], a: 0, e: 'Sie brauchen die Wirtszelle für Energie, Proteine und Kopien.', alt: 1 },
    { q: 'Was für ein Virus ist HIV?', o: ['Einzelsträngiges RNA-Virus', 'Doppelsträngiges DNA-Virus', 'Einzelsträngiges DNA-Virus', 'Doppelsträngiges RNA-Virus'], a: 0, e: 'Die RNA wird mit der Reversen Transkriptase in DNA umgeschrieben.', alt: 1 },
    { q: 'Welche Viren werden durch Seife und Desinfektionsmittel leichter unschädlich?', o: ['Behüllte Viren', 'Unbehüllte Viren', 'Beide gleich', 'Keine von beiden'], a: 0, e: 'Die Lipidhülle wird zerstört. Unbehüllte muss man vor allem abwaschen.' },
    { q: 'Was macht die Reverse Transkriptase?', o: ['Schreibt RNA in DNA um', 'Schreibt DNA in RNA um', 'Übersetzt RNA in Protein', 'Kopiert DNA zu DNA'], a: 0, e: '„Retro“ = rückwärts: normale Transkription geht DNA → RNA.' },
    { q: 'Was sind Bakteriophagen?', o: ['Viren, die Bakterien befallen', 'Bakterien, die Viren fressen', 'Immunzellen gegen Bakterien', 'Plasmide mit Resistenzgenen'], a: 0, e: 'Kopf mit Erbgut, Schwanz, Spikes; sie injizieren ihr Erbgut.' },
    { q: 'Wie heißt der Schritt, in dem das Virus seine Proteinhülle ablegt?', o: ['Uncoating', 'Adsorption', 'Lyse', 'Konjugation'], a: 0, e: 'Reihenfolge: Adsorption → Uncoating → Produktion → Freisetzung.' }
  ],
  'b-stoff': [
    { q: 'Welche Bindung verbindet die Phosphatgruppen im ATP?', o: ['Säureanhydridbindung', 'Esterbindung', 'Peptidbindung', 'Glykosidische Bindung', 'Wasserstoffbrücke'], a: 0, e: 'Zwei Säuregruppen unter Wasserabspaltung verknüpft.', alt: 1 },
    { q: 'Welche Aussage über Enzyme trifft NICHT zu?', o: ['Sie verschieben das Gleichgewicht zur Produktseite.', 'Sie senken die Aktivierungsenergie.', 'Sie stabilisieren den Übergangszustand.', 'Sie sind substratspezifisch.', 'Sie haben ein pH-Optimum.'], a: 0, e: 'Enzyme beschleunigen Hin- und Rückreaktion gleich, das Gleichgewicht bleibt.' },
    { q: 'Ein kompetitiver Hemmstoff wirkt. Was passiert mit der Maximalgeschwindigkeit?', o: ['Sie bleibt gleich, man braucht nur mehr Substrat.', 'Sie sinkt dauerhaft.', 'Sie steigt.', 'Sie wird null.'], a: 0, e: 'Viel Substrat verdrängt den Hemmstoff aus dem aktiven Zentrum.' },
    { q: 'Wo bindet ein nicht-kompetitiver Hemmstoff?', o: ['An einer anderen Stelle als dem aktiven Zentrum', 'Im aktiven Zentrum', 'Am Substrat', 'An der DNA'], a: 0, e: 'Allosterisch: Formänderung, mehr Substrat hilft nicht, v_max sinkt.' },
    { q: 'Was ist Endprodukthemmung?', o: ['Das Endprodukt hemmt das erste Enzym der Kette', 'Das Substrat hemmt das letzte Enzym', 'Das erste Produkt hemmt alle Enzyme', 'Ein Medikament hemmt das Endprodukt'], a: 0, e: 'Meist allosterisch; so werden keine unnötigen Zwischenprodukte gebildet.' },
    { q: 'Wie heißen Enzyme, die Phosphatgruppen an Proteine anhängen?', o: ['Kinasen', 'Phosphatasen', 'Polymerasen', 'Ligasen', 'Lipasen'], a: 0, e: 'Phosphatasen entfernen sie wieder.' },
    { q: 'Lac-Operon: Was passiert, wenn Laktose vorhanden ist?', o: ['Laktose inaktiviert den Repressor, das Laktase-Gen wird abgelesen.', 'Laktose aktiviert den Repressor, die Transkription stoppt.', 'Laktose bindet an den Promotor.', 'Laktose wird zur RNA-Polymerase.'], a: 0, e: 'Substratinduktion: erst das Substrat erlaubt das Ablesen.' },
    { q: 'Wie viel Energie setzt die Hydrolyse von ATP zu ADP + Pᵢ etwa frei?', o: ['ca. 30 kJ/mol', 'ca. 3 kJ/mol', 'ca. 300 kJ/mol', 'ca. 3000 kJ/mol'], a: 0, e: 'ΔG ≈ −30 kJ/mol; damit treibt die Zelle endergone Reaktionen an.' },
    { q: 'Woraus besteht ATP?', o: ['Adenin, Ribose, drei Phosphate', 'Adenin, Desoxyribose, drei Phosphate', 'Adenosin, Glucose, zwei Phosphate', 'Adenin, Ribose, ein Phosphat'], a: 0, e: 'Mit Desoxyribose wäre es ein DNA-Baustein.' },
    { q: 'Warum hilft Ethanol bei einer Methanolvergiftung?', o: ['Es hemmt den Abbau von Methanol kompetitiv.', 'Es zerstört Methanol direkt.', 'Es hemmt das Enzym irreversibel.', 'Es beschleunigt den Abbau von Methanol.'], a: 0, e: 'Beide konkurrieren um dasselbe Enzym; Methanol wird dann unverändert ausgeschieden.' },
    { q: 'DNA-Abschnitte, die nach Bindung eines Transkriptionsfaktors die Transkription verstärken, heißen …', o: ['Enhancer', 'Silencer', 'Operator', 'Terminator', 'Intron'], a: 0, e: 'Silencer schwächen. Operator gibt es beim Operon der Bakterien.' }
  ]
};

window.BCARDS = {
  'b-zelle': [
    ['Prokaryoten sind …', 'nur Bakterien und Archaeen: einzellig, ohne Zellkern'],
    ['Wo liegt die DNA bei Prokaryoten?', 'Ringförmig, doppelsträngig, frei im Zellplasma (Kernäquivalent/Nukleoid), keine freien Enden'],
    ['Plasmide?', 'Optionale Extra-DNA-Ringe, replizieren sich selbst, tragen z. B. Antibiotika-Resistenz'],
    ['Pili und Flagellen?', 'Pili: Anheften und Konjugation. Flagellen (Geißeln): Fortbewegung, auch bei Spermien'],
    ['Altfrage: Wie vermehren sich Prokaryoten?', 'Zweiteilung (asexuell); Konjugation ist nur ein parasexueller Genaustausch'],
    ['Gramfärbung?', 'Unterscheidet Bakterien nach der Zellwand: grampositiv dick → violett, gramnegativ dünn → rot'],
    ['Altfrage: Wer ist dem Menschen am nächsten: Bakterien, Archaeen oder Hefe?', 'Hefe (Pilz = Eukaryot)'],
    ['Phospholipid?', 'Hydrophiler Phosphat-Kopf + 2 lipophile Fettsäure-Schwänze an Glycerin → amphiphil'],
    ['Liposom vs. Mizelle?', 'Liposom: Doppelschicht-Bläschen mit Wasser innen. Mizelle: Einzelschicht, Schwänze innen (Seife)'],
    ['Cholesterin in Membranen?', 'Bei Tieren (Stabilität, Verformbarkeit), nicht bei Pflanzen und Pilzen'],
    ['Was geht frei durch die Membran?', 'Lipophile Stoffe, O₂, CO₂, N₂, Ethanol, Wasser. Nicht: Ionen, Glucose, ATP, Proteine'],
    ['Altfrage: Was diffundiert am leichtesten durch eine reine Lipidschicht?', 'Eine Fettsäure, z. B. Palmitinsäure'],
    ['Altfrage: Wer hat eine Zellwand?', 'Bakterien (Murein), Pflanzen (Cellulose), Pilze (Chitin), nicht Menschen und Tiere'],
    ['Ribosomen: Organell?', 'Nein (keine Membran). RNA + Protein = Ribozym, 2 Untereinheiten'],
    ['80S und 70S?', 'Eukaryoten 80S (60S + 40S). Prokaryoten und Mitochondrien 70S. S-Werte addieren sich nicht'],
    ['Freie Ribosomen vs. raues ER?', 'Frei: Proteine für die Zelle selbst. Raues ER: Export- und Membranproteine'],
    ['Glattes ER?', 'Steroidhormone, Phospholipide, Entgiftung, Speicher; Altfrage: größte Membranoberfläche'],
    ['Golgi-Apparat?', '„Postamt“: sortiert, modifiziert, schleust Exportproteine aus'],
    ['Mitochondrien?', 'Doppelmembran, Citratzyklus und Atmungskette, eigene Ring-DNA, 70S, Zweiteilung; fehlen in Erythrozyten'],
    ['Zellkern?', 'Doppelmembran mit Poren; Nukleolus bildet Ribosomen; Erythrozyten haben keinen Kern'],
    ['Altfrage: Aufgabe der Lysosomen?', 'Abbau endozytierter Makromoleküle durch Hydrolyse, saurer pH'],
    ['Peroxisomen?', 'Abbau von Alkoholen, langen Fettsäuren, Radikalen; Katalase: H₂O₂ → H₂O + O₂'],
    ['Altfrage: Kleinster Zellbestandteil (Kern, Mito, ER, Golgi, Ribosom)?', 'Ribosom'],
    ['Altfrage: Sind Pilze autotroph?', 'Nein, heterotroph (keine Photosynthese)'],
    ['Posttranslationale Modifikation?', 'Veränderung nach der Translation, z. B. N-Glykosylierung am rauen ER'],
    ['Was gibt es NUR bei Eukaryoten?', 'Zellkern, ER, Golgi, Mitochondrien, Lysosomen, Peroxisomen, Vakuolen, Zytoskelett, Zentrosom']
  ],
  'b-teilung': [
    ['Mitose vs. Zytokinese?', 'Mitose = Kernteilung (nur Eukaryoten), Zytokinese = Zellteilung'],
    ['Chromosomen beim Menschen?', '46 = 23 Paare, je eins von Mutter und Vater → diploid (2n)'],
    ['Zwei-Chromatid-Chromosom?', 'Nach der Verdopplung: zwei identische Chromatiden am Zentromer'],
    ['Euchromatin vs. Heterochromatin?', 'Eu = locker (Arbeitsform), Hetero = kondensiert (vor der Teilung)'],
    ['Reihenfolge der Mitose?', 'Prophase, (Prometaphase), Metaphase, Anaphase, Telophase'],
    ['Was passiert in der Metaphase?', 'Alle Chromosomen in der Äquatorialebene; am besten sichtbar → Karyogramm'],
    ['Was passiert in der Anaphase?', 'Chromatiden werden getrennt und zu den Polen gezogen'],
    ['Zellzyklus-Reihenfolge?', 'G1 → S → G2 → M; aus G1 nach G0 möglich'],
    ['n und C in G1 / G2?', 'G1: 2n 2C. Nach S-Phase/G2: 2n 4C'],
    ['n und C nach Meiose I / II?', 'Nach Meiose I: 1n 2C. Nach Meiose II: 1n 1C'],
    ['Altfrage: Wann werden Replikationsschäden repariert?', 'In der G2-Phase'],
    ['Kontrollpunkte?', 'In den G-Phasen: DNA-Schäden, Nährstoffe → reparieren oder Apoptose; Versagen → Krebs'],
    ['Meiose I?', 'Reduktionsteilung: homologe Chromosomen getrennt, zufällig verteilt'],
    ['Meiose II?', 'Wie eine Mitose: Chromatiden getrennt'],
    ['Crossing-over?', 'Stückaustausch zwischen Homologen in der Prophase I (Pachytän)'],
    ['Prophase-I-Stadien?', 'Leptotän, Zygotän, Pachytän, Diplotän, Diakinese (L-Z-P-D-D)'],
    ['Spermatogenese?', 'Ab Pubertät, 4 Spermien; Geschlecht entscheidet sich in Meiose I (X/Y getrennt)'],
    ['Oogenese?', '1 Eizelle + 3 Polkörperchen; ruht in Prophase I bis zum Eisprung → Alter erhöht Trisomie-Risiko'],
    ['Genetische Rekombination?', 'Zufällige Verteilung in Meiose I, Crossing-over, Befruchtung; bei Bakterien parasexuell (Konjugation)'],
    ['Kombinationen bei n Chromosomenpaaren?', '2ⁿ (ohne Crossing-over); Mensch 2²³ ≈ 8 Mio.']
  ],
  'b-viren': [
    ['Altfrage: Sind Viren Lebewesen?', 'Nein: kein Stoffwechsel, keine Organellen, keine eigene Vermehrung'],
    ['Virion?', 'Viruspartikel außerhalb einer Wirtszelle'],
    ['Lytischer Zyklus?', 'Vermehrung in der Wirtszelle, am Ende platzt die Zelle'],
    ['Phasen der Virusvermehrung?', 'Adsorption → Uncoating → Produktion → Freisetzung'],
    ['Behüllt vs. unbehüllt?', 'Kapsid immer; behüllt = zusätzliche Lipidhülle → durch Seife/Desinfektion leichter zerstört'],
    ['Altfrage: Wichtigstes Retrovirus?', 'HIV: einzelsträngiges RNA-Virus mit Reverser Transkriptase'],
    ['Reverse Transkriptase?', 'RNA → DNA; Ziel vieler HIV-Medikamente'],
    ['Altfrage: Coronaviren?', 'RNA-Viren ohne Reverse Transkriptase, RNA direkt am Ribosom abgelesen'],
    ['Altfrage: Viruserkrankungen?', 'Influenza, Hepatitis A–E (dazu z. B. Masern, Herpes, Windpocken, HIV)'],
    ['Bakteriophagen?', 'Viren, die Bakterien befallen; Kopf, Schwanz, Spikes, injizieren ihr Erbgut']
  ],
  'b-stoff': [
    ['Wie wirken Enzyme?', 'Senken die Aktivierungsenergie, stabilisieren den Übergangszustand'],
    ['Verschieben Enzyme das Gleichgewicht?', 'Nein, sie beschleunigen Hin- und Rückreaktion gleich'],
    ['Substrat- vs. wirkungsspezifisch?', 'Substrat: passt nur ein Substrat (Schlüssel-Schloss, induced fit). Wirkung: nur ein bestimmtes Produkt'],
    ['Cofaktoren?', 'Nicht-Protein-Teile eines Enzyms, z. B. Metallionen, Coenzyme'],
    ['Kompetitive Hemmung?', 'Hemmstoff im aktiven Zentrum; mehr Substrat hilft; v_max gleich'],
    ['Nicht-kompetitive Hemmung?', 'Allosterisch, Formänderung; mehr Substrat hilft nicht; v_max sinkt'],
    ['Reversibel vs. irreversibel?', 'Reversibel löst sich wieder; irreversibel: Enzym muss neu gebildet werden'],
    ['Endprodukthemmung?', 'Endprodukt hemmt das erste Enzym der Kette (meist allosterisch)'],
    ['Kinase vs. Phosphatase?', 'Kinase hängt Phosphat an (aus ATP), Phosphatase nimmt es ab → Enzym an/aus'],
    ['Lac-Operon ohne Laktose?', 'Repressor sitzt am Operator, blockiert die RNA-Polymerase → keine Laktase'],
    ['Lac-Operon mit Laktose?', 'Laktose inaktiviert den Repressor → Gen wird abgelesen (Substratinduktion)'],
    ['Enhancer und Silencer?', 'DNA-Abschnitte, an die Transkriptionsfaktoren binden: verstärken / schwächen'],
    ['ATP-Aufbau?', 'Adenin + Ribose + 3 Phosphate'],
    ['Altfrage: Bindung zwischen den Phosphaten im ATP?', 'Säureanhydridbindung'],
    ['Energie bei ATP → ADP + Pᵢ?', 'ca. 30 kJ/mol (Hydrolyse), treibt gekoppelte endergone Reaktionen an']
  ]
};

// ===== Tag 2: Zellatmung (Textbook) + Kursaufgaben Cytologie und Stoffwechsel (eigene Formulierungen) =====
window.BCHAPTERS.find(c => c.id === 'b-atmung').soon = 0;
window.THEORY['b-atmung'] = [
  ['Überblick', `<p>Die Zellatmung wandelt die chemische Energie der Nahrung in <b>ATP</b> um. Für den TMSnat zählt nur der Weg ab <b>Glucose</b>. Formal ist es eine Verbrennung: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, nur in vielen kleinen, kontrollierten Schritten.</p>
    <table class="tbl"><tr><th>Schritt</th><th>Ort (Eukaryot)</th><th>ATP pro Glucose</th></tr>
    <tr><td>Glykolyse</td><td><b>Zytoplasma</b> (als einziger Schritt)</td><td>2 (4 gebildet − 2 verbraucht)</td></tr>
    <tr><td>Pyruvatdehydrogenase</td><td>Mitochondrienmatrix</td><td>0</td></tr>
    <tr><td>Citratzyklus</td><td>Mitochondrienmatrix</td><td>2 (als GTP)</td></tr>
    <tr><td>Atmungskette + ATP-Synthase</td><td>innere Mitochondrienmembran</td><td>ca. 26–28</td></tr></table>
    <p>Gesamt: <b>ca. 30–32 ATP</b>. Glykolyse allein liefert also nur 2 von 32 ≈ <b>6 %</b>. Bei <b>Prokaryoten</b> ca. 36–38 ATP: Glykolyse und Citratzyklus im Zytoplasma, Atmungskette in der <b>Zellmembran</b> (Altfrage). Sie sparen sich den Transport von NADH ins Mitochondrium.</p>`],
  ['Glykolyse', `<ul><li>Glucose + ATP → <b>Glucose-6-phosphat</b>. Die negative Phosphatgruppe macht Glucose so polar, dass sie die Zelle nicht mehr verlassen kann (Merke!).</li>
    <li>Umbau zu Fructose-6-phosphat (Isomer, Summenformel gleich).</li><li>Zweites ATP: <b>Fructose-1,6-bisphosphat</b>.</li>
    <li>Spaltung in zwei C₃-Teile → über Zwischenschritte <b>2 Pyruvat</b> (Anion der Brenztraubensäure). Dabei entstehen <b>4 ATP</b>: Ab Fructose-1,6-bisphosphat ist die Bilanz also <b>+4</b>, insgesamt <b>netto +2</b>.</li>
    <li>H-Atome (bzw. Elektronen) gehen auf <b>NAD⁺</b> (Nicotinamidadenindinukleotid) → NADH + H⁺. „Elektronen“ und „Wasserstoff“ darf man hier gleichsetzen.</li></ul>`],
  ['Aerob und anaerob', `<p><b>Mit O₂:</b> Pyruvat geht weiter in den Citratzyklus, NADH gibt seinen Wasserstoff in der Atmungskette an O₂ ab.</p>
    <p><b>Ohne O₂:</b> NADH kann nichts abgeben, bald fehlt <b>NAD⁺</b>, und ohne NAD⁺ stoppt die Glykolyse. Lösung: Die H-Atome gehen auf Pyruvat → <b>Laktat</b> (Pyruvat wird reduziert, Ketogruppe → sekundäre Alkoholgruppe). So wird NAD⁺ regeneriert (Altfrage: <i>darum</i> stellt die Zelle um). Laktat geht ins Blut und kann wieder zu Pyruvat werden.</p>
    <p><b>Erythrozyten</b> haben keine Mitochondrien → nur anaerobe Glykolyse: 2 ATP pro Glucose, kein Citratzyklus, keine Atmungskette.</p>
    <p>Bei O₂-Mangel wird die Pyruvatdehydrogenase durch <b>Produkthemmung</b> gedrosselt (Acetyl-CoA und NADH stauen sich), nicht durch Sauerstoff direkt.</p>`],
  ['Pyruvatdehydrogenase und Citratzyklus', `<p><b>Pyruvatdehydrogenase</b> (Enzymkomplex, Matrix): Pyruvat (C₃) → <b>CO₂</b> + Acetylrest (C₂), der auf Coenzym A geht = <b>Acetyl-CoA</b>; dabei NAD⁺ → NADH.</p>
    <p><b>Citratzyklus</b> (Krebs-Zyklus, Mitochondrienmatrix): Acetyl (C₂) + Oxalacetat (C₄) → Citrat (C₆) → … → wieder Oxalacetat. Pro Umlauf: <b>2 CO₂</b>, mehrere NADH, ein <b>FADH₂</b>, ein <b>GTP</b> (≈ ATP).</p>
    <p>Pro Glucose läuft er <b>zweimal</b> (2 Acetyl-CoA) → <b>4 CO₂</b> im Citratzyklus, zusammen mit der PDH <b>6 CO₂</b> pro Glucose. Namen der Zwischenprodukte muss man nicht können (Merkspruch: „Officer, can I keep selling sex for money?“).</p>`],
  ['Atmungskette und ATP-Synthase', `<p>Ort: <b>innere Mitochondrienmembran</b>. Andere Namen: Endoxidation, Elektronentransportkette.</p>
    <ul><li>4 Komplexe reichen die Elektronen von NADH und FADH₂ weiter, jeder folgende ist edler (höheres Redoxpotential). Die frei werdende Energie pumpt <b>H⁺ aktiv</b> aus der Matrix in den Intermembranraum.</li>
    <li>Komplex IV: Elektronen + O₂ + H⁺ → <b>H₂O</b>.</li>
    <li>Folge (Altfrage): Intermembranraum viel H⁺ und positiv, <b>Matrix stark negativ</b>.</li>
    <li>Die H⁺ fließen <b>passiv</b>, getrieben von <b>chemischem und elektrischem Gradienten</b>, durch die <b>ATP-Synthase</b> zurück („Wasserrad“) → ADP + Pᵢ → ATP. Zusammen: <b>oxidative Phosphorylierung</b>.</li>
    <li>Pro Glucose werden <b>24 Elektronen</b> transportiert (Altfrage): auf <b>10 NAD⁺ und 2 FAD</b>, je 2 Elektronen.</li>
    <li>Fette und Proteine werden zu Acetyl-CoA zerlegt und eingeschleust. Fließen H⁺ ohne ATP-Synthase zurück, entsteht Wärme (braunes Fett bei Säuglingen).</li></ul>`]
];
window.BCARDS['b-atmung'] = [
  ['Wo findet die Glykolyse statt?', 'Im Zytoplasma (als einziger Schritt der Zellatmung)'],
  ['ATP-Bilanz der Glykolyse?', '2 verbraucht, 4 gebildet → netto 2 ATP pro Glucose; ab Fructose-1,6-bisphosphat +4'],
  ['Warum wird Glucose zu Glucose-6-phosphat?', 'Die geladene Phosphatgruppe hält Glucose in der Zelle (kann nicht mehr hinaus)'],
  ['Produkt der Glykolyse?', '2 Pyruvat (Anion der Brenztraubensäure, C₃) + 2 NADH'],
  ['Was ist NAD⁺?', 'Elektronen-/Wasserstoff-Transporter (Nicotinamidadenindinukleotid) → NADH + H⁺'],
  ['Altfrage: Warum anaerobe Glykolyse bei O₂-Mangel?', 'NAD⁺ muss regeneriert werden: H geht auf Pyruvat → Laktat'],
  ['Laktat?', 'Reduziertes Pyruvat; entsteht ohne O₂, geht ins Blut, reversibel'],
  ['ATP der Erythrozyten?', 'Nur anaerobe Glykolyse (keine Mitochondrien): 2 ATP pro Glucose'],
  ['Pyruvatdehydrogenase?', 'Matrix: Pyruvat → CO₂ + Acetyl-CoA, NAD⁺ → NADH; bei O₂-Mangel per Produkthemmung gedrosselt'],
  ['Wo läuft der Citratzyklus?', 'Mitochondrienmatrix (Prokaryoten: Zytoplasma)'],
  ['Altfrage: CO₂ pro Glucose im Citratzyklus?', '4 (2 pro Umlauf, 2 Umläufe); mit PDH insgesamt 6'],
  ['Was liefert ein Citratzyklus-Umlauf?', '2 CO₂, NADH, 1 FADH₂, 1 GTP (≈ ATP)'],
  ['Wo läuft die Atmungskette?', 'Innere Mitochondrienmembran; Altfrage: bei Prokaryoten in der Zellmembran'],
  ['Was passiert in Komplex IV?', 'Elektronen + O₂ + H⁺ → Wasser'],
  ['Altfrage: Ladung der Mitochondrienmatrix?', 'Stark negativ (H⁺ werden in den Intermembranraum gepumpt)'],
  ['Wie kommen H⁺ zurück in die Matrix?', 'Passiv durch die ATP-Synthase, getrieben von chemischem und elektrischem Gradienten'],
  ['Oxidative Phosphorylierung?', 'Atmungskette + ATP-Synthase'],
  ['Altfrage: Elektronen pro Glucose?', '24, auf 10 NAD⁺ und 2 FAD'],
  ['ATP pro Glucose gesamt?', 'Eukaryoten ca. 30–32, Prokaryoten ca. 36–38'],
  ['Anteil der Glykolyse an der Gesamtausbeute?', '2 von 32 ≈ 6 %']
];
window.BQUIZ['b-atmung'] = [
  { q: 'Wie viele CO₂-Moleküle entstehen pro Glucose allein im Citratzyklus?', o: ['4', '2', '6', '1', '3'], a: 0, e: '2 pro Umlauf, 2 Umläufe pro Glucose. Die 2 CO₂ der Pyruvatdehydrogenase zählen nicht zum Citratzyklus.', alt: 1 },
  { q: 'Wo läuft in einem Erythrozyten der Citratzyklus ab?', o: ['Nirgends, Erythrozyten haben keinen Citratzyklus', 'Im Zytosol', 'In den Mitochondrien', 'Am endoplasmatischen Retikulum', 'In den Ribosomen'], a: 0, e: 'Ohne Mitochondrien nur anaerobe Glykolyse.' },
  { q: 'Welche Zuordnung stimmt für Eukaryoten?', o: ['Glykolyse im Zytoplasma, Citratzyklus in der Matrix, Atmungskette in der inneren Mitochondrienmembran', 'Alle drei im Mitochondrium', 'Glykolyse und Citratzyklus im Zytoplasma, Atmungskette im Mitochondrium', 'Citratzyklus im Zytoplasma, Atmungskette in der äußeren Membran', 'Glykolyse in der Matrix, Atmungskette im Zytoplasma'], a: 0, e: 'Nur die Glykolyse liegt außerhalb des Mitochondriums.' },
  { q: 'Warum stellt eine Zelle bei O₂-Mangel auf anaerobe Glykolyse (Laktat) um?', o: ['Weil NAD⁺ sonst nicht regeneriert werden kann', 'Damit mehr O₂ für die Atmungskette bleibt', 'Weil ohne O₂ in der Glykolyse kein CO₂ entsteht', 'Um weniger Laktat zu bilden', 'Weil Laktat mehr ATP liefert'], a: 0, e: 'Ohne NAD⁺ stoppt die Glykolyse. Die H-Atome gehen deshalb auf Pyruvat.', alt: 1 },
  { q: 'Wie gelangen H⁺-Ionen aus dem Intermembranraum zurück in die Mitochondrienmatrix?', o: ['Passiv, getrieben von elektrischem und chemischem Gradienten (durch die ATP-Synthase)', 'Aktiv durch eine Protonenpumpe', 'Aktiv durch die Na⁺/K⁺-Pumpe', 'Passiv nur durch die elektrische Triebkraft, gegen die chemische', 'Sekundär aktiv im Austausch gegen K⁺'], a: 0, e: 'Außen viel H⁺ und positiv, innen wenig H⁺ und negativ: beide Kräfte zeigen nach innen.' },
  { q: 'Wo liegt die Atmungskette bei Prokaryoten?', o: ['In der Zellmembran', 'In den Mitochondrien', 'Im Zytoplasma', 'In der Mureinschicht', 'Prokaryoten haben keine Atmungskette'], a: 0, e: 'Kein Mitochondrium, darum übernimmt die Zellmembran die Rolle der inneren Mitochondrienmembran.', alt: 1 },
  { q: 'Wie lautet die ATP-Bilanz der Glykolyse ab Fructose-1,6-bisphosphat bis Pyruvat (pro Glucose)?', o: ['+4', '+2', '−2', '0', '+32'], a: 0, e: 'Die 2 verbrauchten ATP liegen davor (Glucose → Fructose-1,6-bisphosphat). Gesamt netto +2.' },
  { q: 'Welchen Anteil der gesamten ATP-Ausbeute aus Glucose liefert die Glykolyse ungefähr?', o: ['ca. 6 %', 'ca. 33 %', 'ca. 50 %', 'ca. 12,5 %', 'ca. 1 %'], a: 0, e: '2 von ca. 32 ATP = 6,25 %.' },
  { q: 'Wie ist die Ladung der Mitochondrienmatrix gegenüber dem Intermembranraum?', o: ['Stark negativ', 'Stark positiv', 'Neutral', 'Wechselnd mit dem Zellzyklus'], a: 0, e: 'Die Atmungskette pumpt H⁺ nach außen.', alt: 1 },
  { q: 'Wie viele Elektronen übertragen die Transporter pro Glucose zur Atmungskette?', o: ['24', '12', '10', '2', '32'], a: 0, e: '10 NADH + 2 FADH₂, je 2 Elektronen.', alt: 1 },
  { q: 'Wie wird die Pyruvatdehydrogenase bei O₂-Mangel gedrosselt?', o: ['Durch Produkthemmung (Acetyl-CoA, NADH stauen sich)', 'Sauerstoff aktiviert sie direkt', 'Sie wird abgebaut', 'Durch Laktat als kompetitiven Hemmstoff'], a: 0, e: 'Klassische Produkthemmung, keine direkte Beteiligung von O₂.', alt: 1 },
  { q: 'Wofür steht NAD⁺?', o: ['Nicotinamidadenindinukleotid', 'Natrium-Adenosin-Diphosphat', 'Nukleinsäure-Desoxyribose', 'Nitrat-Adenin-Dimer'], a: 0, e: 'Hat in einer Altfrage geholfen: das ist der Elektronentransporter.', alt: 1 },
  { q: 'Was macht die Glucose-6-phosphat-Bildung direkt nach dem Eintritt in die Zelle?', o: ['Sie hält Glucose in der Zelle', 'Sie gewinnt 2 ATP', 'Sie spaltet Glucose in zwei Teile', 'Sie setzt CO₂ frei'], a: 0, e: 'Phosphat macht Glucose zu polar für Membran und Glucosekanäle.' }
];
// Kursaufgaben-Stil Cytologie (eigene Formulierungen)
window.BQUIZ['b-zelle'].push(
  { q: 'Worin unterscheiden sich die Chromosomen von Pro- und Eukaryoten am ehesten?', o: ['Prokaryoten haben keine Telomere (ringförmige DNA ohne Enden)', 'Sie bestehen aus Nukleotiden mit anderen Basen', 'Prokaryoten-Chromosomen bestehen aus 70S-Einheiten', 'Das Prokaryoten-Chromosom hat eine einfache Kernmembran', 'Keine der genannten Antworten'], a: 0, e: 'Ringförmige DNA hat keine Enden, also keine Telomere. 70S betrifft Ribosomen, eine Kernmembran gibt es gar nicht.', alt: 1 },
  { q: 'Warum schrumpfen Erythrozyten in konzentriertem Salzwasser?', o: ['Wasser strömt aus den Zellen heraus (Osmose)', 'Salz dringt ein und verdrängt Hämoglobin', 'Salz spaltet das Zellwasser in H₂ und O₂', 'Sie nehmen Wasser auf, platzen und fallen zusammen', 'Dipol-Wechselwirkungen mit den Phosphatköpfen'], a: 0, e: 'Hypertone Umgebung → Wasser folgt dem Konzentrationsgefälle nach außen.', alt: 1 },
  { q: 'Welche Zelle besitzt keinen Zellkern?', o: ['Erythrozyt', 'Herzmuskelzelle', 'Nervenzelle', 'Polkörperchen', 'Spermium'], a: 0, e: 'Rote Blutkörperchen stoßen Kern und Organellen bei der Reifung aus.', alt: 1, lvl: 2 },
  { q: 'Wo kommt Murein vor?', o: ['In der Zellwand von Bakterien', 'In der Zellwand menschlicher Zellen', 'In Erythrozyten', 'Im Zellkern', 'In Neuronen'], a: 0, e: 'Menschliche Zellen haben gar keine Zellwand.', alt: 1, lvl: 2 },
  { q: 'Was gilt für Pilze UND Pflanzen?', o: ['Ihre Membranen enthalten kein Cholesterin', 'Sie sind Prokaryoten', 'Beide sind autotroph', 'Beide sind heterotroph', 'Beide haben Zellwände aus Cellulose'], a: 0, e: 'Pflanzen autotroph, Pilze heterotroph; Zellwand Cellulose bzw. Chitin. Gemeinsam: kein Cholesterin.', alt: 1, lvl: 2 },
  { q: 'Penicillin (ein β-Laktam) schadet dem Menschen selbst in hoher Dosis kaum. Warum?', o: ['Das gehemmte Enzym (Zellwand-Aufbau) gibt es in menschlichen Zellen nicht', 'Menschen sind evolutionär resistent geworden', 'Die Leber inaktiviert Penicillin sofort', 'Penicillin wird durch Bakterien inaktiviert', 'In kleinen Zellen reichert es sich stärker an'], a: 0, e: 'β-Laktame hemmen den Mureinaufbau der Bakterienzellwand. Menschen haben keine Zellwand.', alt: 1 },
  { q: 'Über welche Bindung hängt die Phosphatgruppe am Glycerin eines Phospholipids?', o: ['Esterbindung', 'Säureanhydridbindung', 'Etherbindung', 'Säureamidbindung', 'Peptidbindung'], a: 0, e: 'Säure (Phosphorsäure) + Alkohol (Glycerin) → Ester. Säureanhydrid gibt es zwischen zwei Phosphaten (ATP).' },
  { q: 'Was bedeutet Konjugation in der Biologie?', o: ['Übertragung genetischer Information von einer Zelle auf eine andere', 'Bildung von Geschlechtszellen', 'Einstülpen der Membran bei der Endozytose', 'Aufnahme eines Endosymbionten', 'Vervielfältigung von DNA in der PCR'], a: 0, e: 'Bei Bakterien: Plasmid-Übertragung über einen Pilus.' },
  { q: 'Was nutzen Bakterien NICHT, um Erbinformation auszutauschen oder zu erweitern?', o: ['Meiose', 'Konjugation', 'Transformation', 'Transduktion'], a: 0, e: 'Meiose gibt es nur bei Eukaryoten. Die anderen drei sind parasexuelle Vorgänge.' }
);
window.BQUIZ['b-teilung'].push(
  { q: 'Welche Zelle kann genau 22 Autosomen und ein X-Chromosom enthalten?', o: ['Ein Spermium', 'Eine weibliche Nervenzelle', 'Eine weibliche Leberzelle nach der Mitose', 'Ein weiblicher Embryo', 'Keine der genannten Antworten'], a: 0, e: 'Haploide Keimzellen: 22 + X (Spermium oder Eizelle) bzw. 22 + Y. Körperzellen haben 44 + XX oder 44 + XY.' },
  { q: 'In welcher Mitosephase bildet sich der Spindelapparat?', o: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Interphase'], a: 0, e: 'Die Zentrosomen wandern zu den Polen und bauen die Spindel auf.' },
  { q: 'Wie viele Chromosomen hat eine menschliche Leberzelle direkt nach der Mitose?', o: ['46', '23', '92', '44', '22'], a: 0, e: 'Mitose erhält den Chromosomensatz (2n 2C).' },
  { q: 'Wie viele Keimzellen entstehen bei der Meiose einer männlichen Urkeimzelle MEHR als bei einer weiblichen?', o: ['3', '0', '1', '2', '4'], a: 0, e: 'Mann: 4 Spermien. Frau: 1 Eizelle + 3 Polkörperchen. Differenz 3.', alt: 1 },
  { q: 'Ursamenzelle nach der ersten meiotischen Teilung: Welche Angabe zu Ploidie und DNA-Gehalt stimmt?', o: ['1n 2C', '1n 1C', '2n 1C', '2n 4C', '4n 4C'], a: 0, e: 'Meiose I trennt die Homologen: haploid, aber jedes Chromosom noch mit 2 Chromatiden.', alt: 1 },
  { q: 'Was ist Crossing-over?', o: ['Austausch von Abschnitten zwischen homologen Chromosomen', 'Fehlverteilung der Chromosomen in der Meiose', 'Überkreuzung von Schwesterchromatiden', 'Kreuzung heterozygoter Organismen', 'Translokation von p-Armen'], a: 0, e: 'In der Prophase I, zwischen den Homologen (nicht den identischen Schwesterchromatiden).' },
  { q: 'In welcher Reihenfolge läuft der Zellzyklus?', o: ['G1, S, G2, M', 'G1, G2, S, M', 'G1, S, M, G2', 'G1, M, G2, S', 'S, G1, G2, M'], a: 0, e: 'Interphase = G1 + S + G2, dann M-Phase.' },
  { q: 'Wann liegt die DNA am ehesten als Euchromatin vor?', o: ['In der G0-Phase', 'In der Metaphase', 'In der Anaphase', 'In der Prophase', 'In der M-Phase allgemein'], a: 0, e: 'Euchromatin = locker, Arbeitsform. In der Mitose ist die DNA kondensiert.' },
  { q: 'In welchem Zustand sind Chromosomen im Karyogramm meist abgebildet?', o: ['2n 4C', '1n 1C', '1n 2C', '2n 2C', '4n 4C'], a: 0, e: 'Aufnahme in der Metaphase: alle 46 Chromosomen verdoppelt (Zwei-Chromatid-Chromosomen).' },
  { q: 'Wie ändert sich der Kernzustand einer Leberzelle von G1 nach G2?', o: ['2n 2C → 2n 4C', '1n 2C → 2n 2C', '2n 2C → 4n 4C', '2n 2C → 1n 1C', 'bleibt 2n 2C'], a: 0, e: 'In der S-Phase wird die DNA verdoppelt, die Ploidie bleibt.' },
  { q: 'Wie viele Kombinationen gibt es für die Chromosomen einer Zelle nach der Meiose I (Mensch, ohne Crossing-over)?', o: ['2²³', '23²', '2 · 23', '23²³', '2⁴⁶'], a: 0, e: '23 Paare, je 2 Möglichkeiten: 2²³ ≈ 8,4 Millionen.' }
);
window.BQUIZ['b-viren'].push(
  { q: 'Was sind Reverse-Transkriptase-Hemmer?', o: ['Medikamente, die das Umschreiben von Virus-RNA in DNA hemmen', 'Proteine, die in der PCR RNA-Bildung unterdrücken', 'Medikamente gegen die Bildung von Anticodons', 'Proteine, die Proteine in mRNA umschreiben', 'Keine der genannten Antworten'], a: 0, e: 'Wichtige HIV-Medikamente.', alt: 1 }
);
window.BQUIZ['b-stoff'].push(
  { q: 'Warum koppelt der Körper manche Reaktionen an die Spaltung von ATP?', o: ['Weil sie endergon sind und allein nicht ablaufen würden', 'Um die Aktivierungsenergie zu senken', 'Um sie zu beschleunigen', 'Um die Energie aus ADP zu nutzen', 'Um sie langsamer ablaufen zu lassen'], a: 0, e: 'ATP-Hydrolyse ist stark exergon (≈ −30 kJ/mol) und „bezahlt“ die endergone Reaktion. Aktivierungsenergie senken nur Enzyme.', alt: 1 },
  { q: 'Eine Kinase hängt Phosphat an ein Molekül. Woher kommt die nötige Energie?', o: ['Aus der Hydrolyse von ATP', 'Aus der Senkung der Aktivierungsenergie', 'Die Esterbildung ist von selbst exergon', 'Aus einer Abnahme der Entropie', 'Aus direkter Kopplung an die Atmungskette'], a: 0, e: 'ATP → ADP + Pᵢ liefert Energie und das Phosphat.', alt: 1 },
  { q: 'Ein Protein bindet einige hundert Basen hinter einem Promotor, danach sinkt die Transkription des Gens. Was ist die Bindungsstelle?', o: ['Silencer', 'Enhancer', 'Repressor', 'Operon', 'Operator'], a: 0, e: 'Silencer = DNA-Abschnitt, der die Transkription senkt. Der Repressor ist ein Protein, keine Bindungsstelle; Operon/Operator gibt es bei Bakterien.', alt: 1 },
  { q: 'Welches Enzym phosphoryliert Proteine?', o: ['Kinase', 'Phosphatase', 'Phosphorylase', 'Cyclase', 'Polymerase'], a: 0, e: 'Phosphatasen nehmen das Phosphat wieder ab.' }
);

// ===== Tag 3: Prinzipien der Signalweitergabe (Textbook) + passende Kursaufgaben =====
window.BCHAPTERS.find(c => c.id === 'b-sinne').soon = 0;
window.BCHAPTERS.find(c => c.id === 'b-sinne').short = 'Hormone, Ruhe- und Aktionspotenzial, Synapse (Auge und Ohr folgen)';
window.THEORY['b-sinne'] = [
  ['Hormone: Peptid vs. Steroid', `<p>Hormone sind Botenstoffe, von spezialisierten Zellen meist ins Blut abgegeben. Schon kleinste Mengen wirken, meist über die <b>Transkription</b> (welche Proteine mehr oder weniger gebildet werden).</p>
    <table class="tbl"><tr><th></th><th>Peptidhormone</th><th>Steroidhormone</th></tr>
    <tr><td>Bausteine</td><td>Aminosäuren</td><td>Steroid-Ringgerüst, meist aus Cholesterin (Testosteron, Östrogen, Cortisol)</td></tr>
    <tr><td>Löslichkeit</td><td>wasserlöslich, nicht fettlöslich</td><td>fettlöslich, schlecht wasserlöslich (Transportproteine im Blut)</td></tr>
    <tr><td>Rezeptor</td><td><b>außen</b> an der Membran</td><td><b>in der Zelle</b> (Zytoplasma), wandert mit dem Hormon in den Kern</td></tr>
    <tr><td>Weiterleitung</td><td>über <b>Second Messenger</b> (z. B. Ca²⁺ aus dem glatten ER, cAMP); das Hormon ist der First Messenger</td><td>direkt, kein Second Messenger</td></tr>
    <tr><td>Wirkdauer</td><td>kürzer</td><td>meist länger</td></tr></table>
    <p><b>Altfrage:</b> Second Messenger braucht man bei der intrazellulären Signalweiterleitung von <b>Peptidhormonen</b>.</p>`],
  ['Hypothalamus-Hypophysen-Achse', `<p>Hypothalamus (Gehirn) → Hormon → <b>Hypophyse</b> (Hirnanhangsdrüse) → Hormon → Zielorgan → eigentliches Hormon. Beispiele (nicht auswendig): TRH → TSH → Schilddrüsenhormone; CRH → ACTH → Cortisol (Nebenniere); ebenso Sexualhormone (Eierstöcke, Hoden).</p>
    <p>Das Endhormon hemmt Hypophyse und Hypothalamus: <b>negative Rückkopplung</b>.</p>`],
  ['Ruhemembranpotenzial', `<p>Innen ist die Zelle <b>negativ</b> gegenüber außen. Innen viel <b>K⁺</b> (und negative Proteine), außen viel <b>Na⁺ und Cl⁻</b>.</p>
    <ul><li>In Ruhe ist die Membran fast nur für <b>K⁺</b> durchlässig (K⁺-Kanäle). Etwas K⁺ strömt nach außen (chemische Triebkraft), bis die entstehende Spannung es zurückhält (elektrische Triebkraft) = <b>Gleichgewichtspotenzial</b>. Nur sehr wenige Ionen wechseln dabei die Seite.</li>
    <li><b>Na⁺/K⁺-ATPase</b>: pumpt pro Umlauf <b>3 Na⁺ hinaus, 2 K⁺ hinein</b>, gegen beide Gradienten, darum mit ATP. Großer Teil des Grundumsatzes.</li>
    <li>Negativer machen (Hyperpolarisation/stärkere Polarisation): <b>K⁺-Ausstrom</b> oder <b>Cl⁻-Einstrom</b>. Positiver (Depolarisation): Na⁺- oder Ca²⁺-Einstrom.</li></ul>`],
  ['Aktionspotenzial', `<ol><li>Erregende Signale an den Dendriten → Kationen strömen ein → Membran positiver.</li>
    <li>Wird am <b>Axonhügel</b> die <b>Schwelle (ca. −55 mV)</b> erreicht, öffnen <b>spannungsgesteuerte Na⁺-Kanäle</b> → Na⁺ strömt ein, die Zelle wird kurz sogar positiv = <b>Depolarisation</b>. Unterschwellig: kein AP (Alles-oder-nichts).</li>
    <li>Na⁺-Kanäle schließen (inaktiviert), <b>spannungsgesteuerte K⁺-Kanäle</b> öffnen → K⁺ strömt aus = <b>Repolarisation</b>.</li>
    <li>Kurz negativer als vorher = <b>Hyperpolarisation</b>. Dauer insgesamt ca. 1–2 ms.</li></ol>
    <p><b>Refraktärzeit:</b> Na⁺-Kanäle sind nicht sofort wieder aktivierbar. <b>Absolut:</b> gar kein AP möglich. <b>Relativ:</b> nur bei stärkerer Depolarisation als normal ein (kleineres) AP, weil erst ein Teil der Kanäle bereit ist.</p>
    <p>APs sind immer gleich groß → Reizstärke wird über die <b>Frequenz</b> codiert. Nicht jeder Reiz löst ein AP aus.</p>
    <p><b>Altfragen mit Giften/Medikamenten:</b> Na⁺-Kanal-Blocker (z. B. Lidocain) → <b>Depolarisation gehemmt</b>. Verlangsamte Inaktivierung der Na⁺-Kanäle (z. B. Aconitin) → Na⁺ strömt weiter ein → <b>Repolarisation gehemmt</b>.</p>`],
  ['Fortleitung am Axon', `<ul><li>Eingeströmtes Na⁺ verteilt sich und bringt den Nachbarabschnitt über die Schwelle → neues AP dort. Die <b>Refraktärzeit</b> sorgt dafür, dass das AP nur in <b>eine Richtung</b> (weg vom Soma) läuft.</li>
    <li><b>Myelinscheiden</b> (von <b>Schwann-Zellen</b>) isolieren; Na⁺-Kanäle nur an den Lücken (<b>Ranvier-Schnürringe</b>) → AP „springt“ = <b>saltatorische</b> Erregungsleitung, viel schneller.</li></ul>`],
  ['Synapse', `<ul><li>AP am Endknöpfchen → <b>spannungsgesteuerte Ca²⁺-Kanäle</b> öffnen → <b>Ca²⁺-Einstrom</b> → Vesikel entleeren <b>Neurotransmitter</b> (Glutamat, GABA, Serotonin, Acetylcholin) in den synaptischen Spalt. Elektrisch → chemisch.</li>
    <li>Transmitter binden an Rezeptoren der nächsten Zelle (postsynaptisch), die Ionenkanäle öffnen: Kationen → <b>EPSP</b> (erregend), Anionen oder K⁺-Ausstrom → <b>IPSP</b> (hemmend).</li>
    <li>Ein EPSP allein reicht meist nicht: <b>räumliche Summation</b> (viele Dendriten gleichzeitig) oder <b>zeitliche Summation</b> (ein Dendrit schnell hintereinander). Verrechnet wird am Axonhügel.</li>
    <li>Präsynaptisch = Axonseite, postsynaptisch = Dendritenseite.</li></ul>`],
  ['Auge, Ohr, Gleichgewicht', `<p>Kommt, sobald du die Textbook-Kapitel zu den Sinnesorganen lernst.</p>`]
];
window.BCARDS['b-sinne'] = [
  ['Peptidhormone: Löslichkeit und Rezeptor?', 'Wasserlöslich, nicht fettlöslich → Rezeptor außen an der Membran, Weiterleitung über Second Messenger'],
  ['Steroidhormone: Löslichkeit und Rezeptor?', 'Fettlöslich (aus Cholesterin) → durch die Membran, Rezeptor im Zytoplasma, wandert in den Kern'],
  ['Beispiele Second Messenger?', 'cAMP, Ca²⁺ (aus dem glatten ER)'],
  ['Altfrage: Wo braucht man Second Messenger?', 'Intrazelluläre Signalweiterleitung bei Peptidhormonen'],
  ['Wessen Wirkung hält länger an?', 'Steroidhormone (meist länger als Peptidhormone)'],
  ['Hypothalamus-Hypophysen-Achse?', 'Hypothalamus → Hypophyse → Zielorgan; Endhormon hemmt beide (negative Rückkopplung)'],
  ['Ionenverteilung in Ruhe?', 'Innen viel K⁺ und negative Proteine, außen viel Na⁺ und Cl⁻'],
  ['Wodurch entsteht das Ruhepotenzial?', 'Membran in Ruhe fast nur für K⁺ durchlässig; K⁺ strömt aus bis zum Gleichgewicht chemisch = elektrisch'],
  ['Na⁺/K⁺-ATPase?', '3 Na⁺ raus, 2 K⁺ rein pro Umlauf, mit ATP; erhält die Gradienten'],
  ['Was macht die Membran negativer?', 'K⁺-Ausstrom oder Cl⁻-Einstrom'],
  ['Schwellenpotenzial?', 'ca. −55 mV; darunter kein AP (Alles-oder-nichts)'],
  ['Depolarisation durch …', 'Na⁺-Einstrom über spannungsgesteuerte Na⁺-Kanäle'],
  ['Repolarisation durch …', 'K⁺-Ausstrom über spannungsgesteuerte K⁺-Kanäle (Na⁺-Kanäle inaktiviert)'],
  ['Hyperpolarisation?', 'Kurz negativer als das Ruhepotenzial nach dem AP'],
  ['Dauer eines AP?', 'ca. 1–2 ms'],
  ['Absolute vs. relative Refraktärzeit?', 'Absolut: kein AP möglich. Relativ: AP nur bei stärkerer Depolarisation als normal (kleiner)'],
  ['Wie wird Reizstärke codiert?', 'Über die Frequenz der APs (APs sind gleich groß)'],
  ['Altfrage: Na⁺-Kanal-Blocker (Lidocain)?', 'Depolarisation wird gehemmt → keine APs (Lokalanästhesie)'],
  ['Altfrage: Verlangsamte Inaktivierung der Na⁺-Kanäle (Aconitin)?', 'Repolarisation wird gehemmt'],
  ['Warum läuft das AP nur in eine Richtung?', 'Der Abschnitt dahinter ist in der Refraktärzeit'],
  ['Saltatorische Erregungsleitung?', 'AP springt zwischen Ranvier-Schnürringen; Myelin von Schwann-Zellen; schneller'],
  ['Was passiert am Endknöpfchen?', 'Ca²⁺-Einstrom → Vesikel schütten Neurotransmitter aus'],
  ['EPSP und IPSP?', 'EPSP: Kationen-Einstrom, positiver. IPSP: Anionen-Einstrom oder K⁺-Ausstrom, negativer'],
  ['Räumliche vs. zeitliche Summation?', 'Räumlich: viele Synapsen gleichzeitig. Zeitlich: eine Synapse schnell hintereinander'],
  ['Wo wird entschieden, ob ein AP entsteht?', 'Am Axonhügel']
];
window.BQUIZ['b-sinne'] = [
  { q: 'Wodurch wird das Membranpotenzial einer Nervenzelle noch negativer (stärker polarisiert)?', o: ['Ausstrom von Kalium', 'Einstrom von Natrium', 'Ausstrom von Chlorid', 'Einstrom von Calcium', 'Keine der genannten Antworten'], a: 0, e: 'Positive Ladung verlässt die Zelle. Auch Cl⁻-Einstrom würde negativer machen, Cl⁻-Ausstrom dagegen positiver.' },
  { q: 'Ein Lokalanästhetikum blockiert spannungsabhängige Natriumkanäle. Was passiert mit Aktionspotenzialen?', o: ['Die Depolarisation wird gehemmt', 'Sie treten früher auf', 'Die Hyperpolarisation wird verlängert', 'Die Repolarisation wird verstärkt', 'Die Nervenzellen sterben ab'], a: 0, e: 'Ohne Na⁺-Einstrom keine Depolarisation → kein AP → kein Schmerzsignal.', alt: 1 },
  { q: 'Was trifft auf Nervenzellen NICHT zu?', o: ['Jeder aufgenommene Reiz führt zu einem Aktionspotenzial', 'Myelin beschleunigt die Erregungsleitung', 'Die Refraktärzeit lässt das AP am Axon nur in eine Richtung laufen', 'Am Endknöpfchen strömt Calcium ein', 'Beim Erwachsenen sind sie meist in der G0-Phase'], a: 0, e: 'Nur Reize, die die Schwelle (ca. −55 mV) erreichen, lösen ein AP aus.' },
  { q: 'Welche Folge hat die Refraktärzeit beim Aktionspotenzial?', o: ['Ein AP vom Axonhügel läuft am Axon nur in eine Richtung', 'Etwa 1 Sekunde lang ist kein neues AP möglich', 'Das benachbarte AP wird sofort ausgelöst (saltatorisch)', 'Kaliumkanäle können erst danach öffnen', 'Alle Antworten sind richtig'], a: 0, e: 'Der gerade erregte Abschnitt ist nicht erregbar, darum kein Zurücklaufen. Die Refraktärzeit liegt im Millisekundenbereich, nicht bei 1 s.' },
  { q: 'Welches dieser Teilchen gelangt am ehesten durch eine ruhende Nervenzellmembran?', o: ['Kalium', 'Natrium', 'Chlorid', 'Calcium', 'Insulin'], a: 0, e: 'In Ruhe sind vor allem K⁺-Kanäle offen. Insulin ist ein großes Peptid.' },
  { q: 'Was gilt in der relativen Refraktärzeit?', o: ['Ein AP entsteht nur bei stärkerer Depolarisation als normal', 'Alle Natriumkanäle sind inaktiviert', 'Alle Natriumkanäle sind offen', 'Schon die normale Schwelle löst ein AP aus', 'Selbst der stärkste Reiz löst kein AP aus'], a: 0, e: 'Ein Teil der Na⁺-Kanäle ist wieder bereit, darum braucht es mehr. Kein AP trotz stärkstem Reiz = absolute Refraktärzeit.' },
  { q: 'Ein Pflanzengift verlangsamt die Inaktivierung spannungsabhängiger Natriumkanäle. Was folgt daraus?', o: ['Die Repolarisation wird gehemmt', 'Die Depolarisation wird gehemmt', 'Die Hyperpolarisation wird verstärkt', 'Die Polarisation wird gehemmt', 'Die Repolarisation wird verstärkt'], a: 0, e: 'Na⁺ strömt länger ein und hält die Zelle positiv, das Zurück ins Negative wird gebremst (z. B. Aconitin aus Eisenhut).', alt: 1 },
  { q: 'Wo werden „Second Messenger“ am ehesten benötigt?', o: ['Bei der Signalweiterleitung in der Zelle nach Bindung eines Peptidhormons', 'Bei Steroidhormonen in der Zelle', 'Im synaptischen Spalt', 'Bei Ausfall hormonbildender Zellen', 'Zur Synchronisation verschiedener Organe'], a: 0, e: 'Peptidhormone docken außen an, das Signal muss mit cAMP oder Ca²⁺ ins Innere weitergegeben werden.', alt: 1, lvl: 3 },
  { q: 'Wie viele Ionen transportiert die Na⁺/K⁺-ATPase pro Umlauf?', o: ['3 Na⁺ hinaus, 2 K⁺ hinein', '2 Na⁺ hinaus, 3 K⁺ hinein', '1 Na⁺ hinaus, 1 K⁺ hinein', '3 Na⁺ hinein, 2 K⁺ hinaus'], a: 0, e: 'Netto eine positive Ladung nach außen, gegen beide Gradienten, darum mit ATP.' },
  { q: 'Welche Kanäle öffnen am Synapsenendknöpfchen, wenn ein AP ankommt?', o: ['Spannungsgesteuerte Calciumkanäle', 'Spannungsgesteuerte Chloridkanäle', 'Ligandengesteuerte Natriumkanäle', 'Aquaporine'], a: 0, e: 'Ca²⁺-Einstrom löst die Ausschüttung der Neurotransmitter aus.' },
  { q: 'Warum ist die Erregungsleitung an myelinisierten Axonen schneller?', o: ['Das AP springt von Schnürring zu Schnürring (saltatorisch)', 'Myelin enthält mehr Na⁺-Kanäle', 'Myelin leitet Strom wie ein Draht ohne APs', 'Die Refraktärzeit entfällt'], a: 0, e: 'Na⁺-Kanäle sitzen nur an den Ranvier-Schnürringen.' },
  { q: 'Wie wird die Stärke eines Reizes in der Nervenzelle codiert?', o: ['Über die Frequenz der Aktionspotenziale', 'Über die Höhe des Aktionspotenzials', 'Über die Dauer eines einzelnen AP', 'Über die Richtung der Fortleitung'], a: 0, e: 'APs sind nach dem Alles-oder-nichts-Prinzip immer gleich groß.' },
  { q: 'Welche Aussage zu Steroidhormonen trifft zu?', o: ['Ihr Rezeptor liegt im Zytoplasma und wandert in den Kern', 'Sie brauchen cAMP als Second Messenger', 'Sie sind gut wasserlöslich', 'Sie bestehen aus Aminosäuren', 'Sie wirken kürzer als Peptidhormone'], a: 0, e: 'Fettlöslich, gehen durch die Membran, meist längere Wirkung.' },
  { q: 'Was bewirkt das Endhormon einer Hypothalamus-Hypophysen-Achse?', o: ['Es hemmt Hypothalamus und Hypophyse (negative Rückkopplung)', 'Es verstärkt die Freisetzung im Hypothalamus', 'Es wird vom Hypothalamus selbst gebildet', 'Es wirkt nur auf die Hypophyse ein'], a: 0, e: 'So wird verhindert, dass zu viel Hormon gebildet wird.' }
];

// ===== Tag 4: Auge (Biologie) + passende Kursaufgaben =====
(function () {
  const T = window.THEORY['b-sinne'];
  const i = T.findIndex(s => s[0].startsWith('Auge'));
  T.splice(i, 1,
    ['Auge: Iris und Pupille', `<p>Hornhaut und Linse brechen das Licht (siehe Physik, Optik). Die <b>Iris</b> ist die Blende, ihre Öffnung ist die <b>Pupille</b>. Muskeln passen die Größe an: <b>hell → klein</b> (Schutz der Netzhaut), <b>dunkel → groß</b>. Gesteuert vom <b>vegetativen Nervensystem</b>, also nicht willentlich.</p>
      <ul><li><b>Stress</b> („fight or flight“) → weite Pupillen.</li>
      <li>Aktivierende Drogen ahmen Stress nach: <b>Kokain, Amphetamin → große Pupillen</b>.</li>
      <li>Stark beruhigende Drogen: <b>Heroin und andere Opiate → stecknadelkopfgroße Pupillen</b> (wichtig in der Notaufnahme).</li></ul>`],
    ['Netzhaut: Stäbchen und Zapfen', `<p>Die <b>Netzhaut (Retina)</b> kleidet das Auge innen aus. Photorezeptoren: <b>Zapfen</b> und <b>Stäbchen</b>, je mehrere Millionen.</p>
      <table class="tbl"><tr><th></th><th>Zapfen</th><th>Stäbchen</th></tr>
      <tr><td>Wann</td><td>Tag, Helligkeit</td><td>Nacht, Dunkelheit</td></tr>
      <tr><td>Farben</td><td>ja: <b>3 Typen</b> (Blau, Grün, Rot)</td><td>nein, nur ein Typ, alles grau</td></tr>
      <tr><td>Empfindlichkeit</td><td>geringer</td><td>viel höher, Maximum bei <b>grün-blauem</b> Licht</td></tr></table>
      <p><b>Additive Farbmischung:</b> Die Zapfen-Bereiche überlappen, meist werden mehrere gleichzeitig unterschiedlich stark erregt. Weiß = alle drei gleich. <b>Rot + Grün = Gelb</b> (Altfrage). Etwas längere Wellenlänge → Grün weniger, Rot mehr → orange.</p>
      <p><b>Farbsehschwäche:</b> Ein Zapfentyp fällt aus oder arbeitet falsch, z. B. Rot- oder Grünzapfen bei Rot-Grün-Schwäche.</p>
      <p><b>Fies (Altfrage):</b> Höchste Empfindlichkeit für <b>grünes</b> Licht haben die <b>Stäbchen</b>, nicht die Grünzapfen. Rotes Licht nachts (Militär) sehen Stäbchen kaum.</p>`],
    ['Verschaltung und rezeptives Feld', `<p>Photorezeptoren → <b>Bipolarzellen</b> → <b>Ganglienzellen</b>. Die Axone der Ganglienzellen bilden zusammen den <b>Sehnerv</b>.</p>
      <p>Oft laufen Signale vieler Rezeptoren auf wenige Ganglienzellen zusammen. <b>Rezeptives Feld</b> = der Sehbereich (die Photorezeptoren), dessen Information an <b>eine einzelne nachgeschaltete Ganglienzelle</b> geht (Altfrage).</p>
      <ul><li><b>Kleines</b> Feld (bis 1:1) → <b>scharfes</b> Sehen.</li>
      <li><b>Großes</b> Feld → unscharf, aber <b>schwache Lichtreize</b> (Dunkelheit) werden besser bemerkt.</li></ul>`],
    ['Gelber Fleck und blinder Fleck', `<ul><li><b>Gelber Fleck (Makula)</b>: Ort des <b>schärfsten Sehens</b>, höchste <b>Zapfendichte</b>. In seiner Mitte die <b>Fovea</b>: nur Zapfen, keine Stäbchen, Umschaltung 1:1.</li>
      <li><b>Papille</b>: Hier verlassen die Axone als Sehnerv die Netzhaut, und Gefäße (Zentralarterie) treten ein und aus. Keine Photorezeptoren → <b>blinder Fleck</b>. Ursache sind die <b>Axone des Sehnervs</b> (Altfrage), nicht die Gefäße.</li>
      <li>Den blinden Fleck merkt man im Alltag nicht, nur im einäugigen Test. Er liegt im Gesichtsfeld jeweils zur <b>Schläfe hin (temporal)</b>.</li></ul>`],
    ['Ohr und Gleichgewicht', `<p>Kommt, sobald du das Textbook zum Ohr lernst.</p>`]
  );
})();
window.BCHAPTERS.find(c => c.id === 'b-sinne').short = 'Hormone, Nerven, Synapse, Auge (Ohr folgt)';
window.BCARDS['b-sinne'].push(
  ['Pupille bei Helligkeit / Dunkelheit?', 'Hell → klein (Schutz der Netzhaut), dunkel → groß. Vegetativ gesteuert'],
  ['Pupillen bei Kokain oder Amphetamin?', 'Groß (aktivierend, ahmt Stress nach)'],
  ['Pupillen bei Heroin oder Opiaten?', 'Stecknadelkopfgroß'],
  ['Zapfen?', 'Tagsehen und Farbsehen; 3 Typen: Blau-, Grün-, Rotzapfen'],
  ['Stäbchen?', 'Nachtsehen, keine Farben (alles grau), viel lichtempfindlicher'],
  ['Altfrage: Rot + Grün ergibt beim Sehen …', 'Gelb (additive Farbmischung)'],
  ['Altfrage: Welche Zelle ist am empfindlichsten für grünes Licht?', 'Stäbchen (nicht Grünzapfen); Maximum grün-blau'],
  ['Farbsehschwäche?', 'Ein Zapfentyp fällt aus oder ist verschoben, z. B. Grünzapfen → Rot-Grün-Schwäche'],
  ['Verschaltung in der Netzhaut?', 'Photorezeptoren → Bipolarzellen → Ganglienzellen; deren Axone = Sehnerv'],
  ['Altfrage: Rezeptives Feld?', 'Sehbereich, dessen Photorezeptoren an eine einzelne nachgeschaltete Ganglienzelle melden'],
  ['Kleines vs. großes rezeptives Feld?', 'Klein: scharf. Groß: unscharf, aber empfindlich für schwaches Licht'],
  ['Gelber Fleck (Makula)?', 'Schärfstes Sehen, höchste Zapfendichte; Mitte = Fovea (nur Zapfen, 1:1)'],
  ['Papille?', 'Austritt des Sehnervs, Ein- und Austritt der Gefäße'],
  ['Altfrage: Warum entsteht der blinde Fleck?', 'Axone des Sehnervs treten durch die Papille, dort keine Photorezeptoren'],
  ['Wo liegt der blinde Fleck im Gesichtsfeld?', 'Temporal, zur Schläfe hin']
);
window.BQUIZ['b-sinne'].push(
  { q: 'Bei einer Form der Farbsehschwäche sprechen die Grünzapfen eher auf etwas längere Wellenlängen an als normal. Welche Folge ist am ehesten zu erwarten?', o: ['Rot-Grün-Sehschwäche', 'Grünblindheit', 'Rotblindheit', 'Blau-Grün-Sehschwäche', 'Blau-Rot-Sehschwäche'], a: 0, e: 'Grün- und Rotzapfen reagieren dann ähnlicher, Rot und Grün lassen sich schlechter unterscheiden. Blind ist man nicht, der Zapfen arbeitet ja noch (Deuteranomalie).' },
  { q: 'Welche Photorezeptoren ermöglichen das Sehen bei Nacht?', o: ['Stäbchen', 'Zapfen', 'Bipolarzellen', 'Ganglienzellen', 'Oligodendrozyten'], a: 0, e: 'Bipolar- und Ganglienzellen sind nachgeschaltete Nervenzellen, Oligodendrozyten bilden Myelin im ZNS.' },
  { q: 'Die Einnahme welcher Substanz führt am ehesten zu sehr weiten Pupillen?', o: ['Amphetamin', 'Heroin', 'Morphin', 'Alkohol', 'Cannabis'], a: 0, e: 'Aktivierende Drogen ahmen die Stressreaktion nach. Opiate wie Heroin und Morphin machen die Pupillen eng.', alt: 1 },
  { q: 'Was trifft am ehesten auf den gelben Fleck zu?', o: ['Dort sind die Zapfen besonders dicht', 'Dort treten Sehnerv und Gefäße aus', 'Dort finden sich fast nur Stäbchen', 'Dort entsteht ein Bereich, in dem man nichts sieht', 'Er ist eine Pigmentierung der Linse'], a: 0, e: 'Makula = schärfstes Sehen. Nerv, Gefäße und Lücke im Sichtfeld gehören zur Papille (blinder Fleck).' },
  { q: 'Welche Zellen der Netzhaut haben die höchste Empfindlichkeit für grünes Licht?', o: ['Stäbchen', 'Grünzapfen', 'Rotzapfen', 'Blauzapfen', 'Ganglienzellen'], a: 0, e: 'Stäbchen sind aufs Nachtsehen spezialisiert und viel empfindlicher, Maximum bei grün-blau.', alt: 1 },
  { q: 'Licht erregt Rot- und Grünzapfen etwa gleich stark, die Blauzapfen kaum. Welche Farbe sieht man?', o: ['Gelb', 'Weiß', 'Braun', 'Violett', 'Grau'], a: 0, e: 'Additive Farbmischung: Rot + Grün = Gelb. Weiß wäre, wenn alle drei gleich stark erregt werden.', alt: 1 },
  { q: 'Was beschreibt ein rezeptives Feld im menschlichen Auge?', o: ['Den Sehbereich, aus dem Photorezeptoren ihre Information an eine einzelne Ganglienzelle weitergeben', 'Die Fläche des gelben Flecks', 'Den Bereich des Gesichtsfelds, den beide Augen sehen', 'Die Öffnung der Iris', 'Die Austrittsstelle des Sehnervs'], a: 0, e: 'Kleine Felder ergeben scharfes Sehen, große Felder machen empfindlicher für schwaches Licht.', alt: 1 },
  { q: 'Wodurch entsteht der blinde Fleck?', o: ['Die Axone des Sehnervs verlassen dort die Netzhaut, Photorezeptoren fehlen', 'Die Zentralarterie verdeckt die Rezeptoren', 'Dort liegen nur Stäbchen', 'Die Linse ist dort getrübt', 'Die Iris schattet ihn ab'], a: 0, e: 'An der Papille treten zwar auch Gefäße durch, die Ursache sind aber die Axone des Sehnervs.', alt: 1 },
  { q: 'Wie ist der Weg des Lichtsignals in der Netzhaut?', o: ['Photorezeptor → Bipolarzelle → Ganglienzelle → Sehnerv', 'Ganglienzelle → Bipolarzelle → Photorezeptor → Sehnerv', 'Photorezeptor → Ganglienzelle → Bipolarzelle → Sehnerv', 'Bipolarzelle → Photorezeptor → Sehnerv', 'Photorezeptor → direkt in den Sehnerv'], a: 0, e: 'Die Axone der Ganglienzellen bilden zusammen den Sehnerv.' },
  { q: 'Was gilt in der Fovea?', o: ['Nur Zapfen, Umschaltung auf Ganglienzellen etwa 1:1', 'Nur Stäbchen, große rezeptive Felder', 'Keine Photorezeptoren', 'Hier tritt der Sehnerv aus', 'Gleich viele Stäbchen wie Zapfen'], a: 0, e: 'Darum ist sie die Stelle der größten Sehschärfe.' }
);

// ===== Tag 5: Ohr + Gleichgewichtsorgan + passende Kursaufgaben (eigene Formulierungen) =====
(function () {
  const T = window.THEORY['b-sinne'];
  const i = T.findIndex(s => s[0].startsWith('Ohr und Gleichgewicht'));
  T.splice(i, 1,
    ['Ohr: Aufbau und Weg des Schalls', `<table class="tbl"><tr><th>Teil</th><th>Bestandteile</th><th>Aufgabe</th></tr>
      <tr><td><b>Äußeres Ohr</b></td><td>Ohrmuschel, äußerer Gehörgang, endet am <b>Trommelfell</b></td><td>Schallleitung</td></tr>
      <tr><td><b>Mittelohr</b></td><td>luftgefüllte <b>Paukenhöhle</b>, <b>Gehörknöchelchen</b> Hammer → Amboss → Steigbügel</td><td>Schall weiterleiten und <b>verstärken</b>, denn die Cochlea ist mit Flüssigkeit gefüllt und braucht mehr Kraft</td></tr>
      <tr><td><b>Innenohr</b></td><td><b>Hörschnecke (Cochlea)</b> und <b>Gleichgewichtsorgan</b></td><td>Umwandlung in elektrische Signale</td></tr></table>
      <p>Weg: Schall → Trommelfell schwingt → Hammer, Amboss, Steigbügel → Steigbügel sitzt am <b>ovalen Fenster</b> (Membran) → Flüssigkeit der Cochlea schwingt → <b>Haarzellen</b>: ihre Härchen (<b>Stereozilien</b>, aus Zytoskelett) werden ausgelenkt → elektrisches Signal → <b>Hörnerv</b> → Gehirn.</p>
      <p>Verschiedene Haarzellen sind für verschiedene <b>Frequenzen</b> zuständig (manche nur tiefe, andere nur hohe Töne).</p>`],
    ['Ohrtrompete und Druckausgleich', `<p>Die <b>Eustachische Röhre</b> (auch <b>Tuba auditiva</b>, Ohrtrompete, Tube) verbindet das <b>Mittelohr (Paukenhöhle) mit dem Rachen</b>. Nur so ist ein <b>Druckausgleich</b> möglich. Wäre die Paukenhöhle geschlossen, würde sich ihr Volumen bei Druckänderung ändern (Gasgesetze) und das Trommelfell könnte reißen.</p>
      <ul><li><b>Tauchen</b>: Umgebungsdruck steigt, Wasser drückt das Trommelfell ins Mittelohr. Nase zuhalten und pressen drückt Luft über die Tube ins Mittelohr und entlastet das Trommelfell.</li>
      <li><b>Mittelohrentzündung</b>: Erreger steigen aus dem Rachen über die Tube ins Mittelohr auf.</li></ul>`],
    ['Hörstörungen und Hörtest', `<table class="tbl"><tr><th></th><th>Schallleitungsstörung</th><th>Schallempfindungsstörung</th></tr>
      <tr><td>Wo?</td><td>äußeres Ohr oder Mittelohr</td><td>Innenohr oder Hörnerv</td></tr>
      <tr><td>Beispiele</td><td>Trommelfellriss, Mittelohrentzündung</td><td>Lärmschaden: Haarzellen irreversibel geschädigt (Altfrage)</td></tr>
      <tr><td>Luftleitung (Kopfhörer)</td><td><b>reduziert</b></td><td><b>reduziert</b></td></tr>
      <tr><td>Knochenleitung (Gerät hinter der Ohrmuschel)</td><td><b>normal</b>, denn der Knochen leitet direkt zum intakten Innenohr</td><td><b>reduziert</b></td></tr></table>
      <p><b>Tonaudiogramm:</b> Für verschiedene Frequenzen wird das Defizit in dB gemessen, die Nulllinie ist normales Hören. Innenohrschäden können auch nur einzelne Frequenzen betreffen, z. B. nur hohe: Dann fallen beide Kurven erst bei hohen Frequenzen <b>gemeinsam</b> ab.</p>`],
    ['Gleichgewichtsorgan', `<p>Das <b>Gleichgewichtsorgan (Vestibularorgan)</b> ist Teil des Innenohrs, auf jeder Seite eins. Es besteht aus <b>drei Bogengängen</b> und <b>zwei Maculaorganen</b>.</p>
      <table class="tbl"><tr><th></th><th>Bogengänge</th><th>Maculaorgane</th></tr>
      <tr><td>Messen</td><td><b>Drehbeschleunigung</b> (Rotation); drei Bögen in verschiedene Richtungen</td><td><b>Linearbeschleunigung</b> (vor, zurück, hoch, runter, rechts, links) und die <b>statische Kopfhaltung</b> über die Erdbeschleunigung</td></tr>
      <tr><td>Lage</td><td>oben im Innenohr</td><td>in den Aufweitungen <b>Utriculus und Sacculus</b> an der Basis der Bogengänge (Altfrage: dort werden Linearbeschleunigungen gemessen)</td></tr></table>
      <p><b>Prinzip:</b> Die Bogengänge sind mit <b>Endolymphe</b> gefüllt und mit Haarzellen ausgekleidet. Dreht sich der Kopf, bleibt die Flüssigkeit wegen ihrer <b>Trägheit</b> zurück, die festgewachsenen Haarzellen drehen mit. Die Härchen werden ausgelenkt → elektrisches Signal → <b>Gleichgewichtsnerv (Nervus vestibularis)</b> → Gehirn.</p>
      <p><b>Nur Beschleunigung wird wahrgenommen.</b> Bei konstanter Drehung oder gleichförmiger Fahrt (Zug, Flugzeug) spürt man nur Anfang und Ende. Schwindel bei konstanter Drehung kommt daher, dass Augen und Gleichgewichtsorgan widersprüchliche Signale senden. Mit geschlossenen Augen spürt man eine konstante Drehung nicht.</p>
      <p><b>Altfrage:</b> Nach dem Drehen auf einem Stuhl und plötzlichem Anhalten fühlt man sich weiterdrehen. Gereizt werden die <b>Haarzellen</b> (der Bogengänge), denn sie werden bei Beginn und Ende einer Bewegung erregt.</p>`]
  );
})();
window.BCHAPTERS.find(c => c.id === 'b-sinne').short = 'Hormone, Nerven, Synapse, Auge, Ohr, Gleichgewicht';
window.BCARDS['b-sinne'].push(
  ['Drei Teile des Ohrs?', 'Äußeres Ohr (bis Trommelfell), Mittelohr (Paukenhöhle, Gehörknöchelchen), Innenohr (Cochlea + Gleichgewichtsorgan)'],
  ['Gehörknöchelchen in Reihenfolge?', 'Hammer → Amboss → Steigbügel; liegen im Mittelohr'],
  ['Wo überträgt der Steigbügel auf die Cochlea?', 'Am ovalen Fenster (Membran)'],
  ['Aufgabe des Mittelohrs?', 'Schall weiterleiten und verstärken (Cochlea ist flüssigkeitsgefüllt)'],
  ['Wie entsteht das Hörsignal?', 'Schwingung lenkt Härchen (Stereozilien) der Haarzellen aus → elektrisches Signal → Hörnerv'],
  ['Tuba auditiva (Eustachische Röhre)?', 'Verbindet Mittelohr mit dem Rachen → Druckausgleich'],
  ['Wie gelangen Erreger bei Mittelohrentzündung ins Ohr?', 'Aus dem Rachen über die Eustachische Röhre'],
  ['Schallleitungsstörung?', 'Äußeres Ohr oder Mittelohr; Luftleitung reduziert, Knochenleitung normal'],
  ['Schallempfindungsstörung?', 'Innenohr oder Hörnerv (z. B. Lärmschaden der Haarzellen); Luft- und Knochenleitung reduziert'],
  ['Gleichgewichtsorgan: Bestandteile?', '3 Bogengänge + 2 Maculaorgane; Teil des Innenohrs'],
  ['Bogengänge messen …', 'Drehbeschleunigung (Rotation)'],
  ['Altfrage: Utriculus und Sacculus messen …', 'Linearbeschleunigung (Maculaorgane); außerdem statische Kopfhaltung'],
  ['Warum werden die Haarzellen im Bogengang ausgelenkt?', 'Endolymphe bleibt wegen Trägheit zurück, Haarzellen drehen mit'],
  ['Spürt man eine konstante Drehung?', 'Nein, nur Beschleunigung (Anfang und Ende)'],
  ['Altfrage: Weiterdrehgefühl nach dem Drehstuhl reizt …', 'die Haarzellen (der Bogengänge)'],
  ['Nerv des Gleichgewichtsorgans?', 'Nervus vestibularis (Gleichgewichtsnerv)']
);
window.BQ_OHR = window.BQUIZ['b-sinne'].length;
window.BQUIZ['b-sinne'].push(
  { q: 'Welche zwei grundlegenden Formen von Hörstörungen unterscheidet man?', o: ['Schallleitungsstörung und Schallempfindungsstörung', 'Schallsendestörung und Schalleindrucksstörung', 'Schallnervenstörung und Schallknochenstörung', 'Schalldiskriminations- und Schallrekrutierungsstörung', 'Frequenzstörung und Lautstärkestörung'], a: 0, e: 'Leitung = äußeres Ohr oder Mittelohr. Empfindung = Innenohr oder Hörnerv.' },
  { q: 'In welchem Teil des Ohrs liegen Hammer, Amboss und Steigbügel?', o: ['Mittelohr', 'Innenohr', 'Hörschnecke', 'Bogengänge', 'äußerer Gehörgang'], a: 0, e: 'Die Gehörknöchelchen liegen in der Paukenhöhle des Mittelohrs.' },
  { q: 'Worauf beruht die Reizaufnahme im Gleichgewichtsorgan?', o: ['Auslenkung der Härchen von Haarzellen', 'Umwandlung von Rhodopsin', 'Aktivierung von Chemorezeptoren', 'Schwingung von Hammer, Amboss und Steigbügel', 'Druckmessung durch Hautrezeptoren'], a: 0, e: 'Wie in der Cochlea: Haarzellen, deren Härchen hier durch die träge Endolymphe ausgelenkt werden.' },
  { q: 'Zu welcher Struktur gehören die Bogengänge?', o: ['Vestibularorgan (Gleichgewichtsorgan)', 'Mittelohr', 'Hörschnecke', 'Paukenhöhle', 'äußeres Ohr'], a: 0, e: 'Gleichgewichtsorgan = 3 Bogengänge + 2 Maculaorgane, Teil des Innenohrs.' },
  { q: 'Welche Verbindung stellt die Tuba auditiva her?', o: ['Mittelohr mit dem Rachen', 'Innenohr mit dem Gehirn', 'äußeres Ohr mit dem Mittelohr', 'Cochlea mit dem Gleichgewichtsorgan', 'Mittelohr mit der Nasennebenhöhle'], a: 0, e: 'Eustachische Röhre: ermöglicht Druckausgleich, aber auch Weg für Erreger bei Mittelohrentzündung.' },
  { q: 'Bei einem Hörtest ist die Luftleitung deutlich reduziert, die Knochenleitung aber normal. Wo liegt die Störung am ehesten?', o: ['Im äußeren Ohr oder Mittelohr', 'In den Haarzellen der Cochlea', 'Im Hörnerv', 'Im Gleichgewichtsorgan', 'In der Hörrinde'], a: 0, e: 'Knochenleitung normal → Innenohr intakt → Schallleitungsstörung.' },
  { q: 'Ein Musiker hat nach jahrelanger Lärmbelastung ein Hördefizit. Was ist am ehesten zu erwarten?', o: ['Luft- und Knochenleitung sind reduziert', 'Nur die Luftleitung ist reduziert', 'Nur die Knochenleitung ist reduziert', 'Das Trommelfell ist gerissen', 'Die Tuba auditiva ist verschlossen'], a: 0, e: 'Lärm schädigt die Haarzellen irreversibel → Schallempfindungsstörung → beides reduziert.', alt: 1 },
  { q: 'Was messen die Maculaorgane in Utriculus und Sacculus?', o: ['Linearbeschleunigungen und die Kopfhaltung', 'Drehbeschleunigungen', 'Schallfrequenzen', 'Den Druck im Mittelohr', 'Konstante Geschwindigkeiten'], a: 0, e: 'Bogengänge: Drehung. Maculaorgane: geradlinige Beschleunigung, über die Erdbeschleunigung auch die statische Kopfhaltung.', alt: 1 },
  { q: 'Eine Person wird auf einem Drehstuhl gedreht. Nach plötzlichem Anhalten fühlt sie sich weiterdrehen. Was wird dabei gereizt?', o: ['Haarzellen der Bogengänge', 'Zapfen der Netzhaut', 'Haarzellen der Cochlea', 'Gehörknöchelchen', 'Maculaorgane durch die Schwerkraft'], a: 0, e: 'Beim Abbremsen bewegt sich die träge Endolymphe weiter und lenkt die Härchen aus.', alt: 1 },
  { q: 'Ein Zug fährt 20 Minuten mit konstant 200 km/h geradeaus und ohne Erschütterungen. Was registriert das Gleichgewichtsorgan in dieser Zeit?', o: ['Keine Bewegung', 'Eine Linearbewegung über die Maculaorgane', 'Eine Drehung über die Bogengänge', 'Eine dauerhafte Reizung aller Haarzellen', 'Nur die Geschwindigkeit, nicht die Richtung'], a: 0, e: 'Nur Beschleunigungen werden wahrgenommen, also Anfahren und Bremsen.' },
  { q: 'Warum schwingt das Mittelohr den Schall nicht nur weiter, sondern verstärkt ihn?', o: ['Die Cochlea ist mit Flüssigkeit gefüllt, die mehr Kraft zum Schwingen braucht', 'Der Hörnerv braucht ein stärkeres Signal', 'Das Trommelfell dämpft den Schall', 'Die Paukenhöhle ist mit Flüssigkeit gefüllt', 'Die Ohrmuschel schwächt den Schall ab'], a: 0, e: 'Luft → Flüssigkeit: Dafür braucht es mehr Kraft, die Gehörknöchelchen übertragen auf das kleine ovale Fenster.' }
);

// ===== Tag 6 (23.12.): Klassische Genetik, Teil 1 (Mendel, intermediär, kodominant) =====
window.BCHAPTERS.find(c => c.id === 'b-genetik').soon = 0;
window.THEORY['b-genetik'] = [
  ['Grundbegriffe', `<p>Mendels Regeln gelten für <b>diploide</b> Lebewesen mit geschlechtlicher Fortpflanzung über haploide Keimzellen und nur für <b>monogene</b> Merkmale (ein Gen bestimmt das Merkmal). Größe oder Hautfarbe sind <b>polygen</b>: Da gelten die Regeln nicht.</p>
    <ul><li><b>Allele</b> = Varianten desselben Gens. Von jedem Gen hat man 2 Allele, eins vom Vater, eins von der Mutter.</li>
    <li><b>homozygot</b> (reinerbig): beide Allele gleich (AA oder aa). <b>heterozygot</b> (mischerbig): verschieden (Aa).</li>
    <li><b>Genotyp</b> = Allelkombination (AA, Aa, aa). <b>Phänotyp</b> = was man sieht (rot, weiß).</li>
    <li><b>dominant</b> setzt sich durch (großer Buchstabe), <b>rezessiv</b> zeigt sich nur homozygot (kleiner Buchstabe).</li>
    <li>P-Generation = Eltern (Parental), F1, F2 = 1. und 2. Tochtergeneration (Filial).</li>
    <li>Jede Keimzelle bekommt pro Gen <b>nur ein</b> Allel.</li></ul>`],
  ['1. Regel: Uniformität', `<p>Kreuzt man zwei <b>reinerbige</b> Eltern, die sich in einem Merkmal unterscheiden (AA × aa), sind <b>alle F1-Nachkommen gleich</b>: genotypisch alle Aa, phänotypisch alle dominant (beim intermediären Erbgang alle die Mischform).</p>
    <p class="muted">Wichtig: Uniform heißt „alle gleich“, nicht „wie ein Elternteil“.</p>`],
  ['2. Regel: Spaltung', `<p>Kreuzt man zwei <b>Heterozygote</b> (Aa × Aa, also F1 × F1), spaltet die F2 auf:</p>
    <table class="tbl"><tr><th></th><th>A</th><th>a</th></tr><tr><th>A</th><td>AA</td><td>Aa</td></tr><tr><th>a</th><td>Aa</td><td>aa</td></tr></table>
    <ul><li><b>Genotypen immer 1 : 2 : 1</b> (AA : Aa : aa).</li>
    <li><b>Phänotypen</b> hängen vom Erbgang ab: dominant-rezessiv <b>3 : 1</b>, intermediär oder kodominant <b>1 : 2 : 1</b>.</li>
    <li>Das rezessive Merkmal der P-Generation taucht in der F2 wieder auf (bei aa).</li>
    <li>Die Zahlen sind Durchschnittswerte bei vielen Nachkommen. Jedes Kind ist ein neuer Münzwurf.</li></ul>
    <p><b>Rückkreuzung (Testkreuzung):</b> Aa × aa → 1 : 1. So findet man heraus, ob ein dominant aussehendes Tier AA oder Aa ist.</p>`],
  ['3. Regel: Unabhängigkeit (dihybrid)', `<p>Zwei Merkmale auf <b>verschiedenen Chromosomen</b> werden unabhängig vererbt (zufällige Verteilung in der Meiose). Dadurch entstehen in der F2 auch <b>neue Kombinationen</b>, die es bei den Eltern nicht gab.</p>
    <ul><li>P: AABB × aabb (oder AAbb × aaBB, egal) → F1 alle AaBb, uniform.</li>
    <li>F1 bildet 4 Keimzelltypen: AB, Ab, aB, ab → 4 × 4 = 16 Kästchen.</li>
    <li>F2 Phänotypen <b>9 : 3 : 3 : 1</b> = dominant/dominant : dominant/rezessiv : rezessiv/dominant : rezessiv/rezessiv.</li></ul>
    <p><b>Rechentrick:</b> Merkmale einzeln rechnen und <b>multiplizieren</b>. Aa × Aa → dominant 3/4, rezessiv 1/4. „Dominant und rezessiv“ = 3/4 · 1/4 = 3/16 = 18,75 %. Beide rezessiv = 1/16 = 6,25 %. Beide dominant = 9/16 = 56,25 %.</p>`],
  ['Intermediär und kodominant', `<ul><li><b>Intermediär</b> (unvollständig dominant): Heterozygote zeigen eine <b>Mischform</b> (rot × weiß → rosa). F1 uniform rosa, F2 rot : rosa : weiß = <b>1 : 2 : 1</b>.</li>
    <li><b>Kodominant</b>: Beide Allele zeigen sich <b>nebeneinander in Reinform</b> (runde UND eckige Stacheln, keine Mischform). F2 ebenfalls <b>1 : 2 : 1</b>.</li>
    <li>Wichtigstes Beispiel: <b>Blutgruppen</b>. A und B sind kodominant (AB), A und B sind dominant über 0.</li></ul>
    <p><b>Erkennen:</b> F2 im Verhältnis 1 : 2 : 1 bei den Phänotypen → nicht dominant-rezessiv, sondern intermediär oder kodominant. Zeigen Nachkommen beide Elternvarianten gleichzeitig → kodominant.</p>`],
  ['Penetranz', `<p><b>Penetranz</b> = Anteil der Träger eines Genotyps, die das Merkmal auch wirklich zeigen. Rechnung: Wahrscheinlichkeit für den Genotyp × Penetranz.</p>
    <p>Beispiel: dominant, Penetranz 80 %, beide Eltern Aa → Genotyp mit A: 3/4 → zeigen es: 3/4 · 0,8 = 60 %.</p>`],
  ['Kommt noch', `<p>Erbgänge beim Menschen und Stammbäume, X-chromosomal und mitochondrial, Blutgruppen-Vererbung, Hardy-Weinberg und genetische Beratung: Das baue ich ein, sobald du diese Textbook-Teile gelernt hast. Die passenden Kursaufgaben habe ich schon gelesen.</p>`]
];
window.BCARDS['b-genetik'] = [
  ['Für welche Merkmale gelten die Mendelschen Regeln?', 'Monogene Merkmale bei diploiden, sich geschlechtlich fortpflanzenden Lebewesen'],
  ['Allel?', 'Variante eines Gens; man hat je Gen 2 (eins von jedem Elternteil)'],
  ['homozygot / heterozygot?', 'reinerbig (AA, aa) / mischerbig (Aa)'],
  ['Genotyp vs. Phänotyp?', 'Allelkombination vs. sichtbares Merkmal'],
  ['1. Mendelsche Regel?', 'Uniformität: reinerbig × reinerbig (verschieden) → F1 alle gleich (Aa)'],
  ['2. Mendelsche Regel?', 'Spaltung: Aa × Aa → Genotypen 1:2:1; Phänotypen 3:1 (dominant-rezessiv) bzw. 1:2:1 (intermediär/kodominant)'],
  ['3. Mendelsche Regel?', 'Unabhängigkeit: Gene auf verschiedenen Chromosomen werden unabhängig vererbt → F2 9:3:3:1, neue Kombinationen'],
  ['Keimzelltypen von AaBb?', '4: AB, Ab, aB, ab'],
  ['AaBb × AaBb: Anteil dominant/rezessiv (z. B. A_bb)?', '3/4 · 1/4 = 3/16 = 18,75 %'],
  ['Rückkreuzung Aa × aa?', '1 : 1 (Testkreuzung: verrät, ob AA oder Aa)'],
  ['Intermediär?', 'Heterozygote zeigen Mischform (rot × weiß → rosa); F2 1:2:1'],
  ['Kodominant?', 'Beide Allele zeigen sich in Reinform nebeneinander (Blutgruppe AB); F2 1:2:1'],
  ['Phänotypen F2 1:2:1 bedeutet …', 'nicht dominant-rezessiv, sondern intermediär oder kodominant'],
  ['Penetranz?', 'Anteil der Genotyp-Träger, die das Merkmal zeigen; Wahrscheinlichkeit = Genotyp-W. × Penetranz']
];
window.BQUIZ['b-genetik'] = [
  { q: 'Zwei reinerbige Pflanzen werden gekreuzt. In der F2 zeigen sich die Phänotypen im Verhältnis 1 : 2 : 1. Welcher Erbgang kommt am ehesten in Frage?', o: ['Kodominant oder intermediär', 'Dominant-rezessiv', 'Nur rezessiv', 'Mitochondrial', 'Keine der genannten Antworten'], a: 0, e: 'Dominant-rezessiv gäbe 3 : 1. Nur wenn Heterozygote anders aussehen als beide Homozygoten (Mischform oder beide Varianten), sieht man 1 : 2 : 1.' },
  { q: 'Zwei reinerbige Hunde, einer mit langem, einer mit kurzem Fell, werden gekreuzt. Kurz ist rezessiv. Wie verteilen sich die Phänotypen in der F2?', o: ['lang : kurz = 3 : 1', 'lang : kurz = 1 : 3', 'lang : mittel : kurz = 1 : 2 : 1', 'alle lang', 'lang : kurz = 1 : 1'], a: 0, e: 'F1 alle Ll (lang). F1 × F1 → LL, Ll, Ll, ll → 3 lang : 1 kurz.' },
  { q: 'Bei einer Pflanze ist die Blütenfarbe gelb rezessiv gegenüber violett. Zwei reinerbige Pflanzen (gelb × violett) werden gekreuzt, dann die F1 untereinander. Wie lautet das Verhältnis gelb : violett in der F2?', o: ['1 : 3', '3 : 1', '1 : 2 : 1', '0 : 4', '1 : 1'], a: 0, e: 'Achtung auf die Reihenfolge in der Frage: gelb (rezessiv) ist 1 Teil, violett 3 Teile.' },
  { q: 'Zwei reinerbige Individuen werden gekreuzt. Alle Nachkommen zeigen beide Varianten der Eltern nebeneinander, ohne Mischform. Welcher Erbgang liegt vor?', o: ['Kodominant', 'Intermediär', 'Dominant-rezessiv', 'Polygen', 'Mitochondrial'], a: 0, e: 'Beide Allele in Reinform nebeneinander = kodominant (wie Blutgruppe AB). Mischform wäre intermediär.' },
  { q: 'Bei einer Blume vererbt sich die Farbe intermediär (rot × weiß → rosa). Zwei rosa Pflanzen werden gekreuzt. Welcher Anteil der Nachkommen blüht rosa?', o: ['50 %', '25 %', '75 %', '100 %', '0 %'], a: 0, e: 'Rr × Rr → RR : Rr : rr = 1 : 2 : 1; rosa = Rr = 2/4.' },
  { q: 'Glattes Haar (h) ist rezessiv gegenüber lockigem (H). Zwei Tiere haben Nachkommen mit glattem und mit lockigem Haar. Was kann auf die Eltern zutreffen?', o: ['Beide sind lockig', 'Beide sind reinerbig lockig', 'Einer ist reinerbig glatt, einer reinerbig lockig', 'Die Eltern vererben intermediär', 'Keine der Antwortmöglichkeiten ist richtig'], a: 0, e: 'Hh × Hh gibt lockige und glatte Nachkommen. Reinerbig × reinerbig wäre uniform. (Auch Hh × hh wäre möglich, steht aber nicht zur Wahl.)' },
  { q: 'Reinerbige gelbe, runde Erbsen werden mit reinerbigen grünen, kantigen gekreuzt (gelb und rund dominant, unabhängig vererbt). Wie sieht die F1 aus?', o: ['Alle gelb und rund', '9 : 3 : 3 : 1', 'Gelb-rund : grün-kantig = 1 : 1', '3 : 1', 'Alle grün und kantig'], a: 0, e: 'Uniformitätsregel: F1 alle GgRr → alle zeigen die dominanten Merkmale. 9 : 3 : 3 : 1 erst in der F2.', alt: 1 },
  { q: 'Zwei Mäuse, beide heterozygot für Fellfarbe (grau dominant über weiß) und Schwanzlänge (lang dominant über kurz), Gene auf verschiedenen Chromosomen. Welcher Anteil der Nachkommen ist grau mit kurzem Schwanz?', o: ['18,75 %', '56,25 %', '6,25 %', '25 %', '37,5 %'], a: 0, e: 'grau 3/4 · kurz 1/4 = 3/16 = 18,75 %.', alt: 1 },
  { q: 'Ein dominantes Allel hat eine Penetranz von 80 %. Beide Eltern sind heterozygot. Wie groß ist die Wahrscheinlichkeit, dass ein Kind das Merkmal zeigt?', o: ['60 %', '75 %', '80 %', '40 %', '20 %'], a: 0, e: 'Mindestens ein A: 3/4. Davon zeigen es 80 %: 0,75 · 0,8 = 0,6.' },
  { q: 'Welche Aussage zur F2-Generation nach Mendel ist falsch?', o: ['Die Genotypen spalten bei dominant-rezessivem Erbgang 3 : 1 auf', 'Das rezessive Merkmal der P-Generation taucht wieder auf', 'Die Genotypen spalten 1 : 2 : 1 auf', 'Die Verhältnisse gelten nur im Durchschnitt vieler Nachkommen', 'Die F2 entsteht aus F1 × F1'], a: 0, e: 'Genotypen sind immer 1 : 2 : 1. 3 : 1 gilt für die Phänotypen.' }
];

// ===== Tag 7 (24.12.): Klassische Genetik, Teil 2 (Erbgänge, Stammbäume, Blutgruppen, Rhesus, Hardy-Weinberg) =====
(() => {
  const T = window.THEORY['b-genetik'], i = T.findIndex(s => s[0] === 'Kommt noch');
  const NEW = [
    ['Erbgänge beim Menschen: Überblick', `<p>44 <b>Autosomen</b> (22 Paare) + 2 <b>Gonosomen</b> (XX oder XY). Autosomale Erbgänge folgen Mendel, das Geschlecht spielt keine Rolle. Daneben gibt es <b>gonosomale</b> (in Aufgaben fast immer X) und <b>mitochondriale</b> Erbgänge.</p>
      <table class="tbl"><tr><th>Erbgang</th><th>Im Stammbaum</th></tr>
      <tr><td>autosomal-dominant</td><td>in jeder Generation, jede kranke Person hat einen kranken Elternteil, beide Geschlechter, Vater → Sohn möglich</td></tr>
      <tr><td>autosomal-rezessiv</td><td>überspringt Generationen: krankes Kind mit gesunden Eltern, beide Geschlechter, eher wenige Kranke</td></tr>
      <tr><td>X-chromosomal-rezessiv</td><td>fast nur Männer, gesunde Eltern (Mutter Konduktorin), nie Vater → Sohn</td></tr>
      <tr><td>mitochondrial</td><td>kranke Mutter → (fast) alle Kinder, unterschiedlich stark; kranker Vater → kein Kind</td></tr></table>
      <p class="muted">Genotypen stehen im Stammbaum nie. Man sieht nur gesund oder krank und nimmt den <b>wahrscheinlichsten</b> Erbgang („am ehesten“).</p>`],
    ['Autosomal-dominant', `<ul><li>Schon <b>heterozygot krank</b> (Aa). Meist ein defektes Protein, bei dem ein Allel für den Funktionsverlust reicht.</li>
      <li>Aa × aa → <b>50 %</b> krank. Aa × Aa → <b>75 %</b>. AA × aa → <b>100 %</b> (Uniformität).</li>
      <li>Ob Vater oder Mutter krank ist, ist egal.</li>
      <li>Erkennen: Jede kranke Person hat einen kranken Elternteil; zwei gesunde Eltern haben nie ein krankes Kind; Krankheit in jeder Generation; keine auffällige Häufung bei einem Geschlecht.</li></ul>`],
    ['Autosomal-rezessiv', `<ul><li>Nur <b>aa</b> ist krank. Aa ist gesund, aber <b>Anlageträger</b> (Konduktor).</li>
      <li>Aa × Aa → Genotypen 1 : 2 : 1, <b>25 %</b> krank. Ein <b>gesundes</b> Kind davon ist zu <b>2/3</b> Anlageträger.</li>
      <li>aa × AA → alle Aa: keiner krank, alle Anlageträger. aa × Aa → 50 % krank.</li>
      <li>Erkennen: Krankes Kind bei gesunden Eltern (Generation übersprungen). Beide Eltern müssen dann Anlageträger sein.</li>
      <li><b>Blutsverwandtschaft</b> (z. B. Cousin und Cousine) erhöht das Risiko: Ein gemeinsamer Vorfahre reicht als Quelle des Allels.</li></ul>`],
    ['X-chromosomal', `<p><b>Rezessiv:</b> Frauen nur bei XᵃXᵃ krank, XᴬXᵃ = Konduktorin. Männer haben nur ein X: Xᵃ Y ist immer krank, das Y gleicht nichts aus.</p>
      <ul><li>Konduktorin × gesunder Mann → Söhne <b>50 %</b> krank, Töchter 50 % Konduktorin, keine Tochter krank.</li>
      <li>Kranker Mann × gesunde Frau → <b>alle Töchter Konduktorinnen</b>, kein Sohn krank (Söhne bekommen sein Y).</li>
      <li>Kein Vater-Sohn-Weg! Erkennen: fast nur Männer, Brüder Kranker oft gesund, viele Personen nötig.</li>
      <li>Beispiele: Hämophilie, <b>Rot-Grün-Sehschwäche</b> (ca. 9 % der Männer, 0,8 % der Frauen: Männer q, Frauen q²).</li></ul>
      <p><b>Dominant:</b> kranker Vater → alle Töchter krank, alle Söhne gesund. Kranke (heterozygote) Mutter → je 50 % Söhne und Töchter. Spielt in Stammbaum-Aufgaben kaum eine Rolle.</p>`],
    ['Mitochondrial', `<ul><li>Mitochondrien kommen fast nur aus der <b>Eizelle</b> → <b>maternale</b> Vererbung, nicht nach Mendel.</li>
      <li>Kranke Mutter → meist alle Kinder betroffen, kranker Vater → kein Kind.</li>
      <li>Nie sind alle Mitochondrien defekt. Wie viele defekte in welche Eizelle und welches Gewebe kommen, ist Zufall → <b>unvollständige Penetranz</b>, <b>variable Expressivität</b>.</li>
      <li>Betroffen sind energiehungrige Zellen: Muskeln und Nerven (z. B. hängendes Augenlid als kleines Zeichen).</li></ul>`],
    ['Penetranz und Expressivität', `<ul><li><b>Penetranz</b> = wie wahrscheinlich ein krankmachender Genotyp auch krank macht. Penetranz 0,8 → 80 % der Träger sind krank. Steht nichts dabei: vollständige Penetranz annehmen. Rechnung: Wahrscheinlichkeit für den Genotyp × Penetranz (dominant, 80 %, Aa × Aa: 3/4 · 0,8 = 60 %).</li>
      <li><b>Expressivität</b> = wie stark die Krankheit ausgeprägt ist. Unterschiedlich stark = <b>variable Expressivität</b>.</li></ul>`],
    ['Blutgruppen AB0', `<ul><li>Erythrozyten tragen Antigene (Zuckerreste): A, B, beide (AB) oder keine (0).</li>
      <li>Man bildet <b>Antikörper gegen die Antigene, die man nicht hat</b>: A → Anti-B, B → Anti-A, 0 → Anti-A und Anti-B, AB → keine. Gegen 0 gibt es keine Antikörper.</li>
      <li>Genetik: 3 Allele (<b>multiple Allelie</b>). A und B dominant über 0, zueinander <b>kodominant</b>. A = AA oder A0, B = BB oder B0, AB sicher heterozygot, 0 sicher 00.</li>
      <li>Hat ein Elternteil AB, kann das Kind nie 0 haben. Hat ein Kind 0, haben beide Eltern ein 0-Allel.</li></ul>`],
    ['Blutspende', `<p><b>Erythrozyten</b> (der Normalfall): Auf den Spender-Erys darf kein Antigen sein, gegen das der Empfänger Antikörper hat.</p>
      <ul><li>0 = <b>Universalspender</b>, kann aber nur 0 empfangen. AB = <b>Universalempfänger</b>, spendet nur an AB.</li>
      <li>A bekommt A und 0. B bekommt B und 0.</li></ul>
      <p><b>Plasma</b> (enthält die Antikörper): genau umgekehrt. AB-Plasma passt für alle, 0-Plasma nur für 0. A bekommt Plasma von A und AB.</p>
      <p class="muted">Nicht auswendig lernen, sondern fragen: Wessen Antikörper treffen auf wessen Antigene?</p>`],
    ['Rhesusfaktor', `<ul><li>Unabhängig vom AB0-System vererbt. <b>D</b> (Rhesus-positiv) ist dominant: Rh+ = DD oder Dd, Rh− = dd.</li>
      <li>Antikörper gegen D bildet man erst nach Kontakt (z. B. bei der ersten Geburt). Sie sind, anders als AB0-Antikörper, <b>plazentagängig</b>.</li>
      <li>Gefahr: <b>Mutter Rh−, Kind Rh+</b>, meist erst beim zweiten Rh+-Kind. Das geht nur, wenn der <b>Vater Rh+</b> ist.</li>
      <li><b>Anti-D-Prophylaxe</b>: künstliche Antikörper Ende der Schwangerschaft und nach der Geburt fangen kindliche Rh+-Erys weg, bevor die Mutter selbst Antikörper bildet.</li></ul>`],
    ['Wahrscheinlichkeiten und Beratung', `<ul><li>Jedes Kind ist ein neuer Münzwurf. Frühere Kinder ändern das Risiko nicht.</li>
      <li>Mehrere Kinder: multiplizieren (beide krank bei Aa × Aa: 1/4 · 1/4 = 1/16).</li>
      <li>Gesund mit krankem <b>Geschwister</b> (Eltern gesund): Anlageträger zu <b>2/3</b>. Gesund mit krankem <b>Elternteil</b> (aa): sicher Anlageträger.</li>
      <li>Ein Anlageträger gibt das Allel zu 1/2 weiter, ein Kranker (aa) sicher.</li>
      <li>Rezept: P(Partner 1 Träger) · P(Partner 2 Träger) · 1/4.</li>
      <li>Spät ausbrechend dominant (Chorea Huntington): Elternteil krank → Person 1/2 → deren Kind 1/4.</li></ul>`],
    ['Häufigkeiten in der Bevölkerung', `<ul><li>Jeder 50. ist Anlageträger → Krankheit: 1/50 · 1/50 · 1/4 = <b>1 : 10.000</b>.</li>
      <li>Umgekehrt: Krankheit 1 : 40.000 → Wurzel ziehen: 1/200 = q → Anlageträger ≈ 2q = <b>1 : 100</b>.</li>
      <li>Schnellregel: Häufigkeit 1 : k² → Anlageträger ≈ 1 : k/2.</li>
      <li>Kranker × gesunde Person aus der Bevölkerung: Kind ≈ 2q · 1/2 = q = 1 : k.</li></ul>`],
    ['Hardy-Weinberg', `<p>Allelhäufigkeiten p (meist gesund/dominant) und q (krank/rezessiv): <b>p + q = 1</b> und <b>p² + 2pq + q² = 1</b> (AA, Aa, aa).</p>
      <ul><li>Allele zählen: 9 AA, 12 Aa, 4 aa → 50 Allele, A = 18 + 12 = 30 → p = 0,6.</li>
      <li>Vom Phänotyp aus: Sicher kennt man nur die Rezessiven (q²). 200 Schafe, 18 schwarz (rezessiv): q² = 0,09 → q = 0,3, p = 0,7 → 98 AA, 84 Aa.</li>
      <li>Falle: Der Anteil der Dominanten ist nicht p, sondern p² + 2pq = 1 − q².</li>
      <li>Zwei Merkmale auf verschiedenen Chromosomen: Phänotyp-Anteile einzeln berechnen und multiplizieren.</li></ul>
      <p><b>Voraussetzungen</b> (sonst kein Gleichgewicht): zufällige Paarung, große Population, keine (bzw. kaum) Mutationen, keine Selektion (alle gleich fruchtbar), keine starke Zu- oder Abwanderung, diploid mit 2 Allelen.</p>`]
  ];
  T.splice(i, 1, ...NEW);
  const op = T.findIndex(s => s[0] === 'Penetranz'); if (op >= 0) T.splice(op, 1);
  window.BCARDS['b-genetik'].push(
    ['Autosomen / Gonosomen beim Menschen?', '44 Autosomen (22 Paare) + 2 Gonosomen (XX/XY)'],
    ['Autosomal-dominant im Stammbaum?', 'Jede Generation; jede kranke Person hat kranken Elternteil; beide Geschlechter; Vater → Sohn möglich'],
    ['Autosomal-rezessiv im Stammbaum?', 'Überspringt Generationen: krankes Kind gesunder Eltern; beide Geschlechter'],
    ['X-chromosomal-rezessiv im Stammbaum?', 'Fast nur Männer, gesunde Eltern (Mutter Konduktorin), nie Vater → Sohn'],
    ['Mitochondrial im Stammbaum?', 'Kranke Mutter → (fast) alle Kinder, verschieden stark; kranker Vater → kein Kind'],
    ['Aa × Aa (autosomal-dominant)?', '75 % krank'],
    ['Gesundes Kind zweier Anlageträger: Anlageträger?', '2/3'],
    ['Konduktorin × gesunder Mann?', 'Söhne 50 % krank, Töchter 50 % Konduktorin, keine Tochter krank'],
    ['Kranker Mann (X-rez.) × gesunde Frau?', 'Alle Töchter Konduktorinnen, alle Söhne gesund'],
    ['Warum Rot-Grün-Schwäche 9 % Männer, 0,8 % Frauen?', 'X-chromosomal-rezessiv: Männer q, Frauen q² (0,09² ≈ 0,008)'],
    ['Penetranz vs. Expressivität?', 'Ob die Krankheit auftritt (Anteil) vs. wie stark sie ausgeprägt ist'],
    ['Antikörper bei Blutgruppe A, B, AB, 0?', 'A: Anti-B; B: Anti-A; AB: keine; 0: Anti-A + Anti-B'],
    ['Universalspender / Universalempfänger (Erythrozyten)?', '0 / AB (beim Plasma umgekehrt)'],
    ['Blutgruppe sicher heterozygot / sicher homozygot?', 'AB / 0'],
    ['Wann wird der Rhesusfaktor gefährlich?', 'Mutter Rh−, Kind Rh+ (Vater Rh+), meist ab dem 2. Kind; Anti-D-Prophylaxe'],
    ['Häufigkeit 1 : k² (rezessiv) → Anlageträger?', '≈ 1 : k/2 (2q); z. B. 1 : 40.000 → 1 : 100'],
    ['Jeder 50. Anlageträger → Krankheit?', '1/50 · 1/50 · 1/4 = 1 : 10.000'],
    ['Hardy-Weinberg-Formel?', 'p² + 2pq + q² = 1 (AA, Aa, aa), p + q = 1'],
    ['HW vom Phänotyp aus rechnen?', 'Nur die Rezessiven sind sicher: Anteil = q² → q = Wurzel'],
    ['Voraussetzungen Hardy-Weinberg?', 'Zufällige Paarung, große Population, keine Mutation/Selektion/Migration, diploid, 2 Allele'],
    ['Risiko-Rezept genetische Beratung?', 'P(Träger 1) · P(Träger 2) · 1/4; Geschwister krank → 2/3, Elternteil krank → 1']
  );
  const Q = window.BQUIZ['b-genetik']; window.BQ_GEN2 = Q.length;
  Q.push(
    { q: 'Welche Gene erbt ein Mensch fast ausschließlich von der Mutter?', o: ['Mitochondriale Gene', 'Gene des X-Chromosoms', 'Autosomale Gene', 'Gene für die Geschlechtsmerkmale', 'Gene auf Chromosom 1 bis 22'], a: 0, e: 'Mitochondrien kommen aus der Eizelle. X-Chromosomen kann auch der Vater weitergeben (an Töchter).' },
    { q: 'Welche Gene kann ein Vater in der Regel nicht an seine Kinder weitergeben?', o: ['Mitochondriale Gene', 'X-chromosomale Gene', 'Y-chromosomale Gene', 'Autosomale Gene', 'Gene für die Haarfarbe'], a: 0, e: 'Das Spermium bringt praktisch keine Mitochondrien in die Eizelle. X geht an Töchter, Y an Söhne.' },
    { q: 'Ein Elternteil ist heterozygot an einer autosomal-dominanten Krankheit erkrankt, der andere gesund. Von 4 Kindern sind 3 erkrankt (Söhne und Töchter). Wie groß ist das Risiko für ein 5. Kind?', o: ['50 %', '75 %', '25 %', '100 %', '50 % bei Jungen, 100 % bei Mädchen'], a: 0, e: 'Jedes Kind ist unabhängig: Aa × aa → 1/2. Die bisherigen Kinder ändern nichts.' },
    { q: 'Ein Partner hat eine autosomal-rezessive Krankheit, der andere trägt das Allel nicht. Wie wahrscheinlich erkranken zwei geplante Kinder beide?', o: ['0 %', '25 %', '12,5 %', '50 %', '100 %'], a: 0, e: 'aa × AA → alle Aa: gesund, aber Anlageträger.' },
    { q: 'Beide Partner haben dieselbe seltene autosomal-dominante Krankheit. Wie wahrscheinlich ist ein Kind krank?', o: ['75 %', '50 %', '100 %', '25 %', '95 %'], a: 0, e: 'Bei seltenen dominanten Krankheiten sind Kranke fast immer heterozygot: Aa × Aa → 3/4.' },
    { q: 'Welche Zuordnung von Erbgang, Eltern und Risiko für ein Kind ist falsch?', o: ['X-chromosomal-rezessiv, Mutter krank, Vater gesund: 50 % der Söhne krank', 'Autosomal-rezessiv, beide Eltern heterozygot: 25 %', 'Autosomal-dominant, beide Eltern heterozygot: 75 %', 'Autosomal-dominant, ein Elternteil heterozygot krank: 50 %', 'X-chromosomal-rezessiv, Mutter Konduktorin, Vater gesund: 50 % der Söhne krank'], a: 0, e: 'Kranke Mutter (XᵃXᵃ) gibt jedem Sohn ein krankes X → 100 % der Söhne krank.' },
    { q: 'Bei welcher Blutgruppe liegen die Allele sicher heterozygot vor?', o: ['AB', 'A', 'B', '0', 'Keine der genannten Antworten'], a: 0, e: 'AB nur als AB. A = AA oder A0, B = BB oder B0, 0 = 00.' },
    { q: 'Das Blutplasma eines Spenders mit Blutgruppe 0 verklumpt bei Empfängern mit welcher Blutgruppe?', o: ['A, B und AB', 'Bei keiner', 'Nur AB', 'A und B', 'A, B, AB und 0'], a: 0, e: '0-Plasma enthält Anti-A und Anti-B. Es greift alle Erys mit A- oder B-Antigen an.' },
    { q: 'Von welchen Blutgruppen darf ein Patient mit Blutgruppe A Blutplasma bekommen?', o: ['Von A und AB', 'Von A und 0', 'Nur von A', 'Nur von 0', 'Von allen'], a: 0, e: 'Plasma bringt Antikörper mit. A-Plasma (Anti-B) und AB-Plasma (keine) schaden A-Erys nicht. 0-Plasma hat Anti-A.' },
    { q: 'Eine Frau hat Blutgruppe A und ist Rhesus-negativ, ihr Kind hat AB und ist Rhesus-positiv. Rhesus-positiv ist dominant und unabhängig von AB0. Wer kann der Vater sein?', o: ['Ein Mann mit B, Rhesus-positiv', 'Ein Mann mit AB, Rhesus-negativ', 'Ein Mann mit A, Rhesus-positiv', 'Ein Mann mit B, Rhesus-negativ', 'Ein Mann mit 0, Rhesus-positiv'], a: 0, e: 'Das B muss vom Vater kommen (B oder AB), das D auch (Mutter dd). Nur „B, positiv“ erfüllt beides.', lvl: 2 },
    { q: 'Warum ist Rot-Grün-Sehschwäche bei Männern (ca. 9 %) viel häufiger als bei Frauen (ca. 0,8 %)?', o: ['Sie wird X-chromosomal-rezessiv vererbt', 'Sie wird Y-chromosomal vererbt', 'Durch Zufall', 'Testosteron schädigt die Zapfen', 'Sie wird mitochondrial vererbt'], a: 0, e: 'Männer haben nur ein X (krank, wenn es betroffen ist: q). Frauen brauchen zwei kranke X: q² ≈ 0,09² ≈ 0,8 %.' },
    { q: 'Wann ist eine Population am ehesten nicht mehr im Hardy-Weinberg-Gleichgewicht?', o: ['Wenn Träger eines Allels mehr Nachkommen bekommen (Selektion)', 'Wenn die Paarung zufällig ist', 'Wenn die Population sehr groß ist', 'Wenn einzelne Individuen sterben', 'Wenn es zwei Allele pro Gen gibt'], a: 0, e: 'Selektion, viele Mutationen, Zu-/Abwanderung, kleine Population oder nicht zufällige Paarung stören das Gleichgewicht.', alt: 1 },
    { q: 'Eine autosomal-rezessive Krankheit tritt mit 1 : 3.600 auf. Etwa wie viele Menschen sind heterozygote Anlageträger?', o: ['1 : 30', '1 : 60', '1 : 1.800', '1 : 120', '1 : 15'], a: 0, e: 'q = √(1/3600) = 1/60. 2pq ≈ 2/60 = 1/30.', lvl: 2, alt: 1 },
    { q: 'Bei Kaninchen ist braun dominant über weiß. Von 500 Tieren sind 320 braun. Wie groß ist die Häufigkeit des braunen Allels (Hardy-Weinberg)?', o: ['0,4', '0,64', '0,6', '0,8', '0,36'], a: 0, e: 'Weiß (rezessiv): 180/500 = 0,36 = q² → q = 0,6 → p = 0,4. Falle: 320/500 = 0,64 ist nicht p.', lvl: 2, alt: 1 },
    { q: 'Bei Rindern ist gefleckt dominant über ungefleckt. 30 % aller Allele im Genpool sind die für gefleckt. Wie viele Rinder sind heterozygot?', o: ['42 %', '9 %', '49 %', '21 %', '51 %'], a: 0, e: 'p = 0,3, q = 0,7 → 2pq = 0,42.', lvl: 2, alt: 1 },
    { q: 'Bei Hunden ist schwarz dominant über braun, glatt dominant über lockig (verschiedene Chromosomen). Allelhäufigkeit braun 60 %, lockig 40 %. Etwa welcher Anteil der Hunde ist schwarz und lockig?', o: ['10 %', '16 %', '24 %', '64 %', '36 %'], a: 0, e: 'Schwarz = 1 − 0,6² = 0,64. Lockig = 0,4² = 0,16. 0,64 · 0,16 ≈ 0,10.', lvl: 3, alt: 1 },
    { q: 'Eine autosomal-rezessive Krankheit hat die Häufigkeit 1 : 250.000. Ein kranker Mann und seine gesunde Frau fragen, wie wahrscheinlich ein Kind erkrankt.', o: ['1 : 500', '1 : 250', '1 : 1.000', '0 %', '1 : 250.000'], a: 0, e: 'q = 1/500. Frau Trägerin: 2/500, gibt a zu 1/2 weiter → 1/500. Der Mann gibt sicher a.', lvl: 2, alt: 1 },
    { q: 'Eine autosomal-rezessive Krankheit hat die Häufigkeit 1 : 640.000. Ein kranker Mann und seine gesunde Frau fragen, wie wahrscheinlich die Frau heterozygot ist.', o: ['1 : 400', '1 : 800', '1 : 1.600', '1 : 200', '1 : 320.000'], a: 0, e: 'q = 1/800, 2pq ≈ 2/800 = 1/400.', lvl: 2, alt: 1 },
    { q: 'Mukoviszidose (autosomal-rezessiv) tritt mit 1 : 2.500 auf. Ein gesundes Paar: Der Vater der Frau ist erkrankt, beim Mann ist nichts bekannt. Wie wahrscheinlich erkrankt ihr Kind?', o: ['1 %', '0,1 %', '4 %', '0,04 %', '25 %'], a: 0, e: 'Frau sicher Aa (Vater aa). Mann 2/50 = 1/25. Kind: 1 · 1/25 · 1/4 = 1/100 = 1 %.', lvl: 3, alt: 1 },
    { q: 'Eine autosomal-rezessive Krankheit tritt mit 1 : 10.000 auf. Die Schwester der Frau ist erkrankt, die Eltern der Frau sind gesund. Beim Mann ist nichts bekannt. Wie wahrscheinlich erkrankt ihr Kind?', o: ['1 : 300', '1 : 200', '1 : 400', '1 : 600', '1 : 100'], a: 0, e: 'Frau Trägerin zu 2/3. Mann 2/100 = 1/50. Kind: 2/3 · 1/50 · 1/4 = 1/300.', lvl: 3, alt: 1 },
    { q: 'Chorea Huntington (autosomal-dominant, Beginn meist ab 40). Der Vater eines gesunden 28-Jährigen ist erkrankt. Wie wahrscheinlich trägt die Tochter des 28-Jährigen den Defekt, solange er nicht getestet ist?', o: ['25 %', '50 %', '0 %', '12,5 %', '75 %'], a: 0, e: 'Er: 1/2. Er gibt es weiter: 1/2. Zusammen 1/4.', lvl: 2, alt: 1 },
    { q: 'Hämophilie wird X-chromosomal-rezessiv vererbt. Ein gesunder Mann, dessen Vater Bluter und dessen Mutter Konduktorin ist, hat eine gesunde Partnerin ohne Vorbelastung. Wie hoch ist das Risiko für ein krankes Kind?', o: ['Wie in der Allgemeinbevölkerung', '50 % für Töchter', '25 % für Söhne', '100 % für Töchter', '50 % für Söhne'], a: 0, e: 'Er ist gesund, also ist sein X gesund. Seine Familie erhöht das Risiko nicht.', lvl: 2, alt: 1 },
    { q: 'Wer braucht eine Anti-D-Prophylaxe am ehesten?', o: ['Eine Rhesus-negative Schwangere mit Rhesus-positivem Partner', 'Eine Rhesus-positive Schwangere mit Rhesus-negativem Partner', 'Jede Schwangere mit Blutgruppe 0', 'Eine Schwangere mit A und Partner mit B', 'Rhesus-positive Neugeborene'], a: 0, e: 'Gefahr nur bei Mutter Rh− und Kind Rh+. Dazu muss der Vater Rh+ sein.' },
    { q: 'Warum schaden AB0-Antikörper der Mutter dem Kind in der Regel nicht, Rhesus-Antikörper aber schon?', o: ['AB0-Antikörper passieren die Plazenta kaum, Rhesus-Antikörper schon', 'Das Kind hat noch keine Blutgruppe', 'Rhesus-Antikörper sind größer', 'AB0-Antikörper bildet nur der Vater', 'Die Plazenta filtert alle Erythrozyten'], a: 0, e: 'AB0-Antikörper sind zu groß, Anti-D ist plazentagängig.' },
    { q: 'Was beschreibt variable Expressivität?', o: ['Die Krankheit ist bei Betroffenen unterschiedlich stark ausgeprägt', 'Nicht jeder Träger erkrankt', 'Das Allel wird nur von der Mutter vererbt', 'Beide Allele zeigen sich nebeneinander', 'Die Krankheit überspringt eine Generation'], a: 0, e: '„Nicht jeder erkrankt“ wäre unvollständige Penetranz.' },
    { q: 'Was erhöht das Risiko für autosomal-rezessive Krankheiten bei Kindern am meisten?', o: ['Blutsverwandtschaft der Eltern', 'Hohes Alter des Vaters', 'Ein Rhesus-negativer Vater', 'Mehrere Geschwister', 'Blutgruppe AB der Mutter'], a: 0, e: 'Ein gemeinsamer Vorfahre reicht, damit beide Eltern dasselbe kranke Allel tragen.' }
  );
})();

// ===== Tag 8 (30.12.): Molekulargenetik Teil 1 (Aufbau der DNA, Replikation, Reparatur) =====
(() => {
  window.BCHAPTERS.find(c => c.id === 'b-molgen').soon = 0;
  window.THEORY['b-molgen'] = [
    ['DNA: Bausteine', `<p><b>DNA</b> = Desoxyribonukleinsäure, Speicher der Erbinformation. Bausteine sind <b>Nukleotide</b> aus drei Teilen:</p>
      <ul><li><b>Zucker</b> (Desoxyribose)</li><li><b>Base</b> (A, T, G, C)</li><li><b>Phosphat</b></li></ul>
      <table class="tbl"><tr><th>Name</th><th>Bestandteile</th><th>Beispiel</th></tr>
      <tr><td>Base</td><td>nur Base</td><td>Adenin</td></tr>
      <tr><td>Nukleo<b>s</b>id</td><td>Base + Zucker</td><td>Adenosin (mit Desoxyribose streng: Desoxyadenosin)</td></tr>
      <tr><td>Nukleo<b>t</b>id</td><td>Base + Zucker + Phosphat</td><td>Adenosinmonophosphat (AMP), ATP</td></tr></table>
      <p>Merke: Nukleo<b>t</b>ide haben Phospha<b>t</b>. Nukleosid und Nukleotid unterscheiden sich nur in der <b>Zahl der Phosphatreste</b> (0 vs. 1–3).</p>
      <p>Nukleoside: Adenin → <b>Adenosin</b>, Guanin → <b>Guanosin</b>, Cytosin → <b>Cytidin</b>, Thymin → <b>Thymidin</b>. Mit „-mono-/-di-/-triphosphat“ gibt man die Zahl der Phosphate an.</p>`],
    ['Basen: Purine und Pyrimidine', `<table class="tbl"><tr><th></th><th>Basen</th><th>Aufbau</th></tr>
      <tr><td><b>Pyrimidine</b></td><td>Cytosin, Thymin, Uracil (nur RNA)</td><td>ein Ring</td></tr>
      <tr><td><b>Purine</b></td><td>Adenin, Guanin</td><td>zwei Ringe</td></tr></table>
      <p>Eselsbrücke: <b>C</b> und <b>T</b> = CT-Gerät, ringförmig, ein langes Wort wie „Pyrimidin“ → ein Ring. Den Rest (A, G) weiß man dann automatisch. Strukturformeln muss man nicht auswendig können.</p>
      <p>In der RNA steht <b>Uracil statt Thymin</b>.</p>`],
    ['Zucker und Bindungen im Strang', `<ul><li>Zucker der DNA: <b>2-Desoxyribose</b>, eine <b>Pentose</b> (5 C-Atome), als Fünfring (Furanose). Am 2. C-Atom fehlt im Vergleich zur Ribose der Sauerstoff (nur noch H).</li>
      <li>Base – Zucker: <b>N-glykosidische Bindung</b>.</li>
      <li>Zucker – Phosphat: <b>Esterbindung</b>. Jedes Phosphat verbindet zwei Zucker (am 3. und am 5. C-Atom) → <b>Phosphodiesterbindung</b> (Altfrage!).</li>
      <li>Phosphorsäure könnte 3 Esterbindungen eingehen, in der DNA nutzt sie 2 → theoretisch noch <b>1</b> mehr (3 − 2, Altfrage).</li>
      <li>Daraus folgen die Enden: <b>5′-Ende</b> (Phosphat) und <b>3′-Ende</b> (OH), gesprochen „3-Strich“.</li></ul>`],
    ['Doppelstrang und Basenpaarung', `<ul><li>Zwei Einzelstränge bilden über <b>Wasserstoffbrücken</b> einen Doppelstrang, schraubenförmig gedreht: <b>Doppelhelix</b>.</li>
      <li>Komplementär: <b>A–T mit 2</b> H-Brücken, <b>G–C mit 3</b> H-Brücken. In der RNA paart A mit <b>U</b>.</li>
      <li>H-Brücken entstehen, wenn H an ein stark elektronegatives Atom (N, O, F) gebunden ist: starker <b>Dipol</b>. Sie sind eine besonders starke Dipol-Dipol-Wechselwirkung, <b>keine kovalente Bindung</b>. Darum lassen sich die Stränge leicht trennen (z. B. durch Hitze).</li>
      <li>Mehr G–C → mehr H-Brücken → höhere <b>Schmelztemperatur</b>.</li>
      <li>Die Stränge laufen <b>antiparallel</b>: gegenüber dem 5′-Ende des einen liegt das 3′-Ende des anderen.</li></ul>
      <p><b>Rechenrezept</b> (Kursaufgaben):</p>
      <ul><li>Basen ÷ 2 = Basenpaare. Nicht verwechseln!</li>
      <li>H-Brücken = 2 · (A–T-Paare) + 3 · (G–C-Paare)</li>
      <li>Mit Paaren n und H-Brücken H: G–C = H − 2n, A–T = n − G–C.</li>
      <li>Im Doppelstrang gilt A = T und G = C (Chargaff). 30 % A → 30 % T, 20 % G, 20 % C.</li></ul>
      <p class="muted">Beispiel: 250 Basen, 300 H-Brücken → 125 Paare. G–C = 300 − 250 = 50, A–T = 75.</p>`],
    ['RNA und DNA im Vergleich', `<table class="tbl"><tr><th></th><th>DNA</th><th>RNA</th></tr>
      <tr><td>Zucker</td><td>Desoxyribose</td><td>Ribose</td></tr>
      <tr><td>Basen</td><td>A, T, G, C</td><td>A, <b>U</b>, G, C</td></tr>
      <tr><td>Stränge</td><td>meist doppelsträngig</td><td>meist einzelsträngig</td></tr></table>
      <p><b>Gleich</b> sind: Phosphodiester-Rückgrat, N-glykosidische Bindung, die Basen A, G, C, die Richtung 5′ → 3′.</p>
      <p>RNA-Arten: <b>mRNA</b> (Messenger), <b>tRNA</b> (Transfer), <b>rRNA</b> (ribosomal). Die Basenfolge der DNA ist der Bauplan für Proteine (mehr im Kapitel Proteinbiosynthese).</p>`],
    ['ATP und Nukleosidtriphosphate', `<ul><li>Vor dem Einbau liegen Nukleotide als <b>Triphosphate</b> vor: dATP, dTTP, dGTP, dCTP. In der DNA hat jedes Nukleotid nur noch <b>ein</b> Phosphat.</li>
      <li>Die Energie aus der Abspaltung von zwei Phosphaten treibt die DNA-Synthese an.</li>
      <li>Bindungen in ATP: N-glykosidisch (Adenin–Ribose), Ester (Ribose–Phosphat), <b>Phosphorsäureanhydrid</b> (Phosphat–Phosphat). <b>Keine</b> Peptid- oder Wasserstoffbrückenbindung im Molekül.</li></ul>`],
    ['Replikation: semikonservativ', `<p>Vor jeder Zellteilung wird die DNA verdoppelt (<b>S-Phase</b>).</p>
      <ul><li>Drei Theorien: konservativ, <b>semikonservativ</b>, dispers.</li>
      <li><b>Meselson-Stahl-Versuch</b>: Bakterien erst mit schwerem Stickstoff (¹⁵N), dann mit leichtem (¹⁴N). Nach einer Teilung hatte alle DNA eine <b>mittlere</b> Dichte → semikonservativ: jeder neue Doppelstrang = 1 alter + 1 neuer Strang.</li>
      <li>Nach n Teilungen in ¹⁴N: 2 Doppelstränge „hybrid“, der Rest leicht. Anteil hybrid = 2/2ⁿ (nach 2 Teilungen 50 %, nach 3 25 %).</li>
      <li>Komplementäre Paarung sorgt dafür, dass die Kopie dieselbe Basenfolge hat.</li></ul>`],
    ['Enzyme der Replikation', `<table class="tbl"><tr><th>Enzym</th><th>Aufgabe</th></tr>
      <tr><td><b>Topoisomerase</b> (Prokaryoten: <b>Gyrase</b>)</td><td>entwindet die DNA; schneidet kurz und verbindet wieder: spaltet und bildet <b>Phosphodiesterbindungen</b> (Altfrage)</td></tr>
      <tr><td><b>Helikase</b></td><td>trennt die <b>Wasserstoffbrücken</b> → Replikationsgabel</td></tr>
      <tr><td><b>Primase</b></td><td>setzt einen kurzen <b>RNA-Primer</b> (Oligonukleotid) als Startstück</td></tr>
      <tr><td><b>DNA-Polymerase</b></td><td>baut den neuen Strang nur in Richtung <b>5′ → 3′</b> (liest die Vorlage 3′ → 5′); braucht ein Startstück; liest Korrektur</td></tr>
      <tr><td><b>DNA-Ligase</b></td><td>verbindet die <b>Okazaki-Fragmente</b> über Phosphodiesterbindungen</td></tr></table>
      <ul><li><b>Leitstrang</b>: kontinuierlich. <b>Folgestrang</b>: stückweise in <b>Okazaki-Fragmenten</b>, weil die Polymerase immer neu ansetzen muss.</li>
      <li>Die RNA-Primer werden später entfernt, die Lücke aufgefüllt. Am Ende fehlt aber ein Startstück → jeder neue Strang ist um eine Primerlänge <b>kürzer</b>.</li></ul>`],
    ['Telomere und Telomerase', `<ul><li><b>Telomere</b>: Chromosomenenden aus kurzen, sich <b>wiederholenden</b> (repetitiven) Basenfolgen ohne Erbinformation. Sie werden bei jeder Teilung kürzer und begrenzen so die Lebenszeit einer Zelle.</li>
      <li><b>Telomerase</b> verlängert die Telomere mit eigener <b>RNA-Vorlage</b> → eine <b>RNA-abhängige DNA-Polymerase</b> (Altfrage).</li>
      <li>Aktiv in Keimbahnzellen, Knochenmark (Blutbildung), embryonalen Stammzellen, leider auch in <b>Tumorzellen</b>.</li>
      <li><b>Prokaryoten</b>: ringförmiges Chromosom → keine Telomere, keine Zellalterung durch kürzere Enden (echte Testfrage).</li></ul>`],
    ['DNA-Reparatur', `<ul><li>Schäden durch radioaktive Strahlung, UV-Strahlung, chemische Stoffe (<b>Mutagene</b>) oder Fehler bei der Replikation.</li>
      <li>Reparaturenzyme beheben Fehlpaarungen, Einzel- und Doppelstrangbrüche und schneiden fehlerhafte Stücke heraus (<b>Excisionsreparatur</b>).</li>
      <li>Die DNA-Polymerase liest schon beim Bauen Korrektur (<b>proofreading</b>) und schneidet ein falsches Nukleotid sofort wieder heraus: <b>Exonuklease-Aktivität</b> (Altfrage).</li>
      <li>Zu große Schäden → Zellteilung wird angehalten, ggf. <b>Apoptose</b> (programmierter Zelltod) gegen Krebs.</li>
      <li>Defekte Reparatur: <b>Mondscheinkrankheit</b> (Xeroderma pigmentosum, Hautkrebs schon durch wenig Sonne), erbliche Veranlagung für z. B. Brustkrebs.</li></ul>`],
    ['Kommt noch', `<p>Fülle ich, sobald du die Textbook-Teile schickst: Gene und Genom (Chromatin, Histone), Konjugation, Proteinbiosynthese (Transkription, Translation, genetischer Code), Mutationen.</p>`]
  ];
  window.BCARDS['b-molgen'] = [
    ['Nukleotid vs. Nukleosid?', 'Nukleotid = Base + Zucker + Phosphat; Nukleosid = Base + Zucker (ohne Phosphat)'],
    ['Adenin, Guanin, Cytosin, Thymin als Nukleosid?', 'Adenosin, Guanosin, Cytidin, Thymidin'],
    ['Purine / Pyrimidine?', 'Purine A, G (2 Ringe); Pyrimidine C, T, U (1 Ring) – „CT-Gerät ist ein Ring“'],
    ['Zucker der DNA / RNA?', '2-Desoxyribose / Ribose (beides Pentosen, Fünfring)'],
    ['Bindung Base – Zucker?', 'N-glykosidisch'],
    ['Bindung zwischen Nukleotiden im Strang?', 'Phosphodiesterbindung (Phosphat mit 2 Esterbindungen an C3 und C5)'],
    ['Wie viele Esterbindungen könnte das Phosphat in der DNA noch zusätzlich eingehen?', '1 (Phosphorsäure: 3 möglich, 2 genutzt)'],
    ['Was hält die beiden DNA-Stränge zusammen?', 'Wasserstoffbrücken (Dipol-Dipol), nicht kovalent'],
    ['H-Brücken A–T / G–C?', '2 / 3'],
    ['H-Brücken-Formel?', '2 · AT-Paare + 3 · GC-Paare; Basen ÷ 2 = Paare'],
    ['Paare n, H-Brücken H → GC-Paare?', 'GC = H − 2n'],
    ['Antiparallel?', 'Gegenüber dem 5′-Ende des einen Strangs liegt das 3′-Ende des anderen'],
    ['Unterschiede RNA – DNA?', 'Ribose statt Desoxyribose, Uracil statt Thymin, meist einzelsträngig'],
    ['Bindungen in ATP?', 'N-glykosidisch, Ester, Phosphorsäureanhydrid (keine Peptidbindung)'],
    ['Bausteine der DNA-Polymerase?', 'Desoxynukleosidtriphosphate (dATP, dTTP, dGTP, dCTP); 2 Phosphate werden abgespalten'],
    ['Replikation semikonservativ – Beweis?', 'Meselson-Stahl (¹⁵N → ¹⁴N): je 1 alter + 1 neuer Strang'],
    ['Topoisomerase?', 'Entwindet DNA, spaltet und bildet Phosphodiesterbindungen; bei Prokaryoten: Gyrase'],
    ['Helikase?', 'Trennt die Wasserstoffbrücken → Replikationsgabel'],
    ['Primer?', 'Kurzes RNA-Stück (Oligonukleotid) als Startpunkt für die DNA-Polymerase'],
    ['Syntheserichtung der DNA-Polymerase?', '5′ → 3′ (Vorlage wird 3′ → 5′ gelesen)'],
    ['Leitstrang / Folgestrang?', 'Kontinuierlich / in Okazaki-Fragmenten'],
    ['Wer verbindet Okazaki-Fragmente, mit welcher Bindung?', 'DNA-Ligase, Phosphodiesterbindung'],
    ['Telomere?', 'Repetitive Sequenzen ohne Erbinformation an Chromosomenenden; werden bei jeder Teilung kürzer'],
    ['Telomerase?', 'RNA-abhängige DNA-Polymerase mit eigener RNA-Vorlage; Keimbahn, Knochenmark, Stammzellen, Tumoren'],
    ['Warum keine Telomere bei Prokaryoten?', 'Ringförmiges Chromosom → kein Endverlust'],
    ['Proofreading der DNA-Polymerase?', 'Exonuklease-Aktivität: falsches Nukleotid sofort herausschneiden'],
    ['Excisionsreparatur?', 'Fehlerhaftes Stück wird herausgeschnitten und neu aufgefüllt'],
    ['Mondscheinkrankheit?', 'Xeroderma pigmentosum: defekte Reparaturenzyme, Hautkrebs schon durch wenig UV']
  ];
  window.BQUIZ['b-molgen'] = [
    // Kursaufgaben (eigene Formulierung)
    { q: 'Worin unterscheiden sich ein Nukleosid und ein Nukleotid?', o: ['In der Zahl der Phosphatreste', 'In der Art der Base', 'Im Zucker (Ribose oder Desoxyribose)', 'In der Zahl der Wasserstoffbrücken', 'In der Zahl der Ringe'], a: 0, e: 'Nukleosid = Base + Zucker, Nukleotid = Base + Zucker + Phosphat.' },
    { q: 'Welches Enzym beseitigt bei der Replikation die Verdrillung der DNA?', o: ['Topoisomerase', 'Helikase', 'Ligase', 'Primase', 'DNA-Polymerase'], a: 0, e: 'Die Topoisomerase entwindet, die Helikase trennt die Wasserstoffbrücken.' },
    { q: 'Welche Bindung knüpft die DNA-Ligase?', o: ['Phosphodiesterbindung', 'Wasserstoffbrückenbindung', 'N-glykosidische Bindung', 'Peptidbindung', 'Ionenbindung'], a: 0, e: 'Die Ligase verbindet das Zucker-Phosphat-Rückgrat zweier Stücke.' },
    { q: 'Welches Enzym verbindet die Okazaki-Fragmente am Folgestrang?', o: ['DNA-Ligase', 'DNA-Polymerase', 'Helikase', 'Topoisomerase', 'Primase'], a: 0, e: 'Die Polymerase kann ihr Stück nicht mit dem vorherigen verbinden, das macht die Ligase.' },
    { q: 'Ein DNA-Doppelstrang aus 300 Basen hat 380 Wasserstoffbrücken. Wie viele A–T-Paare enthält er?', o: ['70', '80', '150', '40', '110'], a: 0, e: '150 Paare. G–C = 380 − 300 = 80, A–T = 150 − 80 = 70.', lvl: 2 },
    { q: 'Wie viele Wasserstoffbrücken hat ein Doppelstrang mit 60 Basen, davon 12 G–C-Paare?', o: ['72', '84', '66', '150', '78'], a: 0, e: '30 Paare: 12 G–C (36) + 18 A–T (36) = 72.', lvl: 2 },
    { q: 'Ein DNA-Doppelstrang hat 92 Wasserstoffbrücken, Adenin kommt 16-mal vor. Wie oft kommt Guanin vor?', o: ['20', '25', '30', '16', '10'], a: 0, e: '16 A–T-Paare = 32 H-Brücken. Rest 60 : 3 = 20 G–C-Paare → 20-mal Guanin.', lvl: 2 },
    { q: 'Was befindet sich an den Enden eukaryotischer Chromosomen?', o: ['Kurze, sich wiederholende Sequenzen ohne Erbinformation', 'Die Centromere', 'Startcodons', 'Ringförmig geschlossene DNA', 'Die wichtigsten Gene'], a: 0, e: 'Telomere: repetitive Abschnitte, die bei jeder Teilung kürzer werden dürfen.' },
    { q: 'Über welche Bindung ist eine Base an den Zucker des Nukleotids gebunden?', o: ['N-glykosidische Bindung', 'O-glykosidische Bindung', 'Esterbindung', 'Wasserstoffbrücke', 'Peptidbindung'], a: 0, e: 'Der Stickstoff der Base bindet an C1 des Zuckers.' },
    { q: 'Welche Bindungsart kommt im ATP-Molekül nicht vor?', o: ['Peptidbindung', 'N-glykosidische Bindung', 'Esterbindung', 'Phosphorsäureanhydridbindung', 'Kovalente C–O-Bindung'], a: 0, e: 'ATP = Adenin (N-glykosidisch) + Ribose (Ester) + drei Phosphate (Anhydrid). Peptidbindungen gibt es nur zwischen Aminosäuren.' },
    { q: 'Worin unterscheiden sich DNA und RNA nicht?', o: ['In der Bindung zwischen den Nukleotiden (Phosphodiester)', 'Im Zucker', 'In einer der Basen', 'In der Zahl der Stränge pro Molekül', 'In der Paarungspartnerin von Adenin'], a: 0, e: 'Beide haben ein Phosphodiester-Rückgrat. Ribose/Desoxyribose, U/T und Einzel-/Doppelstrang unterscheiden sich.' },
    { q: 'Wodurch werden die beiden Einzelstränge der DNA zusammengehalten? (Wähle die passendste Antwort.)', o: ['Dipol-Dipol-Wechselwirkungen', 'Esterbindungen', 'N-glykosidische Bindungen', 'Kovalente Bindungen', 'Van-der-Waals-Kräfte'], a: 0, e: 'Es sind Wasserstoffbrücken. Sie sind eine besonders starke Form der Dipol-Dipol-Wechselwirkung. Wenn „Wasserstoffbrücken“ fehlt, ist das die richtige Antwort.', lvl: 2 },
    // Textbook-Altfragen und eigenes Zusatzwissen
    { q: 'Welche Bindung spaltet und knüpft die Topoisomerase?', o: ['Phosphodiesterbindung', 'Wasserstoffbrücke', 'N-glykosidische Bindung', 'Peptidbindung', 'Disulfidbrücke'], a: 0, e: 'Sie schneidet die DNA kurz durch, damit sie sich entspannt, und verbindet sie wieder.', alt: 1 },
    { q: 'Was für ein Enzym ist die Telomerase?', o: ['Eine RNA-abhängige DNA-Polymerase', 'Eine DNA-abhängige RNA-Polymerase', 'Eine Ligase', 'Eine Helikase', 'Eine Exonuklease'], a: 0, e: 'Sie schreibt ihre eigene RNA-Vorlage in DNA um und hängt sie an die Chromosomenenden.', alt: 1 },
    { q: 'Warum zeigen Bakterien keine Zellalterung durch kürzer werdende Telomere?', o: ['Ihr Chromosom ist ringförmig', 'Sie haben besonders viel Telomerase', 'Ihre DNA-Polymerase arbeitet 3′ → 5′', 'Sie replizieren ihre DNA nicht', 'Sie haben keine Okazaki-Fragmente'], a: 0, e: 'Ein Ring hat kein Ende, es geht nichts verloren.', alt: 1 },
    { q: 'Wie nennt man die Fähigkeit der DNA-Polymerase, ein falsch eingebautes Nukleotid sofort zu entfernen?', o: ['Exonuklease-Aktivität (proofreading)', 'Ligase-Aktivität', 'Helikase-Aktivität', 'Excisionsreparatur durch die Primase', 'Transkription'], a: 0, e: 'Sie liest beim Bauen Korrektur und schneidet das letzte Nukleotid wieder ab.', alt: 1 },
    { q: 'Wie viele Esterbindungen könnte ein Phosphat in der DNA theoretisch noch zusätzlich eingehen?', o: ['1', '0', '2', '3', '4'], a: 0, e: 'Phosphorsäure hat 3 OH-Gruppen. In der DNA sind 2 verestert (Phosphodiester). 3 − 2 = 1.', alt: 1 },
    { q: 'In welche Richtung synthetisiert die DNA-Polymerase den neuen Strang?', o: ['Vom 5′- zum 3′-Ende', 'Vom 3′- zum 5′-Ende', 'In beide Richtungen', 'Am Leitstrang 5′ → 3′, am Folgestrang 3′ → 5′', 'Von der Mitte zu beiden Enden'], a: 0, e: 'Immer 5′ → 3′. Darum braucht der Folgestrang Okazaki-Fragmente.' },
    { q: 'Was ist ein Primer bei der Replikation?', o: ['Ein kurzes RNA-Stück, an dem die DNA-Polymerase ansetzt', 'Ein Enzym, das die Stränge trennt', 'Das Ende eines Chromosoms', 'Ein fertiges Okazaki-Fragment', 'Ein Protein, das die DNA verpackt'], a: 0, e: 'Die DNA-Polymerase kann nicht frei beginnen. Die Primase setzt ein Oligonukleotid aus RNA.' },
    { q: 'Ein DNA-Doppelstrang enthält 30 % Adenin. Wie hoch ist der Anteil an Cytosin?', o: ['20 %', '30 %', '40 %', '70 %', '15 %'], a: 0, e: 'A = T = 30 % → zusammen 60 %. Rest 40 % auf G und C → je 20 %.' },
    { q: 'Welche DNA lässt sich am schwersten durch Hitze in Einzelstränge trennen?', o: ['DNA mit dem höchsten G–C-Anteil', 'DNA mit dem höchsten A–T-Anteil', 'DNA mit den meisten Phosphatgruppen', 'Die kürzeste DNA', 'DNA mit viel Uracil'], a: 0, e: 'G–C hat 3 H-Brücken, A–T nur 2.' },
    { q: 'Bakterien wachsen lange mit ¹⁵N und dann zwei Teilungen lang mit ¹⁴N. Welcher Anteil der DNA-Doppelstränge hat danach mittlere Dichte?', o: ['50 %', '100 %', '25 %', '0 %', '75 %'], a: 0, e: 'Semikonservativ: nach 1 Teilung 100 % hybrid, nach 2 Teilungen 2 von 4 = 50 %.', lvl: 2 },
    { q: 'Welche Zellen bilden normalerweise keine aktive Telomerase?', o: ['Ausdifferenzierte Hautzellen', 'Vorläuferzellen von Spermien', 'Blutbildende Knochenmarkszellen', 'Embryonale Stammzellen', 'Viele Tumorzellen'], a: 0, e: 'Telomerase brauchen Zellen, die sich unbegrenzt teilen müssen.' },
    { q: 'Welche Base ist eine Pyrimidinbase?', o: ['Thymin', 'Adenin', 'Guanin', 'Purin', 'Ribose'], a: 0, e: 'Pyrimidine (ein Ring): C, T, U. Purine (zwei Ringe): A, G.' }
  ];
})();

// ===== Tag 9 (01.01.): Molekulargenetik Teil 2 (Genom, Chromatin, Proteinbiosynthese) =====
(() => {
  const T = window.THEORY['b-molgen'], i = T.findIndex(s => s[0] === 'Kommt noch');
  const NEW = [
    ['Genom und Gene', `<ul><li><b>Genom</b>: gesamte Erbinformation einer Zelle. Genau genommen „Kern-Genom“, denn Mitochondrien haben eigene DNA.</li>
      <li><b>Gen</b>: DNA-Abschnitt für ein Merkmal (auch „innere“ wie Blutgruppe oder ein Enzym). Merke: <b>ein Gen codiert meist ein Polypeptid</b>. Polypeptide können Proteine sein, Proteine können Enzyme sein.</li>
      <li>Viele Erbkrankheiten = verändertes Gen → Enzymdefekt.</li>
      <li>Ein Gen besteht aus <b>Exons</b> (codierend) und <b>Introns</b> (nicht codierend).</li>
      <li>Ca. <b>95 %</b> der menschlichen DNA ist nicht codierend, bei Prokaryoten nur 5–20 %. Nicht codierende DNA kann trotzdem das Ablesen steuern.</li></ul>`],
    ['Verpackung: Histone, Nukleosom, Chromatin', `<ul><li>Die DNA wickelt sich um <b>Histone</b>. <b>Nukleosom</b> = Histon-<b>Oktamer</b> (8 Histone) + umwickelte DNA. Dazwischen liegt Linker-DNA.</li>
      <li>Histone enthalten viele <b>basische</b> Aminosäuren (Lysin, Arginin) → <b>positiv</b> geladen. DNA ist wegen der Phosphatgruppen <b>negativ</b>. Sie ziehen sich an, sind aber <b>nicht kovalent</b> gebunden.</li>
      <li><b>Chromatin</b> = DNA + Proteine. Am dichtesten gepackt: <b>Chromosom</b>.</li>
      <li>Altfrage: Histone gibt es nur bei <b>Eukaryoten</b>, also z. B. in <b>Hefe</b> (ein Pilz). Nicht bei Bakterien, Archaeen, in Mitochondrien oder Plastiden (stammen von Prokaryoten ab).</li></ul>`],
    ['Euchromatin, Heterochromatin, Epigenetik', `<table class="tbl"><tr><th></th><th>Euchromatin</th><th>Heterochromatin</th></tr>
      <tr><td>Packung</td><td>locker</td><td>dicht, kondensiert</td></tr>
      <tr><td>Gene</td><td>ablesbar, aktiv</td><td>nicht ablesbar, inaktiv</td></tr>
      <tr><td>Wann</td><td>Interphase</td><td>Mitose (maximal kondensiert)</td></tr></table>
      <ul><li>Im Lichtmikroskop sieht man nur Heterochromatin → Chromosomen nur während der Teilung sichtbar, am besten in der <b>Metaphase</b>.</li>
      <li><b>Acetylierung</b> von Lysin der Histone neutralisiert deren positive Ladung → DNA lockerer → Gen <b>aktiver</b> (Altfrage: Auflockerung des Euchromatins beruht auf Acetylierung basischer Aminosäuren der Histone). Umkehrbar.</li>
      <li>Methylierung kann aktivieren oder hemmen, kaum Prüfungsthema.</li>
      <li><b>Epigenetik</b>: Information „über“ der Basenfolge (im Chromatin). Verändert die Genaktivität und kann an Tochterzellen weitergegeben werden.</li></ul>`],
    ['Karyogramm und Barr-Körperchen', `<ul><li>Karyogramm: geordnete Chromosomen, meist aus der Metaphase. Mensch: <b>46</b> Chromosomen = 23 Paare; je ein Chromosom von Mutter und Vater, gleiche Gene, evtl. verschiedene Allele.</li>
      <li>44 <b>Autosomen</b> (22 Paare) + 2 <b>Gonosomen</b> (XX, XY). Im Karyogramm liegt jedes als Zwei-Chromatid-Chromosom vor.</li>
      <li>Sichtbar: <b>numerische</b> Abweichungen (Trisomie, Monosomie) und grobe <b>strukturelle</b> (Stücke fehlen oder hängen woanders). Nicht sichtbar: Veränderungen einzelner Basen (Punkt-, Leserastermutation).</li>
      <li>Bei Frauen wird in jeder Zelle zufällig ein X weitgehend inaktiviert und kondensiert: <b>Barr-Körperchen</b>.</li></ul>`],
    ['Transkription', `<ul><li>Proteine entstehen an den Ribosomen. Die DNA bleibt geschützt im Kern, deshalb wird eine Kopie gemacht: <b>Transkription</b> (DNA → RNA) im <b>Zellkern</b>.</li>
      <li>Enzym: <b>RNA-Polymerase</b>. Sie setzt am <b>Promotor</b> an (Startsequenz) und baut die RNA <b>5′ → 3′</b>. Sie braucht keinen Primer.</li>
      <li>Vorlage ist der <b>Antisense-Strang</b> (= Matrizenstrang, codogener Strang). Die RNA ist komplementär zu ihm und gleicht dem <b>Sense-Strang</b>, nur mit U statt T.</li>
      <li>Produkt: <b>mRNA</b> (Boten-RNA), einzelsträngig.</li></ul>`],
    ['mRNA-Reifung', `<p>Die unreife <b>prä-mRNA</b> (auch <b>hnRNA</b> = heterogene nukleäre RNA: enthält noch Introns, liegt noch im <b>Kern</b>) wird verändert, bevor sie den Kern verlässt:</p>
      <ul><li><b>Spleißen</b>: Introns herausschneiden, im <b>Spleißosom</b> (Proteine + snRNA). Eselsbrücke: Introns sind „introvertiert“, stumm.</li>
      <li><b>Poly(A)-Schwanz</b> am <b>3′-Ende</b>: viele Adenin-Nukleotide. Exonukleasen knabbern erst ihn ab → je länger, desto länger hält die mRNA.</li>
      <li><b>Cap (Kappe)</b> am <b>5′-Ende</b>: modifiziertes Guanin-Nukleotid, Schutz vor Abbau und Erkennung durch das Ribosom. Entsteht meist schon während der Transkription.</li>
      <li><b>Prokaryoten</b>: keine Modifikation, kein Spleißen; Translation schon während der Transkription.</li></ul>`],
    ['Der genetische Code', `<ul><li><b>Codon</b> = Basentriplett der mRNA. 4³ = <b>64</b> Codons für <b>20</b> proteinogene Aminosäuren.</li>
      <li>Start: <b>AUG</b> = <b>Methionin</b> (erste Aminosäure jedes Proteins). Stoppcodons (UAA, UAG, UGA) beenden die Translation.</li>
      <li><b>Codesonne</b>: von innen nach außen lesen = 5′ → 3′.</li></ul>
      <table class="tbl"><tr><th>Eigenschaft</th><th>Bedeutung</th></tr>
      <tr><td><b>universell</b></td><td>für (fast) alle Lebewesen gleich → Gene lassen sich übertragen</td></tr>
      <tr><td><b>degeneriert</b> (redundant)</td><td>mehrere Codons für eine Aminosäure, oft ist die 3. Base egal → manche Mutationen bleiben <b>stumm</b></td></tr>
      <tr><td><b>nicht überlappend</b></td><td>jede Base gehört zu genau einem Codon</td></tr>
      <tr><td><b>kommafrei</b></td><td>keine Trennzeichen → Verlust oder Einschub einer Base verschiebt das Leseraster</td></tr></table>
      <p class="muted">Beispiel: AUG GUU CUA CGU = Met-Val-Leu-Arg. Zweites G weg: AUG UUC UAC GU… = Met-Phe-Tyr… Selenocystein (21. Aminosäure) nur am Rand.</p>`],
    ['Translation', `<ul><li>Am <b>Ribosom</b> (im Zytoplasma bzw. am rauen ER): Basenfolge → Aminosäurefolge.</li>
      <li>Das Ribosom (2 Untereinheiten) läuft die mRNA von <b>5′ nach 3′</b> entlang und beginnt am Startcodon AUG.</li>
      <li><b>tRNA</b> bringt die Aminosäure. Ihr <b>Anticodon</b> ist komplementär zum Codon: Codon AAA (Lysin) ↔ Anticodon UUU. Form: „Kleeblatt“.</li>
      <li>Die Aminosäuren werden über <b>Peptidbindungen</b> verknüpft, vom <b>Amino- zum Carboxy-Ende</b> (N → C), bis ein Stoppcodon kommt.</li>
      <li>Danach: Faltung zum Protein, evtl. <b>posttranslationale Modifikation</b> (z. B. Schneiden). Eine mRNA kann mehrfach gelesen werden, bis sie abgebaut ist.</li>
      <li>A-, P-, E-Stelle des Ribosoms: zu detailliert für den TMS.</li></ul>
      <p><b>Transkription</b> = abschreiben (DNA → RNA, Kern). <b>Translation</b> = übersetzen (Triplett → Aminosäure, Ribosom).</p>`]
  ];
  T.splice(i, 1, ...NEW, ['Kommt noch', `<p>Fülle ich, sobald du die Textbook-Teile schickst: Konjugation, Mutationen.</p>`]);
  window.BCARDS['b-molgen'].push(
    ['Genom?', 'Gesamte Erbinformation einer Zelle (Kern-Genom; Mitochondrien haben eigene DNA)'],
    ['Ein Gen codiert meist …', 'ein Polypeptid'],
    ['Exon / Intron?', 'codierend / nicht codierend (wird herausgespleißt)'],
    ['Anteil nicht codierender DNA Mensch / Prokaryoten?', 'ca. 95 % / 5–20 %'],
    ['Nukleosom?', 'Histon-Oktamer (8 Histone) + umwickelte DNA'],
    ['Ladung der Histone und warum?', 'positiv: viele basische Aminosäuren (Lysin, Arginin); binden die negative DNA nicht kovalent'],
    ['In welcher DNA gibt es Histone?', 'Nur bei Eukaryoten, z. B. Hefe; nicht in Bakterien, Archaeen, Mitochondrien, Plastiden'],
    ['Euchromatin / Heterochromatin?', 'locker, aktiv, Interphase / dicht, inaktiv, Mitose, im Mikroskop sichtbar'],
    ['Wodurch wird Euchromatin aufgelockert?', 'Acetylierung basischer Aminosäuren (Lysin) der Histone → Ladung neutralisiert'],
    ['Epigenetik?', 'Information außerhalb der Basenfolge (Chromatin-Veränderungen), an Tochterzellen vererbbar'],
    ['Barr-Körperchen?', 'Inaktiviertes, kondensiertes X-Chromosom in Zellen der Frau'],
    ['Was zeigt ein Karyogramm nicht?', 'Veränderungen einzelner Basen (Punkt-, Leserastermutation)'],
    ['Transkription: Ort, Enzym, Startstelle?', 'Zellkern, RNA-Polymerase, Promotor'],
    ['Vorlage der Transkription?', 'Antisense-Strang (= Matrizen-/codogener Strang); mRNA gleicht dem Sense-Strang (U statt T)'],
    ['hnRNA?', 'Unreife prä-mRNA im Kern, enthält noch Introns'],
    ['Spleißen?', 'Introns herausschneiden, im Spleißosom (Proteine + snRNA)'],
    ['Cap / Poly(A)-Schwanz: welches Ende, wozu?', 'Cap 5′ (Schutz, Ribosom-Erkennung) / Poly(A) 3′ (verzögert Abbau)'],
    ['mRNA-Reifung bei Prokaryoten?', 'Keine: kein Spleißen, Translation schon während der Transkription'],
    ['Wie viele Codons? Wie viele Aminosäuren?', '64 (4³) / 20 proteinogene'],
    ['Startcodon?', 'AUG = Methionin'],
    ['Stoppcodons?', 'UAA, UAG, UGA'],
    ['Genetischer Code ist …', 'universell, degeneriert, nicht überlappend, kommafrei'],
    ['Folge der Degeneration?', 'Manche Punktmutationen bleiben stumm (oft 3. Base egal)'],
    ['Folge von kommafrei?', 'Basenverlust/-einschub verschiebt das Leseraster'],
    ['Anticodon?', 'Triplett der tRNA, komplementär zum Codon der mRNA'],
    ['Syntheserichtung Peptid?', 'Vom Amino- zum Carboxy-Ende (N → C); Peptidbindungen am Ribosom'],
    ['Transkription vs. Translation?', 'Abschreiben DNA → RNA im Kern / Übersetzen Triplett → Aminosäure am Ribosom']
  );
  const Q = window.BQUIZ['b-molgen']; window.BQ_MOL2 = Q.length;
  Q.push(
    // Kursaufgaben (eigene Formulierung)
    { q: 'Welche Veränderung erkennt man im Karyogramm am schlechtesten?', o: ['Eine Leserastermutation (eine Base fehlt)', 'Eine Trisomie', 'Eine Monosomie', 'Eine Translokation eines großen Stücks', 'Ein fehlendes X-Chromosom'], a: 0, e: 'Das Karyogramm zeigt Zahl und grobe Form der Chromosomen. Einzelne Basen sieht man nicht. Tipp: Auch eine balancierte Translokation ist schwer zu sehen, eine einzelne Base aber gar nicht.' },
    { q: 'Welche Aussage ist richtig?', o: ['Der Poly(A)-Schwanz sitzt am 3′-Ende der mRNA', 'Die Kappe sitzt am 3′-Ende der mRNA', 'DNA wird vom 3′- zum 5′-Ende synthetisiert', 'Peptide werden vom Carboxy- zum Amino-Ende synthetisiert', 'Der Poly(A)-Schwanz sitzt am 3′-Ende der DNA'], a: 0, e: 'Cap 5′, Poly(A) 3′ (beides an der mRNA, nicht an der DNA). DNA und RNA: 5′ → 3′. Peptide: N → C.' },
    { q: 'Welche Folge hat es, dass der genetische Code degeneriert ist?', o: ['Manche Punktmutationen verändern das Protein nicht', 'Leserastermutationen sind besonders schwer', 'Alle Lebewesen nutzen denselben Code', 'Der Code ist weitgehend funktionslos geworden', 'Die erste Base eines Codons ist meist egal'], a: 0, e: 'Mehrere Codons für eine Aminosäure, oft ist die dritte (nicht die erste) Base egal. „Gleicher Code überall“ heißt universell.' },
    { q: 'Wo kommt die hnRNA vor?', o: ['Im Zellkern', 'Im Zytoplasma', 'An den Ribosomen', 'In prokaryotischen Ribosomen', 'In den Mitochondrien'], a: 0, e: 'hnRNA = unreife prä-mRNA mit Introns, „nukleär“ = im Kern.' },
    { q: 'Wie viele verschiedene Codons sind in der mRNA möglich?', o: ['64', '20', '61', '12', '4'], a: 0, e: '4 Basen, 3 Positionen: 4³ = 64 (61 für Aminosäuren, 3 Stopp).' },
    { q: 'Welche Aminosäure steht am Anfang jeder Proteinbiosynthese?', o: ['Methionin', 'Glycin', 'Tryptophan', 'Alanin', 'Lysin'], a: 0, e: 'Startcodon AUG = Methionin.' },
    { q: 'Was kennzeichnet die Proteine der Nukleosomen?', o: ['Viele basische Aminosäuren, daher positive Ladung', 'Viele saure Aminosäuren, daher negative Ladung', 'Kovalente Bindung an die DNA', 'Sie kommen vor allem bei Bakterien vor', 'Sie bestehen aus RNA'], a: 0, e: 'Histone: Lysin und Arginin → positiv. Sie halten die negative DNA ohne kovalente Bindung.' },
    { q: 'Wodurch wird Euchromatin gegenüber Heterochromatin aufgelockert?', o: ['Acetylierung von Histonen', 'Phosphorylierung der Basen', 'Methylierung der Basen', 'Deacetylierung von Histonen', 'Bildung zusätzlicher Wasserstoffbrücken'], a: 0, e: 'Acetylgruppen neutralisieren die positive Ladung von Lysin → DNA haftet weniger fest → lockerer, aktiver.' },
    // Textbook und Zusatzwissen
    { q: 'In welcher DNA findet man Histone?', o: ['In der DNA von Hefe', 'In der DNA von Bakterien', 'In der DNA von Archaeen', 'In mitochondrialer DNA', 'In der DNA von Plastiden'], a: 0, e: 'Histone nur bei Eukaryoten. Hefe ist ein Pilz (Eukaryot). Mitochondrien und Plastiden stammen von Prokaryoten ab.', alt: 1 },
    { q: 'Welche Aussage zu Euchromatin trifft zu?', o: ['Die Gene sind gut ablesbar', 'Es ist maximal kondensiert', 'Man sieht es in der Metaphase im Lichtmikroskop', 'Es ist typisch für die Mitose', 'Es ist das inaktive X-Chromosom'], a: 0, e: 'Euchromatin = locker, aktiv, Interphase. Kondensiert und sichtbar ist Heterochromatin.' },
    { q: 'Was ist ein Barr-Körperchen?', o: ['Ein inaktiviertes X-Chromosom in Zellen der Frau', 'Das Y-Chromosom', 'Ein Nukleosom', 'Ein Spleißosom', 'Ein Teil des Ribosoms'], a: 0, e: 'Zufällig wird in jeder Zelle eines der beiden X kondensiert und stillgelegt.' },
    { q: 'Welches Enzym schreibt die DNA in mRNA um, und wo setzt es an?', o: ['RNA-Polymerase am Promotor', 'DNA-Polymerase am Primer', 'RNA-Polymerase am Startcodon', 'Ribosom am Promotor', 'Reverse Transkriptase am Poly(A)-Schwanz'], a: 0, e: 'Der Promotor ist die Startsequenz auf der DNA. Das Startcodon AUG gilt erst bei der Translation.' },
    { q: 'Die mRNA hat dieselbe Basenfolge wie …', o: ['der Sense-Strang (mit U statt T)', 'der Antisense-Strang', 'der codogene Strang', 'der Matrizenstrang', 'die tRNA'], a: 0, e: 'Abgelesen wird der Antisense- (= Matrizen-, codogene) Strang. Die mRNA ist komplementär dazu und gleicht daher dem Sense-Strang.', lvl: 2 },
    { q: 'Was passiert beim Spleißen?', o: ['Introns werden aus der prä-mRNA herausgeschnitten', 'Exons werden herausgeschnitten', 'Ein Poly(A)-Schwanz wird angehängt', 'Die mRNA wird in Aminosäuren übersetzt', 'Die DNA wird verdoppelt'], a: 0, e: 'Im Spleißosom (Proteine + snRNA). Übrig bleiben die Exons.' },
    { q: 'Wozu dient der Poly(A)-Schwanz der mRNA?', o: ['Er verzögert den Abbau der mRNA', 'Er ist das Startsignal für die RNA-Polymerase', 'Er codiert für Lysin am Proteinende', 'Er verbindet Exons', 'Er bindet die Histone'], a: 0, e: 'Exonukleasen bauen erst den Schwanz ab. Je länger, desto länger kann die mRNA translatiert werden.' },
    { q: 'Warum gibt es bei Bakterien kein Spleißen?', o: ['Ihre Gene haben praktisch keine Introns, die mRNA wird sofort translatiert', 'Sie haben keine RNA-Polymerase', 'Ihre mRNA liegt im Zellkern', 'Sie nutzen einen anderen genetischen Code', 'Ihre Ribosomen lesen DNA direkt'], a: 0, e: 'Bei Prokaryoten läuft die Translation schon während der Transkription, ohne Cap, Poly(A) und Spleißen.' },
    { q: 'Was bedeutet „der genetische Code ist kommafrei“?', o: ['Zwischen den Codons gibt es keine Trennzeichen', 'Jede Base gehört zu zwei Codons', 'Es gibt keine Stoppcodons', 'Der Code ist bei allen Lebewesen gleich', 'Mehrere Codons stehen für eine Aminosäure'], a: 0, e: 'Deshalb verschiebt ein Basenverlust das ganze Leseraster.' },
    { q: 'Ein Gen wird von einem Menschen in ein Bakterium übertragen. Warum kann das Bakterium das richtige Protein bilden (wenn man die Introns vorher entfernt)?', o: ['Der genetische Code ist universell', 'Der genetische Code ist degeneriert', 'Der genetische Code ist nicht überlappend', 'Bakterien haben Histone', 'Bakterien spleißen besonders gut'], a: 0, e: 'Universell = dieselben Codons für dieselben Aminosäuren. Spleißen können Bakterien nicht, daher Introns vorher entfernen.', lvl: 2 },
    { q: 'Eine tRNA trägt das Anticodon 3′-UAC-5′. Welches Codon der mRNA erkennt sie?', o: ['5′-AUG-3′', '5′-UAC-3′', '5′-CAU-3′', '5′-GUA-3′', '5′-ATG-3′'], a: 0, e: 'Komplementär und antiparallel: U–A, A–U, C–G → 5′-AUG-3′ (Start, Methionin).', lvl: 2 },
    { q: 'Welche Bindung knüpft das Ribosom zwischen den Aminosäuren?', o: ['Peptidbindung', 'Phosphodiesterbindung', 'Wasserstoffbrücke', 'N-glykosidische Bindung', 'Disulfidbrücke'], a: 0, e: 'Die Carboxygruppe der einen reagiert mit der Aminogruppe der nächsten Aminosäure.' }
  );
})();
