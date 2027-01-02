// Inhalte: Kapitel nach TMSnat-Themenkatalog Chemie (Naturwissenschaftliche Kenntnisse)
// Quiz-Format: {q, o:[Antworten], a:Index richtige Antwort, e:Erklärung}
window.CHAPTERS = [
  { id: 'baukasten', sym: 'Mb', nr: 1, name: 'Molekül-Baukasten', short: 'Bauen & benennen', color: 'var(--c1)' },
  { id: 'atombau', sym: 'At', nr: 2, name: 'Atombau & PSE', short: 'Isotope, EN, Radioaktivität', color: 'var(--c2)' },
  { id: 'bindung', sym: 'Bi', nr: 3, name: 'Bindungen & Stoffe', short: 'Ionen, kovalent, H-Brücken', color: 'var(--c3)' },
  { id: 'reaktion', sym: 'Re', nr: 4, name: 'Reaktionen & Gleichgewicht', short: 'Energie, MWG, Kinetik', color: 'var(--c4)' },
  { id: 'rechnen', sym: 'Rc', nr: 5, name: 'Chemisches Rechnen', short: 'Mol, Konzentration, Verdünnung', color: 'var(--c2)' },
  { id: 'saeure', sym: 'Sb', nr: 6, name: 'Säuren & Basen', short: 'pH, Puffer, Brønsted', color: 'var(--c1)' },
  { id: 'redox', sym: 'Rx', nr: 7, name: 'Redox', short: 'Oxidationszahlen, Spannungsreihe', color: 'var(--c3)' },
  { id: 'organik', sym: 'Or', nr: 8, name: 'Organische Chemie', short: 'Gruppen, Isomerie, Aromaten', color: 'var(--c4)' },
  { id: 'bio', sym: 'Bm', nr: 9, name: 'Biomoleküle', short: 'Aminosäuren, Fette, Zucker', color: 'var(--c2)' },
  { id: 'mix', sym: 'Mx', nr: 10, name: 'Gemischtes Training', short: 'Alle Themen durcheinander', color: 'var(--c5)' }
];

