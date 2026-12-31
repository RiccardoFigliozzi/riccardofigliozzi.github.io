# Analizzare le vendite di videogiochi con Excel

In questa esercitazione ho usato un dataset di **vendite di videogiochi** per mostrare un percorso introduttivo in **Excel**: importare, controllare, aggregare e visualizzare i dati.

## Controllare i dati importati

Il dataset comprendeva titoli, piattaforme, anni e misure di vendita. Durante l’esplorazione abbiamo incontrato **valori mancanti** nell’anno e un problema di interpretazione dei tipi: il nome di una piattaforma numerica poteva essere trattato come numero, pur rappresentando una categoria. Impostare il tipo corretto evita aggregazioni fuorvianti.

Per gli anni mancanti abbiamo discusso più possibilità, dal recupero dell’informazione alla conservazione del valore mancante con una nota. Sostituirlo con una media può sembrare comodo, ma introduce un’informazione inventata: la scelta va motivata in base all’analisi.

## Tabelle pivot e grafici

Le **tabelle pivot** permettono di riassumere rapidamente le vendite per piattaforma, anno o titolo. Si possono cambiare campi e aggregazioni, ad esempio dalla somma alla media, verificando ogni volta che la misura abbia senso per la domanda.

Dai riepiloghi si possono creare grafici e disporli in una **dashboard**. La forma visiva aiuta a confrontare le categorie, ma il risultato resta legato ai controlli fatti prima: un grafico ordinato non corregge dati importati o interpretati male.

## Preparare il file prima delle formule

Il dataset dell’esercitazione riguardava le vendite di videogiochi e comprendeva titoli, piattaforme, anni e dati di vendita. Dopo l’importazione in Excel ho controllato i campi con filtri e formattazione. Un primo problema riguardava il modo in cui un valore composto da cifre veniva interpretato: se identifica una piattaforma, rappresenta un’etichetta e va trattato come testo, anche se assomiglia a un numero.

Ho mostrato anche come il separatore decimale possa influire sull’interpretazione. Prima di calcolare somme o medie, vale la pena verificare che Excel abbia riconosciuto i campi numerici come tali e che le categorie siano rimaste categorie. Una formula corretta applicata a un tipo di dato sbagliato non corregge l’importazione.

## Decidere cosa fare con gli anni mancanti

Nel file mostrato, filtrando il valore mancante nella colonna dell’anno si ottenevano 271 righe. Abbiamo distinto una riga priva di informazioni da una riga che contiene vendite e titolo ma non l’anno: eliminare la seconda significherebbe perdere anche gli altri dati. Le alternative discusse comprendevano recuperare l’anno da una fonte attendibile oppure conservare il valore mancante e segnalarlo nelle note.

Solo dopo questi controlli ho costruito tabelle pivot per aggregare vendite per anno, piattaforma e titolo. Le impostazioni consentono di cambiare l’aggregazione, ma bisogna scegliere tra somma e media secondo la domanda. I grafici e la dashboard sono l’ultima fase: rendono più leggibile il riepilogo, non decidono per noi se i dati siano corretti.

## Come costruire e leggere le pivot

Nella dimostrazione ho creato una tabella pivot per sommare le vendite globali per anno. È possibile ordinare il risultato per individuare gli anni con il totale maggiore oppure cambiare la funzione di riepilogo. La scelta tra somma e media va fatta prima di interpretare il grafico: la somma risponde al totale registrato, mentre la media descrive il valore medio delle righe incluse nell’aggregazione.

Ho poi proposto viste per piattaforma e per titolo. La stessa colonna può quindi contribuire a confronti diversi a seconda della dimensione scelta. Prima di commentare una classifica, conviene controllare filtri, eventuali anni senza valore e il campo usato per ordinare: ordinare per una colonna di posizione non equivale necessariamente a ricalcolare la graduatoria dalle vendite.

I grafici possono essere raccolti in una dashboard in Excel; nella live ho citato anche la possibilità di portare l’analisi in Power BI per una reportistica interattiva più strutturata. La scelta dello strumento non cambia i controlli preliminari: i valori mancanti e le interpretazioni dell’importazione seguono i dati anche quando cambia la presentazione.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=-rLVr7bMpm4)

## Continua a leggere

- [Una dashboard sulle vendite di videogiochi con Looker Studio](17-looker-videogiochi.html)
- [Data visualization con Python: scegliere il grafico giusto](14-data-visualization-python.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
