# Data visualization con Python: scegliere il grafico giusto

Un grafico non serve soltanto a rendere più gradevoli i dati: aiuta a vedere distribuzioni, relazioni e differenze che in una tabella possono sfuggire. Nella live ho introdotto la **data visualization** con **Python** usando **NumPy** e **Matplotlib**.

## Preparare il lavoro

In un notebook ho importato le librerie con gli alias comunemente usati: `np` per NumPy e `plt` per `matplotlib.pyplot`. Gli alias non sono obbligatori, ma seguire convenzioni riconoscibili rende il codice più semplice da leggere per altre persone.

Per gli esempi ho creato dati sintetici con NumPy. Questo è utile per imparare a costruire i grafici, purché si ricordi che le caratteristiche osservate dipendono anche da come i dati sono stati generati.

## Relazioni e distribuzioni

Uno **scatter plot** aiuta a osservare come si distribuiscono due variabili e a individuare eventuali gruppi o punti isolati. Un **istogramma**, invece, mostra la distribuzione di una variabile. Nella dimostrazione ho aggiunto linee per media e mediana, così da confrontare le due misure direttamente sul grafico.

Box plot e punti individuali possono essere combinati nella stessa figura: il primo offre una sintesi della distribuzione, i secondi aiutano a vedere le osservazioni. La scelta dipende dalla domanda, non dalla complessità del grafico.

Titoli, etichette e legenda completano il lavoro: chi legge deve poter capire quali dati sta guardando e quali conclusioni sono giustificate.

## Un dataset sintetico per esercitarsi

Nella dimostrazione i dati rappresentavano tempi di prestazione e categorie di partecipanti. Dopo un primo scatter plot, ho distinto i gruppi con colori diversi: questo rende più facile osservare concentrazioni e dispersione, ma le differenze viste nel grafico restano **ipotesi da approfondire**, soprattutto perché il dataset è stato generato per l’esercizio.

Per costruire l’istogramma ho aggiunto due linee verticali, una per la media e una per la mediana. Confrontarle aiuta a ragionare sulla forma della distribuzione; nell’esempio erano vicine anche perché i dati erano stati generati con una distribuzione normale. Non bisogna aspettarsi lo stesso comportamento da qualsiasi dataset reale.

Il notebook permette di eseguire le celle una alla volta, ma dipende da un ambiente di esecuzione o **kernel** funzionante. Durante la live ho mostrato anche come selezionarlo: se una cella non parte, controllare il kernel e le librerie disponibili è un primo passo prima di modificare il codice del grafico.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=27qYXn0SASA)

## Continua a leggere

- [Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria](01-project-work-data-analyst.html)
- [Analizzare le vendite di videogiochi con Excel](18-excel-vendite-videogiochi.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
