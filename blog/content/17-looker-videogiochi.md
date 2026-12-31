# Una dashboard sulle vendite di videogiochi con Looker Studio

Dopo aver esplorato un dataset sulle **vendite di videogiochi** con Excel e SQL, nella live ho costruito una dashboard con **Looker Studio**. L’obiettivo era passare dalle tabelle a una vista interattiva che aiutasse a esplorare vendite, anni e generi.

## Scegliere indicatori e filtri

La dashboard mostrava indicatori come **vendite totali**, media delle vendite e numero di giochi. Un filtro a elenco permetteva di selezionare gli anni, mentre le visualizzazioni aiutavano a confrontare i dati disponibili. Prima di scegliere uno stile grafico, conviene definire che cosa misura ciascun indicatore e a quali domande deve rispondere.

Nel dataset usato per la dimostrazione erano presenti anche **valori mancanti**. Una dashboard deve renderli riconoscibili e non trasformarli implicitamente in informazioni certe: il modo in cui sono trattati influenza le aggregazioni e i filtri.

## Da file statico a fonte aggiornata

Nel video ho caricato un **CSV**, quindi un’istantanea dei dati. Per vedere dati aggiornati occorre aggiornare la fonte; nella discussione ho citato Google Sheets come possibile origine collegata. In quel caso è comunque opportuno controllare la configurazione e verificare quando le modifiche diventano visibili nel report.

## Organizzare la pagina

Titolo, KPI, grafici e controlli devono formare un percorso leggibile. Una dashboard non deve contenere tutto: deve rendere semplici le domande più importanti e lasciare al lettore la possibilità di approfondire con i filtri.

## Collegare il dataset e scegliere le misure

La dashboard è l’ultima parte di un percorso mostrato in più incontri: prima l’esplorazione del dataset di videogiochi con Excel, poi l’uso di SQL e infine la costruzione del report in Looker Studio. Nel video ho caricato un CSV e usato campi relativi ad anno, titoli e vendite. Un file di questo tipo rappresenta una fotografia dei dati disponibili al momento del caricamento.

Tra gli indicatori mostrati c’erano vendite complessive, media e numero di giochi. Prima di usare un numero come KPI occorre sapere quale aggregazione applica e quali righe comprende: per esempio, una media delle vendite e una somma rispondono a domande diverse. La stessa attenzione serve quando il report esclude righe con valori mancanti.

## Filtri e pagine: cosa cambia per chi legge

Ho aggiunto un controllo a elenco per selezionare l’anno. Nella dimostrazione erano disponibili anche altri tipi di controllo, ma un elenco a discesa offre un punto di partenza semplice per chi apre il report. Dopo averlo aggiunto bisogna verificare quali grafici vengono effettivamente filtrati e che cosa accade ai valori senza anno.

Il grafico delle vendite nel tempo suggeriva possibili interpretazioni, ma nella live ho sottolineato che dipendono anche dalla copertura della fonte: se il dataset rappresenta solo alcune vendite o alcuni canali, un calo non può essere attribuito con certezza a una sola causa. Ho poi organizzato una seconda pagina per altre domande, tra cui il confronto per genere. Separare le viste aiuta a non affollare la pagina iniziale, mantenendo un percorso leggibile.

## Un esempio di lettura del grafico temporale

Nel report ho creato un grafico delle vendite per anno e sostituito un nome tecnico del campo con un titolo più esplicito, «vendite totali per anno». La personalizzazione del titolo e della legenda aiuta chi consulta la pagina a capire che cosa rappresenta la linea senza conoscere il nome originale della colonna.

L’andamento mostrato nel dataset portava a domandarsi perché i valori fossero più bassi in alcuni anni. Nella live ho richiamato una possibile questione di copertura, per esempio la distinzione tra canali fisici e digitali: è un’ipotesi da verificare rispetto alla fonte, non una conclusione provata dal solo grafico. Anche gli anni mancanti e i filtri applicati possono modificare ciò che si vede.

Looker Studio permette di organizzare il report su più pagine e di cambiare tema e stile. Nel video ho mostrato anche la possibilità di partire dai colori di un’immagine. Queste scelte funzionano quando migliorano leggibilità e gerarchia; prima di rifinire l’aspetto conviene controllare che metriche e controlli rispondano alla domanda iniziale.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=7vjkdBbOqHs)

## Continua a leggere

- [Analizzare le vendite di videogiochi con Excel](18-excel-vendite-videogiochi.html)
- [Data analysis e business intelligence con Looker Studio](21-looker-studio-calcio.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
