// Medizinisch-naturwissenschaftliches Grundverständnis (MedNat): eigene Texte und Aufgaben, keine Kursinhalte
window.NCHAPTERS = [
  { id: 'n-strategie', sym: 'St', nr: 1, name: 'So gehst du MedNat an', short: 'Alle Aufgabentypen, Ablauf, Zeit', color: 'var(--c5)' },
  { id: 'n-verdichten', sym: '→', nr: 2, name: 'Verdichten: Satz → Kürzel', short: 'Gegen das Vergessen bei langen Sätzen', color: 'var(--c4)' },
  { id: 'n-kette', sym: '±', nr: 3, name: 'Wirkketten & Verzweigungen', short: 'fördert, hemmt, zwei Wege', color: 'var(--c2)' },
  { id: 'n-regel', sym: '⟲', nr: 4, name: 'Regelkreise & Rückkopplung', short: 'Hormonachsen, Ausfall, Tumor, Tablette', color: 'var(--c1)' },
  { id: 'n-bedingung', sym: '⇒', nr: 5, name: 'Bedingungen', short: 'nur wenn, notwendig, hinreichend', color: 'var(--c3)' },
  { id: 'n-ort', sym: 'Lo', nr: 6, name: 'Bahnen & Lokalisation', short: 'Wo liegt die Schädigung?', color: 'var(--c4)' },
  { id: 'n-ablauf', sym: '1·2', nr: 7, name: 'Abläufe & Reihenfolgen', short: 'vorher, nachher, Blockade', color: 'var(--c2)' },
  { id: 'n-vergleich', sym: 'αβγ', nr: 8, name: 'Vergleiche & Einteilungen', short: 'Typen, Merkmale, Blocker', color: 'var(--c1)' },
  { id: 'n-erbgang', sym: 'Xy', nr: 9, name: 'Erbgänge', short: 'rezessiv, dominant, X-chromosomal', color: 'var(--c3)' },
  { id: 'n-fall', sym: 'Lab', nr: 10, name: 'Fallaufgaben mit Laborwerten', short: 'Normwert vs. Patient: welche Ursache?', color: 'var(--c2)' },
  { id: 'n-weg', sym: 'E1', nr: 11, name: 'Stoffwechselwege & Defekte', short: 'Enzym fehlt: was staut sich, was fehlt?', color: 'var(--c4)' },
  { id: 'n-mix', sym: 'Mx', nr: 12, name: 'Testmodus: alles gemischt', short: 'Alle Typen durcheinander, mit Timer', color: 'var(--c5)' }
];

