# Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria

Un progetto di **analisi dati** non comincia con un grafico. Comincia con una domanda, prosegue con la raccolta e la verifica dei dati e arriva solo dopo alla scelta di come presentare i risultati. Per chi vuole lavorare come data analyst, seguire questo percorso dall’inizio alla fine è un modo concreto per mettere alla prova competenze tecniche e capacità di ragionamento.

Durante una live ho presentato un project work dedicato alla **qualità dell’aria**. Il caso è interessante perché riunisce strumenti diversi: **Python e API** per acquisire i dati, un foglio di calcolo per prepararli e uno strumento di **business intelligence** per costruire un report. Soprattutto, mostra quanto contino le scelte fatte tra un passaggio e l’altro.

## La domanda e i dati

La traccia del progetto chiedeva di realizzare un report sulla qualità dell’aria a partire dai dati di Open-Meteo. Tra le variabili considerate c’erano il particolato PM10 e PM2.5 e altri inquinanti. Alcuni partecipanti hanno integrato anche variabili meteorologiche, come temperatura e pioggia, per ampliare l’analisi.

Il primo passo consisteva nell’interrogare le API con Python ed esportare i risultati in un file CSV o Excel. L’obiettivo non era scrivere codice fine a sé stesso: l’estrazione doveva produrre una base dati utilizzabile nelle fasi successive. In alcune soluzioni, il notebook Python veniva usato anche per una prima esplorazione, con statistiche descrittive e grafici utili a individuare possibili valori anomali.

Una delle analisi presentate confrontava la qualità dell’aria di cinque città in continenti diversi; un’altra si concentrava su Bergamo e su alcune variabili specifiche. In entrambi i casi, definire il perimetro dell’analisi era essenziale per capire quali dati raccogliere e come interpretarli.

## Pulire i dati prima di raccontarli

Dopo l’estrazione, la traccia prevedeva una fase di preparazione in Excel o Google Sheets. Qui il lavoro del data analyst diventa meno visibile rispetto alla dashboard finale, ma è decisivo per la sua qualità.

I controlli e le trasformazioni discussi nella live comprendevano:

- la ricerca di eventuali **duplicati**;
- l’individuazione e la valutazione di valori anomali;
- il controllo della coerenza dei dati;
- la creazione di nuove colonne utili all’analisi;
- l’uso di tabelle pivot per esplorare raggruppamenti e misure preliminari.

Un valore anomalo non va eliminato automaticamente: è un segnale da esaminare e una scelta da motivare. La pulizia non è una sequenza di operazioni da applicare alla cieca; dipende dai dati disponibili e dalla domanda a cui vogliamo rispondere.

## Dall’analisi alla dashboard

Una volta preparati i dati, i partecipanti potevano costruire il report con strumenti come Power BI, Looker Studio o Tableau Public. La traccia richiedeva almeno due pagine: un vincolo utile a organizzare i contenuti, senza confondere la quantità di grafici con la qualità dell’analisi.

Una dashboard efficace non si limita a mostrare numeri. Deve aiutare chi la consulta a orientarsi: quali indicatori sono rilevanti? Come si confrontano territori o periodi? Quali informazioni emergono subito e quali richiedono un approfondimento?

Per questo, nel commentare i lavori, ho dato attenzione anche a struttura, design e data storytelling. Titoli, parole chiave e brevi commenti testuali possono guidare il lettore e chiarire il significato dei grafici. La visualizzazione diventa così uno strumento per comunicare, non soltanto un contenitore di risultati.

## Un esempio: trasformare l’analisi in una domanda di business

Una soluzione presentata durante la live aggiungeva un’idea non prevista dalla traccia: immaginare una campagna pubblicitaria per depuratori d’aria e distribuire un budget ipotetico in funzione dei dati sull’inquinamento.

La dashboard permetteva di esplorare i risultati per area geografica e periodo. Il valore dell’esercizio stava nel collegare i dati a una possibile decisione: dove concentrare le risorse della campagna? Era un’ipotesi di lavoro, non una dimostrazione che l’inquinamento da solo basti a definire una strategia commerciale. Mostrava però come una domanda pratica possa dare una direzione all’analisi.

## Perché documentare le scelte

Nel project work la **documentazione** aveva un peso importante. Anche quando uno strumento di AI può aiutare a scrivere uno script o a svolgere una parte della pulizia, resta fondamentale spiegare il percorso seguito: da quali domande si è partiti, quali dati sono stati usati, quali trasformazioni sono state applicate e quali difficoltà sono emerse.

Una documentazione può essere essenziale oppure più articolata. Nell’esempio presentato in live, un documento raccoglieva obiettivi, strumenti, acquisizione dei dati, elementi del codice, struttura del report e metriche. L’aspetto centrale non era il formato del file, ma la possibilità per chi legge di comprendere il ragionamento dietro al risultato.

Questa attenzione serve anche quando si costruisce un portfolio. Un progetto documentato permette di mostrare non solo che si conoscono Python o uno strumento di BI, ma anche come si affronta un problema: dalla raccolta dei dati alla comunicazione delle conclusioni.

## Definire cosa consegnare e come valutarlo

La traccia del project work chiedeva un report di almeno due pagine insieme alla documentazione e al codice usato per acquisire i dati. I criteri discussi comprendevano completezza dell’analisi, qualità dello script, preparazione dei dati e chiarezza della dashboard. Questo evita di giudicare il lavoro soltanto dall’aspetto finale: un grafico gradevole deve poter essere ricondotto a dati e trasformazioni comprensibili.

Una delle documentazioni presentate spiegava obiettivi, acquisizione tramite API, modello dei dati e misure nel report. Un’altra soluzione aggiungeva un’ipotesi di allocazione di budget per una campagna. Sono due modi di arricchire lo stesso percorso: nel primo caso si rende più trasparente la costruzione del report; nel secondo si collega l’analisi a una decisione ipotetica. In entrambi i casi bisogna distinguere ciò che la fonte misura da ciò che viene proposto come interpretazione.

**Video di riferimento su Data Masters:** [Python, API, Data Cleaning & Data Storytelling: scopri un vero project work per Data Analyst](https://www.youtube.com/watch?v=KfajLR944_8).

## Continua a leggere

- [Analizzare un e-commerce con SQL e business intelligence](09-sql-ecommerce.html)
- [Data visualization con Python: scegliere il grafico giusto](14-data-visualization-python.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
