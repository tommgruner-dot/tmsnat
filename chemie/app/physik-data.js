// Physik-Inhalte (eigene Formulierungen) nach den ersten Textbook-Kapiteln Mechanik
window.PCHAPTERS = [
  { id: 'p-groessen', sym: 'Ge', nr: 1, name: 'Größen & Einheiten', short: 'SI, Umrechnen, Bogenmaß', color: 'var(--c2)' },
  { id: 'p-bewegung', sym: 'Bw', nr: 2, name: 'Bewegung & Impuls', short: 'v, a, freier Fall, Stöße', color: 'var(--c1)' },
  { id: 'p-kraft', sym: 'Kr', nr: 3, name: 'Kraft, Energie, Leistung', short: 'F = m·a, Arbeit, Druck, Wirkungsgrad', color: 'var(--c4)' },
  { id: 'p-hebel', sym: 'He', nr: 4, name: 'Hebel & Flaschenzug', short: 'Drehmoment, Rollen, Seilstrecke', color: 'var(--c3)' },
  { id: 'p-dichte', sym: 'Di', nr: 5, name: 'Dichte & Auftrieb', short: 'ρ = m/V, Schwimmen, Eintauchtiefe', color: 'var(--c2)' },
  { id: 'p-kreis', sym: 'Kb', nr: 6, name: 'Kreisbewegung', short: 'ω, Zentripetalkraft, Faktoren', color: 'var(--c1)' },
  { id: 'p-vektor', sym: 'Vw', nr: 7, name: 'Vektoren & Würfe', short: 'Kräfte addieren, waagerechter Wurf', color: 'var(--c4)' },
  { id: 'p-wellen', sym: 'Sw', nr: 8, name: 'Schwingungen & Wellen', short: 'T, f, c = λ·f, Feder', color: 'var(--c3)' },
  { id: 'p-em', sym: 'Em', nr: 9, name: 'Licht & Strahlung', short: 'Spektrum, E = h·f, Polarisation', color: 'var(--c2)' },
  { id: 'p-akustik', sym: 'Ak', nr: 10, name: 'Akustik & Pegel', short: 'Schall, Doppler, Dezibel', color: 'var(--c1)' },
  { id: 'p-waerme', sym: 'Wä', nr: 11, name: 'Wärme & Gasgesetze', short: 'Q = c·m·ΔT, p·V, Kelvin', color: 'var(--c4)' },
  { id: 'p-strom', sym: 'El', nr: 12, name: 'Strom & Schaltkreise', short: 'U = R·I, Reihe, parallel, Kirchhoff', color: 'var(--c3)' },
  { id: 'p-eleistung', sym: 'Pe', nr: 13, name: 'El. Leistung & Wechselstrom', short: 'P = U·I, kWh, Trafo', color: 'var(--c2)' },
  { id: 'p-optik', sym: 'Op', nr: 14, name: 'Optik & Auge', short: 'Brechung, Linsen, Dioptrien', color: 'var(--c1)' },
  { id: 'p-mix', sym: 'Mx', nr: 15, name: 'Gemischtes Training', short: 'Alle Physik-Themen durcheinander', color: 'var(--c5)' }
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

// ---------- Teil 2: Wellen, Akustik, Wärme, Elektrizität, Optik ----------
Object.assign(window.THEORY, {
  'p-wellen': [
    ['Schwingung', `<p>Eine <b>Schwingung</b> ist eine sich regelmäßig wiederholende Bewegung um eine <b>Ruhelage</b> (Schaukel, Federpendel). Lässt sich die Auslenkung über die Zeit als Sinuskurve zeichnen, heißt sie <b>harmonisch</b>.</p>
     <p>Eine komplette Schwingung entspricht wie ein voller Kreis <b>2π</b>, eine halbe Schwingung π. Reibung (Dämpfung) wird im TMSnat immer ignoriert.</p>`],
    ['Periodendauer, Frequenz, Amplitude', `<ul><li><b>Periodendauer T</b> (s): Dauer einer kompletten Wiederholung, z. B. vom höchsten Punkt bis wieder zum höchsten Punkt. Aus der Ruhelage nach unten und zurück zur Ruhelage ist nur eine halbe Periode.</li>
     <li><b>Frequenz f</b> (Hz = 1/s): Wiederholungen pro Sekunde.</li>
     <li><span class="f">f = 1/T</span> und <span class="f">T = 1/f</span>. T = 0,2 s → f = 5 Hz. 4 kHz → T = 0,25 ms.</li>
     <li><b>Amplitude</b>: größte Auslenkung aus der Ruhelage. Von ganz oben bis ganz unten sind es zwei Amplituden (Spitze-Tal-Wert).</li></ul>`],
    ['Welle', `<p>Eine <b>Welle</b> ist eine Schwingung, die sich im Raum ausbreitet. Transportiert wird nur <b>Energie</b>, keine Materie.</p>
     <p><b>Wellenlänge λ</b>: Abstand zweier Punkte mit gleicher Auslenkung und Bewegungsrichtung (z. B. Berg zu Berg).</p>
     <p><span class="f">c = λ · f</span> (oder c = λ/T). 5 m Wellenlänge bei 10 Hz → 50 m/s.</p>
     <ul><li><b>Transversalwelle</b> (Querwelle): schwingt senkrecht zur Ausbreitung, z. B. Wasserwellen, La-Ola, Licht.</li>
     <li><b>Longitudinalwelle</b> (Längswelle): schwingt in Ausbreitungsrichtung, z. B. <b>Schall</b> (Verdichtung und Verdünnung der Luft).</li></ul>`],
    ['Interferenz und stehende Welle', `<p><b>Interferenz</b> = Überlagerung von Wellen, die Auslenkungen addieren sich.</p>
     <ul><li>Gleiche Wellen genau phasengleich → <b>konstruktiv</b>, die Gesamtwelle ist doppelt so stark.</li>
     <li>Um eine <b>halbe Wellenlänge (π)</b> verschoben → <b>destruktiv</b>, sie löschen sich aus.</li>
     <li>Laufen zwei gleiche Wellen aufeinander zu, entsteht eine <b>stehende Welle</b> mit festen Knoten im Abstand λ/2 (Blockflöte, Gitarre, Orgel).</li></ul>`],
    ['Feder', `<p>Zugkraft und Auslenkung sind proportional (<b>Hookesches Gesetz</b>): <span class="f">F = D · s</span>. D = Federhärte in N/m.</p>
     <p>6 N/m und 20 cm: F = 6 · 0,2 = 1,2 N. Doppelte Kraft → doppelte Auslenkung.</p>
     <p>Hängt eine Masse dran: m·g = D·s. 8 kg an 200 N/m: 80 N / 200 N/m = 0,4 m.</p>
     <p>Die Formeln für die Periodendauer von Faden- und Federpendel kommen kaum vor.</p>`]
  ],
  'p-em': [
    ['Was ist eine elektromagnetische Welle?', `<p>Gekoppelte elektrische und magnetische Felder. E-Feld, B-Feld und Ausbreitungsrichtung stehen jeweils senkrecht (90°) zueinander, also eine <b>Transversalwelle</b>. Sie braucht kein Medium.</p>
     <p>Geschwindigkeit im Vakuum und in Luft: <b>c ≈ 3 · 10⁸ m/s</b>. In anderen Medien langsamer.</p>`],
    ['Das Spektrum (Reihenfolge lernen!)', `<p>Von hoher Frequenz (kurze Wellenlänge) zu niedriger:</p>
     <p class="f">Gamma → Röntgen → UV → sichtbares Licht → Infrarot → Mikrowellen → Radiowellen</p>
     <p>Sichtbares Licht: <b>ca. 400–700 nm</b>. Von hoher zu niedriger Frequenz: <b>violett, blau, grün, gelb, orange, rot</b>. Rot ≈ 700 nm, violett ≈ 400 nm.</p>
     <p>Frequenz aus Wellenlänge: f = c/λ. 600 nm → 3·10⁸ / 6·10⁻⁷ = 5·10¹⁴ Hz.</p>`],
    ['Strahlungsenergie', `<p>Energie eines Photons: <span class="f">E = h · f</span> (h = Planck-Konstante, Wert muss man nicht kennen).</p>
     <ul><li>Doppelte Frequenz → doppelte Energie.</li><li>Weil f = c/λ: <b>vierfache Wellenlänge → ein Viertel der Energie</b>.</li>
     <li>Gefährlich (ionisierend) sind Gamma-, Röntgen- und UV-Strahlung. Ab sichtbarem Licht ist die Energie zu klein.</li></ul>`],
    ['Polarisation', `<p>Unpolarisiertes Licht enthält Photonen aller Schwingungsrichtungen. Ein <b>Polarisationsfilter</b> lässt nur eine Schwingungsebene durch, das Licht ist danach polarisiert. Zwei gekreuzte Filter (90°) lassen kein Licht mehr durch.</p>`]
  ],
  'p-akustik': [
    ['Schall', `<p>Schall = Verdichtung und Verdünnung von Teilchen, also eine <b>Longitudinalwelle</b>. Im Vakuum gibt es keinen Schall.</p>
     <ul><li><b>Lautstärke</b> = Amplitude. <b>Tonhöhe</b> = Frequenz.</li>
     <li>Menschliches Gehör: <b>20 Hz bis 20 kHz</b>. Darunter Infraschall, darüber Ultraschall (medizinisch im MHz-Bereich).</li>
     <li>Schallgeschwindigkeit in Luft ≈ 340 m/s, in Wasser ≈ 1500 m/s (etwa 4-mal schneller), in Festkörpern noch schneller.</li>
     <li>Wechselt Schall das Medium, bleibt die <b>Frequenz gleich</b>, es ändern sich Geschwindigkeit und Wellenlänge.</li></ul>`],
    ['Doppler-Effekt', `<p>Bewegt sich die Schallquelle auf dich zu, kommen die Wellen dichter an: <b>höherer Ton</b>. Fährt sie weg: tieferer Ton. In der Medizin misst Doppler-Ultraschall so, ob Blut zum Schallkopf hin- oder wegfließt.</p>`],
    ['Pegel und Dezibel', `<p>Ein Pegel ist ein <b>logarithmiertes Verhältnis</b> zu einem festen Bezugswert: <span class="f">L = 10 · lg(I / I₀)</span> dB. Für Schallleistung und Schallintensität.</p>
     <p>Beim <b>Schalldruck</b>: <span class="f">L = 20 · lg(p / p₀)</span> dB.</p>
     <table class="tbl"><tr><th>Faktor</th><th>Intensität / Leistung</th><th>Schalldruck</th></tr>
     <tr><td>×2</td><td>+3 dB</td><td>+6 dB</td></tr><tr><td>×10</td><td>+10 dB</td><td>+20 dB</td></tr><tr><td>×100</td><td>+20 dB</td><td>+40 dB</td></tr><tr><td>×1000</td><td>+30 dB</td><td>+60 dB</td></tr></table>
     <p>Abschwächen geht genauso rückwärts: −10 dB = Intensität auf 1/10, −3 dB = halbe Intensität.</p>
     <p>Kopfrechentrick: Verdoppeln erhöht lg um ≈ 0,3. lg 200 ≈ 2,3, lg 25 ≈ 1,4.</p>`],
    ['Falle: mehrere gleich laute Quellen', `<p>Bei <b>mehreren gleich lauten Schallquellen</b> verhalten sich <b>alle</b> Pegel wie die Intensität, auch der Schalldruckpegel: 10-mal so viele Quellen → +10 dB, 100-mal → +20 dB.</p>
     <p>1 Lautsprecher 100 dB, wie viele für 120 dB? → <b>100</b> Lautsprecher (nicht 10).</p>`]
  ],
  'p-waerme': [
    ['Wärme und Temperatur', `<p>Wärme ist eine Energieform (Joule). Die Temperatur misst die <b>mittlere Bewegungsenergie der Teilchen</b>. Ihr ständiges Zittern heißt <b>Brownsche Molekularbewegung</b>.</p>
     <p>Kelvin beginnt am absoluten Nullpunkt (≈ −273 °C). Die Schritte sind gleich groß wie bei Celsius, ΔT in K = ΔT in °C.</p>
     <p>Wärmetransport: <b>Leitung</b> (durch Stoff), <b>Konvektion</b> (Strömung von Flüssigkeit oder Gas), <b>Strahlung</b> (geht auch durchs Vakuum, z. B. Sonne).</p>`],
    ['Wärmekapazität', `<p><span class="f">ΔQ = c · m · ΔT</span>. Spezifische Wärmekapazität c in J/(kg·K).</p>
     <p><b>Wasser: c ≈ 4,2 kJ/(kg·K)</b>, sehr groß. Deshalb erwärmt sich ein See langsam, Metall schnell.</p>
     <p>5 l Wasser von 20 auf 24 °C: 4,2 · 5 · 4 = 84 kJ.</p>
     <p>Ist die Wärmekapazität für den <b>ganzen Körper</b> angegeben (J/K), gilt ΔQ = C · ΔT ohne Masse.</p>
     <p>1 cal erwärmt 1 g Wasser um 1 K: <b>1 cal ≈ 4,2 J</b>, 1 kcal ≈ 4,2 kJ.</p>`],
    ['Rechnen mit Leistung', `<p>Oft wird mit Leistung kombiniert: Energie = Leistung · Zeit, dazu eventuell ein Wirkungsgrad.</p>
     <p>Sportler 80 kg, c = 3 kJ/(kg·K), 200 W für 30 s, die Hälfte wird Wärme: Q = 200 · 30 · 0,5 = 3000 J. ΔT = 3000 / (3000 · 80) = 0,0125 K.</p>`],
    ['Hauptsätze der Wärmelehre', `<ol start="0"><li>Sind zwei Systeme mit einem dritten im Gleichgewicht, sind sie es auch untereinander.</li>
     <li>Die Energie eines isolierten Systems bleibt konstant (kein Perpetuum mobile).</li>
     <li>Wärme fließt von selbst nur vom wärmeren zum kälteren Körper.</li>
     <li>Der absolute Nullpunkt ist unerreichbar.</li></ol><p>Davon gehört haben reicht.</p>`],
    ['Gasgesetze (immer in Kelvin!)', `<ul><li><b>Boyle-Mariotte</b> (T konstant, isotherm): <span class="f">p₁·V₁ = p₂·V₂</span>, antiproportional. Doppelter Druck → halbes Volumen.</li>
     <li><b>isobar</b> (p konstant): <span class="f">V₁/T₁ = V₂/T₂</span>.</li><li><b>isochor</b> (V konstant): <span class="f">p₁/T₁ = p₂/T₂</span>.</li>
     <li>Allgemein: <span class="f">p·V = n·R·T</span>. 1 mol Gas bei 0 °C und 1 bar ≈ 22,4 l.</li></ul>
     <p><b>Falle 1:</b> °C einsetzen. Ein Ballon von 7 °C ins 21 °C warme Zimmer wird nicht 3-mal so groß, sondern nur 5 % größer (280 K → 294 K).</p>
     <p><b>Falle 2:</b> Bei p·V gilt kein Prozent-Spiegel. Sinkt das Volumen um 50 %, steigt der Druck um 100 %.</p>
     <p>Taucher: In 30 m Tiefe sind 4 bar. Ein Ballon mit 0,5 l wird an der Oberfläche (1 bar) zu 2 l.</p>`]
  ],
  'p-strom': [
    ['Ladung und Strom', `<p>Ladung Q in Coulomb (C = A·s). Elementarladung e = 1,6 · 10⁻¹⁹ C. Ein Körper mit Elektronenüberschuss ist negativ, mit Elektronenmangel positiv geladen. Gleiche Ladungen stoßen sich ab, ungleiche ziehen sich an.</p>
     <p>Strom = bewegte Ladung: <span class="f">I = Q / t</span> in Ampere.</p>
     <p>Spannung U (Volt = J/C) ist der „Antrieb“ für die Ladungen.</p>
     <p>Technische Stromrichtung: Plus → Minus. Physikalisch fließen Elektronen von Minus nach Plus.</p>`],
    ['Ohmsches Gesetz', `<p><span class="f">U = R · I</span>. Widerstand R in Ohm (Ω). Ein ohmscher Widerstand bleibt gleich, egal welche Spannung anliegt. Der Kehrwert 1/R ist der Leitwert in Siemens.</p>`],
    ['Reihe und parallel', `<ul><li><b>Reihe:</b> <span class="f">R = R₁ + R₂ + …</span>. Überall gleicher Strom, die Spannung teilt sich auf.</li>
     <li><b>Parallel:</b> <span class="f">1/R = 1/R₁ + 1/R₂ + …</span>. Überall gleiche Spannung, der Strom teilt sich auf. Jeder weitere Zweig senkt den Gesamtwiderstand.</li>
     <li>Zwei gleiche parallel: R/2. 12 Ω ∥ 6 Ω = 4 Ω (Produkt durch Summe: 72/18).</li>
     <li>Gemischt: erst die Parallelgruppe zusammenfassen, dann die Reihe addieren.</li></ul>
     <p>Haushalt = Parallelschaltung. Mehr Geräte → kleinerer Gesamtwiderstand → größerer Strom → Sicherung fliegt. Kurzschluss: Widerstand wird umgangen, sehr großer Strom.</p>`],
    ['Kirchhoffsche Regeln', `<p><b>Knotenregel:</b> Was in einen Knoten hineinfließt, fließt auch heraus. I<sub>ges</sub> = I₁ + I₂.</p>
     <p><b>Maschenregel:</b> In jeder geschlossenen Masche ist die Summe der Teilspannungen gleich der Quellspannung.</p>
     <p>Im Parallelzweig teilt sich der Strom <b>umgekehrt</b> zum Widerstand auf: Der kleinere Widerstand bekommt mehr Strom.</p>`],
    ['Messgeräte', `<ul><li><b>Amperemeter</b> (Strom): in <b>Reihe</b>, möglichst <b>kleiner</b> Innenwiderstand.</li>
     <li><b>Voltmeter</b> (Spannung): <b>parallel</b>, möglichst <b>großer</b> Innenwiderstand.</li></ul>`],
    ['Helligkeit von Glühbirnen', `<p>Helligkeit hängt von der Leistung ab, bei gleichen Lampen vom Strom.</p>
     <ul><li>Eine Lampe allein: hell.</li><li>Zwei gleiche in Reihe: doppelter Widerstand, halber Strom → beide <b>dunkler</b>.</li>
     <li>Zwei gleiche parallel an derselben Batterie: jede bekommt die volle Spannung → beide <b>gleich hell wie eine allein</b>, die Batterie liefert aber doppelten Strom.</li></ul>`]
  ],
  'p-eleistung': [
    ['Elektrische Leistung', `<p><span class="f">P = U · I</span> in Watt (V·A = J/C · C/s = J/s).</p>
     <p>Mit U = R·I folgt <span class="f">P = I²·R = U²/R</span>. Doppelte Spannung am selben Widerstand → <b>vierfache</b> Leistung, dreifache → neunfache.</p>`],
    ['Elektrische Arbeit', `<p><span class="f">W = P · t = U · I · t</span>. Auch: Spannung · Ladung = Energie (1 V · 1 C = 1 J).</p>
     <ul><li><b>1 Wh = 3600 J</b>, 1 kWh = 3,6 · 10⁶ J.</li><li>5000 W über 2 h = 10 kWh, ohne Umrechnung in Sekunden.</li>
     <li><b>1 eV</b> = Energie eines Elektrons bei 1 V = 1,6 · 10⁻¹⁹ J.</li></ul>
     <p>Elektrische und mechanische Energie lassen sich ineinander umwandeln, mit Verlusten (Wirkungsgrad).</p>`],
    ['Gleich- und Wechselstrom', `<p>Gleichstrom (DC, Batterie): Spannung konstant. Wechselstrom (AC, Steckdose): Spannung wechselt periodisch ihr Vorzeichen, in Europa mit 50 Hz.</p>
     <p><b>Effektivwert = Spitzenwert / √2</b> (√2 ≈ 1,4). Die 230 V der Steckdose sind der Effektivwert, der Spitzenwert liegt bei etwa 325 V.</p>`],
    ['Transformator', `<p>Ändert die Spannung von <b>Wechselstrom</b>. Beim idealen Trafo bleibt die Leistung gleich: <span class="f">U₁·I₁ = U₂·I₂</span>. Spannung hoch → Strom runter.</p>
     <p>Das kam am Rand in einer Altfrage vor.</p>`]
  ],
  'p-optik': [
    ['Brechung', `<p>Licht wird an der Grenze zweier Medien gebrochen. Das <b>Lot</b> steht senkrecht auf der Grenzfläche.</p>
     <ul><li>Ins <b>optisch dichtere</b> Medium (Luft → Wasser → Glas): <b>zum Lot hin</b>.</li><li>Ins optisch dünnere: vom Lot weg.</li>
     <li>Trifft der Strahl <b>senkrecht</b> auf, wird er gar nicht gebrochen.</li>
     <li>Brechungsindex n = c<sub>Vakuum</sub>/c<sub>Medium</sub>: Luft ≈ 1, Wasser ≈ 1,33, Glas ≈ 1,5. Snellius: n₁·sin α = n₂·sin β (selten verlangt).</li></ul>`],
    ['Reflexion und Totalreflexion', `<p>Einfallswinkel = Reflexionswinkel.</p>
     <p><b>Totalreflexion:</b> Vom dichteren ins dünnere Medium wird ab einem Grenzwinkel alles reflektiert. Anwendung: Glasfaser, Endoskopie.</p>`],
    ['Durch eine Glasplatte', `<p>Bei einer <b>planparallelen</b> Platte wird ein schräger Strahl beim Eintritt zum Lot und beim Austritt genauso stark vom Lot weg gebrochen. Er kommt <b>parallel verschoben</b> heraus (Altfrage). Ein senkrechter Strahl geht gerade durch (Altfrage).</p>`],
    ['Linsen', `<ul><li><b>Sammellinse</b> (konvex, in der Mitte dicker) bündelt Licht im Brennpunkt. <b>Zerstreuungslinse</b> (konkav) streut.</li>
     <li>Linsengleichung: <span class="f">1/f = 1/g + 1/b</span> (g Gegenstandsweite, b Bildweite).</li>
     <li><b>Brechkraft D = 1/f</b> in Dioptrien (dpt = 1/m). f = 0,5 m → 2 dpt. Zerstreuungslinsen haben negative Brechkraft.</li>
     <li>Linsen hintereinander: Brechkräfte addieren sich.</li>
     <li>Stärker gekrümmt (kleinerer Radius) → kürzere Brennweite, größere Brechkraft.</li></ul>`],
    ['Auge und Brille (Randthema)', `<p>Das Auge bildet reell, umgekehrt und verkleinert auf der Netzhaut ab. Gesamtbrechkraft ≈ 60 dpt, den größten Teil liefert die <b>Hornhaut</b> (≈ 43 dpt). Nur die <b>Linse</b> kann ihre Brechkraft ändern (Akkommodation: für die Nähe kugeliger).</p>
     <ul><li><b>Kurzsichtig</b>: Fernpunkt zu nah → Zerstreuungslinse, negative dpt. Fernpunkt 0,4 m → 1/0,4 = 2,5 → Brille −2,5 dpt.</li>
     <li><b>Weitsichtig / Alterssichtig</b>: Nahpunkt zu weit weg → Sammellinse. Von 50 cm auf 25 cm: 1/0,25 − 1/0,5 = +2 dpt.</li></ul>`],
    ['Weiteres', `<ul><li>Beim Übergang in ein anderes Medium bleibt die <b>Frequenz</b> gleich, Geschwindigkeit und Wellenlänge ändern sich.</li>
     <li><b>Dispersion:</b> Violett wird am stärksten gebrochen, rot am wenigsten (Prisma, Regenbogen).</li>
     <li>Beugung am Spalt: Huygens, jeder Punkt der Wellenfront ist Ausgang einer neuen Welle.</li>
     <li>Zwei Lichtquellen: Kernschatten (kein Licht) und zwei Halbschatten (Licht nur einer Quelle).</li></ul>`]
  ]
});

Object.assign(window.PQUIZ, {
  'p-wellen': [
    { q: 'Welche Aussage zu Wellen trifft <b>nicht</b> zu?', o: ['Eine Welle transportiert Materie von der Quelle weg', 'Schall ist eine Longitudinalwelle', 'Wasserwellen sind Transversalwellen', 'c = λ · f gilt für alle Wellen'], a: 0, e: 'Wellen transportieren nur Energie. Die Luft aus deinem Mund kommt nicht beim Zuhörer an, nur die Schwingung.' },
    { q: 'Zwei gleiche Wellen überlagern sich und löschen sich vollständig aus. Um wie viel sind sie gegeneinander verschoben?', o: ['Eine halbe Wellenlänge (π)', 'Eine ganze Wellenlänge (2π)', 'Eine viertel Wellenlänge', 'Gar nicht'], a: 0, e: 'Bei λ/2 trifft immer Berg auf Tal: vollständig destruktive Interferenz. Bei einer ganzen Wellenlänge wären sie wieder phasengleich.' },
    { q: 'Ein Pendel braucht von der Ruhelage bis zum tiefsten Punkt und zurück zur Ruhelage 0,5 s. Wie groß ist die Periodendauer?', o: ['1 s', '0,5 s', '0,25 s', '2 s'], a: 0, e: 'Ruhelage → unten → Ruhelage ist nur eine halbe Periode. Die ganze dauert 1 s.' },
    { q: 'Wie groß ist der Abstand zweier benachbarter Knoten einer stehenden Welle?', o: ['λ/2', 'λ', 'λ/4', '2λ'], a: 0, e: 'Knoten liegen jeweils eine halbe Wellenlänge auseinander.' },
    { q: 'Eine Feder wird mit 4 N um 10 cm gedehnt. Wie weit dehnt sie sich bei 10 N?', o: ['25 cm', '40 cm', '14 cm', '100 cm'], a: 0, e: 'Proportional: D = 4 N / 0,1 m = 40 N/m. s = 10/40 = 0,25 m.' }
  ],
  'p-em': [
    { q: 'Welche Reihenfolge ist nach <b>steigender Wellenlänge</b> geordnet?', o: ['Röntgen, UV, sichtbares Licht, Infrarot, Mikrowellen', 'UV, Röntgen, sichtbares Licht, Mikrowellen, Infrarot', 'Mikrowellen, Infrarot, sichtbares Licht, UV, Röntgen', 'Gamma, UV, Röntgen, Infrarot, Radiowellen'], a: 0, e: 'Gamma → Röntgen → UV → Licht → IR → Mikrowellen → Radio: Wellenlänge steigt, Frequenz sinkt.' },
    { q: 'Welche Farbe hat sichtbares Licht mit der höchsten Frequenz?', o: ['Violett', 'Rot', 'Grün', 'Gelb'], a: 0, e: 'Violett (≈ 400 nm) hat die kürzeste Wellenlänge und damit die höchste Frequenz und Energie. Rot ≈ 700 nm.' },
    { q: 'Die Wellenlänge einer elektromagnetischen Welle vervierfacht sich. Wie ändert sich die Energie eines Photons?', o: ['Sie sinkt auf ein Viertel', 'Sie vervierfacht sich', 'Sie sinkt auf ein Sechzehntel', 'Sie bleibt gleich'], a: 0, e: 'E = h·f und f = c/λ. Vierfache Wellenlänge → ein Viertel der Frequenz → ein Viertel der Energie.' },
    { q: 'Welche Strahlung ist für den Menschen <b>nicht</b> ionisierend?', o: ['Infrarot', 'UV', 'Röntgen', 'Gamma'], a: 0, e: 'Erst ab UV reicht die Energie, um Moleküle zu zerstören. Infrarot spüren wir nur als Wärme.' },
    { q: 'Licht fällt durch zwei Polarisationsfilter, die um 90° gegeneinander gedreht sind. Was passiert?', o: ['Es kommt kein Licht mehr durch', 'Das Licht wird doppelt so hell', 'Das Licht ändert seine Farbe', 'Es kommt unverändert durch'], a: 0, e: 'Der erste Filter lässt nur eine Schwingungsebene durch, genau diese blockt der zweite.' },
    { q: 'Wie schnell breitet sich Licht im Vakuum ungefähr aus?', o: ['3 · 10⁸ m/s', '3 · 10⁵ m/s', '340 m/s', '3 · 10¹⁰ m/s'], a: 0, e: 'c ≈ 300 000 km/s = 3·10⁸ m/s. 340 m/s ist Schall in Luft.' }
  ],
  'p-akustik': [
    { q: 'Ein Ton mit 500 Hz geht von Luft in Wasser über. Was ändert sich <b>nicht</b>?', o: ['Die Frequenz', 'Die Geschwindigkeit', 'Die Wellenlänge', 'Alles ändert sich'], a: 0, e: 'Die Frequenz bleibt beim Medienwechsel gleich. Weil Schall in Wasser schneller ist, wird die Wellenlänge größer.' },
    { q: 'Ein Krankenwagen mit Sirene fährt auf dich zu und dann an dir vorbei. Was hörst du?', o: ['Erst einen höheren, dann einen tieferen Ton', 'Erst einen tieferen, dann einen höheren Ton', 'Immer denselben Ton, nur lauter und leiser', 'Einen höheren Ton, der danach gleich bleibt'], a: 0, e: 'Doppler-Effekt: Annäherung staucht die Wellen (höher), Entfernung dehnt sie (tiefer).' },
    { q: 'Warum gibt es im Weltall keinen Schall?', o: ['Schall braucht Teilchen, die schwingen', 'Es ist dort zu kalt', 'Die Frequenz wird zu hoch', 'Schall ist eine elektromagnetische Welle'], a: 0, e: 'Schall ist eine Druckwelle in Materie. Im Vakuum fehlen die Teilchen.' },
    { q: 'Welcher Bereich ist für Menschen hörbar?', o: ['ca. 20 Hz bis 20 kHz', 'ca. 2 Hz bis 2 kHz', 'ca. 200 Hz bis 200 kHz', 'ca. 20 kHz bis 2 MHz'], a: 0, e: '20 Hz bis 20 kHz. Darunter Infraschall, darüber Ultraschall.' },
    { q: 'Was bestimmt die Lautstärke eines Tons?', o: ['Die Amplitude', 'Die Frequenz', 'Die Wellenlänge', 'Die Schallgeschwindigkeit'], a: 0, e: 'Lautstärke = Amplitude, Tonhöhe = Frequenz.' }
  ],
  'p-waerme': [
    { q: 'Was beschreibt die Brownsche Molekularbewegung?', o: ['Die ungeordnete Zitterbewegung von Teilchen aufgrund ihrer Wärme', 'Die Bewegung von Elektronen im Stromkreis', 'Das Absinken schwerer Teilchen', 'Den Wärmetransport durch Strahlung'], a: 0, e: 'Teilchen zittern und stoßen zusammen, umso stärker, je höher die Temperatur. Kam schon im Vorgängertest vor.', alt: 1 },
    { q: 'Welcher Wärmetransport funktioniert auch im Vakuum?', o: ['Strahlung', 'Wärmeleitung', 'Konvektion', 'Keiner'], a: 0, e: 'Die Sonnenwärme erreicht uns durch das leere All als Strahlung. Leitung und Konvektion brauchen Materie.' },
    { q: 'Ein Gas wird bei konstantem Volumen von 27 °C auf 327 °C erhitzt. Wie ändert sich der Druck?', o: ['Er verdoppelt sich', 'Er steigt auf das 12-fache', 'Er steigt um 27 %', 'Er bleibt gleich'], a: 0, e: '300 K → 600 K, also doppelt. In °C gerechnet käme der falsche Faktor 12 heraus.' },
    { q: 'Das Volumen eines Gases sinkt bei konstanter Temperatur um 50 %. Wie ändert sich der Druck?', o: ['Er steigt um 100 %', 'Er steigt um 50 %', 'Er sinkt um 50 %', 'Er bleibt gleich'], a: 0, e: 'p·V = konstant. Halbes Volumen → doppelter Druck, also +100 %. Bei antiproportionalen Größen gilt kein Prozent-Spiegel.' },
    { q: 'Welcher Hauptsatz verbietet ein Perpetuum mobile, das Energie aus dem Nichts erzeugt?', o: ['Der erste', 'Der zweite', 'Der dritte', 'Der nullte'], a: 0, e: 'Der 1. Hauptsatz ist die Energieerhaltung.' },
    { q: 'Warum ist ein See im Frühsommer noch kalt, obwohl die Luft schon warm ist?', o: ['Wasser hat eine sehr große Wärmekapazität', 'Wasser leitet Wärme besonders gut', 'Wasser hat eine kleine Dichte', 'Wasser reflektiert die Sonne vollständig'], a: 0, e: 'Wasser braucht 4,2 kJ pro kg und Kelvin, viel mehr als Metall oder Stein. Es erwärmt sich langsam und speichert lange.' }
  ],
  'p-strom': [
    { q: 'Wie wird ein Amperemeter in den Stromkreis eingebaut?', o: ['In Reihe, mit möglichst kleinem Innenwiderstand', 'Parallel, mit möglichst großem Innenwiderstand', 'In Reihe, mit möglichst großem Innenwiderstand', 'Parallel, mit möglichst kleinem Innenwiderstand'], a: 0, e: 'Der Strom muss durch das Messgerät fließen, also in Reihe. Es soll den Strom dabei nicht bremsen. Voltmeter: parallel, großer Innenwiderstand.' },
    { q: 'Zwei gleiche Glühbirnen werden an einer Batterie <b>parallel</b> geschaltet. Wie hell leuchten sie im Vergleich zu einer einzelnen Birne an derselben Batterie?', o: ['Gleich hell', 'Halb so hell', 'Doppelt so hell', 'Gar nicht'], a: 0, e: 'Jede Birne bekommt die volle Spannung und damit denselben Strom wie allein. In Reihe wären beide dunkler.', alt: 1 },
    { q: 'In einem Haushalt werden immer mehr Geräte eingeschaltet. Was passiert?', o: ['Der Gesamtwiderstand sinkt, der Strom steigt', 'Der Gesamtwiderstand steigt, der Strom sinkt', 'Die Spannung an der Steckdose sinkt auf die Hälfte', 'Nichts ändert sich'], a: 0, e: 'Steckdosen sind parallel geschaltet. Jeder neue Zweig senkt R, bei gleicher Spannung steigt I, bis die Sicherung auslöst.' },
    { q: 'In welche Richtung bewegen sich die Elektronen im Stromkreis einer Batterie?', o: ['Vom Minuspol zum Pluspol', 'Vom Pluspol zum Minuspol', 'Sie pendeln hin und her', 'Sie bewegen sich gar nicht'], a: 0, e: 'Physikalisch von Minus nach Plus. Die technische Stromrichtung (Plus → Minus) wurde festgelegt, bevor man die Elektronen kannte.' },
    { q: 'Was gilt in einer Parallelschaltung immer?', o: ['An jedem Zweig liegt dieselbe Spannung an', 'Durch jeden Zweig fließt derselbe Strom', 'Der Gesamtwiderstand ist größer als jeder Einzelwiderstand', 'Die Spannungen addieren sich'], a: 0, e: 'Parallel: gleiche Spannung, Ströme teilen sich. Reihe: gleicher Strom, Spannungen teilen sich.' },
    { q: 'Ein ohmscher Widerstand hat bei 24 V und 3 A einen Wert von 8 Ω. Wie groß ist er bei 48 V?', o: ['8 Ω', '16 Ω', '4 Ω', '32 Ω'], a: 0, e: 'Ein ohmscher Widerstand ist konstant. Bei doppelter Spannung verdoppelt sich nur der Strom.' }
  ],
  'p-eleistung': [
    { q: 'Ein Wasserkocher hat 2000 W und läuft 6 Minuten. Wie viel Energie verbraucht er?', o: ['0,2 kWh', '12 kWh', '2 kWh', '0,02 kWh'], a: 0, e: '6 min = 0,1 h. 2 kW · 0,1 h = 0,2 kWh (= 720 kJ).' },
    { q: 'An einem Widerstand wird die Spannung verdreifacht. Wie ändert sich die Leistung?', o: ['Sie verneunfacht sich', 'Sie verdreifacht sich', 'Sie bleibt gleich', 'Sie sinkt auf ein Drittel'], a: 0, e: 'P = U²/R. 3² = 9.' },
    { q: 'Was bedeutet die Angabe 230 V bei der Steckdose?', o: ['Den Effektivwert, der Spitzenwert liegt bei etwa 325 V', 'Den Spitzenwert der Wechselspannung', 'Die mittlere Spannung, die genau 0 V ist', 'Die Gleichspannung'], a: 0, e: 'Effektivwert = Spitzenwert/√2. 230 · 1,41 ≈ 325 V.' },
    { q: 'Ein idealer Transformator setzt die Spannung von 230 V auf 23 V herab. Was gilt für den Strom?', o: ['Er wird 10-mal so groß', 'Er wird 10-mal kleiner', 'Er bleibt gleich', 'Er wird 100-mal so groß'], a: 0, e: 'Leistung bleibt gleich: U₁·I₁ = U₂·I₂. Spannung ÷10 → Strom ×10.', alt: 1 },
    { q: 'Welche Einheit ist <b>keine</b> Energieeinheit?', o: ['V·A', 'kWh', 'eV', 'W·s'], a: 0, e: 'V·A = W ist eine Leistung. kWh, eV und Ws (= J) sind Energien.' }
  ],
  'p-optik': [
    { q: 'Ein Lichtstrahl fällt schräg auf eine planparallele Glasplatte. Wie verlässt er sie?', o: ['Parallel zur ursprünglichen Richtung verschoben', 'Zum Lot hin abgeknickt', 'In genau derselben Linie wie vorher', 'Total reflektiert'], a: 0, e: 'Beim Eintritt zum Lot, beim Austritt genauso stark vom Lot weg: Der Strahl ist parallel versetzt.', alt: 1 },
    { q: 'Ein Lichtstrahl trifft senkrecht auf eine Wasseroberfläche. Was passiert?', o: ['Er geht ohne Richtungsänderung weiter', 'Er wird zum Lot hin gebrochen', 'Er wird vom Lot weg gebrochen', 'Er wird vollständig reflektiert'], a: 0, e: 'Der Strahl liegt schon auf dem Lot und wird nicht gebrochen.', alt: 1 },
    { q: 'Licht geht von Luft in Glas über. Wie wird es gebrochen?', o: ['Zum Lot hin', 'Vom Lot weg', 'Gar nicht', 'Es wird immer total reflektiert'], a: 0, e: 'Ins optisch dichtere Medium: zum Lot hin.' },
    { q: 'Wo kann Totalreflexion auftreten?', o: ['Beim Übergang von Glas in Luft', 'Beim Übergang von Luft in Glas', 'Beim Übergang von Luft in Wasser', 'Bei jedem Übergang'], a: 0, e: 'Nur vom optisch dichteren ins dünnere Medium, ab dem Grenzwinkel. Glasfaser und Endoskop nutzen das.' },
    { q: 'Welcher Teil des Auges hat den größten Anteil an der Brechkraft?', o: ['Die Hornhaut', 'Die Linse', 'Der Glaskörper', 'Die Netzhaut'], a: 0, e: 'Hornhaut ≈ 43 dpt von insgesamt ≈ 60 dpt. Die Linse kann sich aber als einzige verstellen.' },
    { q: 'Welche Farbe wird im Prisma am stärksten gebrochen?', o: ['Violett', 'Rot', 'Gelb', 'Alle gleich stark'], a: 0, e: 'Dispersion: kurze Wellenlänge, stärkere Brechung. Violett am stärksten, Rot am wenigsten.' },
    { q: 'Eine Person ist kurzsichtig. Welche Brille braucht sie?', o: ['Eine Zerstreuungslinse mit negativer Brechkraft', 'Eine Sammellinse mit positiver Brechkraft', 'Eine planparallele Glasscheibe', 'Ein Prisma'], a: 0, e: 'Der Fernpunkt liegt zu nah und muss nach hinten. Dafür braucht man negative Dioptrien.' }
  ]
});
