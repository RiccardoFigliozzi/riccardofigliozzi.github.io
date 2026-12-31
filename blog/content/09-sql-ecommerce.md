# Analizzare un e-commerce con SQL e business intelligence

Un report sulle vendite diventa più utile quando riusciamo a risalire al modo in cui i dati sono stati organizzati, controllati e aggregati. Nel project work presentato nella live il percorso partiva da più dataset di **e-commerce**, passava da **PostgreSQL** e arrivava a una **dashboard**.

## Dare una struttura ai dati

La prima fase consisteva nell’importare i dati e descrivere le relazioni tra le tabelle. Uno **schema relazionale** aiuta a capire quali campi collegano le informazioni e come si rapportano le entità: è un passaggio utile prima ancora di scrivere le query.

La documentazione mostrava lo schema e spiegava il contenuto delle tabelle. Questo permette anche a chi non ha costruito il database di seguire il percorso dall’origine dei dati agli indicatori finali.

## Controllare prima di aggregare

Tra i controlli discussi c’erano la ricerca di **duplicati** e l’analisi dei **valori anomali**. Minimo, massimo, media, mediana e intervalli interquartili possono suggerire dove guardare, ma un valore insolito richiede una valutazione nel contesto: non basta che sia distante dagli altri per considerarlo un errore.

## Comunicare i risultati

Nel report presentato, i KPI principali comparivano all’inizio e i grafici offrivano il dettaglio. La qualità della dashboard dipende anche dalle domande a cui risponde: un indicatore è più utile quando il lettore capisce che cosa misura e come è stato calcolato.

Il progetto mostra come SQL, analisi esplorativa e visualizzazione siano parti dello stesso lavoro. La documentazione tiene insieme le scelte e rende il risultato più facile da comprendere e discutere.

## Chiavi e tempi di consegna

Una delle soluzioni analizzate verificava quali campi identificassero univocamente le righe prima di assegnare le chiavi. Per gli elementi di un ordine, ad esempio, veniva considerata una **chiave composta** dall’identificativo dell’ordine e da quello della singola riga. Anche i pagamenti potevano richiedere più di un campo. Questa verifica conta perché una chiave scelta male può alterare i collegamenti e le aggregazioni successive.

Nel report erano state create anche variabili sui tempi: giorni effettivi di consegna, giorni stimati e intervallo tra accettazione e invio. Sono esempi di informazioni derivate da date presenti nei dati, utili per formulare domande sulla logistica. Per interpretarle occorre mantenere chiara la definizione di ciascun intervallo e distinguere i tempi previsti da quelli effettivi.

La dashboard mostrata riutilizzava una struttura visiva simile su più pagine: cambiavano gli indicatori, mentre l’organizzazione aiutava a confrontare le diverse analisi.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=uN6PuRfyVUw)

## Continua a leggere

- [Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria](01-project-work-data-analyst.html)
- [Interrogare un database con un agente AI in n8n](03-agente-database-n8n.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
