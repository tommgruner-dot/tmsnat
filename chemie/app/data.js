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
    ['Kohlenstoff & Benennung', `<ul><li>Kohlenstoff ist <b>vierbindig</b> und bildet Ketten, Verzweigungen und Ringe.</li>
     <li>Stämme: Meth (1), Eth (2), Prop (3), But (4), Pent (5), Hex (6), Hept (7), Oct (8), Non (9), Dec (10).</li>
     <li>Endung: -an (nur Einfachbindungen), -en (C=C), -in (C≡C). Homologe Reihe: jedes Glied hat ein CH₂ mehr.</li>
     <li>Name = <b>Seitengruppen (alphabetisch) + Stamm + Mehrfachbindungen + Endung der wichtigsten Gruppe</b>, z. B. 2-Methylbut-3-en-2-ol. Probiere es im Baukasten aus.</li></ul>`],
    ['Funktionelle Gruppen (Rangfolge)', `<table class="stack"><thead><tr><th>Klasse</th><th>Gruppe</th><th>Endung</th><th>Präfix</th></tr></thead><tbody>
     <tr><td>Carbonsäure</td><td>–COOH</td><td>-säure</td><td>Carboxy-</td></tr>
     <tr><td>Ester</td><td>–COO–R</td><td>-oat</td><td>–</td></tr>
     <tr><td>Amid</td><td>–CO–NH₂</td><td>-amid</td><td>Carbamoyl-</td></tr>
     <tr><td>Aldehyd</td><td>–CHO</td><td>-al</td><td>Oxo-/Formyl-</td></tr>
     <tr><td>Keton</td><td>C–CO–C</td><td>-on</td><td>Oxo-</td></tr>
     <tr><td>Alkohol</td><td>–OH</td><td>-ol</td><td>Hydroxy-</td></tr>
     <tr><td>Amin</td><td>–NH₂</td><td>-amin</td><td>Amino-</td></tr>
     <tr><td>Ether</td><td>R–O–R′</td><td>–</td><td>Alkoxy-</td></tr>
     <tr><td>Halogenalkan</td><td>–F, –Cl, –Br, –I</td><td>–</td><td>Fluor-, Chlor-…</td></tr></tbody></table>`],
    ['Isomerie', `<ul><li><b>Konstitutionsisomere:</b> gleiche Summenformel, andere Verknüpfung (Butan / 2-Methylpropan; Ethanol / Dimethylether).</li>
     <li><b>cis/trans-Isomere:</b> an C=C (nicht drehbar), wenn jedes C der Doppelbindung zwei verschiedene Reste trägt. cis = gleiche Seite.</li>
     <li><b>Enantiomere:</b> Bild und Spiegelbild, nicht deckungsgleich. Voraussetzung: <b>chirales C</b> mit vier verschiedenen Substituenten. Sie drehen polarisiertes Licht in entgegengesetzte Richtung; Enzyme unterscheiden sie (L-Aminosäuren, D-Zucker).</li></ul>`],
    ['Mesomerie & Aromaten', `<ul><li><b>Mesomerie:</b> Elektronen sind über mehrere Atome verteilt (delokalisiert). Man zeichnet Grenzformeln mit ↔; die echte Struktur liegt dazwischen. Das ist <i>kein</i> Gleichgewicht. Mesomerie stabilisiert (Carboxylat-Anion, Peptidbindung).</li>
     <li><b>Benzol C₆H₆:</b> Ring aus 6 C mit 6 delokalisierten π-Elektronen (aromatisch). Alle Bindungen gleich lang. Reagiert lieber durch <b>Substitution</b> als durch Addition, weil das aromatische System erhalten bleibt.</li>
     <li>Abkömmlinge: Toluol (Methylbenzol), Phenol (schwach sauer), Anilin, Benzoesäure. Aromatische Aminosäuren: Phe, Tyr, Trp.</li></ul>`],
    ['Typische Reaktionen', `<ul><li><b>Addition:</b> an C=C (Alkene entfärben Bromwasser; Hydrierung mit H₂).</li>
     <li><b>Substitution:</b> Atom wird ersetzt (Alkane + Halogen im Licht: radikalische Substitution).</li>
     <li><b>Eliminierung:</b> kleines Molekül wird abgespalten, es entsteht eine Doppelbindung (Alkohol → Alken + H₂O).</li>
     <li><b>Kondensation:</b> zwei Moleküle verbinden sich unter Wasserabspaltung (Ester, Peptid, glykosidische Bindung). Umkehrung: <b>Hydrolyse</b>.</li>
     <li><b>Oxidation:</b> primärer Alkohol → Aldehyd → Carbonsäure; sekundärer → Keton; tertiärer → nicht oxidierbar.</li></ul>`]
  ],
  bio: [
    ['Aminosäuren & Proteine', `<ul><li>Bauplan: H₂N–CH(R)–COOH, alles am α-C. 20 proteinogene, alle L-Form (außer Glycin nicht chiral).</li>
     <li>In Wasser als <b>Zwitterion</b> H₃N⁺–CH(R)–COO⁻. Am <b>isoelektrischen Punkt</b> ist die Nettoladung 0.</li>
     <li><b>Peptidbindung</b> –CO–NH– entsteht durch Kondensation (H₂O wird frei), ist planar (Mesomerie). n Aminosäuren → n−1 Peptidbindungen.</li>
     <li>Struktur: primär = Sequenz; sekundär = α-Helix, β-Faltblatt (H-Brücken im Rückgrat); tertiär = 3D-Faltung (Disulfidbrücken zwischen Cys, ionische, hydrophobe Wechselwirkungen); quartär = mehrere Untereinheiten (Hämoglobin).</li></ul>`],
    ['Fette & Lipide', `<ul><li><b>Triglycerid</b> = Glycerin + 3 Fettsäuren über <b>Esterbindungen</b> (3 H₂O werden frei).</li>
     <li>Gesättigte Fettsäuren (Palmitin- C16:0, Stearinsäure C18:0) → fest. Ungesättigte (Öl- C18:1, Linol- C18:2) haben cis-Knicke → flüssig (Öle).</li>
     <li>Essentiell: Linolsäure (ω-6) und α-Linolensäure (ω-3). ω zählt vom Methyl-Ende, Δ vom COOH-C.</li>
     <li><b>Verseifung:</b> Fett + NaOH → Glycerin + Seifen (Natriumsalze der Fettsäuren). <b>Phospholipide</b> sind amphiphil → Membran-Doppelschicht.</li></ul>`],
    ['Kohlenhydrate', `<ul><li>Summenformel meist Cₙ(H₂O)ₙ. <b>Aldosen</b> (Aldehydgruppe: Glucose, Galactose, Ribose) und <b>Ketosen</b> (Ketogruppe: Fructose).</li>
     <li>Glucose C₆H₁₂O₆, 180 g/mol, liegt in Wasser meist als Ring vor (α und β).</li>
     <li>Disaccharide: Maltose = Glc + Glc, Saccharose = Glc + Fru, Lactose = Glc + Gal. Verknüpfung über <b>glykosidische Bindung</b> (Kondensation).</li>
     <li>Polysaccharide: Stärke und Glykogen (α-1,4 und α-1,6), Cellulose (β-1,4, für Menschen unverdaulich).</li></ul>`]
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
    { q: 'Physiologische Kochsalzlösung ist 0,9 %ig. Wie viel NaCl in 1 l?', o: ['9 g', '0,9 g', '90 g', '0,09 g'], a: 0, e: '0,9 g pro 100 ml = 9 g pro Liter ≈ 0,15 mol/l.' },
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