window.THEORY = {
  atombau: [
    ['Aufbau des Atoms', `<p><b>Kern:</b> Protonen (p⁺, Masse ≈ 1 u) und Neutronen (n, ≈ 1 u). <b>Hülle:</b> Elektronen (e⁻, fast masselos).</p>
     <ul><li><b>Ordnungszahl Z</b> = Zahl der Protonen = Zahl der Elektronen im neutralen Atom. Sie bestimmt das Element.</li>
     <li><b>Massenzahl A</b> = Protonen + Neutronen. Neutronen = A − Z.</li>
     <li>Schreibweise: <span class="f">¹⁴₆C</span> → 6 p, 8 n, 6 e⁻.</li>
     <li>Ionen: Na⁺ hat ein Elektron <i>weniger</i> (10 e⁻), Cl⁻ eines <i>mehr</i> (18 e⁻).</li></ul>`],
    ['Isotope & Atommasse', `<p><b>Isotope</b> = gleiches Element (gleiche Protonenzahl), unterschiedlich viele <b>Neutronen</b>. Chemisch verhalten sie sich fast gleich.</p>
     <p>Die relative Atommasse im PSE ist ein Mittelwert der Isotope: Chlor ≈ 75 % ³⁵Cl + 25 % ³⁷Cl → 35,5 u. <i>Im Testheft wurde Cl mit 35 u angegeben – dann damit rechnen.</i></p>`],
    ['Periodensystem & Elektronegativität', `<ul><li><b>Hauptgruppe</b> = Zahl der Valenzelektronen (Außenelektronen). <b>Periode</b> = Zahl der besetzten Schalen.</li>
     <li>Atome streben die Edelgaskonfiguration (Oktett) an: Gruppe I–III geben e⁻ ab (Kationen), V–VII nehmen auf (Anionen).</li>
     <li><b>Elektronegativität (EN)</b> = Fähigkeit, Bindungselektronen anzuziehen. Steigt nach <b>rechts</b> und nach <b>oben</b>: F (4,0) > O (3,5) > N ≈ Cl (3,0) > C (2,5) > H (2,1) > Na (0,9).</li>
     <li>Atomradius: wird nach unten größer, nach rechts kleiner.</li></ul>`],
    ['Radioaktivität', `<ul><li><b>α-Zerfall:</b> Kern gibt He-Kern (2p+2n) ab → Z − 2, A − 4. Kurze Reichweite (Papier schirmt ab).</li>
     <li><b>β⁻-Zerfall:</b> n → p + e⁻ → Z + 1, A bleibt. (β⁺: p → n + e⁺ → Z − 1.)</li>
     <li><b>γ-Strahlung:</b> energiereiche elektromagnetische Strahlung, Z und A bleiben gleich. Größte Reichweite (Blei).</li>
     <li><b>Halbwertszeit T½:</b> nach jeder T½ ist noch die Hälfte da: N = N₀ · (½)ⁿ mit n = t / T½. Nach 3 T½ → ⅛, nach 10 T½ ≈ 1/1000.</li></ul>`]
  ],
  bindung: [
    ['Drei Bindungsarten', `<ul><li><b>Ionenbindung:</b> Metall + Nichtmetall, ΔEN > 1,7. Elektronen werden übertragen, Ionengitter. Hoher Schmelzpunkt, spröde, leitet nur als Schmelze oder in Lösung.</li>
     <li><b>Kovalente Bindung (Elektronenpaarbindung):</b> Nichtmetalle teilen Elektronenpaare. ΔEN < 0,5 unpolar (H–H, C–H), 0,5–1,7 polar (O–H, C–O). Das elektronegativere Atom trägt δ⁻.</li>
     <li><b>Metallbindung:</b> Metallkationen im „Elektronengas“ → leitfähig, verformbar.</li></ul>`],
    ['Kräfte zwischen Molekülen', `<p>Stärke: <b>Ionenbindung ≫ kovalent > H-Brücken > Dipol-Dipol > Van-der-Waals</b>.</p>
     <ul><li><b>Wasserstoffbrücken:</b> H, das an N, O oder F gebunden ist, zieht ein freies Elektronenpaar eines anderen N/O/F an. Grund für den hohen Siedepunkt von Wasser, die DNA-Basenpaarung und die Sekundärstruktur von Proteinen.</li>
     <li><b>Dipol-Dipol:</b> zwischen polaren Molekülen (HCl, Aceton).</li>
     <li><b>Van-der-Waals:</b> zwischen allen Molekülen, durch kurzzeitige Dipole. Wachsen mit Moleküloberfläche → lange unverzweigte Ketten sieden höher.</li>
     <li>Ein Molekül mit polaren Bindungen kann trotzdem unpolar sein, wenn sich die Dipole wegen der Symmetrie aufheben (CO₂, CCl₄).</li></ul>`],
    ['Stoffe, Gemische, Phasen', `<ul><li><b>Homogen</b> (eine Phase): Lösung, Legierung, Gasgemisch. <b>Heterogen:</b> Suspension (fest in flüssig), Emulsion (flüssig in flüssig, z. B. Milch), Rauch, Nebel, Schaum.</li>
     <li>Phasenübergänge: Schmelzen/Erstarren, Verdampfen/Kondensieren, <b>Sublimieren</b> (fest → gasförmig)/Resublimieren. Während des Übergangs bleibt die Temperatur konstant.</li>
     <li><b>Ähnliches löst sich in Ähnlichem:</b> polare/ionische Stoffe in Wasser (hydrophil), unpolare in Fett/Benzin (hydrophob/lipophil). <b>Amphiphile</b> Moleküle (Seife, Phospholipide) haben beides → Mizellen, Lipiddoppelschicht.</li></ul>`]
  ],
  reaktion: [
    ['Formeln & Stöchiometrie', `<p>Reaktionsgleichungen müssen auf beiden Seiten gleich viele Atome jeder Sorte (und gleiche Ladung) haben. Ausgeglichen wird nur mit <b>Koeffizienten</b> vor den Formeln, nie durch Ändern der Indizes.</p>
     <p>Die Koeffizienten geben das <b>Stoffmengenverhältnis</b> an: 2 H₂ + O₂ → 2 H₂O heißt 2 mol H₂ reagieren mit 1 mol O₂ zu 2 mol Wasser.</p>`],
    ['Energie: ΔH und ΔG', `<ul><li><b>Exotherm:</b> ΔH < 0, Wärme wird frei. <b>Endotherm:</b> ΔH > 0, Wärme wird aufgenommen.</li>
     <li><b>Exergon:</b> ΔG < 0, läuft freiwillig ab. <b>Endergon:</b> ΔG > 0.</li>
     <li><b>Gibbs-Helmholtz:</b> ΔG = ΔH − T·ΔS (T in Kelvin, Einheiten angleichen: J ↔ kJ!). ΔH < 0 und ΔS > 0 → immer exergon.</li>
     <li>„Freiwillig“ sagt nichts über die Geschwindigkeit: Auch exergone Reaktionen brauchen <b>Aktivierungsenergie</b> Eₐ.</li></ul>`],
    ['Kinetik & Katalysator', `<ul><li>Schneller durch höhere <b>Temperatur</b>, höhere <b>Konzentration</b>, größere <b>Oberfläche</b> und <b>Katalysatoren</b>.</li>
     <li><b>RGT-Regel:</b> +10 K → Geschwindigkeit etwa 2- bis 4-fach.</li>
     <li><b>Katalysator</b> (Enzym = Biokatalysator) senkt Eₐ, wird nicht verbraucht, ändert <b>weder ΔG noch die Lage des Gleichgewichts</b>, sondern nur, wie schnell es sich einstellt.</li></ul>`],
    ['Gleichgewicht & MWG', `<p>Im Gleichgewicht laufen Hin- und Rückreaktion <b>gleich schnell</b>; die Konzentrationen sind konstant (aber nicht gleich!).</p>
     <p>Für aA + bB ⇌ cC + dD gilt das <b>Massenwirkungsgesetz</b>: <span class="f">K = [C]ᶜ·[D]ᵈ / ([A]ᵃ·[B]ᵇ)</span>. Reine Feststoffe und das Lösungsmittel Wasser tauchen nicht auf. K ≫ 1: Produkte überwiegen.</p>
     <p><b>Le Chatelier:</b> Das System weicht einem Zwang aus. Mehr Edukt / Produkt entfernen → nach rechts. Druck erhöhen → zur Seite mit weniger Gasteilchen. Temperatur erhöhen → in Richtung der endothermen Reaktion. Nur die Temperatur ändert K selbst.</p>`]
  ],
  rechnen: [
    ['Die wichtigsten Formeln', `<ul><li><b>Stoffmenge:</b> n = m / M (mol = g ÷ g/mol)</li>
     <li><b>Konzentration:</b> c = n / V (mol/l). Massenkonzentration β = m / V (g/l), c = β / M.</li>
     <li><b>Verdünnen:</b> c₁ · V₁ = c₂ · V₂ (die Stoffmenge bleibt gleich).</li>
     <li><b>Teilchenzahl:</b> N = n · Nₐ mit Nₐ = 6 · 10²³ /mol.</li>
     <li><b>Gasvolumen</b> (0 °C, Normaldruck): V = n · 22,4 l/mol.</li>
     <li><b>Osmolarität</b> = c · Zahl der gelösten Teilchen: NaCl → 2, CaCl₂ → 3, Glucose → 1.</li></ul>`],
    ['Massen aus dem Testheft', `<p>H 1 · C 12 · N 14 · O 16 · F 19 · Na 23 · S 32 · Cl 35 · K 39 · Ca 40 · Cu 64 · Ag 108 (u bzw. g/mol). Glucose: 180 g/mol (lohnt sich zu merken).</p>
     <p>Prozent und ppm: 1 % = 1 g in 100 g (bzw. 10 g/l bei wässrigen Lösungen), 1 ppm = 10⁻⁶. Physiologische Kochsalzlösung 0,9 % = 9 g/l ≈ 0,15 mol/l ≈ 0,3 osmol/l.</p>`],
    ['Rechentricks für den Test', `<ul><li>Zehnerpotenzen getrennt rechnen: 3·10⁻³ · 4·10⁵ = 12·10² = 1,2·10³.</li>
     <li>Einheiten mitschreiben: ml → l (÷1000), mmol/l = mol/m³.</li>
     <li>Erst überschlagen, dann rechnen: Die Antwortoptionen liegen oft um Faktor 10 auseinander.</li></ul>`]
  ],
  saeure: [
    ['Brønsted: Protonen wandern', `<ul><li><b>Säure</b> = Protonendonator (gibt H⁺ ab), <b>Base</b> = Protonenakzeptor (nimmt H⁺ auf).</li>
     <li><b>Konjugiertes Paar:</b> unterscheidet sich um genau ein H⁺: HCl/Cl⁻, NH₄⁺/NH₃, H₂CO₃/HCO₃⁻.</li>
     <li><b>Ampholyte</b> können beides: H₂O, HCO₃⁻, H₂PO₄⁻, HPO₄²⁻, Aminosäuren.</li>
     <li>Je stärker eine Säure, desto schwächer ihre konjugierte Base (Cl⁻ ist praktisch keine Base).</li></ul>`],
    ['pH-Wert', `<ul><li>pH = −lg[H₃O⁺], pOH = −lg[OH⁻], <b>pH + pOH = 14</b> (Ionenprodukt des Wassers Kw = 10⁻¹⁴ mol²/l² bei 25 °C).</li>
     <li><b>Starke Säure</b> (HCl, HBr, HI, HNO₃, H₂SO₄): pH = −lg c(Säure). H₂SO₄ gibt im Test meist 2 H⁺ ab → [H⁺] = 2c.</li>
     <li><b>Starke Base</b> (NaOH, KOH): pOH = −lg c, pH = 14 − pOH.</li>
     <li><b>Schwache Säure:</b> pH = ½ · (pKs − lg c). Schwache Base: pOH = ½ · (pKb − lg c), pKs + pKb = 14.</li>
     <li>Eine pH-Einheit = Faktor 10 in [H₃O⁺]. 1:10 verdünnen → pH der starken Säure steigt um 1.</li></ul>`],
    ['Puffer & Henderson-Hasselbalch', `<p>Ein Puffer = schwache Säure + ihre konjugierte Base (z. B. H₂CO₃/HCO₃⁻ im Blut, H₂PO₄⁻/HPO₄²⁻ in Zellen). Er fängt zugegebene H⁺ und OH⁻ ab.</p>
     <p class="f">pH = pKs + lg ( [A⁻] / [HA] )</p>
     <p>Bei [A⁻] = [HA] ist pH = pKs – dort puffert er am besten. Verhältnis 10 : 1 → pH = pKs + 1.</p>`],
    ['Neutralisation, Salze, Löslichkeit', `<ul><li>Säure + Base → Salz + Wasser. Am Äquivalenzpunkt: n(H⁺) = n(OH⁻), also c₁·V₁·z₁ = c₂·V₂·z₂.</li>
     <li>Salz aus starker Säure + schwacher Base (NH₄Cl) reagiert sauer, aus schwacher Säure + starker Base (Natriumacetat, NaHCO₃) basisch.</li>
     <li><b>Löslichkeitsprodukt:</b> AgCl ⇌ Ag⁺ + Cl⁻, K_L = [Ag⁺]·[Cl⁻]. Kleineres K_L → schwerer löslich.</li>
     <li><b>Wasserhärte</b> = gelöste Ca²⁺- und Mg²⁺-Ionen.</li></ul>`]
  ],
  redox: [
    ['Oxidation & Reduktion', `<p><b>Oxidation = Elektronenabgabe</b> (Oxidationszahl steigt). <b>Reduktion = Elektronenaufnahme</b> (Oxidationszahl sinkt). Beides passiert immer gleichzeitig.</p>
     <p>Das <b>Reduktionsmittel</b> gibt Elektronen ab und wird dabei selbst oxidiert; das <b>Oxidationsmittel</b> nimmt sie auf und wird reduziert. Merksatz: „OIL RIG“ – Oxidation Is Loss, Reduction Is Gain.</p>`],
    ['Oxidationszahlen bestimmen', `<ol><li>Elemente (Fe, O₂, H₂) haben 0.</li><li>Summe = 0 im Molekül bzw. = Ladung im Ion.</li>
     <li>F immer −1; Alkalimetalle +1, Erdalkalimetalle +2.</li><li>H meist +1 (in Metallhydriden −1).</li>
     <li>O meist −2 (in Peroxiden wie H₂O₂ −1).</li><li>Den Rest ausrechnen: H₂SO₄ → 2·(+1) + S + 4·(−2) = 0 → S = +6.</li></ol>
     <p>In der organischen Chemie: Je mehr O-Bindungen ein C hat, desto höher seine Oxidationszahl: CH₄ (−4) → CH₃OH (−2) → HCHO (0) → HCOOH (+2) → CO₂ (+4).</p>`],
    ['Spannungsreihe & galvanisches Element', `<ul><li>Unedle Metalle (negatives Standardpotential E°: Li, Na, Mg, Al, Zn, Fe) geben leicht Elektronen ab, edle (Cu, Ag, Au) kaum. Bezug: Wasserstoff = 0 V.</li>
     <li>Im galvanischen Element wird das unedlere Metall oxidiert: <b>Anode = Oxidation = Minuspol</b>. Am edleren Metall (Kathode, Pluspol) wird reduziert.</li>
     <li><b>Zellspannung</b> = E°(Kathode) − E°(Anode). Daniell-Element Zn/Cu: 0,34 − (−0,76) = 1,10 V.</li>
     <li>Unedle Metalle lösen sich in Säure unter H₂-Bildung, edle nicht.</li></ul>`],
    ['Redox im Stoffwechsel', `<p>NAD⁺ + 2 e⁻ + H⁺ → NADH (NAD⁺ wird reduziert). In der Atmungskette geben NADH und FADH₂ Elektronen ab, die am Ende auf O₂ übertragen werden → O₂ wird zu H₂O reduziert. Glucose wird dabei insgesamt zu CO₂ oxidiert.</p>`]
  ],
  organik: [
    ['1 · Kohlenwasserstoffe & Namen', `<ul><li>Kohlenstoff hat 4 Außenelektronen → immer <b>4 Bindungen</b>. Daraus entstehen Ketten, Verzweigungen und Ringe (über 40 Mio. bekannte Verbindungen: im Test die größte nicht absurde Zahl wählen).</li>
     <li><b>Alkane</b> (nur Einfachbindungen, „gesättigt“): CₙH₂ₙ₊₂, Endung <b>-an</b>. <b>Alkene</b> (eine C=C): CₙH₂ₙ, <b>-en</b>. <b>Alkine</b> (eine C≡C): CₙH₂ₙ₋₂, <b>-in</b>. Jede weitere Mehrfachbindung oder ein Ring: 2 H weniger. Cyclohexan = C₆H₁₂.</li>
     <li>Stämme: Meth 1, Eth 2, Prop 3, But 4, Pent 5, Hex 6, Hept 7, Oct 8, Non 9, Dec 10.</li>
     <li>Name: <b>längste Kette</b> (auch „um die Ecke“ zählen) = Stamm. So nummerieren, dass Mehrfachbindungen und Gruppen die <b>kleinsten Zahlen</b> bekommen. Zahlen = Positionen, di/tri/tetra = Anzahl (2,5-Dimethylhexa-2,4-dien).</li>
     <li><b>Skelettformel:</b> jeder Knick, Anfang und Ende = ein C; H werden weggelassen. Steht am Ende OH, ist das Ende <i>kein</i> C.</li>
     <li>Siedepunkt steigt mit der <b>Kettenlänge</b> und sinkt mit <b>Verzweigung</b> (weniger Kontaktfläche, schwächere Van-der-Waals-Kräfte). Pentan ist das kürzeste bei Raumtemperatur flüssige Alkan. Alkane sind unpolar, wasserunlöslich und leichter als Wasser.</li></ul>`],
    ['2 · Funktionelle Gruppen (auswendig!)', `<table class="stack"><thead><tr><th>Klasse</th><th>Gruppe</th><th>Endung</th><th>Beispiel</th></tr></thead><tbody>
     <tr><td>Alkohol</td><td>–OH (Hydroxy)</td><td>-ol</td><td>Ethanol</td></tr>
     <tr><td>Aldehyd</td><td>–CHO, endständig</td><td>-al</td><td>Ethanal</td></tr>
     <tr><td>Keton</td><td>C–CO–C, nicht endständig</td><td>-on</td><td>Propanon (erst ab 3 C)</td></tr>
     <tr><td>Carbonsäure</td><td>–COOH (Carboxy)</td><td>-säure</td><td>Ethansäure</td></tr>
     <tr><td>Ester</td><td>R–COO–R′</td><td>-ester / -oat</td><td>Essigsäureethylester</td></tr>
     <tr><td>Ether</td><td>R–O–R′</td><td>-ether</td><td>Dimethylether</td></tr>
     <tr><td>Amin</td><td>–NH₂ / –NH– / –N&lt;</td><td>-amin</td><td>Methylamin</td></tr>
     <tr><td>Amid</td><td>R–CO–NH₂</td><td>-amid</td><td>Peptidbindung!</td></tr>
     <tr><td>Thiol</td><td>–SH</td><td>-thiol</td><td>Ethanthiol, Cystein</td></tr>
     <tr><td>Halogenalkan</td><td>–F, –Cl, –Br, –I</td><td>Chlor- …</td><td>Chlormethan</td></tr></tbody></table>
     <ul><li><b>Carbonylgruppe</b> = C=O. Endständig → Aldehyd, mittendrin → Keton. Aldehyd = „dehydrierter Alkohol“ (2 H weniger).</li>
     <li>Alkohole und Amine: <b>primär</b> (1 C-Rest am C–OH bzw. am N), <b>sekundär</b> (2), <b>tertiär</b> (3).</li>
     <li>Amine reagieren <b>basisch</b> (freies Elektronenpaar am N nimmt H⁺ auf). Thiole sind wie Alkohole, nur mit S statt O („Thio-“ = Schwefel).</li>
     <li><b>Ester</b> = Carbonsäure + Alkohol unter Wasserabspaltung (<b>Kondensation</b>, „Veresterung“, säurekatalysiert). Rückweg mit Wasser = <b>Hydrolyse</b>, mit Lauge = Verseifung.</li></ul>`],
    ['3 · Trivialnamen & Oxidationsreihe', `<table class="stack"><thead><tr><th>Systematisch</th><th>Trivialname</th></tr></thead><tbody>
     <tr><td>Methanal</td><td>Formaldehyd</td></tr><tr><td>Ethanal</td><td>Acetaldehyd</td></tr><tr><td>Methansäure</td><td>Ameisensäure</td></tr><tr><td>Ethansäure</td><td>Essigsäure</td></tr>
     <tr><td>Propansäure</td><td>Propionsäure</td></tr><tr><td>Butansäure</td><td>Buttersäure</td></tr><tr><td>Propanon</td><td>Aceton</td></tr><tr><td>Propan-1,2,3-triol</td><td>Glycerin (Glycerol)</td></tr></tbody></table>
     <ul><li><b>Primärer Alkohol → Aldehyd → Carbonsäure.</b> Bei jedem Schritt steigt die Oxidationszahl des C (Ethanol −I → Ethanal +I → Ethansäure +III; Methanol −II → Methanal 0 → Methansäure +II).</li>
     <li><b>Sekundärer Alkohol → Keton</b>, dann Schluss. <b>Tertiärer Alkohol:</b> nicht oxidierbar (kein H am C–OH).</li>
     <li>Rückweg: Aldehyde und Ketone werden zu Alkoholen <b>reduziert</b>.</li>
     <li>Löslichkeit: OH, C=O und COOH machen wasserlöslich (H-Brücken mit Wasser); je länger die Kette, desto schlechter. Alkohole sieden höher als gleich lange Aldehyde/Ketone, diese höher als Alkane.</li></ul>`],
    ['4 · Geometrie & Hybridisierung', `<p><b>Reste zählen:</b> Bindungspartner + freie Elektronenpaare am Zentralatom. Eine Doppel- oder Dreifachbindung zählt nur als <b>ein</b> Rest. Die Reste gehen so weit wie möglich auseinander.</p>
     <table class="stack"><thead><tr><th>Reste</th><th>Hybrid</th><th>Form</th><th>Winkel</th><th>Beispiel</th></tr></thead><tbody>
     <tr><td>4</td><td>sp³</td><td>Tetraeder (räumlich)</td><td>109,5°</td><td>Methan, Ethan, jede CH₃</td></tr>
     <tr><td>3</td><td>sp²</td><td>trigonal-planar (platt)</td><td>120°</td><td>Ethen, Benzol, C=O</td></tr>
     <tr><td>2</td><td>sp</td><td>linear</td><td>180°</td><td>Ethin, CO₂</td></tr></tbody></table>
     <ul><li>Mit freien Elektronenpaaren: <b>Wasser</b> 2 Partner + 2 Paare = 4 Reste → gewinkelt, 104,5° (freie Paare brauchen mehr Platz). <b>Ammoniak</b> 3 + 1 = 4 → trigonal-pyramidal, also <b>nicht platt</b>.</li>
     <li><b>Planar</b> ist ein Molekül, wenn <b>jedes</b> Zentralatom höchstens 3 Reste hat. Ein einziges C mit 4 Resten (z. B. eine CH₃-Gruppe) macht es räumlich. Diese Frage kam im TMSnat schon öfter.</li>
     <li>Kurzregel für C: nur Einfachbindungen → sp³; eine Doppelbindung → sp²; Dreifachbindung oder zwei Doppelbindungen → sp.</li>
     <li><b>σ-Bindung:</b> Orbitale überlappen direkt auf der Verbindungslinie. Jede Einfachbindung ist σ. Doppelbindung = 1 σ + 1 π, Dreifachbindung = 1 σ + 2 π. <b>π-Bindung:</b> Überlappung ober- und unterhalb.</li>
     <li>Einfachbindungen sind frei drehbar, Mehrfachbindungen nicht (→ cis/trans).</li>
     <li>VSEPR gilt für kovalente Bindungen, nicht für Ionen- oder Metallbindungen.</li></ul>`],
    ['5 · Aromaten', `<ul><li><b>Benzol</b> C₆H₆: Sechsring, abwechselnd Einfach- und Doppelbindungen (<b>konjugiert</b>). Jedes C hat 3 Reste → sp², das ganze Molekül ist <b>planar</b>.</li>
     <li>Die π-Elektronen sind <b>delokalisiert</b>: zwei Grenzformeln mit Mesomeriepfeil ↔, oder Ring mit Kreis. Alle C–C-Bindungen sind gleich lang.</li>
     <li>Aromat, wenn: Ringsystem mit konjugierten Doppelbindungen, planar, und (bei einem Ring) <b>Hückel-Regel</b> 4n+2 π-Elektronen (Benzol: 6). 4n π-Elektronen → instabiler Antiaromat.</li>
     <li>Abkömmlinge: <b>Toluol</b> = Methylbenzol: Ring planar, aber die CH₃ ist sp³ → Molekül nicht planar. Toluol ist <b>unpolar</b> (nur C und H) und löst Fette gut (Altfrage!). „-ol“ heißt hier nicht Alkohol. <b>Phenol</b> = Hydroxybenzol, <b>Anilin</b> = Aminobenzol, <b>Thiophenol</b> (–SH), Chlorbenzol, Benzaldehyd (–CHO).</li>
     <li>Mehrere Ringe = polyzyklische Aromaten (PAK, oft krebserregend). Mit N, O oder S im Ring = Heteroaromaten (z. B. Pyridin).</li>
     <li>Benzol reagiert lieber durch <b>Substitution</b> als durch Addition, weil das aromatische System erhalten bleibt.</li></ul>`],
    ['6 · Isomerie', `<ul><li><b>Konstitutions- (Struktur-)isomere:</b> gleiche Summenformel, andere Verknüpfung (Butan / 2-Methylpropan; Ethanol / Dimethylether; <b>Glucose / Fructose</b>). Sie unterscheiden sich in chemischen <i>und</i> physikalischen Eigenschaften (z. B. Siedepunkt).</li>
     <li>Anzahl Alkan-Isomere: C₄ 2, C₅ 3, C₆ 5, C₇ 9, C₈ 18. Bis C₇ solltest du alle finden können (Baukasten → „Isomere jagen“). 1-Chlorpropan und 2-Chlorpropan sind auch Isomere.</li>
     <li><b>Stereoisomere:</b> gleiche Verknüpfung, andere räumliche Anordnung.
       <ul><li><b>Konformationsisomere:</b> nur durch Drehen um eine C–C-Einfachbindung ineinander überführbar.</li>
       <li><b>Konfigurationsisomere:</b> nicht durch Drehen überführbar. <b>Enantiomere</b> = Bild und Spiegelbild (alle chiralen Zentren gespiegelt, z. B. D- und L-Glucose). Alle anderen = <b>Diastereomere</b>: cis/trans-Isomere, <b>Epimere</b> (unterscheiden sich an genau einem chiralen C, z. B. Glucose/Mannose), <b>Anomere</b> (am anomeren C nach Ringschluss: α/β-Glucose).</li></ul></li>
     <li><b>Chiral</b> = C mit 4 verschiedenen Resten (der ganze Rest zählt). Chirale Stoffe sind <b>optisch aktiv</b>: sie drehen polarisiertes Licht. Enantiomere drehen um genau den gleichen Winkel in entgegengesetzte Richtung. <b>Racemat</b> = 1:1-Gemisch → dreht gar nicht.</li>
     <li><b>cis</b> = gleiche Seite der C=C, <b>trans</b> = gegenüber. Möglich, weil C=C nicht drehbar ist.</li></ul>`],
    ['7 · Mesomerie & Reaktionen', `<ul><li><b>Mesomerie (Resonanz):</b> Elektronen sind verteilt, man zeichnet Grenzformeln mit ↔ (nicht mit dem Gleichgewichtspfeil ⇌). Die echte Struktur liegt dazwischen. Beispiele: Benzol, Carboxylat, <b>Peptidbindung</b> (partieller Doppelbindungscharakter → nicht frei drehbar).</li>
     <li><b>Addition</b> an C=C (Alkene entfärben Bromwasser; Hydrierung mit H₂). <b>Substitution</b>: ein Atom wird ersetzt. <b>Eliminierung</b>: kleines Molekül geht weg, Doppelbindung entsteht.</li>
     <li><b>Kondensation</b>: zwei Moleküle verbinden sich, Wasser wird frei (Ester, Peptid, glykosidische Bindung). Umkehrung: <b>Hydrolyse</b>.</li></ul>`]
  ],
  bio: [
    ['1 · Kohlenhydrate', `<ul><li>Meist Cₙ(H₂O)ₙ („Kohlen-Hydrat“), z. B. Glucose C₆H₁₂O₆. Mehrwertige Alkohole mit Aldehyd- (<b>Aldose</b>) oder Ketogruppe (<b>Ketose</b>). Endung <b>-ose</b>.</li>
     <li>Hexosen (6 C): Glucose, Fructose, Galactose. Pentosen (5 C): Ribose (RNA/DNA). Glucose (Aldehyd) und Fructose (Keton) sind <b>Strukturisomere</b>.</li>
     <li><b>Ringschluss:</b> bei Glucose reagiert die Aldehydgruppe mit der OH am C5 → Sechsring, Summenformel bleibt. Dabei wird C1 chiral = <b>anomeres C</b> → α- und β-Glucose. Haworth-Projektion: „FLOH“ = Fischer links, oben Haworth.</li>
     <li><b>Glykosidische Bindung</b>: R–OH + HO–R → R–O–R + H₂O (Kondensation). Daher Saccharose C₁₂H₂₂O₁₁ = 2 × C₆H₁₂O₆ − H₂O.</li></ul>
     <table class="stack"><thead><tr><th>Zucker</th><th>Bausteine</th><th>Verknüpfung</th></tr></thead><tbody>
     <tr><td>Saccharose</td><td>Glucose + Fructose</td><td>α,β-1,2</td></tr><tr><td>Lactose</td><td>Glucose + Galactose</td><td>β-1,4</td></tr>
     <tr><td>Maltose</td><td>Glucose + Glucose</td><td>α-1,4</td></tr><tr><td>Isomaltose</td><td>Glucose + Glucose</td><td>α-1,6</td></tr>
     <tr><td><b>Amylose</b> (Stärke)</td><td>viele Glucose</td><td><b>α-1,4</b> (Altfrage), unverzweigt</td></tr><tr><td>Amylopektin (Stärke)</td><td>viele Glucose</td><td>α-1,4 + α-1,6</td></tr>
     <tr><td>Glykogen</td><td>viele Glucose</td><td>α-1,4 + α-1,6 (stark verzweigt)</td></tr><tr><td>Cellulose</td><td>viele Glucose</td><td>β-1,4 → für Menschen unverdaulich</td></tr></tbody></table>
     <ul><li><b>Amylase</b> (Speicheldrüsen, Bauchspeicheldrüse) spaltet Amylose und Amylopektin durch <b>Hydrolyse</b> (Altfrage).</li>
     <li>Mono- und Disaccharide sind gut wasserlöslich → osmotisch wirksam. Polysaccharide kaum → gute Speicher.</li></ul>`],
    ['2 · Aminosäuren & Proteine', `<ul><li>Aminosäure = Aminogruppe + Carboxygruppe am <b>α-C</b>, dazu ein Rest R. Im Körper fast nur <b>L-α-Aminosäuren</b>. 21 proteinogene (20 direkt codiert).</li>
     <li>Nach dem Rest: unpolar (Alanin), <b>aromatisch</b> (Phenylalanin, Tyrosin, Tryptophan; Altfrage), <b>sauer</b> (Glutaminsäure, Asparaginsäure: zweite COOH), <b>basisch</b> (Lysin, Arginin: zweite NH₂), schwefelhaltig (Cystein –SH, Methionin), mit OH (Serin).</li>
     <li><b>Glycin</b> (Rest = H) ist die einzige achirale, also nicht optisch aktive Aminosäure.</li>
     <li>Essenziell = muss mit der Nahrung kommen. In Wasser oft <b>Zwitterion</b> (NH₃⁺ und COO⁻), insgesamt neutral.</li>
     <li><b>Peptidbindung</b> (Amidbindung –CO–NH–) entsteht durch Kondensation. Rückgrat –N–C–C–N–C–C–: <b>C : N = 2 : 1</b> (Altfrage). Enden: N-Terminus (NH₂) und C-Terminus (COOH). n Aminosäuren → n−1 Peptidbindungen.</li>
     <li>Die Peptidbindung ist wegen <b>Resonanz/Mesomerie</b> partiell doppelt → <b>nicht frei drehbar</b> und planar (Altfrage).</li>
     <li>Struktur: <b>primär</b> = Reihenfolge; <b>sekundär</b> = α-Helix, β-Faltblatt (H-Brücken im Rückgrat); <b>tertiär</b> = 3D-Faltung durch H-Brücken, Ionenbindungen, Van-der-Waals, Dipol-Dipol und <b>Disulfidbrücken</b> (zwei Cystein-SH → –S–S–, kovalent; Altfrage); <b>quartär</b> = mehrere Ketten (Hämoglobin: 4).</li>
     <li>Im wässrigen Körper liegen geladene Gruppen (COO⁻, NH₃⁺) außen, unpolare innen.</li>
     <li><b>Denaturierung</b>: Hitze, Säuren, Basen, Schwermetalle zerstören die Faltung → Funktionsverlust. Säuren/Basen stören vor allem die <b>Ionenbindungen</b> (Altfrage). Fieber denaturiert Erreger-Proteine.</li></ul>`],
    ['3 · Fette & Seifen', `<ul><li><b>Fett (Triglycerid, Triacylglycerin)</b> = <b>Glycerin</b> (Propan-1,2,3-triol) + 3 Fettsäuren über <b>Esterbindungen</b>, 3 H₂O werden frei.</li>
     <li><b>Gesättigt</b> (nur Einfachbindungen): <b>Palmitinsäure</b> (C16) und <b>Stearinsäure</b> (C18) → tierische Fette, fest. <b>Ungesättigt</b> (C=C): pflanzlich, meist flüssig, weil die cis-Doppelbindung einen Knick macht (schwächere Van-der-Waals-Kräfte). Ölsäure (C18, ω-9), <b>Linolsäure</b> (C18, 2 C=C, <b>ω-6</b>), α-Linolensäure (ω-3).</li>
     <li><b>ω-Zählung</b>: vom letzten C (ω-1) rückwärts; die Nummer der ersten Doppelbindung von hinten gibt den Namen.</li>
     <li>In der Natur fast nur <b>cis</b>. Beim Härten (Hydrieren) für Margarine können ungewollt <b>Transfette</b> entstehen (ungesund).</li>
     <li><b>Verseifung</b> = Esterspaltung mit Lauge → Glycerin + Fettsäure-Anionen (irreversibel). NaOH → feste <b>Kernseife</b>, KOH → flüssige <b>Schmierseife</b>.</li>
     <li>Seifen/Tenside sind <b>amphiphil</b>: unpolarer Schwanz in den Fettschmutz, geladener Kopf ins Wasser.</li></ul>`]
  ]
};

