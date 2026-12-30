# Machine learning e dati sanitari: il problema della fairness

Un modello può ottenere buone prestazioni complessive e comportarsi in modo diverso su gruppi di persone differenti. Nel project work discusso nella live, questa domanda veniva affrontata usando dati storici sui ricoveri di pazienti con diabete negli Stati Uniti e studiando la **previsione delle riammissioni**.

## Conoscere il dataset

Prima di addestrare un modello bisogna capire che cosa rappresenta ogni riga. Nel caso presentato, uno stesso paziente poteva comparire in più ricoveri: trattare automaticamente queste righe come duplicati avrebbe rischiato di cancellare informazioni. Anche i **valori mancanti** avevano codifiche diverse, come punti interrogativi e valori indicati come sconosciuti.

La pulizia richiede quindi decisioni motivate e documentate. Nel video ho mostrato come il progetto affrontasse la selezione dei record, la gestione dei dati mancanti e l’analisi delle **variabili cliniche e demografiche**.

## Confrontare modelli e gruppi

Una soluzione presentata confrontava una versione senza **informazioni demografiche** dirette con altre varianti dedicate a caratteristiche specifiche. L’obiettivo era esaminare come le scelte sulle variabili incidessero sui risultati e sulle disparità osservate.

Non esiste un unico numero capace di risolvere la questione. Anche la scelta del criterio di equità richiede attenzione al contesto clinico: differenze osservate tra gruppi non hanno automaticamente la stessa interpretazione in ogni situazione.

Questo tipo di esercizio mostra perché precisione, qualità dei dati e **fairness** vadano valutate insieme. Un risultato su dati storici resta un’analisi sperimentale, non una raccomandazione clinica.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=pTSDehvFGkM)

## Continua a leggere

- [Analizzare le spese assicurative: un project work di data analysis](07-analisi-spese-assicurative.html)
- [Competenze per lavorare con dati e AI: una mappa dei ruoli](16-competenze-lavoro-dati-ai.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
