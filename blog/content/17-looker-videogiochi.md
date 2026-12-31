# Una dashboard sulle vendite di videogiochi con Looker Studio

Dopo aver esplorato un dataset sulle **vendite di videogiochi** con Excel e SQL, nella live ho costruito una dashboard con **Looker Studio**. L’obiettivo era passare dalle tabelle a una vista interattiva che aiutasse a esplorare vendite, anni e generi.

## Scegliere indicatori e filtri

La dashboard mostrava indicatori come **vendite totali**, media delle vendite e numero di giochi. Un filtro a elenco permetteva di selezionare gli anni, mentre le visualizzazioni aiutavano a confrontare i dati disponibili. Prima di scegliere uno stile grafico, conviene definire che cosa misura ciascun indicatore e a quali domande deve rispondere.

Nel dataset usato per la dimostrazione erano presenti anche **valori mancanti**. Una dashboard deve renderli riconoscibili e non trasformarli implicitamente in informazioni certe: il modo in cui sono trattati influenza le aggregazioni e i filtri.

## Da file statico a fonte aggiornata

Nel video ho caricato un **CSV**, quindi un’istantanea dei dati. Per vedere dati aggiornati occorre aggiornare la fonte; nella discussione ho citato Google Sheets come possibile origine collegata. In quel caso è comunque opportuno controllare la configurazione e verificare quando le modifiche diventano visibili nel report.

## Organizzare la pagina

Titolo, KPI, grafici e controlli devono formare un percorso leggibile. Una dashboard non deve contenere tutto: deve rendere semplici le domande più importanti e lasciare al lettore la possibilità di approfondire con i filtri.

## Dalla tabella a più viste

Nel percorso mostrato, i dati erano già stati esplorati con Excel e SQL prima dell’importazione in Looker Studio. Una volta collegato il CSV, ho creato un grafico delle vendite per anno e aggiunto un titolo descrittivo. Il punto non era soltanto mostrare un andamento, ma chiedersi che cosa coprisse il dataset prima di interpretare un eventuale calo o aumento.

Ho poi aggiunto controlli a elenco per filtrare e organizzato ulteriori informazioni su una seconda pagina. La suddivisione in pagine consente di separare la vista generale dalle analisi per genere o titolo, evitando di concentrare troppe informazioni in un unico spazio.

Nel video ho distinto anche la fonte statica da una collegata: con un CSV caricato, i nuovi dati richiedono un aggiornamento della fonte; con un foglio collegato il comportamento dipende dalla connessione e dalla configurazione. Prima di distribuire il report, conviene verificare che filtri e indicatori rispondano ai dati effettivamente disponibili.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=7vjkdBbOqHs)

## Continua a leggere

- [Analizzare le vendite di videogiochi con Excel](18-excel-vendite-videogiochi.html)
- [Data analysis e business intelligence con Looker Studio](21-looker-studio-calcio.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
