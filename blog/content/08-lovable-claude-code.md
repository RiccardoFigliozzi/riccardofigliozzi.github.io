# Lovable e Claude Code: due modi per passare da un’idea a un’app

Nel video ho confrontato **Lovable** e **Claude Code** usando un progetto di sviluppo come filo conduttore. Entrambi possono aiutare a trasformare un’idea in un **prototipo**, ma richiedono scelte diverse per quanto riguarda configurazione, controllo e lavoro successivo.

## Prima pianificare, poi costruire

Lovable offre un’interfaccia orientata alla creazione di applicazioni tramite richieste in linguaggio naturale. Nella dimostrazione ho distinto una fase di **pianificazione** da quella di costruzione: prima si chiariscono obiettivi e funzionalità, poi si passa all’implementazione. Le domande iniziali aiutano a esplicitare dettagli che spesso nel primo prompt mancano.

Anche con Claude Code ho seguito un processo di chiarimento, usando una skill di brainstorming per raccogliere contesto e definire le scelte del progetto. Il principio è lo stesso: un piano rende più facile individuare incomprensioni prima che diventino codice da correggere.

## Prototipo e progetto da mantenere

Lovable può essere comodo per ottenere rapidamente una prima versione, anche per chi non scrive codice ogni giorno. Quando il progetto richiede integrazioni, autenticazione, dati o distribuzione, però, capire l’architettura diventa importante. Con Claude Code si può lavorare più direttamente sulla **codebase** e sulle configurazioni, a costo di maggiori scelte tecniche.

Nel confronto ho considerato anche un flusso misto: partire da un prototipo e proseguire sul codice con un coding agent. La rapidità iniziale non sostituisce la verifica delle funzionalità e delle configurazioni necessarie per rendere l’applicazione utilizzabile.

## Cosa è stato costruito nella prova

Il progetto confrontato nella live era una piattaforma per lo studio. Nella prova con Lovable, dopo una fase di domande e approvazione del piano, il sistema ha predisposto un database con Supabase e componenti per autenticazione e archiviazione. Il risultato iniziale ha comunque richiesto controlli e modifiche: una pagina generata o una configurazione proposta non garantiscono da sole che tutte le funzioni siano complete.

Nella prova con Claude Code ho usato una skill di brainstorming per chiarire il contesto e poi verificato il comportamento dell’applicazione attraverso un’anteprima. Tra i passaggi mostrati c’erano la creazione di un utente di test e la correzione di problemi in funzionalità come quiz e videochiamata.

Infine ho chiesto di documentare **stack e architettura** e di preparare indicazioni per il deployment. Il documento elencava configurazioni ancora necessarie, tra cui database, autenticazione e storage: un piano di pubblicazione è utile, ma non equivale a un’app già pronta per la produzione.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=NlNx-PaZRoY)

## Continua a leggere

- [Claude Chat, Cowork, Code e Design: come cambiano i flussi di lavoro](06-ecosistema-claude.html)
- [Claude Cowork e Design: dai dati a una dashboard e a un prototipo](11-claude-cowork-design.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