window.QUIZ = {
  atombau: [
    { q: 'Isotope eines Elements unterscheiden sich in der Zahl der …', o: ['Neutronen', 'Protonen', 'Elektronen', 'Valenzelektronen'], a: 0, e: 'Gleiche Protonenzahl (sonst anderes Element), andere Neutronenzahl → andere Massenzahl.' },
    { q: 'Wie verändert sich die Elektronegativität im Periodensystem?', o: ['Steigt nach rechts und nach oben', 'Steigt nach links und nach unten', 'Steigt nur nach unten', 'Ist in jeder Gruppe gleich'], a: 0, e: 'Fluor oben rechts hat mit 4,0 die höchste EN, Edelgase ausgenommen.' },
    { q: 'Was passiert beim β⁻-Zerfall im Kern?', o: ['Ein Neutron wird zum Proton, ein Elektron wird ausgesandt', 'Ein He-Kern wird abgegeben', 'Ein Proton wird zum Neutron', 'Nur Energie wird abgegeben'], a: 0, e: 'n → p⁺ + e⁻: Ordnungszahl +1, Massenzahl bleibt.' },
    { q: 'Welche Strahlung lässt sich schon durch ein Blatt Papier abschirmen?', o: ['α-Strahlung', 'β-Strahlung', 'γ-Strahlung', 'Röntgenstrahlung'], a: 0, e: 'α-Teilchen sind groß und doppelt geladen → sehr kurze Reichweite, aber hohe Ionisationswirkung.' },
    { q: 'Wie viele Valenzelektronen hat Schwefel (6. Hauptgruppe)?', o: ['6', '2', '16', '8'], a: 0, e: 'Hauptgruppennummer = Valenzelektronen. S braucht 2 weitere fürs Oktett → S²⁻.' },
    { q: 'Welches Ion bildet Magnesium typischerweise?', o: ['Mg²⁺', 'Mg⁺', 'Mg²⁻', 'Mg³⁺'], a: 0, e: '2. Hauptgruppe → gibt 2 Elektronen ab → Edelgaskonfiguration von Neon.' },
    { q: 'Nach wie vielen Halbwertszeiten sind erstmals weniger als 10 % übrig?', o: ['4', '3', '5', '10'], a: 0, e: '½, ¼, ⅛ = 12,5 %, 1/16 = 6,25 % → nach 4 Halbwertszeiten.' },
    { q: 'Warum beträgt die Atommasse von Chlor im PSE 35,5 u?', o: ['Natürliches Chlor ist ein Gemisch aus ³⁵Cl und ³⁷Cl', 'Ein halbes Neutron', 'Elektronen wiegen 0,5 u', 'Messfehler'], a: 0, e: 'Gewichteter Mittelwert: etwa 75 % ³⁵Cl und 25 % ³⁷Cl.' },
    { q: 'Was ändert sich bei γ-Strahlung am Kern?', o: ['Nur die Energie, Z und A bleiben gleich', 'Z sinkt um 2', 'A sinkt um 4', 'Z steigt um 1'], a: 0, e: 'γ ist elektromagnetische Strahlung, sie begleitet oft α- oder β-Zerfälle.' },
    { q: 'Warum sind Edelgase reaktionsträge?', o: ['Ihre Außenschale ist voll besetzt', 'Sie haben keine Elektronen', 'Sie sind radioaktiv', 'Sie haben die höchste EN'], a: 0, e: 'Edelgaskonfiguration (Oktett, bei He 2 e⁻) ist energetisch besonders günstig.' }
  ],
  bindung: [
    { q: 'Warum siedet Wasser (18 g/mol) bei 100 °C, Methan (16 g/mol) schon bei −162 °C?', o: ['Wasser bildet Wasserstoffbrücken', 'Methan ist ionisch', 'Wasser ist schwerer', 'Methan hat Dipol-Dipol-Kräfte'], a: 0, e: 'O–H ist stark polar; H-Brücken zwischen den Molekülen müssen beim Sieden gelöst werden.' },
    { q: 'CO₂ hat polare C=O-Bindungen, ist aber unpolar. Warum?', o: ['Das Molekül ist linear, die Dipole heben sich auf', 'C und O haben gleiche EN', 'CO₂ ist ein Ion', 'Doppelbindungen sind nie polar'], a: 0, e: 'O=C=O ist symmetrisch, die Ladungsschwerpunkte fallen zusammen.' },
    { q: 'Wann leitet Kochsalz (NaCl) den Strom?', o: ['Als Schmelze oder in Wasser gelöst', 'Als fester Kristall', 'Nie', 'Nur als Gas'], a: 0, e: 'Nur bewegliche Ionen leiten. Im Kristallgitter sitzen sie fest.' },
    { q: 'Welche Wechselwirkung ist am schwächsten?', o: ['Van-der-Waals-Kräfte', 'Wasserstoffbrücken', 'Ionenbindung', 'Kovalente Bindung'], a: 0, e: 'Reihenfolge: Ionen ≫ kovalent > H-Brücken > Dipol-Dipol > Van-der-Waals.' },
    { q: 'Welcher Stoff hat den höheren Siedepunkt?', o: ['n-Pentan', '2,2-Dimethylpropan', 'Beide gleich', 'Nicht vorhersagbar'], a: 0, e: 'Gleiche Formel C₅H₁₂, aber das unverzweigte Pentan hat mehr Oberfläche → stärkere Van-der-Waals-Kräfte.' },
    { q: 'Milch ist ein Beispiel für eine …', o: ['Emulsion', 'Suspension', 'echte Lösung', 'Legierung'], a: 0, e: 'Fetttröpfchen (flüssig) fein verteilt in Wasser (flüssig).' },
    { q: 'H-Brücken bildet Wasserstoff nur, wenn er gebunden ist an …', o: ['N, O oder F', 'C', 'Cl, Br oder I', 'Metalle'], a: 0, e: 'Nur diese drei sind elektronegativ genug und haben freie Elektronenpaare.' },
    { q: 'Was beschreibt „amphiphil“?', o: ['Ein Molekül hat einen hydrophilen und einen hydrophoben Teil', 'Ein Stoff ist Säure und Base', 'Ein Stoff löst sich in nichts', 'Ein Stoff ist ein Metall'], a: 0, e: 'Seifen und Phospholipide → Mizellen bzw. Lipiddoppelschicht.' },
    { q: 'Was ist Sublimation?', o: ['Direkter Übergang fest → gasförmig', 'Flüssig → gasförmig', 'Gasförmig → flüssig', 'Fest → flüssig'], a: 0, e: 'Beispiel: Trockeneis (festes CO₂), Iod.' },
    { q: 'Welche Bindung liegt in HCl vor (ΔEN ≈ 0,9)?', o: ['Polare kovalente Bindung', 'Ionenbindung', 'Unpolare kovalente Bindung', 'Metallbindung'], a: 0, e: 'ΔEN zwischen 0,5 und 1,7 → polare Elektronenpaarbindung, Cl trägt δ⁻.' }
  ],
  reaktion: [
    { q: 'Was macht ein Katalysator?', o: ['Er senkt die Aktivierungsenergie', 'Er verschiebt das Gleichgewicht nach rechts', 'Er macht ΔG negativ', 'Er wird verbraucht'], a: 0, e: 'Das Gleichgewicht stellt sich nur schneller ein. Lage, ΔH und ΔG bleiben gleich.' },
    { q: 'Eine Reaktion mit ΔH < 0 ist …', o: ['exotherm', 'endotherm', 'endergon', 'immer langsam'], a: 0, e: 'Exotherm = Wärme wird abgegeben. Ob sie freiwillig läuft, entscheidet ΔG.' },
    { q: 'Was gilt im chemischen Gleichgewicht?', o: ['Hin- und Rückreaktion laufen gleich schnell', 'Alle Konzentrationen sind gleich', 'Die Reaktion steht still', 'Es gibt nur noch Produkte'], a: 0, e: 'Dynamisches Gleichgewicht: Die Konzentrationen bleiben konstant, sind aber meist verschieden.' },
    { q: 'K ist sehr groß (z. B. 10⁸). Was bedeutet das?', o: ['Im Gleichgewicht liegen fast nur Produkte vor', 'Die Reaktion ist sehr schnell', 'Fast nur Edukte', 'Die Reaktion ist endotherm'], a: 0, e: 'K sagt etwas über die Lage, nicht über die Geschwindigkeit.' },
    { q: 'Nach der RGT-Regel steigt die Geschwindigkeit bei +10 K etwa um den Faktor …', o: ['2 bis 4', '10', '0,5', '100'], a: 0, e: 'Faustregel; bei +30 K also etwa 2³ = 8 bis 4³ = 64.' },
    { q: 'Was ändert die Gleichgewichtskonstante K?', o: ['Nur die Temperatur', 'Ein Katalysator', 'Druckerhöhung', 'Zugabe eines Edukts'], a: 0, e: 'Druck und Konzentration verschieben die Lage, K bleibt. Nur T ändert K.' },
    { q: 'Was taucht im Massenwirkungsgesetz NICHT auf?', o: ['Reine Feststoffe und das Lösungsmittel Wasser', 'Gelöste Ionen', 'Gase', 'Produkte'], a: 0, e: 'Ihre „Konzentration“ ist konstant und steckt schon in K.' },
    { q: 'ΔH > 0 und ΔS > 0. Wann ist die Reaktion exergon?', o: ['Bei hoher Temperatur', 'Bei tiefer Temperatur', 'Nie', 'Immer'], a: 0, e: 'ΔG = ΔH − T·ΔS: Der Term T·ΔS muss groß genug werden, um ΔH zu übertreffen.' },
    { q: 'Was beschleunigt eine Reaktion NICHT?', o: ['Kleinere Oberfläche (größere Stücke)', 'Höhere Temperatur', 'Höhere Konzentration', 'Katalysator'], a: 0, e: 'Feiner zerteilt = größere Oberfläche = mehr Zusammenstöße = schneller.' }
  ],
  rechnen: [
    { q: 'Wie viele Teilchen enthält 1 mol?', o: ['6 · 10²³', '6 · 10⁻²³', '22,4', '1000'], a: 0, e: 'Avogadro-Konstante Nₐ = 6,0 · 10²³ mol⁻¹.' },
    { q: 'Osmolarität einer 0,1-molaren CaCl₂-Lösung?', o: ['0,3 osmol/l', '0,1 osmol/l', '0,2 osmol/l', '0,4 osmol/l'], a: 0, e: 'CaCl₂ → Ca²⁺ + 2 Cl⁻ = 3 Teilchen.' },
    { q: 'Eine 2-molare Lösung wird 1 : 10 verdünnt. Neue Konzentration?', o: ['0,2 mol/l', '20 mol/l', '0,02 mol/l', '1,8 mol/l'], a: 0, e: 'c₂ = c₁ · V₁ / V₂ = 2 / 10.' },
    { q: 'Welches Volumen nimmt 0,5 mol ideales Gas bei 0 °C und Normaldruck ein?', o: ['11,2 l', '22,4 l', '44,8 l', '5,6 l'], a: 0, e: 'V = n · 22,4 l/mol = 0,5 · 22,4.' },
    { q: 'Wie viel Gramm Wasser entstehen aus 4 g H₂ (2 H₂ + O₂ → 2 H₂O)?', o: ['36 g', '18 g', '4 g', '72 g'], a: 0, e: '4 g H₂ = 2 mol → 2 mol H₂O = 2 · 18 g.' },
    { q: 'Physiologische Kochsalzlösung ist 0,9 %ig. Wie viel NaCl in 1 l?', o: ['9 g', '0,9 g', '90 g', '0,09 g'], a: 0, e: '0,9 % = 0,9 g pro 100 ml = 9 g pro Liter. Molare Masse NaCl = 23 + 35 = 58 g/mol → 9 g : 58 g/mol ≈ 0,15 mol/l. Da NaCl in 2 Ionen zerfällt: ≈ 0,3 osmol/l (wie Blutplasma).' },
    { q: 'Wie hängen Massenkonzentration β und Stoffmengenkonzentration c zusammen?', o: ['c = β / M', 'c = β · M', 'c = M / β', 'c = β · Nₐ'], a: 0, e: '(g/l) ÷ (g/mol) = mol/l.' },
    { q: '1 ppm entspricht …', o: ['10⁻⁶', '10⁻³', '10⁻²', '10⁻⁹'], a: 0, e: 'parts per million = 1 Teil pro Million; 1 ppb = 10⁻⁹.' }
  ],
  saeure: [
    { q: 'Eine Säure nach Brønsted ist ein …', o: ['Protonendonator', 'Protonenakzeptor', 'Elektronendonator', 'Hydroxid-Ion-Spender'], a: 0, e: 'Säure gibt H⁺ ab, Base nimmt H⁺ auf.' },
    { q: 'Die konjugierte Base von H₂PO₄⁻ ist …', o: ['HPO₄²⁻', 'H₃PO₄', 'PO₄³⁻', 'H₂PO₄²⁻'], a: 0, e: 'Genau ein H⁺ weniger. (H₃PO₄ wäre die konjugierte Säure.)' },
    { q: 'Ein Puffer wirkt am besten, wenn …', o: ['pH = pKs', 'pH = 7', 'nur Säure vorliegt', 'pH = 14 − pKs'], a: 0, e: 'Dann sind [HA] = [A⁻], lg 1 = 0. Er kann Säure und Base gleich gut abfangen.' },
    { q: 'Welche Säure ist eine starke Säure?', o: ['HNO₃', 'CH₃COOH', 'H₂CO₃', 'HF'], a: 0, e: 'Stark: HCl, HBr, HI, HNO₃, H₂SO₄. Im Zweifel: schwach.' },
    { q: 'Je kleiner der pKs-Wert, desto …', o: ['stärker die Säure', 'schwächer die Säure', 'basischer die Lösung', 'höher der pH'], a: 0, e: 'pKs = −lg Ks: großes Ks (viel Dissoziation) ↔ kleines pKs.' },
    { q: 'Wie reagiert eine Lösung von NH₄Cl in Wasser?', o: ['sauer', 'basisch', 'neutral', 'gar nicht'], a: 0, e: 'NH₄⁺ ist eine schwache Säure, Cl⁻ praktisch keine Base.' },
    { q: 'Welcher Stoff ist ein Ampholyt?', o: ['HCO₃⁻', 'HCl', 'Na⁺', 'Cl⁻'], a: 0, e: 'HCO₃⁻ kann H⁺ abgeben (→ CO₃²⁻) und aufnehmen (→ H₂CO₃).' },
    { q: 'pH 3 statt pH 5: Wie viel mehr H₃O⁺?', o: ['100-mal so viel', '2-mal so viel', '10-mal so viel', '1000-mal so viel'], a: 0, e: 'Jede pH-Einheit ist ein Faktor 10: 10² = 100.' },
    { q: 'Das wichtigste Puffersystem im Blut ist …', o: ['Kohlensäure/Hydrogencarbonat', 'Salzsäure/Chlorid', 'Ammonium/Ammoniak', 'Essigsäure/Acetat'], a: 0, e: 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻; Blut-pH 7,4.' },
    { q: 'Wasserhärte wird verursacht durch …', o: ['Ca²⁺- und Mg²⁺-Ionen', 'Na⁺- und K⁺-Ionen', 'Cl⁻-Ionen', 'gelöstes O₂'], a: 0, e: 'Sie bilden mit Carbonat Kalk (CaCO₃) und mit Seife unlösliche Salze.' },
    { q: 'Ein Salz hat ein kleineres Löslichkeitsprodukt als ein anderes (gleicher Typ). Es ist …', o: ['schwerer löslich', 'leichter löslich', 'saurer', 'basischer'], a: 0, e: 'K_L = Produkt der Ionenkonzentrationen in gesättigter Lösung.' }
  ],
  redox: [
    { q: 'Oxidation bedeutet …', o: ['Elektronenabgabe, Oxidationszahl steigt', 'Elektronenaufnahme', 'Protonenabgabe', 'Oxidationszahl sinkt'], a: 0, e: 'OIL RIG: Oxidation Is Loss (of electrons).' },
    { q: 'Das Reduktionsmittel …', o: ['wird selbst oxidiert', 'wird selbst reduziert', 'nimmt Elektronen auf', 'bleibt unverändert'], a: 0, e: 'Es reduziert den Partner, indem es ihm Elektronen gibt.' },
    { q: 'Im galvanischen Element ist die Anode …', o: ['der Ort der Oxidation (Minuspol)', 'der Ort der Reduktion', 'immer aus Kupfer', 'der Pluspol'], a: 0, e: 'Das unedlere Metall gibt Elektronen ab, die über den Draht zur Kathode fließen.' },
    { q: 'Welches Metall löst sich in Salzsäure unter H₂-Entwicklung?', o: ['Zink', 'Kupfer', 'Silber', 'Gold'], a: 0, e: 'Unedle Metalle (E° < 0) reduzieren H⁺ zu H₂.' },
    { q: 'Oxidationszahl von O in H₂O₂?', o: ['−1', '−2', '0', '+1'], a: 0, e: 'Peroxid: O–O-Bindung zählt nicht; 2·(+1) + 2·x = 0 → x = −1.' },
    { q: 'NAD⁺ + 2 e⁻ + H⁺ → NADH. NAD⁺ wird dabei …', o: ['reduziert', 'oxidiert', 'hydrolysiert', 'nicht verändert'], a: 0, e: 'Elektronenaufnahme = Reduktion.' },
    { q: 'Was wird in der Atmungskette am Ende reduziert?', o: ['Sauerstoff (zu Wasser)', 'Glucose', 'CO₂', 'NAD⁺'], a: 0, e: 'O₂ ist der Endakzeptor der Elektronen.' },
    { q: 'Ethanol wird mild oxidiert. Was entsteht zuerst?', o: ['Ethanal (Acetaldehyd)', 'Ethansäure', 'Propanon', 'Ethen'], a: 0, e: 'Primärer Alkohol → Aldehyd → (weiter) Carbonsäure.' },
    { q: 'Welcher Alkohol lässt sich ohne C–C-Bruch NICHT oxidieren?', o: ['2-Methylpropan-2-ol', 'Propan-2-ol', 'Ethanol', 'Methanol'], a: 0, e: 'Tertiärer Alkohol: Das OH-tragende C hat kein H mehr.' }
  ],
  organik: [
    { q: 'Konstitutionsisomere haben …', o: ['gleiche Summenformel, andere Verknüpfung', 'gleiche Struktur, andere Masse', 'verschiedene Summenformeln', 'nur verschiedene Ladung'], a: 0, e: 'z. B. Butan und 2-Methylpropan (C₄H₁₀).' },
    { q: 'Ein C-Atom ist chiral, wenn es …', o: ['vier verschiedene Substituenten trägt', 'eine Doppelbindung hat', 'zwei gleiche Reste trägt', 'in einem Ring sitzt'], a: 0, e: 'Dann gibt es zwei nicht deckungsgleiche Spiegelbilder (Enantiomere).' },
    { q: 'Warum gibt es cis/trans-Isomere bei But-2-en?', o: ['Um die C=C-Doppelbindung ist keine Drehung möglich', 'Weil es ein chirales C hat', 'Weil es ein Ring ist', 'Weil es ein Ion ist'], a: 0, e: 'Die π-Bindung verhindert die freie Drehbarkeit.' },
    { q: 'Was ist Mesomerie?', o: ['Delokalisierte Elektronen, beschrieben durch Grenzformeln', 'Ein schnelles Gleichgewicht zwischen Isomeren', 'Eine Art Ionenbindung', 'Spiegelbild-Isomerie'], a: 0, e: 'Die Grenzformeln existieren nicht einzeln; das Molekül ist ein „Mittelding“.' },
    { q: 'Benzol reagiert bevorzugt durch …', o: ['Substitution', 'Addition', 'Eliminierung', 'Polymerisation'], a: 0, e: 'Bei Substitution bleibt das stabile aromatische 6-π-Elektronen-System erhalten.' },
    { q: 'Carbonsäure + Alkohol → Ester + Wasser. Das ist eine …', o: ['Kondensation', 'Hydrolyse', 'Addition', 'Oxidation'], a: 0, e: 'Wasserabspaltung = Kondensation. Rückreaktion = Hydrolyse.' },
    { q: 'Welcher Stoff hat den höchsten Siedepunkt?', o: ['Ethansäure', 'Ethanol', 'Dimethylether', 'Propan'], a: 0, e: 'Carbonsäuren bilden doppelte H-Brücken (Dimere): 118 °C vs. Ethanol 78 °C, Ether −24 °C, Propan −42 °C.' },
    { q: 'Wie unterscheiden sich benachbarte Glieder einer homologen Reihe?', o: ['Um eine CH₂-Gruppe', 'Um ein O-Atom', 'Um eine Doppelbindung', 'Um ein H₂O'], a: 0, e: 'Methan, Ethan, Propan, …: jeweils + CH₂.' },
    { q: 'Woran erkennt man Alkene im Labor?', o: ['Sie entfärben Bromwasser (Addition)', 'Sie färben Lackmus rot', 'Sie leuchten', 'Sie lösen sich in Wasser'], a: 0, e: 'Br₂ addiert an die Doppelbindung, die braune Farbe verschwindet.' },
    { q: 'Wie viele Konstitutionsisomere hat C₄H₁₀?', o: ['2', '1', '3', '4'], a: 0, e: 'Butan und 2-Methylpropan. Probiere es im Baukasten unter „Isomere jagen“.' }
  ],
  bio: [
    { q: 'Wie entsteht eine Peptidbindung?', o: ['Kondensation von COOH und NH₂ unter Wasserabspaltung', 'Addition von Wasser', 'Disulfidbrücke zwischen Cys', 'Wasserstoffbrücke'], a: 0, e: 'Die Peptidbindung ist eine Amidbindung –CO–NH–.' },
    { q: 'Am isoelektrischen Punkt einer Aminosäure ist …', o: ['die Nettoladung null', 'nur die Säuregruppe geladen', 'der pH immer 7', 'die AS ungeladen ohne Ionen'], a: 0, e: 'Sie liegt als Zwitterion vor (+ und − heben sich auf).' },
    { q: 'Welche Fettsäure ist essentiell?', o: ['Linolsäure', 'Palmitinsäure', 'Stearinsäure', 'Ölsäure'], a: 0, e: 'Linolsäure (ω-6) und α-Linolensäure (ω-3) kann der Mensch nicht selbst herstellen.' },
    { q: 'Welche Bindungen halten ein Triglycerid zusammen?', o: ['Esterbindungen', 'Peptidbindungen', 'Glykosidische Bindungen', 'Ionenbindungen'], a: 0, e: 'Glycerin (3 OH) + 3 Fettsäuren (COOH) → 3 Ester + 3 H₂O.' },
    { q: 'Saccharose (Haushaltszucker) besteht aus …', o: ['Glucose + Fructose', 'Glucose + Glucose', 'Glucose + Galactose', 'Fructose + Galactose'], a: 0, e: 'Maltose = Glc + Glc, Lactose = Glc + Gal.' },
    { q: 'Warum können Menschen Cellulose nicht verdauen?', o: ['β-1,4-glykosidische Bindungen, die unsere Enzyme nicht spalten', 'Sie besteht aus Fructose', 'Sie ist ein Protein', 'Sie ist wasserlöslich'], a: 0, e: 'Stärke (α-1,4) wird von Amylase gespalten, Cellulose (β-1,4) nicht.' },
    { q: 'Welche Aminosäuren sind sauer?', o: ['Asparaginsäure und Glutaminsäure', 'Lysin und Arginin', 'Glycin und Alanin', 'Serin und Threonin'], a: 0, e: 'Sie tragen eine zweite COOH-Gruppe in der Seitenkette (bei pH 7: COO⁻).' },
    { q: 'Disulfidbrücken entstehen zwischen …', o: ['zwei Cystein-Resten', 'zwei Methionin-Resten', 'Lysin und Aspartat', 'zwei Peptidbindungen'], a: 0, e: '–SH + HS– → –S–S– (Oxidation); stabilisiert die Tertiärstruktur.' },
    { q: 'Die α-Helix gehört zur …', o: ['Sekundärstruktur', 'Primärstruktur', 'Tertiärstruktur', 'Quartärstruktur'], a: 0, e: 'Sie wird durch H-Brücken zwischen C=O und N–H des Rückgrats stabilisiert.', alt: 1 },
    { q: 'Was entsteht bei der Verseifung eines Fettes mit NaOH?', o: ['Glycerin und Seifen (Na-Salze der Fettsäuren)', 'Glucose', 'Aminosäuren', 'Ester'], a: 0, e: 'Alkalische Hydrolyse der Esterbindungen.' }
  ]
};

// Organik & Biomoleküle aus dem Textbook (eigene Formulierungen)
window.QUIZ.organik.push(
  { q: 'Welches dieser Moleküle ist planar?', o: ['Ethen', 'Ethan', 'Toluol', 'Ammoniak'], a: 0, e: 'Planar nur, wenn jedes Zentralatom höchstens 3 Reste hat. Ethen: jedes C hat 3 Reste (sp²). Ethan und die CH₃ im Toluol haben 4 Reste, NH₃ hat 3 Partner + 1 freies Paar.', alt: 1 },
  { q: 'Welches dieser Moleküle ist nicht planar?', o: ['Propen', 'Benzol', 'Ethen', 'Methanal'], a: 0, e: 'Im Propen hat das CH₃-Ende 4 Reste → Tetraeder. Benzol, Ethen und Methanal haben nur C mit 3 Resten.', alt: 1 },
  { q: 'Wie viele Reste hat das C-Atom in Methanal (H₂C=O) im Sinne des Elektronenpaarmodells?', o: ['3', '4', '2', '5'], a: 0, e: '2 H + das O. Die Doppelbindung zählt als ein Rest → sp², trigonal-planar, 120°.' },
  { q: 'Warum ist Ammoniak nicht platt?', o: ['N hat 3 Bindungspartner und 1 freies Elektronenpaar = 4 Reste', 'N hat eine Doppelbindung', 'NH₃ ist ein Ion', 'Die H-Atome stoßen sich nicht ab'], a: 0, e: 'Gedachter Tetraeder mit einem unsichtbaren Rest → trigonal-pyramidal.' },
  { q: 'Warum ist der H–O–H-Winkel im Wasser kleiner als 109,5°?', o: ['Freie Elektronenpaare brauchen mehr Platz und drücken die H zusammen', 'Weil O sp-hybridisiert ist', 'Wegen der Wasserstoffbrücken', 'Weil Wasser linear ist'], a: 0, e: '4 Reste (2 H + 2 freie Paare) → eigentlich Tetraeder, gestaucht auf 104,5°.' },
  { q: 'Aus welchen Bindungen besteht eine C≡C-Dreifachbindung?', o: ['1 σ- und 2 π-Bindungen', '3 σ-Bindungen', '2 σ- und 1 π-Bindung', '3 π-Bindungen'], a: 0, e: 'Immer genau eine σ-Bindung pro Bindung zwischen zwei Atomen, der Rest π.' },
  { q: 'Welche Hybridisierung haben die beiden C-Atome einer C=C-Doppelbindung?', o: ['beide sp²', 'beide sp³', 'eins sp², eins sp³', 'beide sp'], a: 0, e: 'Je 3 σ-Bindungen + 1 π-Bindung → sp².' },
  { q: 'In welchem Stoff löst sich ein unpolares Fett am besten?', o: ['Toluol', 'Wasser', 'Ethanol', 'Essigsäure'], a: 0, e: 'Toluol besteht nur aus C und H und ist unpolar. Die Endung „-ol“ täuscht: Toluol ist kein Alkohol.', alt: 1 },
  { q: 'Was ist Anilin?', o: ['Aminobenzol', 'Hydroxybenzol', 'Methylbenzol', 'Benzolthiol'], a: 0, e: 'Phenol = Hydroxybenzol, Toluol = Methylbenzol, Thiophenol = Benzol mit –SH.' },
  { q: 'Was gehört nicht zu den Bedingungen für einen Aromaten?', o: ['Mindestens ein sp³-C im Ring', 'Ringsystem mit konjugierten Doppelbindungen', 'Planares Doppelbindungssystem', 'Bei einem Ring 4n+2 π-Elektronen'], a: 0, e: 'Ein sp³-C würde die Konjugation unterbrechen und den Ring unplanar machen.' },
  { q: 'Wie heißt Propanon mit Trivialnamen?', o: ['Aceton', 'Acetaldehyd', 'Glycerin', 'Formaldehyd'], a: 0, e: 'Methanal = Formaldehyd, Ethanal = Acetaldehyd, Propan-1,2,3-triol = Glycerin.' },
  { q: 'Was ist Ameisensäure?', o: ['Methansäure', 'Ethansäure', 'Butansäure', 'Propansäure'], a: 0, e: 'Essigsäure = Ethansäure, Propionsäure = Propansäure, Buttersäure = Butansäure.' },
  { q: 'Ab wie vielen C-Atomen gibt es Ketone?', o: ['3', '1', '2', '4'], a: 0, e: 'Die C=O muss mittendrin sitzen, also zwischen zwei C. Bei 1 oder 2 C ist sie immer endständig (Aldehyd).' },
  { q: 'Wozu wird ein sekundärer Alkohol oxidiert?', o: ['Keton', 'Aldehyd', 'Carbonsäure', 'Ester'], a: 0, e: 'Primär → Aldehyd → Carbonsäure; sekundär → Keton; tertiär → gar nicht.' },
  { q: 'Wie ändert sich die Oxidationszahl des C von Ethanal zu Ethansäure?', o: ['+I → +III', '−I → +I', '0 → +II', '+III → +I'], a: 0, e: 'Ethanol −I → Ethanal +I → Ethansäure +III.' },
  { q: 'Welche Aussage zu Aminen trifft zu?', o: ['Sie reagieren basisch, weil N ein freies Elektronenpaar hat', 'Sie reagieren sauer', 'Trimethylamin ist ein primäres Amin', 'Amine enthalten Schwefel'], a: 0, e: 'Das freie Paar nimmt H⁺ auf. Trimethylamin ist tertiär (3 C-Reste am N).' },
  { q: 'Woran erkennt man ein Thiol?', o: ['–SH-Gruppe', '–OH-Gruppe', '–NH₂-Gruppe', '–CHO-Gruppe'], a: 0, e: 'Wie ein Alkohol mit S statt O, z. B. Ethanthiol oder Cystein.' },
  { q: 'Glucose und Fructose sind …', o: ['Konstitutionsisomere', 'Enantiomere', 'Anomere', 'Konformationsisomere'], a: 0, e: 'Gleiche Summenformel C₆H₁₂O₆, aber Aldehyd- bzw. Ketogruppe → andere Verknüpfung.' },
  { q: 'Wie viele Konstitutionsisomere hat C₆H₁₄?', o: ['5', '3', '4', '9'], a: 0, e: 'C₄: 2, C₅: 3, C₆: 5, C₇: 9.' },
  { q: 'Was ist ein Racemat?', o: ['1:1-Gemisch zweier Enantiomere, optisch inaktiv', 'Ein reines Enantiomer', 'Ein Gemisch aus cis- und trans-Form', 'Ein Diastereomer'], a: 0, e: 'Die Drehungen heben sich auf.' },
  { q: 'Welche Isomere lassen sich durch Drehung um eine C–C-Einfachbindung ineinander überführen?', o: ['Konformationsisomere', 'Enantiomere', 'cis/trans-Isomere', 'Konstitutionsisomere'], a: 0, e: 'Alle anderen Stereoisomere sind Konfigurationsisomere.' },
  { q: 'α- und β-Glucose sind …', o: ['Anomere', 'Enantiomere', 'Konstitutionsisomere', 'cis/trans-Isomere'], a: 0, e: 'Sie unterscheiden sich nur am anomeren C1, das beim Ringschluss chiral wird.' },
  { q: 'Warum verzweigte Alkane niedriger sieden als unverzweigte gleicher Masse:', o: ['Kleinere Kontaktfläche, schwächere Van-der-Waals-Kräfte', 'Sie bilden H-Brücken', 'Sie sind polarer', 'Sie sind schwerer'], a: 0, e: 'Kettenlänge ↑ → Siedepunkt ↑, Verzweigung ↑ → Siedepunkt ↓.' }
);
window.QUIZ.bio.push(
  { q: 'Welches Enzym spaltet Amylose und Amylopektin?', o: ['Amylase', 'Lipase', 'Pepsin', 'Lactase'], a: 0, e: 'Amylase aus Speicheldrüsen und Bauchspeicheldrüse hydrolysiert die glykosidischen Bindungen der Stärke.', alt: 1 },
  { q: 'Wie sind die Glucosebausteine in Amylose verknüpft?', o: ['α-1,4-glykosidisch', 'β-1,4-glykosidisch', 'α-1,6-glykosidisch', 'α,β-1,2-glykosidisch'], a: 0, e: 'Amylose α-1,4 (unverzweigt); Amylopektin und Glykogen zusätzlich α-1,6; Cellulose β-1,4.', alt: 1 },
  { q: 'Lactose besteht aus …', o: ['Glucose und Galactose', 'Glucose und Fructose', 'Glucose und Glucose', 'Galactose und Fructose'], a: 0, e: 'β-1,4-glykosidisch verknüpft.' },
  { q: 'Welche Summenformel hat Saccharose?', o: ['C₁₂H₂₂O₁₁', 'C₁₂H₂₄O₁₂', 'C₆H₁₂O₆', 'C₁₂H₂₀O₁₀'], a: 0, e: '2 × C₆H₁₂O₆ minus H₂O (Kondensation).' },
  { q: 'In welchem Verhältnis stehen C und N im Rückgrat eines Proteins?', o: ['2 : 1', '1 : 1', '3 : 1', '1 : 2'], a: 0, e: 'Wiederholungseinheit –N–Cα–C(=O)–: zwei C pro N.', alt: 1 },
  { q: 'Warum ist die Peptidbindung nicht frei drehbar?', o: ['Wegen Resonanzstrukturen mit partiellem Doppelbindungscharakter', 'Weil sie eine Ionenbindung ist', 'Wegen der Disulfidbrücken', 'Weil N sp³-hybridisiert ist'], a: 0, e: 'Das freie Elektronenpaar des N wird zum C gezogen → C–N teilweise doppelt.', alt: 1 },
  { q: 'Welche Wechselwirkung wird bei Denaturierung durch Säuren oder Basen am stärksten gestört?', o: ['Ionenbindungen', 'Peptidbindungen', 'Disulfidbrücken', 'Van-der-Waals-Kräfte'], a: 0, e: 'Säuren/Basen ändern den Protonierungszustand von COO⁻ und NH₃⁺; die Anziehung zwischen ihnen bricht weg.', alt: 1 },
  { q: 'Welche Aminosäure ist aromatisch?', o: ['Phenylalanin', 'Alanin', 'Lysin', 'Glutaminsäure'], a: 0, e: 'Aromatisch: Phenylalanin, Tyrosin, Tryptophan (Ring im Rest).', alt: 1 },
  { q: 'Welche Aminosäure ist nicht optisch aktiv?', o: ['Glycin', 'Alanin', 'Cystein', 'Lysin'], a: 0, e: 'Glycin hat als Rest ein H → am α-C zwei gleiche Reste → achiral.' },
  { q: 'Welche Aussage zu Disulfidbrücken trifft zu?', o: ['Sie entstehen aus den SH-Gruppen zweier Cysteine und stabilisieren die Tertiärstruktur', 'Sie verbinden zwei Lysine', 'Sie sind Wasserstoffbrücken', 'Sie bestimmen die Primärstruktur'], a: 0, e: 'Auch Cystin-Brücken genannt; neben der Peptidbindung die einzige kovalente Bindung zwischen Aminosäuren.', alt: 1 },
  { q: 'Wie falten sich Proteine im wässrigen Körpermilieu meist?', o: ['Geladene/polare Gruppen außen, unpolare innen', 'Unpolare Gruppen außen', 'Ganz gestreckt', 'Nur als α-Helix'], a: 0, e: 'So können die Außenseiten mit Wasser wechselwirken und das Protein bleibt gelöst.' },
  { q: 'Welche Fettsäure ist gesättigt?', o: ['Stearinsäure', 'Linolsäure', 'Ölsäure', 'α-Linolensäure'], a: 0, e: 'Palmitinsäure (C16) und Stearinsäure (C18) sind gesättigt.' },
  { q: 'Warum sind ungesättigte Fette bei Raumtemperatur meist flüssig?', o: ['cis-Doppelbindungen machen Knicke, die Moleküle lagern sich schlechter an', 'Sie haben mehr H-Atome', 'Sie sind polarer', 'Sie sind kürzer'], a: 0, e: 'Schlechtere Anlagerung → schwächere Van-der-Waals-Kräfte → niedrigerer Schmelzpunkt.' },
  { q: 'Linolsäure ist eine …', o: ['ω-6-Fettsäure', 'ω-3-Fettsäure', 'ω-9-Fettsäure', 'gesättigte Fettsäure'], a: 0, e: 'Die erste Doppelbindung von hinten beginnt am 6. C (vom ω-Ende gezählt).' },
  { q: 'Was entsteht bei der Verseifung eines Fettes mit KOH?', o: ['Glycerin und flüssige Schmierseife', 'Glycerin und feste Kernseife', 'Ester und Wasser', 'Fettsäuren und Glucose'], a: 0, e: 'NaOH → Kernseife (fest), KOH → Schmierseife (flüssig).' },
  { q: 'Was sind Transfette?', o: ['Fettsäuren mit trans-Doppelbindung, z. B. beim Härten entstanden', 'Fette mit nur Einfachbindungen', 'Fette aus Glycerin und Phosphat', 'Natürliche ω-3-Fette'], a: 0, e: 'In der Natur kommen ungesättigte Fettsäuren fast nur in cis-Form vor.' }
);

// ===== Chemie-Textbook (Säure/Base, Puffer, Redox, Osmose, Löslichkeit) – eigene Formulierungen =====
window.THEORY.saeure = [
  ['1 · Brønsted: Säure gibt, Base nimmt', `<ul><li><b>Säure</b> = Protonendonator (gibt H⁺ ab), <b>Base</b> = Protonenakzeptor (nimmt H⁺ auf). Ein H⁺ wird nie einfach frei, es landet immer bei einer Base (meist H₂O → H₃O⁺).</li>
   <li><b>Konjugiertes Paar</b> = unterscheidet sich um genau <b>ein</b> H⁺: HCl/Cl⁻, H₃O⁺/H₂O, NH₄⁺/NH₃, H₃PO₄/H₂PO₄⁻. Nie zwei Schritte auf einmal (H₃PO₄/HPO₄²⁻ ist kein Paar).</li>
   <li><b>Ampholyte</b> können beides: H₂O, HCO₃⁻, H₂PO₄⁻, HPO₄²⁻, Aminosäuren. Bei niedrigem pH nehmen sie eher H⁺ auf (wirken als Base), bei hohem pH geben sie ab (wirken als Säure).</li></ul>`],
  ['2 · pH, pOH und Ionenprodukt', `<p class="f">pH = −lg[H₃O⁺] · pOH = −lg[OH⁻] · pH + pOH = 14 (bei 25 °C)</p>
   <ul><li>Eine pH-Stufe = Faktor 10. 10⁻³ mol/l H₃O⁺ → pH 3. Über 1 mol/l wird der pH negativ (selten).</li>
   <li>Reines Wasser: 10⁻⁷ mol/l H₃O⁺ und OH⁻ → pH 7. <b>Neutral heißt [H₃O⁺] = [OH⁻]</b>, nicht zwingend pH 7.</li>
   <li><b>Altfrage-Typ:</b> Die Autoprotolyse ist endotherm. Wärmer → Ionenprodukt <b>größer</b> als 10⁻¹⁴ (z. B. 1,5 · 10⁻¹⁴ bei 30 °C), neutraler pH <b>unter</b> 7. Kälter → kleiner. Ist das Ionenprodukt 10⁻¹⁵, ist der neutrale pH 7,5; bei 10⁻¹² ist er 6. Achtung: 10⁻¹³ ist größer als 10⁻¹⁴.</li>
   <li>Einen pH gibt es nur in <b>wässriger</b> Lösung.</li>
   <li><b>Altfrage:</b> H⁺ verteilen sich in Wasser extrem schnell, weil nicht das Proton wandert, sondern Bindungen zwischen Wassermolekülen umklappen.</li></ul>`],
  ['3 · Stark oder schwach? (auswendig)', `<p>Für den TMS zählt nur die Einteilung in <b>stark</b> und <b>schwach</b>, denn sie sagt dir, mit welcher Formel du rechnest und was als Puffer taugt.</p>
   <table class="stack"><thead><tr><th></th><th>Stark (fast 100 % dissoziiert)</th><th>Schwach (nur teilweise)</th></tr></thead>
   <tr><td data-l="">Säuren</td><td data-l="Stark">HCl, HBr, HI, HNO₃, H₂SO₄</td><td data-l="Schwach">HF, H₃PO₄, Essigsäure, Ameisensäure, H₂CO₃, NH₄⁺, H₂PO₄⁻, HCO₃⁻</td></tr>
   <tr><td data-l="">Basen</td><td data-l="Stark">NaOH, KOH (OH⁻)</td><td data-l="Schwach">NH₃, Acetat, HCO₃⁻, CO₃²⁻, HPO₄²⁻</td></tr></table>
   <ul><li>Je stärker die Säure, desto schwächer ihre konjugierte Base: Cl⁻, I⁻, NO₃⁻ sind praktisch keine Basen.</li>
   <li>Falle HF: steht in manchen Tabellen unter „stark“, im Test rechnet man sie als schwache Säure.</li>
   <li>Stärke als Zahl: Ks = [A⁻]·[H₃O⁺]/[HA], pKs = −lg Ks. <b>Kleiner pKs = starke Säure.</b> Für Basen genauso mit pKB. Im Paar gilt pKs + pKB = 14.</li></ul>`],
  ['4 · pH berechnen', `<ul><li><b>Starke Säure:</b> pH = −lg c. H₂SO₄ gibt in verdünnter Lösung <b>beide</b> H⁺ ab: 5 · 10⁻⁵ mol/l → 10⁻⁴ mol/l H₃O⁺ → pH 4.</li>
   <li><b>Starke Base:</b> pOH = −lg c, pH = 14 − pOH.</li>
   <li><b>Schwache Säure:</b> pH = ½ · (pKs − lg c). <b>Schwache Base:</b> pOH = ½ · (pKB − lg c). Beispiel: Base, 0,001 mol/l, pKB 4,2 → pOH = ½ · 7,2 = 3,6 → pH 10,4. (Selten, aber schwere Aufgabe.)</li>
   <li><b>Grenze:</b> Unter etwa 10⁻⁶ mol/l versagt die einfache Formel. Salzsäure mit 10⁻⁹ mol/l hat pH knapp unter 7, nicht 9.</li></ul>`],
  ['5 · Puffer & Henderson-Hasselbalch', `<p><b>Puffer = schwache Säure + ihre konjugierte, ebenfalls schwache Base.</b> Häufige Frage: „Welches Paar bildet einen Puffer?“ Falsch sind immer Paare mit einer starken Säure (HCl/Cl⁻) oder Paare, die nicht konjugiert sind.</p>
   <p class="f">pH = pKs + lg ( [A⁻] / [HA] )</p>
   <ul><li>Zugegebene H⁺ fängt die Pufferbase ab, zugegebene OH⁻ die Puffersäure (statt des Wassers). Fehlt die jeweilige Pufferkomponente, reagiert das Wasser und der pH springt.</li>
   <li><b>Größte Pufferkapazität bei pH = pKs</b>, also Verhältnis 1 : 1 (lg 1 = 0). Wird sehr gern gefragt.</li>
   <li>Verhältnis 10 : 1 → pH = pKs + 1, 1 : 10 → pKs − 1. Essigsäure/Acetat: pKs 4,75.</li>
   <li><b>Blut-pH 7,4</b> (arteriell), Puffer CO₂/HCO₃⁻. Schon 0,5 Abweichung ist lebensbedrohlich.</li></ul>`],
  ['6 · Titration', `<ul><li>Bestimmt eine unbekannte Konzentration durch Zugabe einer starken Säure oder Base bekannter Konzentration.</li>
   <li><b>Äquivalenzpunkt</b> = Wendepunkt mit der <b>größten Steigung</b>: n(Base) = n(Säure vorher). Rechnung: n = c · V, dann c = n / V.</li>
   <li>HCl + NaOH: Äquivalenzpunkt bei pH 7. <b>Essigsäure + NaOH: bei ca. pH 9</b>, weil Acetat basisch ist.</li>
   <li><b>Halbäquivalenzpunkt</b> (nur bei schwachen Säuren) = <b>geringste Steigung</b>, die Hälfte ist umgesetzt, [HA] = [A⁻] → <b>pH = pKs</b>, größte Pufferwirkung.</li>
   <li>Mehrprotonige Säuren (H₃PO₄) haben mehrere Stufen mit je eigenem pKs. pKs1 &lt; pKs2 &lt; pKs3: Das erste Proton geht am leichtesten.</li>
   <li>Typische Aufgabe: X mmol Stoff eingesetzt, Rest titriert (c · V) → verbraucht = X − Rest.</li></ul>`],
  ['7 · Neutralisation, Indikator, isoelektrischer Punkt', `<ul><li><b>Neutralisation</b> = gleiche Stoffmengen Säure und Base haben reagiert. Das heißt nicht automatisch pH 7. Zweiprotonige Säure → doppelte Menge Base.</li>
   <li><b>pH-Indikator</b> = Stoff, der durch Protonierung/Deprotonierung seine Farbe ändert (Umschlagpunkt).</li>
   <li><b>Isoelektrischer Punkt</b> = der <b>pH-Wert</b>, bei dem eine Aminosäure gleich viele + und − Ladungen trägt (Zwitterion). Sie wandert dann im elektrischen Feld nicht. Saure/basische Aminosäuren haben andere Werte.</li>
   <li>pH-Änderung → andere Ladungen an Aminosäuren → Protein faltet sich anders (Denaturierung).</li></ul>`],
  ['8 · Salze & Anionen (auswendig)', `<ul><li>-<b>at</b> = mit O (Sulfat SO₄²⁻, Nitrat NO₃⁻, Phosphat PO₄³⁻, Carbonat CO₃²⁻), -<b>it</b> = ein O weniger (Sulfit SO₃²⁻, Nitrit NO₂⁻), -<b>id</b> = ohne O (Sulfid S²⁻, Chlorid Cl⁻).</li>
   <li>Hydrogen- = ein H⁺ mehr: HSO₄⁻, HCO₃⁻, HPO₄²⁻, Dihydrogenphosphat H₂PO₄⁻. Acetat CH₃COO⁻, Formiat HCOO⁻, Ammonium NH₄⁺.</li>
   <li>Alkalimetalle (Li, Na, K) → einfach positiv, Erdalkalimetalle (Be, Mg, Ca) → zweifach positiv. Formel = kleinstes neutrales Verhältnis: Ca(H₂PO₄)₂, Mg₃(PO₄)₂.</li>
   <li>In Wasser lösen sich nur die Ionenbindungen: Na₂SO₄ → 2 Na⁺ + 1 SO₄²⁻ (Sulfat bleibt ganz).</li>
   <li>Kalk (CaCO₃) ist unlöslich, löst sich aber in Säure unter CO₂-Bildung (schäumt). Deshalb kein Essigreiniger auf Marmor.</li></ul>`],
  ['9 · Wasserhärte', `<ul><li>Härte = gelöste <b>Ca²⁺ und Mg²⁺</b>. Regen- und destilliertes Wasser sind weich, Brunnen- und Quellwasser eher hart.</li>
   <li>Entstehung: H₂O + CO₂ ⇌ H₂CO₃; H₂CO₃ + CaCO₃ ⇌ Ca²⁺ + 2 HCO₃⁻ (Carbonathärte).</li>
   <li><b>Altfrage:</b> Beim Erhitzen entweicht CO₂, Kalk fällt aus → die (temporäre) <b>Härte sinkt</b>. Deshalb Kalk in Wasserkocher und Waschmaschine. Sulfat- oder Phosphathärte bleibt (permanent).</li>
   <li>Seife (Fettsäure-Anionen) + Ca²⁺ → schwer lösliche <b>Kalkseife</b>. <b>Altfrage:</b> Waschmittel enthalten deshalb kationische oder nichtionische Tenside.</li>
   <li>Kalk entfernen: Säure (Essig). Enthärten: Ionenaustauscher, Destillation. Gase lösen sich in warmem Wasser schlechter (Fischsterben im Sommer).</li></ul>`]
];
window.THEORY.redox.push(
  ['Edel & unedel (verstehen, nicht auswendig)', `<ul><li><b>Sehr unedel:</b> Alkali- und Erdalkalimetalle wollen unbedingt Elektronen loswerden (Na → Na⁺, Ca → Ca²⁺).</li>
   <li><b>Unedel:</b> Zink, Eisen, Blei. <b>Edel:</b> Kupfer, Silber, Gold, Platin (rosten nicht). Halogene nehmen gern Elektronen auf und gelten deshalb auch als „edel“.</li>
   <li>Der edlere Partner wird reduziert und muss vorher oxidiert vorliegen, der unedlere wird oxidiert. <b>Altfrage:</b> Zink- oder Eisenblech in Kupfersulfatlösung → Kupferüberzug. Kupferblech in Zink- oder Eisenlösung → nichts.</li>
   <li>Bezug: Normal-Wasserstoffelektrode = 0 V. Positive Spannung = edler als Wasserstoff.</li>
   <li>Hydrierung (H₂-Aufnahme) = Reduktion, Dehydrierung = Oxidation. Auch C + O₂ → CO₂ ist Redox (C: 0 → +IV).</li></ul>`],
  ['Elektrolyse', `<ul><li>Elektrolyse <b>erzwingt</b> eine Redoxreaktion mit Strom (endergone Richtung). Nötig ist mindestens die <b>Zersetzungsspannung</b> = Spannung der passenden galvanischen Zelle.</li>
   <li>Kathode = Reduktion, Anode = Oxidation. Beispiel ZnI₂: Zn²⁺ → Zn an der Kathode, I⁻ → I₂ an der Anode.</li>
   <li>Mehrere Kationen: zuerst wird das edlere reduziert. In wässriger NaCl-Lösung entsteht an der Kathode <b>H₂</b> statt Natrium.</li>
   <li><b>Altfrage:</b> Aus wässriger Lösung lässt sich Silber gewinnen, aber kein Alkali- oder Erdalkalimetall.</li></ul>`]
);
window.THEORY.rechnen.push(
  ['Diffusion & Osmose', `<ul><li><b>Diffusion</b> = Ausgleich von Konzentrationsunterschieden durch zufällige Teilchenbewegung (Brownsche Bewegung), Entropie steigt.</li>
   <li><b>Osmose</b> = Diffusion von Wasser durch eine <b>semipermeable</b> Membran (Wasser darf durch, gelöste Teilchen nicht). Wasser wandert zur Seite mit <b>mehr gelösten Teilchen</b>.</li>
   <li>Es zählt nur die Teilchenzahl (kolligativ): 1 NaCl = 2 Teilchen = so viel wie 2 Glucose. Wie Siedepunktserhöhung und Gefrierpunktserniedrigung.</li>
   <li><b>Isoton</b> = gleiche Teilchenkonzentration wie die Zelle, <b>hyperton</b> = mehr (Zelle schrumpft), <b>hypoton</b> = weniger (Zelle schwillt, kann platzen). Beispiele: Erdbeeren mit Zucker geben Wasser ab, Kirschen platzen im Regen.</li>
   <li>Osmotischer Druck lässt den Pegel auf der konzentrierten Seite steigen. Druck von außen dagegen = <b>Umkehrosmose</b> (Meerwasserentsalzung).</li></ul>`],
  ['Löslichkeitsprodukt', `<p class="f">AB ⇌ A⁺ + B⁻: K<sub>L</sub> = [A⁺] · [B⁻] · allgemein A<sub>x</sub>B<sub>y</sub>: [A]<sup>x</sup> · [B]<sup>y</sup></p>
   <ul><li>Darüber fällt das Salz aus, darunter bleibt es gelöst. Kleines K<sub>L</sub> = schwer löslich. Temperaturabhängig.</li>
   <li>Nur AB gelöst: [A⁺] = [B⁻] = √K<sub>L</sub>. <b>Altfrage:</b> PbSO₄, K<sub>L</sub> = 10⁻⁸ → [Pb²⁺] = 10⁻⁴ mol/l.</li>
   <li><b>Altfrage:</b> Die Einheit verrät den Salztyp: mol²/l² → 2 Ionen (AB), mol³/l³ → 3 Ionen (AB₂), mol⁴/l⁴ → 4 Ionen (AB₃).</li>
   <li><b>Fremdionen:</b> Ist schon viel A⁺ da (aus gut löslichem AC), passt weniger B⁻ hinein: [B⁻] = K<sub>L</sub> / [A⁺].</li></ul>`]
);
window.QUIZ.saeure.push(
  { q: 'Welches Säure-Base-Paar eignet sich als Puffer?', o: ['NH₄⁺ / NH₃', 'HCl / Cl⁻', 'H₃PO₄ / HPO₄²⁻', 'HNO₃ / NO₃⁻', 'H₂CO₃ / CO₃²⁻'], a: 0, e: 'Puffer = schwache Säure + ihre konjugierte Base (ein H⁺ Unterschied). HCl und HNO₃ sind stark, H₃PO₄/HPO₄²⁻ und H₂CO₃/CO₃²⁻ unterscheiden sich um zwei H⁺.', alt: 1 },
  { q: 'Wann hat ein Puffer die größte Pufferkapazität?', o: ['wenn pH = pKs', 'wenn pH = 7', 'wenn nur Pufferbase vorliegt', 'wenn pH = pKB', 'wenn die Säure stark ist'], a: 0, e: 'Bei [HA] = [A⁻] kann er H⁺ und OH⁻ gleich gut abfangen; HH-Gleichung: pH = pKs + lg 1 = pKs.', alt: 1 },
  { q: 'Das Ionenprodukt von 0 °C kaltem Wasser ist 10-mal kleiner als bei 25 °C. Welchen pH-Wert hat neutrales Wasser dann?', o: ['7,5', '7', '6,5', '8', '15'], a: 0, e: 'Kw = 10⁻¹⁵ → [H₃O⁺] = [OH⁻] = 10⁻⁷·⁵ → pH = pOH = 7,5. pH + pOH = 15.', alt: 1 },
  { q: 'Warum verteilen sich H⁺-Ionen in Wasser viel schneller als andere Ionen?', o: ['Bindungen zwischen Wassermolekülen klappen um, das H⁺ wird weitergereicht', 'H⁺ ist das kleinste Ion und schwimmt schneller', 'H⁺ ist ungeladen', 'Wasser stößt H⁺ elektrostatisch ab', 'H⁺ verdampft und kondensiert neu'], a: 0, e: 'Es wandert nicht ein bestimmtes Proton, sondern jedes H₂O gibt ein H⁺ an den Nachbarn weiter.', alt: 1 },
  { q: 'Essigsäure wird mit Natronlauge bis zum Äquivalenzpunkt titriert. Welcher pH liegt dort ungefähr vor?', o: ['ca. 9', 'genau 7', 'ca. 4,75', 'ca. 2', 'ca. 13'], a: 0, e: 'Am Äquivalenzpunkt liegt nur noch Acetat vor, und das ist eine schwache Base. Nur bei starker Säure + starker Base liegt er bei 7.' },
  { q: 'Was kennzeichnet den Äquivalenzpunkt einer Titrationskurve?', o: ['größte Steigung, n(Base) = n(Säure)', 'geringste Steigung, pH = pKs', 'immer pH 7', 'Beginn der Pufferwirkung', 'Hälfte der Säure umgesetzt'], a: 0, e: 'Wendepunkt mit der höchsten pH-Änderungsrate. Die geringste Steigung hat der Halbäquivalenzpunkt.' },
  { q: 'Am Halbäquivalenzpunkt einer schwachen Säure gilt …', o: ['pH = pKs, größte Pufferkapazität', 'pH = 7', 'die Säure ist komplett neutralisiert', 'pH = 14 − pKs', 'größte Steigung'], a: 0, e: 'Die Hälfte ist zu A⁻ umgesetzt: [HA] = [A⁻].' },
  { q: 'Phosphorsäure wird mit Natronlauge titriert. Was trifft zu?', o: ['Es gibt drei Pufferbereiche mit pKs1 < pKs2 < pKs3', 'Es gibt nur einen Äquivalenzpunkt', 'Das letzte Proton geht am leichtesten ab', 'pKs1 ist der größte Wert', 'Am Anfang liegt vor allem PO₄³⁻ vor'], a: 0, e: 'Dreiprotonig: H₃PO₄ → H₂PO₄⁻ → HPO₄²⁻ → PO₄³⁻. Jede Stufe hat ihren eigenen, immer größeren pKs.' },
  { q: 'Der isoelektrische Punkt einer Aminosäure ist …', o: ['ein pH-Wert', 'eine Temperatur', 'eine Konzentration', 'eine Spannung', 'eine Masse'], a: 0, e: 'Der pH, bei dem die Aminosäure nach außen neutral ist (Zwitterion) und im elektrischen Feld nicht wandert.' },
  { q: 'Was trifft auf eine Neutralisation zu?', o: ['Gleiche Stoffmengen Säure und Base haben reagiert, der pH muss nicht 7 sein', 'Der pH ist danach immer genau 7', 'Es entsteht immer nur Wasser', 'Es reagieren gleiche Volumina', 'Nur starke Säuren lassen sich neutralisieren'], a: 0, e: 'Neutralisation = Säure bzw. Base ist „weg“. Je nach Salz liegt der pH danach über oder unter 7.' },
  { q: 'Wie viel Natronlauge braucht man, um 1 mol Schwefelsäure zu neutralisieren?', o: ['2 mol', '1 mol', '0,5 mol', '3 mol', '4 mol'], a: 0, e: 'H₂SO₄ ist zweiprotonig: doppelte Menge Base.' },
  { q: 'Bei welchem arteriellen Blut-pH ist der Mensch gesund?', o: ['7,4', '7,0', '7,8', '6,8', '8,0'], a: 0, e: 'Schon 0,5 Abweichung ist gefährlich, 7,0 oder 7,8 sind dauerhaft nicht mit dem Leben vereinbar.' },
  { q: 'Warum soll man Marmorböden nicht mit Essigreiniger putzen?', o: ['Säure löst Kalk (CaCO₃) unter CO₂-Bildung', 'Essig färbt Marmor gelb', 'Essig ist eine starke Base', 'Marmor oxidiert durch Essig', 'Essig macht Marmor härter'], a: 0, e: '2 HA + CaCO₃ → Ca²⁺ + 2 A⁻ + H₂O + CO₂.' },
  { q: 'Hartes Wasser wird stark erhitzt. Was trifft zu?', o: ['Die Wasserhärte sinkt, Kalk fällt aus', 'Die Härte steigt', 'Mehr CO₂ löst sich', 'Ca²⁺ verdampft', 'Es entsteht Kalkseife'], a: 0, e: 'CO₂ entweicht → Gleichgewicht verschiebt sich → CaCO₃ fällt aus. Weniger gelöste Ionen.', alt: 1 },
  { q: 'Warum enthalten moderne Waschmittel kationische oder nichtionische Tenside?', o: ['Sie bilden mit Ca²⁺/Mg²⁺ keine schwer löslichen Salze', 'Sie lösen sich nicht in Wasser', 'Sie sind stark sauer', 'Sie machen das Wasser hart', 'Sie haben keinen lipophilen Teil'], a: 0, e: 'Anionische Seife + Ca²⁺ → Kalkseife (wäscht nicht, lagert sich ab).', alt: 1 },
  { q: 'Welche Säure rechnet man im TMS als schwache Säure, obwohl sie in manchen Tabellen „stark“ heißt?', o: ['HF', 'HCl', 'HNO₃', 'HI', 'HBr'], a: 0, e: 'Flusssäure dissoziiert nicht vollständig → pH mit der Formel für schwache Säuren.' }
);
window.QUIZ.redox.push(
  { q: 'Ein Eisenblech wird in Kupfersulfatlösung getaucht. Was beobachtet man?', o: ['Einen Kupferüberzug auf dem Eisen', 'Einen Eisenüberzug', 'Nichts', 'Wasserstoffbläschen', 'Das Kupfer löst sich auf'], a: 0, e: 'Eisen ist unedler und reduziert Cu²⁺ direkt zu Cu: Fe + Cu²⁺ → Fe²⁺ + Cu.', alt: 1 },
  { q: 'Welches Metall lässt sich durch Elektrolyse aus der wässrigen Lösung seiner Ionen gewinnen?', o: ['Silber', 'Natrium', 'Kalium', 'Calcium', 'Magnesium'], a: 0, e: 'Bei Alkali- und Erdalkalimetallen wird zuerst H⁺/H₂O zu H₂ reduziert. Silber ist edel und scheidet sich ab.', alt: 1 },
  { q: 'Die Hydrierung (Anlagerung von H₂) einer C=C-Doppelbindung ist …', o: ['eine Reduktion', 'eine Oxidation', 'keine Redoxreaktion', 'eine Neutralisation', 'eine Hydrolyse'], a: 0, e: 'Der Kohlenstoff bekommt formal Elektronen vom H: Oxidationszahl sinkt.' },
  { q: 'Welche Spannung braucht eine Elektrolyse mindestens?', o: ['Die Zersetzungsspannung, so groß wie die Spannung der passenden galvanischen Zelle', 'Immer 1,5 V', 'Immer 230 V', 'Keine, sie läuft freiwillig', 'Genau 0 V'], a: 0, e: 'Elektrolyse erzwingt die Umkehr der freiwilligen Reaktion.', alt: 1 },
  { q: 'Ist C + O₂ → CO₂ eine Redoxreaktion?', o: ['Ja, C wird von 0 zu +IV oxidiert, O von 0 zu −II reduziert', 'Nein, es werden keine Ionen gebildet', 'Nein, es ist eine Säure-Base-Reaktion', 'Nur bei Strom', 'Ja, aber C wird reduziert'], a: 0, e: 'Auch formale Elektronenübertragung in kovalenten Bindungen zählt.' }
);
window.QUIZ.rechnen.push(
  { q: 'Welche Lösung hat die gleiche osmotische Wirkung wie 0,2 mol/l Glucose?', o: ['0,1 mol/l NaCl', '0,2 mol/l NaCl', '0,1 mol/l Glucose', '0,2 mol/l CaCl₂', '0,4 mol/l Harnstoff'], a: 0, e: 'NaCl zerfällt in 2 Teilchen: 0,1 · 2 = 0,2 osmol/l.' },
  { q: 'Rote Blutkörperchen kommen in destilliertes Wasser. Was passiert?', o: ['Wasser strömt ein, sie schwellen an und platzen', 'Sie schrumpfen', 'Nichts', 'Salz strömt ein', 'Sie werden sauer'], a: 0, e: 'Hypotone Umgebung: In der Zelle sind mehr gelöste Teilchen, Wasser folgt dorthin.' },
  { q: 'Wie funktioniert eine Meerwasserentsalzungsanlage?', o: ['Umkehrosmose: Druck presst Wasser gegen den osmotischen Druck durch die Membran', 'Das Salz diffundiert von allein heraus', 'Durch Elektrolyse', 'Durch Zugabe von Säure', 'Durch Einfrieren des Salzes'], a: 0, e: 'Ohne Druck würde Wasser zur salzreichen Seite fließen.' },
  { q: 'Ein Salz hat ein Löslichkeitsprodukt mit der Einheit mol³/l³. Welches kann es sein?', o: ['CaF₂', 'AgCl', 'BaSO₄', 'Al(OH)₃', 'CaCO₃'], a: 0, e: 'mol³/l³ → 3 Ionen pro Formeleinheit: Ca²⁺ + 2 F⁻.', alt: 1 },
  { q: 'Das Löslichkeitsprodukt von PbSO₄ ist 10⁻⁸ mol²/l². Wie hoch ist [Pb²⁺] in gesättigter Lösung?', o: ['10⁻⁴ mol/l', '10⁻⁸ mol/l', '10⁻² mol/l', '10⁻¹⁶ mol/l', '10⁻⁶ mol/l'], a: 0, e: '[Pb²⁺] = [SO₄²⁻] = √10⁻⁸ = 10⁻⁴ mol/l.', alt: 1 }
);
window.QUIZ.atombau.push(
  { q: 'Welche Quantenzahl bestimmt die Form eines Atomorbitals?', o: ['Nebenquantenzahl l', 'Hauptquantenzahl n', 'Magnetquantenzahl m', 'Spinquantenzahl s', 'Ordnungszahl Z'], a: 0, e: 'n = Schale/Größe, l = Form (s, p, d, f), m = Ausrichtung, s = Spin.', alt: 1 },
  { q: 'In welcher Einheit gibt man die Aktivität einer radioaktiven Probe an?', o: ['Becquerel (Zerfälle pro Sekunde)', 'Sievert', 'Gray', 'Joule', 'Mol'], a: 0, e: '1 Bq = 1 Zerfall/s. Gray = absorbierte Energie pro kg, Sievert = biologisch gewichtete Dosis.', alt: 1 }
);
window.QUIZ.reaktion.push(
  { q: 'In welcher Einheit wird die molare Reaktionsenthalpie ΔH angegeben?', o: ['J/mol (bzw. kJ/mol)', 'J/K', 'mol/l', 'J · mol', 'W/mol'], a: 0, e: 'Energie pro Stoffmenge. Die Entropie hat J/(mol·K).', alt: 1 },
  { q: 'Bei einer Reaktion 0. Ordnung …', o: ['ist die Geschwindigkeit unabhängig von der Konzentration', 'halbiert sich die Geschwindigkeit mit der Konzentration', 'ist die Halbwertszeit konstant', 'steigt die Geschwindigkeit quadratisch', 'läuft gar nichts ab'], a: 0, e: 'Pro Zeit wird immer gleich viel umgesetzt: Umsatz = k · t (Altfrage-Rechnung).', alt: 1 },
  { q: 'Ein Salz-Wasser-Gemisch wird erhitzt. Was trifft zu?', o: ['Es siedet höher als reines Wasser, und die Temperatur steigt beim Sieden weiter', 'Es siedet genau bei 100 °C', 'Es siedet niedriger als reines Wasser', 'Die Temperatur bleibt beim Sieden exakt konstant', 'Es kann nicht sieden'], a: 0, e: 'Gelöste Teilchen erhöhen den Siedepunkt (kolligativ). Beim Verdampfen wird die Lösung konzentrierter, deshalb kein flaches Plateau wie bei reinem Wasser.', alt: 1 }
);
