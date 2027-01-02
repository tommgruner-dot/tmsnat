// Quantitative & formale Probleme + Arithmetisches Problemlösen (eigene Formulierungen, nach den Kurs-Einführungen)
window.MCHAPTERS = [
  { id: 'm-tmsnat', sym: '★', nr: 1, name: 'Originalstil TMSnat', short: 'Quanti wie auf der offiziellen Plattform, eigene Zahlen', color: 'var(--c1)' },
  { id: 'm-strategie', sym: 'St', nr: 2, name: 'So gehst du vor', short: 'Ablauf, Zeit, Überschlagen', color: 'var(--c5)' },
  { id: 'm-formel', sym: 'Fo', nr: 3, name: 'Formeln verstehen & verändern', short: 'Quanti: Faktoren, Umstellen, Einsetzen', color: 'var(--c2)' },
  { id: 'm-quantitext', sym: 'Qt', nr: 4, name: 'Quanti-Textaufgaben', short: 'Medizin-Kontext, Zehnerpotenzen, Einheiten', color: 'var(--c4)' },
  { id: 'm-prozent', sym: '%', nr: 5, name: 'Prozent & Anteile', short: 'AP: Grundwert, rückwärts, Anteil vom Rest', color: 'var(--c1)' },
  { id: 'm-prop', sym: 'Pr', nr: 6, name: 'Proportionalität & Dreisatz', short: 'AP: direkt, umgekehrt, Arbeitsaufgaben', color: 'var(--c3)' },
  { id: 'm-komb', sym: 'Wk', nr: 7, name: 'Wahrscheinlichkeit & Kombinatorik', short: 'AP: UND/ODER, Gegenereignis, Anordnungen', color: 'var(--c2)' },
  { id: 'm-mix', sym: 'Mx', nr: 8, name: 'Testmodus: alles gemischt', short: 'Quanti und AP durcheinander', color: 'var(--c5)' }
];

