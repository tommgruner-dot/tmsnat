// Physik-Inhalte (eigene Formulierungen) nach den ersten Textbook-Kapiteln Mechanik
window.PCHAPTERS = [
  { id: 'p-groessen', sym: 'Ge', nr: 1, name: 'Größen & Einheiten', short: 'SI, Umrechnen, Bogenmaß', color: 'var(--c2)' },
  { id: 'p-bewegung', sym: 'Bw', nr: 2, name: 'Bewegung & Impuls', short: 'v, a, freier Fall, Stöße', color: 'var(--c1)' },
  { id: 'p-kraft', sym: 'Kr', nr: 3, name: 'Kraft, Energie, Leistung', short: 'F = m·a, Arbeit, Druck, Wirkungsgrad', color: 'var(--c4)' },
  { id: 'p-hebel', sym: 'He', nr: 4, name: 'Hebel & Flaschenzug', short: 'Drehmoment, Rollen, Seilstrecke', color: 'var(--c3)' },
  { id: 'p-dichte', sym: 'Di', nr: 5, name: 'Dichte & Auftrieb', short: 'ρ = m/V, Schwimmen, Eintauchtiefe', color: 'var(--c2)' },
  { id: 'p-kreis', sym: 'Kb', nr: 6, name: 'Kreisbewegung', short: 'ω, Zentripetalkraft, Faktoren', color: 'var(--c1)' },
  { id: 'p-vektor', sym: 'Vw', nr: 7, name: 'Vektoren & Würfe', short: 'Kräfte addieren, waagerechter Wurf', color: 'var(--c4)' },
  { id: 'p-mix', sym: 'Mx', nr: 8, name: 'Gemischtes Training', short: 'Alle Physik-Themen durcheinander', color: 'var(--c5)' }
];

