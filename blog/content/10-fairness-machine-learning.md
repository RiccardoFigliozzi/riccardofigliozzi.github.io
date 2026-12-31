# Machine learning e dati sanitari: il problema della fairness

Un modello può ottenere buone prestazioni complessive e comportarsi in modo diverso su gruppi di persone differenti. Nel project work discusso nella live, questa domanda veniva affrontata usando dati storici sui ricoveri di pazienti con diabete negli Stati Uniti e studiando la **previsione delle riammissioni**.

## Conoscere il dataset

Prima di addestrare un modello bisogna capire che cosa rappresenta ogni riga. Nel caso presentato, uno stesso paziente poteva comparire in più ricoveri: trattare automaticamente queste righe come duplicati avrebbe rischiato di cancellare informazioni. Anche i **valori mancanti** avevano codifiche diverse, come punti interrogativi e valori indicati come sconosciuti.

La pulizia richiede quindi decisioni motivate e documentate. Nel video ho mostrato come il progetto affrontasse la selezione dei record, la gestione dei dati mancanti e l’analisi delle **variabili cliniche e demografiche**.

## Confrontare modelli e gruppi

Una soluzione presentata confrontava una versione senza **informazioni demografiche** dirette con altre varianti dedicate a caratteristiche specifiche. L’obiettivo era esaminare come le scelte sulle variabili incidessero sui risultati e sulle disparità osservate.

Non esiste un unico numero capace di risolvere la questione. Anche la scelta del criterio di equità richiede attenzione al contesto clinico: differenze osservate tra gruppi non hanno automaticamente la stessa interpretazione in ogni situazione.

Questo tipo di esercizio mostra perché precisione, qualità dei dati e **fairness** vadano valutate insieme. Un risultato su dati storici resta un’analisi sperimentale, non una raccomandazione clinica.

## Uno dei problemi del dataset: la classe rara

La traccia chiedeva di distinguere le riammissioni entro 30 giorni dalle altre. Nella live è stato osservato che i casi entro 30 giorni erano circa **l’11%** dei ricoveri nel dataset: un target sbilanciato. In una situazione simile, un valore complessivo di accuratezza può nascondere il comportamento sulla classe meno frequente; le matrici di confusione, discusse nel video, aiutano a vedere i diversi tipi di errore.

Un’altra attenzione riguarda i pazienti presenti più volte. Se ricoveri dello stesso paziente finiscono senza criterio sia nei dati di addestramento sia in quelli di valutazione, il confronto può essere fuorviante. La gestione dei record ripetuti va quindi progettata e documentata insieme alla separazione dei dati.

Nella soluzione presentata, le caratteristiche sono state raggruppate per temi, tra cui condizioni del ricovero, terapia e storia clinica. È stato inoltre citato Fairlearn come strumento per l’analisi di fairness. La scelta delle metriche resta legata alla domanda clinica e ai gruppi considerati.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=pTSDehvFGkM)

## Continua a leggere

- [Analizzare le spese assicurative: un project work di data analysis](07-analisi-spese-assicurative.html)
- [Competenze per lavorare con dati e AI: una mappa dei ruoli](16-competenze-lavoro-dati-ai.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