Object.assign(window.THEORY, {
  'n-strategie': [
    ['Der Untertest in Zahlen', `<p><b>20 Aufgaben in 50 Minuten</b>, also 2:30 pro Aufgabe. Jede Aufgabe ist ein kurzer Text aus Medizin oder Naturwissenschaft und eine Frage mit 5 Antworten (A bis E). Vorwissen brauchst du kaum: Alles, was du brauchst, steht im Text. Die Kunst ist, <b>nur das zu folgern, was wirklich dasteht</b>.</p>
      <p class="muted">Stand: Aufbau nach tms-info.org für den TMSnat 2027 (geprüft Dezember 2026).</p>`],
    ['Die Aufgabentypen und wie du sie angehst', `<table class="tbl"><tr><th>Typ</th><th>Woran du ihn erkennst</th><th>So gehst du vor</th></tr>
      <tr><td><b>Wirkkette</b></td><td>fördert, hemmt, aktiviert, vermindert</td><td>Pfeile mit + und − skizzieren, Vorzeichen multiplizieren. Zwei Wege mit verschiedenem Vorzeichen: nicht ableitbar.</td></tr>
      <tr><td><b>Regelkreis</b></td><td>Rückkopplung, Hormon A regt Drüse an, Hormon B hemmt zurück</td><td>Kreis zeichnen. Wo sitzt die Störung? Alles <i>danach</i> folgt der Störung, alles <i>davor</i> reagiert über die Rückkopplung gegenläufig.</td></tr>
      <tr><td><b>Bedingung</b></td><td>nur wenn, ausschließlich, Voraussetzung, genügt</td><td>Notwendig (ohne A kein B) ist nicht hinreichend (A allein reicht). Umkehrschluss prüfen.</td></tr>
      <tr><td><b>Bahn / Lokalisation</b></td><td>Nerv, Umschaltung, kreuzt zur Gegenseite, Reflex</td><td>Weg als Linie mit Stationen zeichnen, Kreuzung markieren. Ausfall betrifft alles ab der Schädigung.</td></tr>
      <tr><td><b>Ablauf</b></td><td>bevor, nachdem, erst wenn, anschließend</td><td>Schritte durchnummerieren. Blockade eines Schritts: alles davor läuft noch.</td></tr>
      <tr><td><b>Vergleich / Einteilung</b></td><td>Typ 1, 2, 3 mit Eigenschaften</td><td>Mini-Tabelle: Typen als Zeilen, Merkmale als Spalten. Nur die Merkmale eintragen, nach denen gefragt ist.</td></tr>
      <tr><td><b>Erbgang</b></td><td>rezessiv, dominant, X-chromosomal, Überträger</td><td>Genotypen der Eltern aufschreiben, Kreuzungsquadrat. Auf die Bezugsgröße achten (alle Kinder oder nur Söhne?).</td></tr></table>`],
    ['Ablauf für jede Aufgabe', `<ol><li><b>Frage und Aussagen zuerst</b> (10 s). Dann weißt du, worauf du beim Lesen achten musst.</li>
      <li><b>Satz für Satz lesen und sofort verdichten.</b> Nach jedem Satz ein Kürzel an den Rand: A → B, A ⊣ B, A + B ⇒ C. Nicht ganze Sätze abschreiben.</li>
      <li><b>Nicht weiterlesen, bevor der Satz als Kürzel dasteht.</b> So vergisst du nichts, auch wenn drei schwere Sätze hintereinander kommen. Dein Gedächtnis ist dann die Skizze, nicht der Kopf.</li>
      <li><b>Jede Aussage einzeln an der Skizze prüfen.</b> Nur ableiten, was dasteht. Vorwissen, das im Text nicht vorkommt, zählt nicht.</li>
      <li><b>Nach 2:30 tippen und weiter.</b> Markieren, am Ende zurückkommen.</li></ol>`],
    ['Deine Kürzel', `<table class="tbl"><tr><th>Im Text</th><th>Kürzel</th></tr>
      <tr><td>A fördert, aktiviert, steigert B</td><td>A → B</td></tr><tr><td>A hemmt, vermindert, blockiert B</td><td>A ⊣ B</td></tr>
      <tr><td>B wird von A gehemmt (Passiv!)</td><td>A ⊣ B</td></tr><tr><td>Je mehr A, desto weniger B</td><td>A↑ ⇒ B↓</td></tr>
      <tr><td>Ohne A kein B (A ist notwendig)</td><td>kein A ⇒ kein B</td></tr><tr><td>Nur wenn A und B, dann C</td><td>A + B ⇒ C</td></tr>
      <tr><td>A oder B genügt für C</td><td>A ∨ B ⇒ C</td></tr><tr><td>B hemmt zurück, was es gebildet hat</td><td>A → B ⊣ A (Rückkopplung)</td></tr>
      <tr><td>A hebt die Hemmung von B auf C auf</td><td>A ⊣ (B ⊣ C) ⇒ C↑</td></tr></table>`],
    ['Die häufigsten Fallen', `<ul><li><b>Passiv</b>: „B wird von A gehemmt“ heißt A ⊣ B, nicht umgekehrt.</li>
      <li><b>Doppelte Verneinung</b>: „Ein Mangel an A vermindert die Hemmung von B“ heißt: A↓ ⇒ B↑.</li>
      <li><b>Notwendig ≠ hinreichend</b>: Wenn A Voraussetzung ist, folgt aus „A liegt vor“ noch nichts.</li>
      <li><b>Zwei Wege</b>: Wirkt ein Stoff über zwei Wege gegensätzlich, ist das Ergebnis nicht ableitbar.</li>
      <li><b>Vorwissen</b>: Was du aus Biologie weißt, aber nicht im Text steht, darfst du nicht verwenden.</li>
      <li><b>Absolute Wörter</b>: immer, nie, alle, ausschließlich sind nur ableitbar, wenn der Text genauso streng formuliert.</li></ul>`],
    ['So trainierst du langfristig', `<ul><li><b>Bis Februar:</b> täglich 5 min Verdichten, dann 2 Texte ohne Zeit. Nach jeder Aufgabe: Welches Kürzel hätte mir gereicht?</li>
      <li><b>März bis April:</b> 3 Texte mit 2:30 pro Aufgabe, Fehler im Fehlerprotokoll nach Typ sortieren.</li>
      <li><b>Ab Mai:</b> einmal pro Woche 20 Aufgaben in 50 min im Testmodus.</li></ul>`]
  ],
  'n-verdichten': [
    ['Warum Verdichten hilft', `<p>Dein Arbeitsgedächtnis hält nur etwa 4 Dinge gleichzeitig. Ein langer Satz mit drei Stoffen und zwei Wirkungen füllt es komplett, der nächste Satz schiebt ihn raus. Wenn du jeden Satz sofort in ein Kürzel übersetzt, liegt die Information auf dem Papier, und dein Kopf ist frei für den nächsten Satz.</p>
      <p>Die Übung steigert sich langsam: erst ein Satz mit Text vor Augen, dann ein Satz aus dem Gedächtnis, dann zwei, dann drei Sätze und eine Folgerung. Nach 8 von 10 richtigen geht es eine Stufe höher.</p>`]
  ],
  'n-kette': [['So gehst du vor', `<ol><li>Jede Beziehung als Pfeil: → für fördern, ⊣ für hemmen.</li><li>Vorzeichen entlang des Wegs multiplizieren: zweimal hemmen = fördern.</li><li>Führen <b>zwei Wege</b> zum selben Stoff und haben sie verschiedene Vorzeichen, ist die Gesamtwirkung <b>nicht ableitbar</b>.</li><li>Wird ein Glied blockiert, ändert sich nur, was <i>danach</i> kommt.</li></ol>
    <p><b>Beispiel:</b> X fördert A, A hemmt C. X fördert B, B fördert C. Steigt X, wird C über A gebremst und über B gefördert: nicht ableitbar.</p>`]],
  'n-regel': [['So gehst du vor', `<p>Typische Achse: Zentrum bildet Steuerhormon R → Drüse bildet Hormon E → E wirkt im Körper und hemmt das Zentrum (negative Rückkopplung).</p>
    <table class="tbl"><tr><th>Störung</th><th>R</th><th>E</th></tr><tr><td>Drüse zerstört</td><td>↑</td><td>↓</td></tr><tr><td>Zentrum ausgefallen</td><td>↓</td><td>↓</td></tr><tr><td>Drüse bildet E unkontrolliert</td><td>↓</td><td>↑</td></tr><tr><td>E als Tablette</td><td>↓</td><td>↑ (eigene Bildung ↓)</td></tr><tr><td>R wird woanders unkontrolliert gebildet</td><td>↑</td><td>↑</td></tr></table>
    <p><b>Merke:</b> Gleiche Richtung von R und E: Störung oben (oder vor dem Zentrum). Gegenläufig: Störung unten an der Drüse.</p>`]],
  'n-bedingung': [['So gehst du vor', `<ul><li><b>„Nur wenn A, dann B“</b>: A ist notwendig. Aus „kein A“ folgt „kein B“. Aus „A“ folgt <i>nichts</i> Sicheres.</li><li><b>„A genügt für B“</b>: A ist hinreichend. Aus „A“ folgt „B“. Aus „kein A“ folgt nichts.</li><li><b>„A und B nötig“</b>: Fehlt eines, kein C. Ist C da, waren beide da.</li><li><b>„A oder B genügt“</b>: Ist C nicht da, fehlen beide.</li></ul>`]],
  'n-ort': [['So gehst du vor', `<ol><li>Den Weg als Linie mit Stationen zeichnen: Rezeptor → Nerv → Umschaltung → Bahn → Zentrum.</li><li>Markieren, <b>wo die Bahn kreuzt</b>. Davor: gleiche Seite, danach: Gegenseite.</li><li>Abzweige (z. B. Reflex) einzeichnen. Ein Reflex fällt nur aus, wenn die Schädigung vor oder an der Abzweigung liegt.</li><li>Befund zurückverfolgen: Welche Station erklärt <i>alle</i> Ausfälle und lässt das Erhaltene intakt?</li></ol>`]],
  'n-ablauf': [['So gehst du vor', `<p>Texte nennen Schritte oft durcheinander („Bevor …, muss …“). Nummeriere die Schritte am Rand 1, 2, 3 … und schreib sie einmal in die richtige Reihenfolge. Wird ein Schritt blockiert, laufen alle Schritte davor weiter, alle danach fallen aus.</p>`]],
  'n-vergleich': [['So gehst du vor', `<p>Bei mehreren Typen (Rezeptoren, Fasern, Zellen) sofort eine Mini-Tabelle: Typen als Zeilen, Merkmale als Spalten. Dann jede Aussage in der Tabelle nachschlagen. Achte auf „nur“, „alle“ und auf Stoffe, die nur einen Teil der Typen erreichen.</p>`]],
  'n-fall': [['So gehst du vor', `<ol><li>In der Tabelle sofort Pfeile neben jeden Wert: ↑, ↓ oder normal.</li><li>Den Text als Kreis skizzieren, mit Rückkopplung.</li><li>Jede Ursache kurz durchspielen und ihr Pfeilmuster mit dem Patienten vergleichen.</li><li><b>Merke:</b> Hormon und gesteuerter Wert gegenläufig = Rückkopplung arbeitet, Ursache liegt woanders. Beide gleichsinnig = Ursache im Steuerorgan.</li></ol>`]],
  'n-weg': [['So gehst du vor', `<p>Weg als Pfeilkette mit Enzymnummern skizzieren. Fällt ein Enzym aus, <b>staut sich sein Ausgangsstoff</b>, alles danach fehlt. Gibt man einen Stoff <b>nach</b> dem Defekt, hilft das; einen Stoff davor zu geben, hilft nicht. Bei Verzweigungen: Der andere Ast läuft weiter.</p>`]],
  'n-erbgang': [['So gehst du vor', `<table class="tbl"><tr><th>Erbgang</th><th>Merkmal</th></tr><tr><td>autosomal-rezessiv</td><td>krank nur aa. Zwei gesunde Eltern mit krankem Kind sind beide Aa. Risiko 1/4. Ein <i>gesundes</i> Kind ist mit 2/3 Überträger.</td></tr>
    <tr><td>autosomal-dominant</td><td>Aa ist schon krank. Aa × aa: 1/2 krank.</td></tr><tr><td>X-chromosomal-rezessiv</td><td>Söhne erkranken, Töchter sind meist Überträgerinnen. Gesunde Tochter eines kranken Vaters ist sicher Überträgerin. Überträgerin × gesunder Mann: Hälfte der Söhne krank.</td></tr></table>
    <p><b>Falle:</b> „Wahrscheinlichkeit für einen kranken Sohn“ (bezogen auf alle Kinder) ist etwas anderes als „ein Sohn ist krank“ (bezogen auf Söhne).</p>`]]
});
