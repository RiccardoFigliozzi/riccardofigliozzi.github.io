# Interrogare un database con un agente AI in n8n

Cosa succede se colleghiamo un **agente AI** a un **database** e gli permettiamo di usare anche API e **ricerca web**? Nel video ho costruito un **workflow in n8n** per esplorare questa possibilità, partendo da una chat e arrivando a un agente capace di scegliere tra più strumenti.

La dimostrazione usa un database pubblico legato alla ricerca sull’RNA. Il principio si può applicare anche ad altri contesti: dare all’agente accesso a informazioni strutturate, spiegargli quali strumenti ha a disposizione e osservare come li usa per rispondere.

## Dalla chat all’agente

Il punto di ingresso del workflow è un messaggio inviato nella chat di n8n. Il messaggio viene passato a un nodo AI Agent, collegato a un modello linguistico e configurato con un prompt di sistema.

Nel prompt assegno all’agente il compito di lavorare con il database e indico i tool disponibili. Questo passaggio serve a chiarire il ruolo di ciascuno strumento: l’agente non deve soltanto generare una risposta, ma può richiedere informazioni alle fonti collegate.

Nel video ho iniziato con un modello OpenAI e ho poi mostrato la possibilità di collegare un modello locale tramite Ollama. Cambiare modello permette di confrontare comportamenti e risultati, tenendo conto delle risorse disponibili sulla propria macchina.

## Tre strumenti per esplorare il database

Per interagire con **PostgreSQL** ho collegato più nodi con compiti distinti:

- un tool per ottenere l’elenco delle tabelle, escludendo quelle di sistema;
- un tool per recuperare informazioni sulla struttura di una tabella;
- un tool che riceve dall’agente una **query SQL** da eseguire.

Questa divisione permette di affrontare il problema per passaggi. Prima di interrogare una tabella, per esempio, è utile sapere che cosa contiene e quali campi sono disponibili. L’agente può quindi usare le informazioni sullo schema per costruire una richiesta più pertinente.

Il test ha anche mostrato un limite: alla richiesta di elencare tutte le tabelle, la risposta non le riportava integralmente. Per questo è utile ispezionare direttamente gli output dei nodi e confrontarli con la risposta finale, soprattutto quando completezza e precisione contano.

## Aggiungere memoria, API e ricerca web

Nel workflow ho inserito una memoria semplice per mantenere una finestra della conversazione. Questo consente all’agente di considerare i messaggi precedenti nelle domande successive, entro i limiti della configurazione scelta.

Il database non era l’unica fonte disponibile. Ho aggiunto un nodo HTTP per interrogare un’API del servizio usato nella dimostrazione e un tool di ricerca web tramite SerpApi. In questo modo l’agente poteva ricorrere a strumenti diversi secondo la domanda ricevuta.

Un dettaglio emerso nei test è che la presenza di un tool non garantisce che l’agente lo usi: a una domanda sull’RNA, per esempio, non ha necessariamente attivato la ricerca web. Osservare l’esecuzione aiuta a capire quali fonti sono state effettivamente consultate, invece di dedurlo soltanto dal testo della risposta.

## Cosa verificare nei test

L’interfaccia di n8n permette di osservare input, output e strumenti coinvolti in un’esecuzione. Nel caso mostrato, questo è utile per capire se una risposta deriva da una query, da un’API o da una ricerca, e per individuare risultati parziali o errori.

La possibilità di generare SQL con un modello rende il workflow flessibile, ma non elimina il bisogno di verificare le query e i risultati. La dimostrazione parte da un database pubblico; per applicare un flusso simile a dati aziendali bisogna progettare con attenzione quali dati e operazioni rendere disponibili.

L’esperimento mostra soprattutto un modo di costruire sistemi agentici a partire da componenti separati: una chat, un modello, una memoria e strumenti con responsabilità definite. Da qui si può procedere per piccoli passi, testando le domande che il sistema deve saper gestire e confrontando il risultato con le fonti effettivamente interrogate.

## Una conversazione che mette alla prova lo schema

Il primo test con i tool PostgreSQL consisteva nel chiedere quali tabelle fossero disponibili. L’agente ha interrogato il nodo dedicato allo schema, ma la sua risposta testuale non riportava l’elenco completo. Ho quindi confrontato il riepilogo con l’output disponibile nell’esecuzione: un risultato parziale può dipendere dal modo in cui l’agente ha riassunto i dati, anche se il nodo ha restituito più informazioni.

La memoria è stata poi usata per mantenere una parte della cronologia della conversazione. Questo consente di porre una domanda successiva senza ripetere tutto, ma non sostituisce una verifica delle fonti consultate. Allo stesso modo, l’API della fonte e lo strumento di ricerca web erano opzioni aggiuntive: la loro presenza non significa che siano stati chiamati in ogni risposta.

Per valutare il workflow conviene quindi osservare tre livelli distinti: la richiesta inviata, i tool effettivamente chiamati con i loro output e la risposta finale. Questa separazione aiuta a capire se il problema nasce dalla fonte, dalla query o dal riepilogo prodotto dall’agente.

**Video di riferimento su Data Masters:** [Video originale su YouTube](https://www.youtube.com/watch?v=Z0VEhr8Jk00).

## Continua a leggere

- [Gestire Google Calendar da Telegram con un agente AI e n8n](02-agente-calendar-n8n.html)
- [Analizzare un e-commerce con SQL e business intelligence](09-sql-ecommerce.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
