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

## Modellare gli ordini prima di calcolare i KPI

Nel progetto mostrato, i dataset di e-commerce non erano una sola tabella piatta. La documentazione includeva uno **schema relazionale** per spiegare come collegare ordini, righe e altre informazioni. Prima di costruire un indicatore è utile sapere che cosa rappresenta una riga di ciascuna tabella: un ordine può contenere più prodotti e un collegamento gestito male può ripetere importi o conteggi.

Una delle soluzioni verificava le chiavi prima di assegnarle. Per le righe d’ordine veniva usata la combinazione tra identificativo dell’ordine e identificativo dell’elemento; per i pagamenti venivano considerati l’ordine e la sequenza del pagamento. La verifica dell’unicità di una combinazione va fatta sui dati, non dedotta soltanto dal nome delle colonne.

## Esplorare qualità e logistica

Nella live sono stati mostrati controlli su valori mancanti, duplicati e possibili outlier. Una soluzione usava anche valori come «unknown» per rappresentare informazioni mancanti: una scelta da documentare, perché un valore sostitutivo non equivale a conoscere l’informazione originale. Minimo, massimo, media e mediana offrono una prima lettura; i percentili aiutano a indagare la distribuzione.

Tra le variabili create c’erano giorni di consegna effettivi, tempi stimati e intervalli tra accettazione e spedizione. Per usarle in una dashboard bisogna esplicitare quali date vengono sottratte e distinguere una stima da un tempo osservato. Nel report i KPI su ordini, clienti, venditori e fatturato erano poi presentati con una struttura ricorrente nelle varie pagine: questo rende più facile spostarsi tra le analisi mantenendo il contesto.

## Dallo schema alla documentazione del report

Nel caso presentato, il diagramma delle relazioni era accompagnato dalla descrizione delle tabelle e dei campi che le collegavano. Per il lettore del report questo è importante: un numero di ordini, un numero di clienti e un totale di vendite non hanno necessariamente la stessa unità di conteggio. Le query e le relazioni spiegano come si passa dai record alle misure mostrate in dashboard.

La verifica preliminare comprendeva il controllo di valori mancanti e duplicati. In una soluzione i dati mancanti venivano rappresentati come «unknown»: riportare questa decisione nel documento aiuta a capire che cosa compare nelle categorie del report. Analogamente, l’assenza di duplicati trovati nella verifica va riferita ai controlli effettuati, senza trasformarla in una garanzia su qualunque problema di qualità.

La struttura ripetuta delle pagine consentiva di confrontare le analisi mantenendo una disposizione familiare dei KPI. Accanto ai grafici, una sintesi degli insight permetteva di raccontare che cosa era stato osservato e quali domande rimanevano aperte.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=uN6PuRfyVUw)

## Continua a leggere

- [Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria](01-project-work-data-analyst.html)
- [Interrogare un database con un agente AI in n8n](03-agente-database-n8n.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
