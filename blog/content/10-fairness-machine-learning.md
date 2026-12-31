# Machine learning e dati sanitari: il problema della fairness

Un modello può ottenere buone prestazioni complessive e comportarsi in modo diverso su gruppi di persone differenti. Nel project work discusso nella live, questa domanda veniva affrontata usando dati storici sui ricoveri di pazienti con diabete negli Stati Uniti e studiando la **previsione delle riammissioni**.

## Conoscere il dataset

Prima di addestrare un modello bisogna capire che cosa rappresenta ogni riga. Nel caso presentato, uno stesso paziente poteva comparire in più ricoveri: trattare automaticamente queste righe come duplicati avrebbe rischiato di cancellare informazioni. Anche i **valori mancanti** avevano codifiche diverse, come punti interrogativi e valori indicati come sconosciuti.

La pulizia richiede quindi decisioni motivate e documentate. Nel video ho mostrato come il progetto affrontasse la selezione dei record, la gestione dei dati mancanti e l’analisi delle **variabili cliniche e demografiche**.

## Confrontare modelli e gruppi

Non esiste un unico numero capace di risolvere la questione. Anche la scelta del criterio di equità richiede attenzione al contesto clinico: differenze osservate tra gruppi non hanno automaticamente la stessa interpretazione in ogni situazione.

Questo tipo di esercizio mostra perché precisione, qualità dei dati e **fairness** vadano valutate insieme. Un risultato su dati storici resta un’analisi sperimentale, non una raccomandazione clinica.

## Come impostare il problema di classificazione

Nel caso presentato, il dataset conteneva ricoveri di pazienti con diabete e la traccia chiedeva di concentrarsi sulle riammissioni entro 30 giorni. La variabile originale distingueva più situazioni; per il progetto bisognava chiarire come costruire un target binario. Poiché nella traccia i casi entro 30 giorni erano circa l’11%, un classificatore che privilegia la classe più comune potrebbe apparire efficace usando soltanto l’accuratezza, senza essere altrettanto utile per individuare i casi meno frequenti.

La traccia proponeva modelli di base, come regressione logistica o albero decisionale, e un modello ensemble, per esempio una foresta casuale. Il punto non era premiare automaticamente il modello più complesso, ma motivare preparazione, suddivisione dei dati e confronto. Nella live sono state citate AUC e misure legate a precision e recall, oltre alla matrice di confusione: ciascuna mette in luce aspetti diversi delle previsioni e degli errori.

## Perché il confronto di fairness richiede contesto

Una soluzione discussa confrontava una variante «blind», senza informazioni demografiche dirette, con altre varianti dedicate a caratteristiche specifiche. Rimuovere una colonna è una scelta da verificare nei risultati: non dimostra automaticamente che il modello non usi altre informazioni correlate. L’analisi deve quindi guardare sia alle prestazioni complessive sia al comportamento sui gruppi considerati.

La presenza di più ricoveri per paziente introduce inoltre un problema di progettazione della valutazione. Come vengono separati i dati e quali informazioni sono disponibili al momento della previsione? Queste domande aiutano a evitare confronti fuorvianti e possibili leakage. Le conclusioni restano limitate al dataset storico e non costituiscono indicazioni cliniche.

## Le variabili e i valori mancanti

Nella traccia discussa, le informazioni disponibili comprendevano diagnosi, risultati di esami, dati sul ricovero e caratteristiche demografiche. Alcuni valori mancanti erano codificati con simboli o etichette diverse: individuarli richiede conoscere il significato dei campi, non soltanto cercare celle vuote. La live citava anche colonne con un solo valore e quindi senza variazione utile per distinguere i record nel dataset.

Una soluzione raggruppava le variabili in aree come condizioni del ricovero, terapia e storia clinica. Un esempio di caratteristica derivata riguardava il numero di contatti precedenti con il sistema sanitario. Creare una variabile del genere richiede chiarezza su quali informazioni siano disponibili nel momento in cui si intende effettuare la previsione.

La valutazione di fairness aggiunge una seconda domanda a quella sulle prestazioni: come si distribuiscono risultati ed errori tra i gruppi esaminati? Nel video è stato citato Fairlearn per supportare questo controllo. Le metriche vanno interpretate nel contesto clinico e delle scelte di preparazione, evitando di dedurre conclusioni universali dal solo esercizio.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=pTSDehvFGkM)

## Continua a leggere

- [Analizzare le spese assicurative: un project work di data analysis](07-analisi-spese-assicurative.html)
- [Competenze per lavorare con dati e AI: una mappa dei ruoli](16-competenze-lavoro-dati-ai.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