Object.assign(window.THEORY, {
  'p-groessen': [
    ['Größe = Zahl · Einheit', `<p>Jede physikalische Größe besteht aus <b>Maßzahl</b> und <b>Einheit</b>: 5 m, 3 s, 80 kg. Dazu kommt ein <b>Formelzeichen</b> (s für Strecke, t für Zeit).</p>
     <p><b>Falle:</b> Manche Buchstaben sind doppelt belegt. <i>s</i> ist das Zeichen der Strecke, aber auch die Einheit Sekunde. <i>m</i> steht für Masse, aber auch für Meter. <i>p</i> ist Druck oder Impuls. Lies im Text genau, was gemeint ist.</p>`],
    ['Die 7 SI-Basiseinheiten', `<ul><li>Länge: Meter (m)</li><li>Zeit: Sekunde (s)</li><li>Masse: Kilogramm (kg)</li><li>Temperatur: Kelvin (K)</li><li>Stoffmenge: Mol (mol)</li><li>Stromstärke: Ampere (A)</li><li>Lichtstärke: Candela (cd)</li></ul>
     <p>Alles andere ist <b>abgeleitet</b>: Newton, Joule, Watt, Pascal, Coulomb, Volt …</p>`],
    ['Abgeleitete Einheiten', `<table class="tbl"><tr><th>Größe</th><th>Formel</th><th>Einheit</th></tr>
     <tr><td>Geschwindigkeit</td><td>v = s/t</td><td>m/s</td></tr><tr><td>Beschleunigung</td><td>a = Δv/t</td><td>m/s²</td></tr>
     <tr><td>Kraft</td><td>F = m·a</td><td>N = kg·m/s²</td></tr><tr><td>Arbeit, Energie</td><td>W = F·s</td><td>J = N·m = W·s</td></tr>
     <tr><td>Leistung</td><td>P = W/t</td><td>W = J/s</td></tr><tr><td>Druck</td><td>p = F/A</td><td>Pa = N/m²</td></tr>
     <tr><td>Impuls</td><td>p = m·v</td><td>kg·m/s = N·s</td></tr><tr><td>el. Leistung</td><td>P = U·I</td><td>W = V·A</td></tr><tr><td>Ladung</td><td>Q = I·t</td><td>C = A·s</td></tr></table>
     <p><b>Trick:</b> Die Einheiten verraten die Rechnung. Gesucht N, gegeben N/C und C? Dann multiplizieren, denn N/C · C = N. Und 1 J = 1 kg·m²/s² zerlegt man über J = N·m und N = kg·m/s².</p>`],
    ['Umrechnen, das im Test vorkommt', `<ul><li><b>m/s → km/h: mal 3,6</b> (Merksatz: „m/s mal“). 20 m/s = 72 km/h. Umgekehrt km/h ÷ 3,6.</li>
     <li><b>°C → K: + 273.</b> Temperaturdifferenzen sind in °C und K gleich groß.</li>
     <li>„Halb so warm“ geht nur in Kelvin: 27 °C = 300 K, die Hälfte ist 150 K = −123 °C.</li>
     <li><b>1 bar = 10⁵ Pa</b> ≈ 1 atm (genauer 1,013 bar). 1 hPa = 100 Pa.</li>
     <li><b>1 cal ≈ 4,2 J.</b> 1 kcal erwärmt 1 kg Wasser um 1 °C.</li></ul>`],
    ['Winkel im Bogenmaß', `<p>Statt Grad nimmt man oft <b>Radiant (rad)</b>: Ein voller Kreis ist <b>360° = 2π rad ≈ 6,3 rad</b>, ein halber 180° = π.</p>
     <p>Umrechnen: Grad = rad · 180/π. Also π/6 = 30°, π/2 = 90°.</p>
     <p>Bei Drehungen: ω in rad/s ÷ 2π = Umdrehungen pro Sekunde. 25 rad/s ≈ 4 U/s.</p>`]
  ],
  'p-bewegung': [
    ['Gleichförmige Bewegung', `<p>Konstante Geschwindigkeit: <span class="f">v = s / t</span>. Im s-t-Diagramm eine schräge Gerade, im v-t-Diagramm eine waagerechte Linie.</p>
     <p><b>Durchschnittsgeschwindigkeit</b> = Gesamtstrecke / Gesamtzeit. Nicht einfach die Geschwindigkeiten mitteln, wenn die Zeiten verschieden lang sind.</p>`],
    ['Beschleunigung', `<p><span class="f">a = Δv / t</span> in m/s². Bremsen ist eine negative Beschleunigung.</p>
     <p>Aus dem Stand: <span class="f">v = a·t</span> und <span class="f">s = ½·a·t²</span>. Die mittlere Geschwindigkeit ist dann v<sub>end</sub>/2, also auch s = v<sub>end</sub>/2 · t.</p>
     <p><b>Falle:</b> Wer in 8 s auf 32 m/s beschleunigt, fährt nicht 32 · 8 = 256 m, sondern nur die Hälfte: 128 m.</p>
     <p>Diagramme: s-t ist eine Parabel, v-t eine Gerade durch 0, a-t waagerecht.</p>`],
    ['Freier Fall', `<p>Ohne Luftwiderstand fallen alle Körper gleich schnell, mit <b>g ≈ 10 m/s²</b>.</p>
     <ul><li>nach t Sekunden: v = 10·t, Fallstrecke h = 5·t²</li><li>aus Höhe h: v = √(2·g·h)</li><li>Doppelte Fallzeit → vierfache Strecke.</li></ul>`],
    ['Impuls und Stöße', `<p><span class="f">p = m · v</span> in kg·m/s. Der Gesamtimpuls bleibt bei Stößen erhalten.</p>
     <p><b>Richtung zählt:</b> Fliegen zwei Körper aufeinander zu, bekommt einer ein Minuszeichen. 0,2 kg·m/s nach rechts und 0,3 kg·m/s nach links ergeben zusammen 0,1 kg·m/s nach links.</p>
     <p>Bleiben beide nach dem Stoß aneinander hängen: v<sub>neu</sub> = Gesamtimpuls / Gesamtmasse.</p>`]
  ],
  'p-kraft': [
    ['Kraft und Newtons Axiome', `<ol><li><b>Trägheit:</b> Ohne Kraft bleibt ein Körper in Ruhe oder fliegt geradlinig gleichförmig weiter.</li>
     <li><b>F = m · a.</b> 1 N beschleunigt 1 kg mit 1 m/s².</li>
     <li><b>actio = reactio:</b> Jede Kraft hat eine gleich große Gegenkraft.</li></ol>
     <p>Gewichtskraft <span class="f">F<sub>G</sub> = m · g ≈ 10 · m</span>. 80 kg wiegen also 800 N.</p>`],
    ['Arbeit und Energie', `<ul><li>Arbeit <span class="f">W = F · s</span> (Kraft entlang des Weges).</li>
     <li>Lageenergie <span class="f">E<sub>pot</sub> = m·g·h</span>.</li>
     <li>Bewegungsenergie <span class="f">E<sub>kin</sub> = ½·m·v²</span>. Doppelte Geschwindigkeit → <b>vierfache</b> Energie.</li>
     <li><b>Energieerhaltung:</b> Ohne Reibung wird Lage- in Bewegungsenergie umgewandelt (Pendel, Fall). Aus m·g·h = ½·m·v² folgt h = v²/(2g), die Masse kürzt sich heraus.</li></ul>`],
    ['Leistung und Wirkungsgrad', `<p><span class="f">P = W / t</span> in Watt. 200 kg in 5 s um 3 m heben: W = 200·10·3 = 6000 J, P = 1200 W.</p>
     <p><b>Wirkungsgrad η</b> = Anteil, der wirklich in die gewünschte Form umgewandelt wird: <span class="f">zugeführt · η = nach Umwandlung</span>.</p>
     <p>Aufnahmeleistung, zugeführte Energie = <b>vor</b> der Umwandlung. Hubarbeit, Hubleistung, Bewegungsenergie = <b>nach</b> der Umwandlung. Bei η = 40 % braucht die Hebebühne oben also 1200 / 0,4 = 3000 W.</p>
     <p>Achtung: Manchmal steht ein Wirkungsgrad im Text, der für die Frage gar nicht gebraucht wird.</p>`],
    ['Druck', `<p><span class="f">p = F / A</span> in Pa = N/m². 80 kg auf 0,1 m²: 800 N / 0,1 m² = 8000 Pa.</p>
     <ul><li>Luftdruck auf Meereshöhe ≈ 10⁵ Pa = 1 bar.</li><li>Wasser: <b>alle 10 m Tiefe kommen etwa 10⁵ Pa dazu</b> (p = ρ·g·h).</li><li>In 20 m Tiefe herrschen also insgesamt etwa 3 bar.</li></ul>`]
  ],
  'p-hebel': [
    ['Drehmoment', `<p><span class="f">M = F · r</span> in N·m. r ist der Abstand zur Drehachse (Hebelarm).</p>
     <p>Gleichgewicht: Drehmomente links = rechts, also <span class="f">F₁ · r₁ = F₂ · r₂</span>.</p>
     <p>Greift die Kraft schräg an, zählt nur der senkrechte Anteil: M = F·r·sin α.</p>`],
    ['Zweiarmig und einarmig', `<p><b>Zweiarmig</b> (Wippe): Drehachse in der Mitte, Kräfte auf beiden Seiten. Ein 50-kg-Kind 1,6 m vom Drehpunkt hält ein 80-kg-Kind in 1 m Abstand im Gleichgewicht.</p>
     <p><b>Einarmig</b> (Nussknacker, Schubkarre): Drehachse am Ende, beide Kräfte auf derselben Seite. Es gilt dieselbe Formel.</p>`],
    ['Flaschenzug', `<p>Eine <b>feste Rolle</b> ändert nur die Richtung. Eine <b>lose Rolle</b> hängt an zwei Seilstücken und halbiert die Kraft, dafür muss man doppelt so viel Seil ziehen.</p>
     <p>Faustregel: Kraft = Gewicht ÷ Zahl der Seilstücke, an denen die Last hängt. Zugstrecke = Hubhöhe · diese Zahl.</p>
     <p><b>Nicht die Rollen zählen!</b> Eine zusätzliche feste Umlenkrolle ändert an der Kraft nichts. Entscheidend ist, wie viel Seil man ziehen muss, um die Last ein Stück zu heben.</p>
     <p>Umgekehrt gefragt: 40 cm Seil ziehen bei einer losen Rolle hebt die Last nur 20 cm.</p>`]
  ],
  'p-dichte': [
    ['Dichte', `<p><span class="f">ρ = m / V</span>. Wasser: 1 g/cm³ = 1 kg/l = 1000 kg/m³.</p>
     <p>Umrechnen: 1 g/cm³ = 1000 kg/m³. 1 l = 1 dm³ = 1000 cm³.</p>`],
    ['Auftrieb', `<p>Ein Körper in einer Flüssigkeit erfährt eine Auftriebskraft gleich dem <b>Gewicht der verdrängten Flüssigkeit</b> (Archimedes).</p>
     <p>Ein Mensch mit 75 l Volumen verdrängt unter Wasser 75 kg Wasser: Auftrieb 750 N. Wiegt er 80 kg, zieht ihn netto 50 N nach unten.</p>
     <p>Eine Federwaage zeigt unter Wasser das Gewicht minus Auftrieb.</p>`],
    ['Schwimmen und Eintauchtiefe', `<ul><li>ρ Körper &lt; ρ Flüssigkeit: schwimmt. Gleich: schwebt. Größer: sinkt.</li>
     <li>Ein schwimmender Körper taucht zum Anteil <span class="f">ρ<sub>Körper</sub> / ρ<sub>Flüssigkeit</sub></span> ein.</li>
     <li>Würfel 1 l, 600 g in Wasser: 60 % unter Wasser. Eis (0,9) in Wasser: 90 % unter Wasser.</li>
     <li>Auch Gase erzeugen Auftrieb: Ein Heliumballon steigt, weil er weniger wiegt als die verdrängte Luft.</li></ul>`]
  ],
  'p-kreis': [
    ['Drehung beschreiben', `<ul><li>Winkelgeschwindigkeit <span class="f">ω = Δα / Δt</span> in rad/s. Eine Umdrehung = 2π rad.</li>
     <li>Bahngeschwindigkeit <span class="f">v = 2π·r / T</span> (T = Zeit pro Umdrehung) = ω·r.</li></ul>`],
    ['Zentripetalkraft', `<p>Auf einer Kreisbahn muss eine Kraft zum Mittelpunkt ziehen: <span class="f">F<sub>Z</sub> = m · v² / r</span>. Ohne Masse: Zentripetalbeschleunigung <span class="f">a<sub>Z</sub> = v² / r</span>.</p>
     <p>Die Zentrifugalkraft ist gleich groß und zeigt nach außen.</p>
     <p>Rettungswagen 80 kg Patient, 10 m/s, Kurve r = 20 m: F = 80 · 100 / 20 = 400 N.</p>
     <p><b>Falle:</b> Steht der <b>Durchmesser</b> im Text, erst halbieren. Und km/h erst in m/s umrechnen.</p>`],
    ['Faktoren durchspielen', `<p>Masse ×2 → Kraft ×2. Geschwindigkeit ×2 → Kraft ×4. Radius ×2 → Kraft ÷2.</p>
     <p>Mehrere Änderungen multiplizieren: m ×2, v ÷2, r ÷4 → 2 · ¼ · 4 = 2, also doppelte Kraft.</p>`]
  ],
  'p-vektor': [
    ['Vektoren addieren', `<p>Kräfte und Geschwindigkeiten haben Betrag <b>und Richtung</b>. Man addiert sie, indem man die Pfeile aneinanderhängt (Spitze an Ende).</p>
     <ul><li>Gleiche Richtung: Beträge addieren. Entgegengesetzt: subtrahieren.</li><li>Im rechten Winkel: Pythagoras, 3 N und 4 N ergeben 5 N.</li>
     <li>Zwei gleich große Kräfte im 120°-Winkel ergeben zusammen eine Kraft gleichen Betrags.</li></ul>`],
    ['Zerlegen', `<p>Ein schräger Vektor lässt sich in waagerechten und senkrechten Anteil zerlegen: F<sub>x</sub> = F·cos α, F<sub>y</sub> = F·sin α. Bei 30°: sin = 0,5, cos ≈ 0,87.</p>`],
    ['Würfe (eher selten im Test)', `<p>Waagerecht und senkrecht laufen unabhängig voneinander.</p>
     <ul><li><b>Waagerechter Wurf:</b> Fallzeit nur aus der Höhe (h = 5t²), Weite = v₀ · t. 125 m Höhe → 5 s, bei 20 m/s also 100 m weit.</li>
     <li><b>Senkrecht nach oben:</b> Steighöhe h = v₀²/(2g), Steigzeit v₀/g.</li>
     <li><b>Senkrecht nach unten:</b> s = ½·g·t² + v₀·t.</li>
     <li><b>Schiefer Wurf:</b> Startgeschwindigkeit in waagerechten und senkrechten Anteil zerlegen.</li></ul>`]
  ]
});

