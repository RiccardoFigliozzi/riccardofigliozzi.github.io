# Data visualization con Python: scegliere il grafico giusto

Un grafico non serve soltanto a rendere più gradevoli i dati: aiuta a vedere distribuzioni, relazioni e differenze che in una tabella possono sfuggire. Nella live ho introdotto la **data visualization** con **Python** usando **NumPy** e **Matplotlib**.

## Preparare il lavoro

In un notebook ho importato le librerie con gli alias comunemente usati: `np` per NumPy e `plt` per `matplotlib.pyplot`. Gli alias non sono obbligatori, ma seguire convenzioni riconoscibili rende il codice più semplice da leggere per altre persone.

Per gli esempi ho creato dati sintetici con NumPy. Questo è utile per imparare a costruire i grafici, purché si ricordi che le caratteristiche osservate dipendono anche da come i dati sono stati generati.

## Relazioni e distribuzioni

Uno **scatter plot** aiuta a osservare come si distribuiscono due variabili e a individuare eventuali gruppi o punti isolati. Un **istogramma**, invece, mostra la distribuzione di una variabile. Nella dimostrazione ho aggiunto linee per media e mediana, così da confrontare le due misure direttamente sul grafico.

Box plot e punti individuali possono essere combinati nella stessa figura: il primo offre una sintesi della distribuzione, i secondi aiutano a vedere le osservazioni. La scelta dipende dalla domanda, non dalla complessità del grafico.

Titoli, etichette e legenda completano il lavoro: chi legge deve poter capire quali dati sta guardando e quali conclusioni sono giustificate.

## Leggere uno scatter plot senza anticipare le conclusioni

Nel notebook ho usato uno scatter plot per osservare la relazione tra due variabili continue, come età e tempo. Ogni punto rappresenta un’osservazione. La posizione dei punti può suggerire un andamento, gruppi o valori distanti dagli altri; il grafico da solo non spiega però il motivo della relazione e non dimostra causalità.

Nell’esempio ho assegnato colori alle categorie di partecipanti. Questo rende più semplice confrontare le distribuzioni dei gruppi e vedere se alcuni sono più dispersi. È importante mantenere una legenda leggibile e ricordare che i dati erano sintetici: le differenze osservate dipendono anche dalle regole usate per generarli.

## Istogramma, box plot e parametri

L’istogramma raggruppa i valori in intervalli, o **bin**, e mostra quante osservazioni cadono in ciascuno. Modificare il numero di intervalli cambia il dettaglio visibile: pochi bin possono nascondere la forma della distribuzione, mentre molti possono renderla difficile da leggere. Nel video ho personalizzato anche opacità e bordi delle barre e aggiunto linee verticali per media e mediana.

Il box plot offre un’altra sintesi: la scatola mostra la parte centrale della distribuzione e la linea interna la mediana. Sovrapporre i singoli punti aiuta a vedere le osservazioni dietro quella sintesi. La scelta tra questi grafici dipende dalla domanda: confronto tra gruppi, distribuzione di una variabile e relazione tra due variabili non sono la stessa operazione.

## Personalizzare un grafico nel notebook

Nel video ho costruito le figure con Matplotlib indicando dimensione, etichette degli assi, titolo e legenda. Sono elementi semplici, ma determinano se un grafico può essere interpretato anche da chi non ha seguito la creazione del notebook. Per lo scatter plot, ad esempio, l’etichetta deve chiarire quale variabile si trova su ciascun asse e la legenda deve spiegare i colori assegnati ai gruppi.

Per l’istogramma abbiamo visto che i bin dividono l’intervallo dei valori in contenitori e che parametri come opacità e colore del bordo modificano la presentazione delle barre. Le linee di media e mediana aggiungono un riferimento, ma non sostituiscono la forma della distribuzione: due dataset con valori medi simili possono apparire diversi quando si osservano dispersione e gruppi.

Il box plot combinato con i punti individuali mette insieme sintesi e osservazioni. Nella live ho mostrato come alcune opzioni influenzino la visualizzazione di media e mediana. Se un elemento scompare dopo una modifica, occorre controllare non solo il grafico ma anche il codice che si aspetta di usarlo successivamente.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=27qYXn0SASA)

## Continua a leggere

- [Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria](01-project-work-data-analyst.html)
- [Analizzare le vendite di videogiochi con Excel](18-excel-vendite-videogiochi.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
