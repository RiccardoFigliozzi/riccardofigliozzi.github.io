# Data analysis e business intelligence con Looker Studio

Una dashboard utile nasce molto prima della scelta dei colori. Nella live ho introdotto **Looker Studio** partendo dalla relazione tra **data analysis** e **business intelligence** e usando dati calcistici come esempio.

## Dai dati grezzi alle decisioni

L’analisi dei dati comprende raccolta, pulizia, esplorazione e interpretazione. La business intelligence usa anche questi risultati per rendere le informazioni accessibili a chi deve prendere decisioni. Nella pratica le due attività si intrecciano: un report può far emergere nuove domande e richiedere ulteriori controlli sui dati.

## Controllare i tipi di dato

Nel dataset presentato, alcuni campi relativi al valore di mercato dovevano essere interpretati come numeri. La stagione, invece, richiedeva attenzione nella conversione verso un formato temporale. Ho mostrato anche la presenza di **valori nulli**: prima di abbellire una tabella è necessario capire che cosa rappresentano e come incidono sulle analisi.

## Creare visualizzazioni utili

L’esempio immaginava una squadra interessata a ragionare sui giocatori e sulle scadenze dei contratti. In questo contesto una tabella, una **formattazione condizionale** o un filtro possono aiutare a mettere in evidenza le informazioni rilevanti.

Looker Studio permette di organizzare questi elementi in un report, ma la scelta delle metriche resta una responsabilità di chi analizza. Una visualizzazione chiara rende più facile discutere i dati; non sostituisce la verifica della loro qualità.

## Dalla fonte ai campi del report

Nella dimostrazione ho caricato un dataset di giocatori e controllato l’origine dati in Looker Studio. Già nell’anteprima emergevano questioni da risolvere: alcuni valori di mercato erano letti come testo, alcune date richiedevano una conversione e non tutti i contratti avevano una scadenza compilata. Prima di scegliere i grafici bisogna quindi capire che cosa rappresentano i campi e come lo strumento li interpreta.

Ho selezionato informazioni utili alla domanda ipotizzata, tra cui nome, posizione, paese, contratto e valore di mercato. La domanda di partenza era quella di una squadra che valuta i giocatori e le scadenze dei contratti. In questo contesto una tabella dettagliata aiuta a identificare i casi da approfondire; un grafico a barre può facilitare un confronto tra valori, purché il campo numerico sia stato configurato correttamente.

## Evidenziare le informazioni senza nascondere i limiti

Nella live ho trasformato una tabella in altre viste, tra cui una tabella con mappa termica, e mostrato la formattazione condizionale. Una regola può attirare l’attenzione sulle scadenze di un periodo, ma va definita rispetto al formato effettivo del campo. Se la data è mancante o è stata importata in modo inatteso, il colore può suggerire una sicurezza che i dati non danno.

È possibile ispezionare i dati sottostanti alle visualizzazioni: nell’esempio questo ha permesso di notare valori nulli anche in campi importanti. La sequenza utile è quindi tornare alla fonte, correggere o documentare i problemi e soltanto dopo rifinire la presentazione. Una dashboard ben progettata rende visibili le domande, ma non trasforma un dato incompleto in un dato affidabile.

## Usare i campi per una domanda di mercato

Nel caso della squadra di calcio, la tabella mostrata riuniva posizione, paese, contratto e valore di mercato. Una tabella è utile per vedere più caratteristiche dello stesso giocatore; un grafico a barre può invece ordinare e confrontare una misura, per esempio il valore di mercato. Perché il confronto sia sensato, il valore deve essere interpretato come numero e non come testo.

La scadenza del contratto aggiunge una dimensione temporale alla domanda: quali giocatori meritano un approfondimento in un certo periodo? Nella live ho mostrato come usare una regola di formattazione condizionale per evidenziare un valore. La regola va verificata sui dati reali, specialmente quando esistono contratti senza data o date importate in un formato inatteso.

L’esplorazione della tabella permetteva anche di visualizzare i dati sottostanti e individuare valori nulli nel valore di mercato. In una dashboard quei casi non dovrebbero essere scambiati per valori pari a zero: sono informazioni mancanti, e la loro gestione può cambiare classifiche e aggregazioni.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=5xUtsVtzA1Y)

## Continua a leggere

- [Creare una dashboard sportiva con Tableau](20-dashboard-tableau.html)
- [Una dashboard sulle vendite di videogiochi con Looker Studio](17-looker-videogiochi.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