window.PQUIZ = {
  'p-groessen': [
    { q: 'Welche der folgenden Einheiten ist <b>keine</b> SI-Basiseinheit?', o: ['Newton', 'Kelvin', 'Candela', 'Mol'], a: 0, e: 'Newton ist abgeleitet: 1 N = 1 kg·m/s². Die 7 Basiseinheiten sind m, s, kg, K, mol, A, cd.' },
    { q: 'Welche Einheit entspricht einem Joule?', o: ['kg·m²/s²', 'kg·m/s²', 'kg·m/s', 'N/m'], a: 0, e: 'J = N·m und N = kg·m/s², also J = kg·m²/s². kg·m/s² ist das Newton, kg·m/s der Impuls.' },
    { q: 'In einem Text steht „Die Strecke s beträgt 3 s“. Was ist gemeint?', o: ['Etwas lief 3 Sekunden lang, s ist hier doppelt belegt', 'Die Strecke beträgt 3 Meter', 'Der Satz ist physikalisch sinnlos', 'Es geht um 3 Sekundenmeter'], a: 0, e: 'Eine Strecke wird nie in Sekunden angegeben. Hier ist das Formelzeichen s mit der Einheit s verwechselt. Solche Doppelbelegungen (s, m, p) sind beliebte Fallen.' },
    { q: 'Ein Gas hat 27 °C. Bei welcher Temperatur hat es nur noch die halbe absolute Temperatur?', o: ['−123 °C', '13,5 °C', '150 °C', '−136,5 °C'], a: 0, e: '27 °C = 300 K. Die Hälfte sind 150 K = 150 − 273 = −123 °C. In °C halbieren (13,5 °C) ist der typische Fehler.' },
    { q: 'Welche Aussage über Druckeinheiten trifft zu?', o: ['1 bar = 100 000 Pa', '1 bar = 1000 Pa', '1 Pa = 1 N/cm²', '1 hPa = 10 Pa'], a: 0, e: '1 bar = 10⁵ Pa ≈ 1 atm. 1 Pa = 1 N/m², 1 hPa = 100 Pa.' },
    { q: 'Wofür ist P = U · I die Formel?', o: ['Elektrische Leistung', 'Elektrische Ladung', 'Druck', 'Impuls'], a: 0, e: 'Spannung mal Stromstärke = elektrische Leistung in Watt. Ladung ist Q = I·t.' }
  ],
  'p-bewegung': [
    { q: 'Ein Auto beschleunigt gleichmäßig aus dem Stand und erreicht nach 10 s eine Geschwindigkeit von 20 m/s. Welche Strecke hat es zurückgelegt?', o: ['100 m', '200 m', '50 m', '400 m'], a: 0, e: 'Mittlere Geschwindigkeit 10 m/s mal 10 s = 100 m. 20 · 10 = 200 m vergisst, dass das Auto anfangs langsamer war.', lvl: 1 },
    { q: 'Was zeigt das v-t-Diagramm einer gleichmäßig beschleunigten Bewegung aus dem Stand?', o: ['Eine Gerade durch den Ursprung', 'Eine nach oben geöffnete Parabel', 'Eine waagerechte Linie', 'Eine fallende Gerade'], a: 0, e: 'v = a·t steigt linear. Die Parabel gehört zum s-t-Diagramm, die waagerechte Linie zum a-t-Diagramm.' },
    { q: 'Ein Stein fällt doppelt so lange wie ein zweiter. Wie verhalten sich die Fallstrecken (ohne Luftwiderstand)?', o: ['Viermal so weit', 'Doppelt so weit', 'Gleich weit', 'Achtmal so weit'], a: 0, e: 'h = ½·g·t². Doppelte Zeit → 2² = 4-fache Strecke.' },
    { q: 'Zwei Wagen rollen aufeinander zu: Wagen A mit einem Impuls von 0,4 kg·m/s nach rechts, Wagen B mit 0,6 kg·m/s nach links. Sie bleiben aneinander hängen. Welcher Gesamtimpuls bleibt?', o: ['0,2 kg·m/s nach links', '1,0 kg·m/s nach links', '0,2 kg·m/s nach rechts', '0 kg·m/s'], a: 0, e: 'Entgegengesetzte Richtungen bekommen verschiedene Vorzeichen: −0,6 + 0,4 = −0,2, also 0,2 nach links. Der Impuls bleibt erhalten.', alt: 1 },
    { q: 'Welche Aussage zum Impuls trifft <b>nicht</b> zu?', o: ['Der Impuls hat keine Richtung', 'Seine Einheit ist kg·m/s', 'Bei einem Stoß bleibt der Gesamtimpuls erhalten', 'Er berechnet sich aus Masse mal Geschwindigkeit'], a: 0, e: 'Der Impuls ist ein Vektor wie die Geschwindigkeit. Deshalb zählen Richtungen beim Addieren.', alt: 1 },
    { q: 'Jemand fährt 1 h mit 60 km/h und danach 1 h mit 100 km/h. Wie hoch ist die Durchschnittsgeschwindigkeit?', o: ['80 km/h', '75 km/h', '160 km/h', '85 km/h'], a: 0, e: '160 km in 2 h = 80 km/h. Weil beide Zeiten gleich lang sind, darf man hier mitteln. Bei gleichen Strecken ginge das nicht.' }
  ],
  'p-kraft': [
    { q: 'Ein Körper wird doppelt so schnell. Wie ändert sich seine Bewegungsenergie?', o: ['Sie vervierfacht sich', 'Sie verdoppelt sich', 'Sie bleibt gleich', 'Sie halbiert sich'], a: 0, e: 'E = ½mv². v steht im Quadrat: 2² = 4.' },
    { q: 'Ein Pendel startet 20 cm über seinem tiefsten Punkt. Wovon hängt seine Geschwindigkeit unten ab (ohne Reibung)?', o: ['Nur von der Höhe', 'Von Höhe und Masse', 'Nur von der Masse', 'Von der Fadenlänge und der Masse'], a: 0, e: 'm·g·h = ½·m·v², die Masse kürzt sich heraus: v = √(2gh).' },
    { q: 'Welche Aussage beschreibt das dritte Newtonsche Axiom?', o: ['Jede Kraft erzeugt eine gleich große Gegenkraft', 'F = m · a', 'Ein Körper ohne Kraft bleibt in Ruhe oder bewegt sich gleichförmig', 'Energie geht nicht verloren'], a: 0, e: 'actio = reactio. Das zweite Axiom ist F = m·a, das erste das Trägheitsprinzip.' },
    { q: 'Ein Motor nimmt 500 W elektrische Leistung auf und hebt dabei pro Sekunde 20 kg um 2 m. Welche Aussage trifft zu?', o: ['Der Wirkungsgrad beträgt 80 %', 'Der Wirkungsgrad beträgt 40 %', 'Die Hubleistung beträgt 500 W', 'Die Hubleistung beträgt 40 W'], a: 0, e: 'Hubleistung = 20 · 10 · 2 J pro s = 400 W. η = 400 / 500 = 80 %.' },
    { q: 'Ein Taucher ist 30 m tief im Meer. Welcher Gesamtdruck herrscht dort ungefähr?', o: ['4 bar', '3 bar', '30 bar', '1,3 bar'], a: 0, e: 'Alle 10 m kommen etwa 1 bar dazu: 3 bar Wasser plus 1 bar Luftdruck = 4 bar.' },
    { q: 'Welche Einheit hat die Leistung <b>nicht</b>?', o: ['N·m', 'W', 'J/s', 'V·A'], a: 0, e: 'N·m ist Joule (Energie) oder das Drehmoment. Leistung: W = J/s = V·A.' }
  ],
  'p-hebel': [
    { q: 'Ein Flaschenzug hat eine feste Rolle an der Decke und eine lose Rolle an der Last. Zusätzlich wird das Seil über eine dritte feste Rolle am Boden umgelenkt. Welche Kraft braucht man für 40 kg?', o: ['200 N', '133 N', '100 N', '400 N'], a: 0, e: 'Die Last hängt nur an zwei Seilstücken (eine lose Rolle). Die Umlenkrolle am Boden ändert nur die Richtung: 400 N / 2 = 200 N.', alt: 1 },
    { q: 'Bei einem Flaschenzug mit einer losen Rolle wird das Zugseil um 60 cm gezogen. Um wie viel hebt sich die Last?', o: ['30 cm', '60 cm', '120 cm', '15 cm'], a: 0, e: 'Halbe Kraft heißt doppelter Seilweg. Umgekehrt hebt sich die Last nur um die Hälfte: 30 cm.', alt: 1 },
    { q: 'Was bestimmt beim Flaschenzug, um welchen Faktor die Kraft sinkt?', o: ['Wie viele Seilstücke die Last tragen', 'Die Gesamtzahl aller Rollen', 'Die Zahl der festen Rollen', 'Der Durchmesser der Rollen'], a: 0, e: 'Man kann es nicht pauschal an der Rollenzahl ablesen. Entscheidend ist, wie viel mehr Seil man ziehen muss als die Last steigt.', alt: 1 },
    { q: 'Ein Nussknacker ist ein …', o: ['einarmiger Hebel', 'zweiarmiger Hebel', 'Flaschenzug', 'schiefe Ebene'], a: 0, e: 'Die Drehachse liegt am Ende, Hand und Nuss liegen auf derselben Seite: einarmig. Eine Wippe ist zweiarmig.' },
    { q: 'An einem Schraubenschlüssel von 20 cm Länge zieht man mit 50 N senkrecht. Wie groß ist das Drehmoment?', o: ['10 N·m', '1000 N·m', '2,5 N·m', '100 N·m'], a: 0, e: 'M = F·r = 50 N · 0,2 m = 10 N·m. Erst cm in m umrechnen.' }
  ],
  'p-dichte': [
    { q: 'Ein Holzwürfel mit 2 l Volumen wiegt 1,4 kg und schwimmt in Wasser. Welcher Anteil liegt unter Wasser?', o: ['70 %', '30 %', '140 %', '50 %'], a: 0, e: 'ρ = 1,4 kg / 2 l = 0,7 kg/l. Eintauchanteil = 0,7 / 1 = 70 %.' },
    { q: 'Wovon hängt die Auftriebskraft eines vollständig untergetauchten Körpers ab?', o: ['Vom Volumen des Körpers und der Dichte der Flüssigkeit', 'Von der Masse des Körpers', 'Von der Tiefe', 'Von der Form des Körpers'], a: 0, e: 'Auftrieb = Gewicht der verdrängten Flüssigkeit = ρ<sub>Fl</sub> · V · g. Masse und Tiefe spielen keine Rolle.' },
    { q: 'Warum steigt ein Heliumballon?', o: ['Er wiegt weniger als die Luft, die er verdrängt', 'Helium wird von der Erde abgestoßen', 'Helium hat eine negative Masse', 'Der Luftdruck im Ballon ist niedriger als außen'], a: 0, e: 'Auch Luft erzeugt Auftrieb. Ist der Ballon samt Füllung leichter als die verdrängte Luft, steigt er.' },
    { q: 'Ein Gegenstand sinkt in Öl (0,9 g/cm³), schwimmt aber in Wasser. Was gilt für seine Dichte ρ?', o: ['0,9 g/cm³ < ρ < 1 g/cm³', 'ρ < 0,9 g/cm³', 'ρ > 1 g/cm³', 'ρ = 1 g/cm³'], a: 0, e: 'Sinken in Öl heißt dichter als Öl. Schwimmen in Wasser heißt weniger dicht als Wasser.' },
    { q: 'Welche Angabe entspricht 4,5 g/cm³?', o: ['4500 kg/m³', '45 kg/m³', '450 kg/m³', '0,45 kg/l'], a: 0, e: '1 g/cm³ = 1000 kg/m³ = 1 kg/l. Also 4500 kg/m³ = 4,5 kg/l.' }
  ],
  'p-kreis': [
    { q: 'Welchem Winkel entspricht π/3 rad?', o: ['60°', '30°', '120°', '90°'], a: 0, e: 'π rad = 180°, also π/3 = 60°.' },
    { q: 'Wie ändert sich die Zentripetalkraft, wenn sich die Geschwindigkeit verdreifacht und der Radius verdoppelt?', o: ['Sie wird 4,5-mal so groß', 'Sie wird 1,5-mal so groß', 'Sie wird 6-mal so groß', 'Sie wird 18-mal so groß'], a: 0, e: 'F ~ v²/r: 3² / 2 = 9/2 = 4,5.' },
    { q: 'In welche Richtung zeigt die Zentripetalkraft?', o: ['Zum Kreismittelpunkt', 'Tangential zur Bahn', 'Nach außen', 'Senkrecht zur Kreisebene'], a: 0, e: 'Zentripetal = zum Zentrum hin. Die Zentrifugalkraft ist die gleich große Gegenkraft nach außen.' },
    { q: 'Ein Karussell hat einen <b>Durchmesser</b> von 10 m. Ein 50-kg-Kind fährt am Rand mit 5 m/s. Welche Zentripetalkraft wirkt?', o: ['250 N', '125 N', '25 N', '500 N'], a: 0, e: 'r = 5 m, nicht 10 m. F = 50 · 25 / 5 = 250 N. Mit dem Durchmesser käme 125 N heraus.' },
    { q: 'Was bleibt bei einer gleichförmigen Kreisbewegung konstant?', o: ['Der Betrag der Geschwindigkeit', 'Die Richtung der Geschwindigkeit', 'Die Richtung der Beschleunigung', 'Nichts davon'], a: 0, e: 'Der Betrag bleibt gleich, die Richtung ändert sich ständig. Deshalb gibt es eine Beschleunigung zum Mittelpunkt.' }
  ],
  'p-vektor': [
    { q: 'Auf einen Körper wirken 6 N nach Osten und 8 N nach Norden. Wie groß ist die resultierende Kraft?', o: ['10 N', '14 N', '2 N', '48 N'], a: 0, e: 'Rechter Winkel → Pythagoras: √(36 + 64) = 10 N.' },
    { q: 'Ein Boot wird mit 12 N nach vorn gezogen, gleichzeitig mit je 4 N schräg nach links-hinten und rechts-hinten, symmetrisch. Was trifft sicher zu?', o: ['Die Querkräfte heben sich auf, die Gesamtkraft zeigt nach vorn', 'Das Boot bewegt sich nach links', 'Die Gesamtkraft ist 20 N', 'Die Gesamtkraft ist 0 N'], a: 0, e: 'Symmetrische Kräfte heben sich quer auf. Nach hinten ziehen sie etwas, darum bleibt nach vorn weniger als 12 N, aber mehr als 4 N.' },
    { q: 'Ein Ball wird aus 45 m Höhe waagerecht mit 10 m/s geworfen. Wie weit fliegt er (g = 10 m/s²)?', o: ['30 m', '45 m', '90 m', '15 m'], a: 0, e: 'Fallzeit aus h = 5t²: t = 3 s. Weite = 10 m/s · 3 s = 30 m.' },
    { q: 'Was beeinflusst die Flugzeit beim waagerechten Wurf?', o: ['Nur die Abwurfhöhe', 'Nur die Abwurfgeschwindigkeit', 'Höhe und Geschwindigkeit', 'Die Masse des Körpers'], a: 0, e: 'Waagerecht und senkrecht sind unabhängig. Die Fallzeit kommt allein aus der Höhe.' },
    { q: 'Ein Ball wird mit 30 m/s senkrecht nach oben geworfen. Wie hoch steigt er?', o: ['45 m', '90 m', '30 m', '3 m'], a: 0, e: 'h = v²/(2g) = 900 / 20 = 45 m.' }
  ]
};