Object.assign(window.THEORY, {
  'm-strategie': [
    ['Die zwei Untertests im Überblick', `<table class="tbl"><tr><th></th><th>Quantitative & formale Probleme</th><th>Arithmetisches Problemlösen</th></tr>
      <tr><td>Aufgaben / Zeit</td><td>20 Aufgaben, 50 min (2:30 pro Aufgabe)</td><td>16 Aufgaben, 25 min (gut 1:30 pro Aufgabe)</td></tr>
      <tr><td>Typisch</td><td>Naturwissenschaftlicher oder medizinischer Text mit einer Formel oder einem Zusammenhang, den du anwenden oder verändern musst</td><td>Kurze Alltags-Textaufgaben: Prozent, Anteile, Dreisatz, Proportionalität, Wahrscheinlichkeit</td></tr>
      <tr><td>Hilfsmittel</td><td colspan="2">Kein Taschenrechner. Zahlen sind meist so gewählt, dass man im Kopf oder mit kurzer Nebenrechnung auskommt.</td></tr></table>
      <p class="muted">Stand: Aufbau nach tms-info.org für den TMSnat 2027 (geprüft Dezember 2026).</p>`],
    ['Ablauf für jede Aufgabe (4 Schritte)', `<ol><li><b>Frage zuerst lesen.</b> Was ist gesucht, in welcher Einheit? Erst dann den Text, sonst liest du alles doppelt.</li>
      <li><b>Gegeben / Gesucht notieren.</b> Nur die Zahlen, die du wirklich brauchst. Viele Texte enthalten Ablenkzahlen.</li>
      <li><b>Rechenweg in Worten, dann Zahlen.</b> „Erst Menge pro Stunde, dann mal 5.“ Einheiten immer mitschreiben, dann siehst du Fehler sofort.</li>
      <li><b>Überschlagen und mit den Antworten vergleichen.</b> Oft reicht die Größenordnung (Zehnerpotenz), um vier Antworten auszuschließen.</li></ol>`],
    ['Zeit managen', `<ul><li>Nach ca. 2 Minuten ohne Plan: Kreuz setzen (raten), markieren, weiter. Jede Aufgabe zählt gleich viel.</li>
      <li>Leichte Aufgaben zuerst sichern. Lange Texte sind nicht automatisch schwer: oft steht die Formel fertig drin.</li>
      <li>Antworten liegen oft um den Faktor 10 oder um eine typische Falle auseinander (Prozent rückwärts, Volumen vergessen, Reihenfolge). Wenn deine Zahl genau neben einer Falle liegt, prüf den Schritt noch einmal.</li></ul>`],
    ['Kopfrechen-Tricks', `<ul><li><b>Zehnerpotenzen getrennt rechnen:</b> 3 · 10⁴ · 2 · 10⁻⁶ = 6 · 10⁻².</li>
      <li><b>Brüche statt Dezimalzahlen:</b> 25 % = 1/4, 12,5 % = 1/8, 0,75 = 3/4, 1,25 = 5/4.</li>
      <li><b>Kürzen vor dem Rechnen:</b> 48 · 15 / 36 = 4 · 15 / 3 = 20.</li>
      <li><b>Runden erlaubt,</b> wenn die Antworten weit auseinander liegen: 1440 min ≈ 1500.</li></ul>`]
  ],
  'm-formel': [
    ['Eine Formel ist ein Rezept', `<p>Eine Formel sagt dir, wie eine Größe von anderen abhängt. Im Quanti-Teil steht sie meistens im Text oder lässt sich aus einem Satz bauen („die Rate ist proportional zur Konzentration und umgekehrt proportional zur Dicke“ → R = k · c / d).</p>
      <p>Lies eine Formel immer so: <b>Steht die Größe oben (im Zähler), wächst das Ergebnis mit ihr. Steht sie unten (im Nenner), schrumpft es.</b></p>`],
    ['Die Faktor-Methode (wichtigster Trick)', `<p>Frage: „Wie ändert sich X, wenn Y verdoppelt wird?“ Du musst nichts ausrechnen. Ersetze nur Y durch den Faktor und schau, was mit X passiert.</p>
      <table class="tbl"><tr><th>Y steht als …</th><th>Y × 2 → X ×</th><th>Y × 4 → X ×</th></tr>
      <tr><td>Y (oben)</td><td>2</td><td>4</td></tr><tr><td>Y² (oben)</td><td>4</td><td>16</td></tr><tr><td>Y³ (oben)</td><td>8</td><td>64</td></tr>
      <tr><td>√Y (oben)</td><td>≈ 1,41</td><td>2</td></tr><tr><td>1/Y (unten)</td><td>1/2</td><td>1/4</td></tr><tr><td>1/Y² (unten)</td><td>1/4</td><td>1/16</td></tr><tr><td>1/√Y (unten)</td><td>≈ 0,71</td><td>1/2</td></tr></table>
      <p><b>Beispiel:</b> r = f / √s, s wird vervierfacht.<br>1. s steht unter der Wurzel im Nenner. 2. √4 = 2. 3. Im Nenner → r wird durch 2 geteilt. <b>r halbiert sich.</b></p>
      <p><b>Mehrere Größen ändern sich:</b> Faktoren einzeln einsetzen und multiplizieren. X = Y²/Z, Y × 3 und Z × 4 → 3² / 4 = 9/4 = 2,25.</p>`],
    ['Formeln umstellen in 3 Schritten', `<ol><li>Die gesuchte Größe einkreisen.</li><li>Alles, was mit ihr <b>multipliziert</b> ist, auf die andere Seite <b>teilen</b>, alles, was sie <b>teilt</b>, rüber<b>multiplizieren</b>.</li><li>Wurzel ↔ Quadrat, ln ↔ e, lg ↔ 10ˣ als letzter Schritt.</li></ol>
      <p><b>Beispiel:</b> c = n / V, gesucht V.<br>1. V steht im Nenner → mit V multiplizieren: c · V = n. 2. Durch c teilen: <b>V = n / c</b>.</p>
      <p><b>Kontrolle mit Einheiten:</b> n in mol, c in mol/l → n / c = mol / (mol/l) = l. Passt.</p>`],
    ['Prozentänderungen in Formeln', `<p>„Um 20 % größer“ heißt Faktor 1,2. Danach wie oben: Bei A = π r² wird A um 1,2² = 1,44 größer, also <b>+44 %</b>, nicht +40 %.</p>
      <p>„Um 20 % kleiner“ heißt Faktor 0,8. Steht die Größe im Nenner: 1/0,8 = 1,25 → <b>+25 %</b>.</p>`],
    ['Typische Fallen', `<ul><li>Wurzel übersehen: √ macht aus Faktor 4 nur Faktor 2.</li><li>Nenner übersehen: „vervierfacht“ im Nenner heißt Viertel.</li><li>Konstanten (π, k, ½) ändern nichts am Faktor, sie fallen weg.</li><li>Größen, die in der Formel gar nicht vorkommen, ändern das Ergebnis nicht, auch wenn der Text sie erwähnt.</li></ul>`]
  ],
  'm-quantitext': [
    ['So knackst du lange Quanti-Texte', `<ol><li>Frage zuerst. Dann im Text nur nach den Größen suchen, die in der Frage oder in der Formel stehen.</li>
      <li>Formel aufschreiben, die der Text beschreibt (oft in Worten versteckt: „pro“ = geteilt, „je“ = mal).</li>
      <li>Einheiten angleichen, bevor du einsetzt (ml ↔ l, mg ↔ g, min ↔ h).</li>
      <li>Mit Zehnerpotenzen rechnen und am Ende überschlagen.</li></ol>`],
    ['Einheiten sicher umrechnen', `<table class="tbl"><tr><th>Präfix</th><th>Faktor</th><th>Beispiel</th></tr><tr><td>k (kilo)</td><td>10³</td><td>1 kg = 1000 g</td></tr><tr><td>m (milli)</td><td>10⁻³</td><td>1 ml = 10⁻³ l</td></tr><tr><td>µ (mikro)</td><td>10⁻⁶</td><td>1 µg = 10⁻⁶ g</td></tr><tr><td>n (nano)</td><td>10⁻⁹</td><td>1 nm = 10⁻⁹ m</td></tr></table>
      <p>1 l = 1 dm³ = 1000 cm³ = 1000 ml · 1 m³ = 1000 l · 1 h = 3600 s · 1 dl = 100 ml.</p>
      <p><b>Trick „mal 1“:</b> 72 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 20 m/s. Die Einheiten kürzen sich wie Zahlen.</p>`],
    ['Rechenweg: Protein-Beispiel', `<p><b>Aufgabe:</b> Ein Protein hat 200 Aminosäuren, 5 % davon sind Leucin (Rest ca. 120 g/mol). Wie viel Leucin steckt in 1 mol Protein?</p>
      <ol><li>Leucin pro Molekül: 5 % von 200 = 10.</li><li>In 1 mol Protein also 10 mol Leucinreste.</li><li>10 mol · 120 g/mol = 1200 g = <b>1,2 kg</b>.</li></ol>
      <p>Falle: Die Masse eines einzelnen Moleküls ausrechnen wollen. Gefragt ist pro Mol, dann rechnet man direkt mit mol.</p>`],
    ['Rechenweg: Dosierung', `<p><b>Aufgabe:</b> 15 mg pro kg Körpergewicht, Patient 70 kg, Lösung mit 50 mg/ml. Wie viel ml?</p>
      <ol><li>Dosis: 15 · 70 = 1050 mg.</li><li>Volumen: 1050 mg / 50 mg/ml = 21 ml.</li></ol>
      <p>Einheitenkontrolle: mg / (mg/ml) = ml.</p>`]
  ],
  'm-prozent': [
    ['Die drei Prozent-Grundaufgaben', `<p>Prozentwert W = Grundwert G · p / 100.</p>
      <table class="tbl"><tr><th>Gesucht</th><th>Rechnung</th><th>Beispiel</th></tr><tr><td>Prozentwert</td><td>G · p/100</td><td>15 % von 240 = 36</td></tr><tr><td>Prozentsatz</td><td>W / G · 100</td><td>36 von 240 = 15 %</td></tr><tr><td>Grundwert</td><td>W / (p/100)</td><td>36 sind 15 % → 240</td></tr></table>`],
    ['Rückwärts rechnen (häufigste Falle)', `<p><b>Aufgabe:</b> Nach 20 % Rabatt kostet etwas 192 €. Was war der alte Preis?</p>
      <ol><li>Nach dem Rabatt bleiben 80 % → 192 € = 0,8 · G.</li><li>G = 192 / 0,8 = <b>240 €</b>.</li></ol>
      <p>Falsch wäre 192 + 20 % = 230,40 €. Der Rabatt bezieht sich auf den <b>alten</b> Preis, nicht auf den neuen.</p>`],
    ['Mehrere Änderungen nacheinander', `<p>Faktoren multiplizieren, nie Prozente addieren: +10 % und dann −10 % → 1,1 · 0,9 = 0,99 → insgesamt <b>−1 %</b>.</p>
      <p><b>Prozent vs. Prozentpunkte:</b> Von 20 % auf 25 % sind es +5 Prozentpunkte, aber +25 % (5/20).</p>`],
    ['Anteile vom Rest und Anteile vom Anteil', `<p><b>Vom Rest:</b> 48 Früchte, 1/6 Äpfel, 1/2 vom Rest Birnen.<br>1. Äpfel 8. 2. Rest 40. 3. Birnen 20. 4. Übrig 20.</p>
      <p><b>Vom Anteil:</b> 2/3 eines Stabs, davon 1/4 → 2/3 · 1/4 = 1/6 des Stabs. Anteil vom Anteil = <b>multiplizieren</b>.</p>
      <p>Tipp: Bei Ketten („B hat anderthalbmal so viele wie A, C halb so viele wie B“) jede Stufe einzeln aufschreiben und auf den richtigen Bezug achten.</p>`],
    ['Mischungen und gewichteter Mittelwert', `<p>200 ml 10 %ig + 300 ml 30 %ig → (200 · 10 + 300 · 30) / 500 = 11000 / 500 = <b>22 %</b>. Nicht einfach (10 + 30)/2.</p>`]
  ],
  'm-prop': [
    ['Direkt proportional', `<p>Doppelt so viel von A → doppelt so viel von B. Quotient bleibt gleich (B/A = konstant).</p>
      <p><b>Dreisatz:</b> 3 kg kosten 4,50 €. 1. Auf 1 rechnen: 1 kg = 1,50 €. 2. Auf das Gesuchte: 7 kg = 10,50 €.</p>`],
    ['Umgekehrt (anti-)proportional', `<p>Doppelt so viel von A → halb so viel von B. Produkt bleibt gleich (A · B = konstant).</p>
      <p><b>Beispiel:</b> 4 Pumpen brauchen 6 h. 1. „Pumpenstunden“: 4 · 6 = 24. 2. Mit 3 Pumpen: 24 / 3 = <b>8 h</b>.</p>
      <p>Prüffrage: Wird es mit mehr Leuten/Maschinen schneller? Dann umgekehrt proportional.</p>`],
    ['Arbeitsaufgaben mit unterschiedlichem Tempo', `<p><b>Aufgabe:</b> 3 Handwerker brauchen 8 Tage. 2 Helfer kommen dazu, jeder halb so schnell.</p>
      <ol><li>Gesamtarbeit: 3 · 8 = 24 Handwerkertage.</li><li>Neue Leistung pro Tag: 3 + 2 · ½ = 4 Handwerker-Einheiten.</li><li>24 / 4 = <b>6 Tage</b>.</li></ol>
      <p>Bei „A schafft es allein in 3 h, B in 6 h“: Leistungen addieren: 1/3 + 1/6 = 1/2 pro Stunde → zusammen 2 h.</p>`],
    ['Falle: Geschwindigkeit und Zeit', `<p>„20 % schneller“ heißt nicht „20 % weniger Zeit“. Zeit ist umgekehrt proportional zur Geschwindigkeit: neue Zeit = alte Zeit / 1,2.</p>
      <p>80 s → 80 / 1,25 = 64 s bei 25 % schneller (nicht 60 s).</p>`],
    ['Linear oder exponentiell?', `<p>„Bildet pro Stunde 200 Zellen“ → linear (Dreisatz). „Verdoppelt sich jede Stunde“ → exponentiell (2ⁿ). Genau auf die Formulierung achten.</p>`]
  ],
  'm-komb': [
    ['Grundformel', `<p>Wahrscheinlichkeit = günstige Fälle / mögliche Fälle (wenn alle gleich wahrscheinlich sind). Würfel: P(6) = 1/6, P(gerade) = 3/6 = 1/2.</p>`],
    ['UND multiplizieren, ODER addieren', `<ul><li><b>UND</b> (beides nacheinander, unabhängig): P(A) · P(B). Zweimal die 6: 1/6 · 1/6 = 1/36.</li>
      <li><b>ODER</b> (sich ausschließende Ereignisse): P(A) + P(B). Eine 1 oder eine 2: 1/6 + 1/6 = 1/3.</li></ul>`],
    ['Gegenereignis bei „mindestens“', `<p>„Mindestens einmal“ oder „mindestens zwei gleich“ fast immer über 1 − P(Gegenteil).</p>
      <p><b>Geburtstagsproblem mit 3 Personen:</b> P(alle verschieden) = 365/365 · 364/365 · 363/365. P(mindestens zwei gleich) = 1 − dieses Produkt.</p>
      <p>Mindestens eine 6 bei 3 Würfen: 1 − (5/6)³.</p>`],
    ['Anordnungen und Auswahlen', `<table class="tbl"><tr><th>Situation</th><th>Rechnung</th><th>Beispiel</th></tr>
      <tr><td>n Dinge in eine Reihe</td><td>n!</td><td>4 Proben: 4 · 3 · 2 · 1 = 24</td></tr>
      <tr><td>k aus n, Reihenfolge zählt</td><td>n · (n−1) · … (k Faktoren)</td><td>Vorsitz + Stellvertretung aus 5: 5 · 4 = 20</td></tr>
      <tr><td>k aus n, Reihenfolge egal</td><td>wie oben, geteilt durch k!</td><td>2 Sprecher aus 5: 20 / 2 = 10</td></tr>
      <tr><td>Jeder mit jedem einmal</td><td>n · (n−1) / 2</td><td>8 Gäste stoßen an: 28-mal</td></tr></table>
      <p>Prüffrage: Ist (A, B) etwas anderes als (B, A)? Ja → Reihenfolge zählt.</p>`]
  ],
  'm-mix': [],
  'm-tmsnat': []
});

