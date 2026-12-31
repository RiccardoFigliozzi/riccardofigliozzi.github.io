# Quattro strumenti per una stessa automazione: Manus, Cortex, Make e n8n

Per confrontare **strumenti di automazione** è utile partire dallo stesso problema. Nella live con Giuseppe Mastrandrea abbiamo esplorato **Manus**, **Cortex**, **Make** e **n8n** usando un caso di studio: raccogliere informazioni su attività di ristorazione e preparare bozze di email personalizzate.

## Dal dato alla bozza

Il processo discusso partiva da dati raccolti tramite un servizio esterno e organizzati in un CSV. Un passaggio consisteva nel filtrare i record con un indirizzo email disponibile; un altro nel usare le informazioni raccolte per generare una proposta testuale. Nella dimostrazione le email erano bozze da esaminare.

È importante distinguere ciò che si trova nei dati da ciò che il modello ipotizza: una frase apparentemente personalizzata non è necessariamente un fatto verificato sull’attività. Una **revisione umana** aiuta a correggere contenuti generici o assunzioni non supportate prima di qualunque uso.

## Interfacce e controllo

Gli strumenti presentavano approcci diversi. Manus e Cortex erano mostrati con interfacce orientate alla richiesta e agli agenti; Make e n8n con workflow e passaggi più espliciti. Nel caso di n8n, il ciclo sui record e il prompt per produrre le bozze erano parte della configurazione visibile.

La scelta dipende dal livello di controllo necessario, dalle integrazioni disponibili e dal lavoro richiesto per configurarle. Anche la gestione dei dati conta: quando entrano in gioco servizi terzi, è necessario capire dove passano le informazioni e quali condizioni si applicano.

## Come è stato preparato il caso di studio

La prova partiva da un insieme di attività di ristorazione e dall’idea di preparare una proposta di automazione personalizzata. I dati raccolti tramite un servizio esterno potevano includere nome dell’attività, informazioni aggiuntive e, quando disponibile, un indirizzo email. Prima di generare le bozze era necessario decidere quali record avessero le informazioni minime per essere elaborati.

Nel confronto con Manus è emerso un limite concreto della configurazione mostrata: il connettore diretto al servizio di raccolta non era disponibile nell’interfaccia usata. È stato quindi discusso il passaggio dei dati tramite file, caricato nella conversazione o raggiungibile da Drive. Nella demo sono state create bozze in Gmail tramite un’integrazione; la creazione della bozza è distinta dall’invio e consente una revisione.

## Confrontare controllo e consumo

Con Cortex ho mostrato il caricamento del CSV e il filtro sui record che contenevano un’email. In n8n il procedimento rendeva visibili il ciclo sui record, i campi usati e le istruzioni al modello. Il prompt chiedeva di adattare la proposta al destinatario, ma il testo generato doveva comunque essere letto: informazioni vaghe o supposizioni non verificate possono apparire persuasive senza essere corrette.

Nella discussione su Make abbiamo considerato anche il costo di eseguire operazioni su più record e il consumo legato al modello. Non è un confronto di prezzi validi per sempre: piani e tariffe cambiano. Il metodo utile è misurare su un piccolo campione quante operazioni vengono eseguite, quale output viene prodotto e quali interventi umani restano necessari.

## Che cosa cambia tra i quattro strumenti

Nella demo con Manus, una parte della difficoltà era portare nel sistema i dati raccolti, perché nell’interfaccia mostrata non era disponibile il connettore diretto al servizio usato. Il file poteva essere caricato o reso accessibile tramite Drive. L’integrazione con Gmail serviva a creare bozze: questo passaggio va distinto sia dalla generazione del testo sia da un eventuale invio.

Cortex riceveva il CSV e filtrava i record con email prima di produrre proposte. In Make, nella prova di Giuseppe, la presenza di integrazioni e la possibilità di osservare esecuzioni ed errori rendevano il flusso più controllabile. In n8n ho mostrato un ciclo che passava i dati di ciascuna attività al modello insieme a istruzioni sul destinatario e sul contenuto della proposta.

Il confronto è legato alle configurazioni e alle versioni presentate nella live. Per scegliere nel proprio contesto conviene ripetere lo stesso compito con un piccolo campione: controllare facilità di accesso ai dati, qualità delle bozze, interventi necessari e operazioni consumate. Una classifica generica dice meno di un test sul processo che si vuole realmente gestire.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=Ony7sNkwvKM)

## Continua a leggere

- [Che cosa fa un Automation Specialist](04-automation-specialist.html)
- [Gestire Google Calendar da Telegram con un agente AI e n8n](02-agente-calendar-n8n.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
