# Gestire Google Calendar da Telegram con un agente AI e n8n

Creare un evento, spostare un appuntamento o aggiungere un’attività può diventare più rapido se possiamo farlo dalla chat che usiamo già. Nel video ho costruito un **workflow in n8n** che riceve messaggi di testo e vocali su **Telegram**, li passa a un **agente AI** e gli permette di interagire con **Google Calendar** e Google Tasks.

L’idea è semplice: scrivo o detto una richiesta, l’agente individua l’operazione da eseguire e Telegram mi restituisce un messaggio di conferma. Dietro questa esperienza ci sono però alcuni passaggi importanti, dalla trascrizione dei vocali alla gestione della **memoria**.

## Come funziona il flusso

Il workflow parte da un trigger Telegram in ascolto dei messaggi inviati al bot. Un nodo condizionale distingue poi due casi:

- se arriva un messaggio vocale, il flusso scarica il file e lo trascrive;
- se arriva un messaggio di testo, il contenuto viene preparato direttamente per l’agente.

I due percorsi devono produrre lo stesso tipo di input. Nel video ho incontrato un errore proprio per questo: il testo del messaggio e quello ottenuto dalla trascrizione arrivavano in campi diversi. Uniformarli in un unico campo `text` permette all’agente di ricevere la richiesta nello stesso formato, indipendentemente dalla sua origine.

Per la trascrizione ho mostrato l’uso di OpenAI, citando anche Gemini come possibile alternativa. Nel caso presentato, indicare l’italiano aiuta il servizio a interpretare la lingua attesa. Le configurazioni dei nodi e dei modelli possono cambiare nel tempo, quindi vanno controllate nell’interfaccia disponibile quando si costruisce il workflow.

## Il ruolo dell’agente AI

L’agente riceve il testo della richiesta e dispone di diversi strumenti collegati al calendario:

1. creare un evento;
2. recuperare gli eventi;
3. modificare un evento;
4. eliminare un evento;
5. creare un’attività in Google Tasks.

Ogni strumento ha una descrizione che ne chiarisce lo scopo. L’agente può usarla per scegliere l’operazione coerente con la richiesta. Per collegare Calendar e Tasks è necessario configurare le relative credenziali e abilitazioni in Google Cloud, come mostrato nella dimostrazione.

Nel workflow ho collegato un modello principale e un **modello di fallback**. Quest’ultimo può intervenire quando il primo non riesce a completare la richiesta: durante i test del video, per esempio, il flusso ha proseguito usando il modello alternativo.

## Memoria e riferimenti agli eventi

La memoria è utile quando le richieste fanno riferimento a ciò che è appena successo. Dopo aver creato un appuntamento, potrei scrivere «spostalo alle 18» senza ripetere tutte le informazioni. Nel video ho usato l’identificativo dell’utente Telegram come chiave della memoria, così da associare il contesto alla conversazione.

Per modificare o cancellare un evento serve anche individuare l’evento corretto e il relativo identificativo. È un passaggio da testare con attenzione: una richiesta generica può essere comoda, ma diventa ambigua se in calendario ci sono più appuntamenti simili.

Nel prompt di sistema ho inoltre inserito la data corrente, utile per interpretare espressioni come «domani» o «dopodomani», e le indicazioni sui tool disponibili.

## Il compromesso sulle informazioni mancanti

Nel video ho scelto di configurare l’agente perché non facesse ulteriori domande. In un test ho chiesto di creare un evento senza indicare l’ora: l’agente ha comunque inserito un orario. È una scelta che rende il flusso più immediato, ma significa anche accettare che il sistema possa completare da solo dettagli non specificati.

Se per il proprio uso è più importante evitare appuntamenti con informazioni ipotizzate, si può cambiare l’istruzione e chiedere all’agente di domandare i dettagli mancanti. Lo stesso principio vale per la modifica o la cancellazione: conviene definire un comportamento adatto alle conseguenze di un’operazione sbagliata.

## La risposta su Telegram e i test

Al termine dell’operazione, il workflow invia un messaggio di conferma su Telegram. Durante la costruzione ho riscontrato errori legati alla formattazione Markdown della risposta e ho applicato una pulizia dei caratteri per rendere il messaggio compatibile con la configurazione scelta.

Nella dimostrazione ho provato a creare un evento, modificarne l’orario con un vocale, aggiungere un task e infine cancellare l’evento. Un dettaglio utile: eliminare l’appuntamento non ha eliminato automaticamente anche il task. Per gestire questa seconda operazione sarebbe necessario aggiungere uno strumento dedicato oppure intervenire manualmente.

Una volta pubblicato il workflow, le esecuzioni si controllano nella sezione dedicata di n8n. Questo progetto è una base da adattare alle proprie esigenze: il punto centrale è collegare un’interfaccia semplice, come Telegram, a strumenti che svolgono operazioni concrete, mantenendo visibili i passaggi e verificando i risultati.

## Una sequenza di test per verificare il flusso

Nella dimostrazione ho prima inviato un testo per creare un appuntamento e controllato che comparisse sul calendario. Ho poi inviato un vocale per cambiarne l’orario: questo secondo test attraversava il ramo di download e trascrizione prima di arrivare al tool di modifica. Infine ho chiesto la creazione di un task e la cancellazione dell’evento.

Questi passaggi verificano comportamenti diversi. Una conferma in chat è utile, ma è opportuno confrontarla con Calendar o Tasks per vedere quale operazione è stata realmente eseguita. La cancellazione dell’evento, per esempio, non ha cancellato anche il task associato: nel workflow mostrato le due operazioni erano gestite da strumenti distinti.

Dopo la pubblicazione, nella live ho consultato la sezione **Executions** di n8n per osservare le esecuzioni. È il punto in cui controllare quale ramo è stato percorso e dove si è verificato un errore, anche quando l’editor non mostra più i nodi in movimento durante il test.

**Video di riferimento su Data Masters:** [Video originale su YouTube](https://www.youtube.com/watch?v=jHoNEI-oNH8).

## Continua a leggere

- [Interrogare un database con un agente AI in n8n](03-agente-database-n8n.html)
- [Che cosa fa un Automation Specialist](04-automation-specialist.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
