# Quattro strumenti per una stessa automazione: Manus, Cortex, Make e n8n

Per confrontare **strumenti di automazione** è utile partire dallo stesso problema. Nella live con Giuseppe Mastrandrea abbiamo esplorato **Manus**, **Cortex**, **Make** e **n8n** usando un caso di studio: raccogliere informazioni su attività di ristorazione e preparare bozze di email personalizzate.

## Dal dato alla bozza

Il processo discusso partiva da dati raccolti tramite un servizio esterno e organizzati in un CSV. Un passaggio consisteva nel filtrare i record con un indirizzo email disponibile; un altro nel usare le informazioni raccolte per generare una proposta testuale. Nella dimostrazione le email erano bozze da esaminare.

È importante distinguere ciò che si trova nei dati da ciò che il modello ipotizza: una frase apparentemente personalizzata non è necessariamente un fatto verificato sull’attività. Una **revisione umana** aiuta a correggere contenuti generici o assunzioni non supportate prima di qualunque uso.

## Interfacce e controllo

Gli strumenti presentavano approcci diversi. Manus e Cortex erano mostrati con interfacce orientate alla richiesta e agli agenti; Make e n8n con workflow e passaggi più espliciti. Nel caso di n8n, il ciclo sui record e il prompt per produrre le bozze erano parte della configurazione visibile.

La scelta dipende dal livello di controllo necessario, dalle integrazioni disponibili e dal lavoro richiesto per configurarle. Anche la gestione dei dati conta: quando entrano in gioco servizi terzi, è necessario capire dove passano le informazioni e quali condizioni si applicano.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=Ony7sNkwvKM)

## Continua a leggere

- [Che cosa fa un Automation Specialist](04-automation-specialist.html)
- [Gestire Google Calendar da Telegram con un agente AI e n8n](02-agente-calendar-n8n.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
