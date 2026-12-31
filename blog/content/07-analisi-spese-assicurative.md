# Analizzare le spese assicurative: un project work di data analysis

Un dataset sulle **spese assicurative** può diventare un esercizio completo di **data analysis**: importazione, pulizia, esplorazione e costruzione di una **dashboard**. Nella live ho analizzato il lavoro di uno studente per mostrare come collegare queste fasi.

## Preparare le variabili

Il progetto partiva dall’esame dei dati e dalla creazione di nuove categorie, ad esempio fasce d’età e classi di BMI. Prima di usarle è necessario chiarire come sono definite le soglie e documentare le fonti scelte: una categoria è una trasformazione dei dati, non un’informazione che si spiega da sola.

In Excel sono state costruite **tabelle pivot** e **statistiche descrittive**, tra cui media, mediana e misure di dispersione. Queste prime esplorazioni aiutano a decidere quali grafici portare nella dashboard e a individuare distribuzioni asimmetriche o valori insoliti.

## Organizzare il report

La soluzione presentata usava Tableau e separava gli approfondimenti per distribuzione delle spese, fattori demografici e stile di vita. Titoli chiari, colori coerenti e filtri aiutavano il lettore a orientarsi. La documentazione riassumeva obiettivi, operazioni di preparazione, risultati e possibili azioni.

Nel dataset discusso emergevano **associazioni** tra spese e variabili come età, fumo e BMI. È importante leggerle come risultati dell’analisi di quei dati: da sole non dimostrano un rapporto causale né sostituiscono valutazioni cliniche. Il valore del progetto è mostrare come passare da una tabella grezza a domande e risultati comunicabili, mantenendo visibili i limiti dell’interpretazione.

## Tre domande prima dei grafici

La traccia del project work chiedeva di cominciare con l’importazione e l’esplorazione del dataset in Excel. Un’indicazione era formulare **almeno tre domande** da usare come filo conduttore dell’analisi. I dati comprendevano caratteristiche demografiche, informazioni sullo stile di vita e spese assicurative: prima di creare una dashboard, la domanda aiuta a decidere quali colonne sono utili e quali confronti hanno senso.

La fase esplorativa prevedeva statistiche, valori distinti e grafici preliminari, con le prime osservazioni raccolte in un documento. La fase successiva aggiungeva pulizia e nuove variabili, ad esempio categorie di età e BMI. In questa trasformazione le soglie non sono un dettaglio grafico: cambiano il gruppo in cui una persona viene conteggiata e devono essere motivate.

## Dalle pivot alla lettura dei risultati

La consegna proponeva almeno tre tabelle pivot, accompagnate da grafici scelti secondo il confronto da mostrare, e una dashboard con filtri e visualizzazioni differenti. In una soluzione esaminata, un foglio raccoglieva minimo, massimo, media, mediana e deviazione standard; altri permettevano di osservare gruppi e costi più elevati.

La documentazione finale doveva collegare operazioni, risultati e possibili azioni. È importante separare i livelli: un dato descrive il campione, un’interpretazione propone una lettura e una raccomandazione ipotizza un intervento. Per esempio, un’associazione tra spesa e una caratteristica non dimostra da sola che modificare quella caratteristica produrrà un determinato risparmio.

## Che cosa controllare nella dashboard

Nel progetto mostrato, le visualizzazioni erano organizzate per temi: distribuzione delle spese, caratteristiche demografiche, stile di vita e combinazioni di variabili. Questo permette di non fermarsi a un unico valore medio. Se la distribuzione ha una lunga coda, pochi casi con costi elevati possono influenzare la media; confrontarla con la mediana e con il grafico della distribuzione offre una lettura più completa.

Una delle tabelle esplorative metteva in evidenza i dieci assicurati con i costi maggiori nel campione. È una vista utile per formulare domande sui casi estremi, ma non rappresenta automaticamente tutti gli assicurati. Quando si passa dai singoli record ai gruppi bisogna esplicitare filtri e criteri di ordinamento, in modo da non confondere un sottoinsieme selezionato con l’intero dataset.

Il report finale serve a collegare questi risultati alle tre domande iniziali. Le possibili raccomandazioni possono essere documentate come ipotesi, distinguendole dai dati osservati e dalle verifiche aggiuntive necessarie prima di una decisione.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=Wl6HI-Xp_g8)

## Continua a leggere

- [Da un’API a una dashboard: un project work di data analysis sulla qualità dell’aria](01-project-work-data-analyst.html)
- [Analizzare un e-commerce con SQL e business intelligence](09-sql-ecommerce.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