window.MCARDS = ({
  'm-formel': [['Größe im Zähler verdoppelt', 'Ergebnis × 2'], ['Größe im Nenner verdoppelt', 'Ergebnis × ½'], ['Größe quadriert, × 3', 'Ergebnis × 9'], ['Größe unter √, × 4', 'Ergebnis × 2'], ['Größe unter √ im Nenner, × 9', 'Ergebnis × 1/3'], ['Radius +20 %, Kreisfläche?', '× 1,44 → +44 %'], ['Größe im Nenner −20 %', 'Ergebnis × 1,25 → +25 %'], ['c = n / V nach V umstellen', 'V = n / c']],
  'm-prozent': [['Nach p % Rabatt kostet es W. Alter Preis?', 'W / (1 − p/100)'], ['+10 % dann −10 %', '× 0,99 → −1 %'], ['Von 20 % auf 25 %', '+5 Prozentpunkte = +25 %'], ['Anteil vom Anteil', 'Brüche multiplizieren'], ['Mischung zweier Lösungen', 'gewichteter Mittelwert nach Volumen']],
  'm-prop': [['Mehr Arbeiter, gleiche Arbeit', 'umgekehrt proportional: Produkt konstant'], ['20 % schneller, neue Zeit?', 'alte Zeit / 1,2'], ['A allein 3 h, B allein 6 h, zusammen?', '1/3 + 1/6 = 1/2 pro h → 2 h'], ['Helfer halb so schnell', 'zählt als ½ Arbeitskraft']],
  'm-komb': [['UND (unabhängig)', 'multiplizieren'], ['ODER (schließen sich aus)', 'addieren'], ['„mindestens einmal“', '1 − P(keinmal)'], ['n Dinge in Reihe', 'n!'], ['k aus n ohne Reihenfolge', 'n·(n−1)·… / k!'], ['Jeder stößt mit jedem an (n)', 'n·(n−1)/2']]
});
