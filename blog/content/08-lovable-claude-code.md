# Lovable e Claude Code: due modi per passare da un’idea a un’app

Nel video ho confrontato **Lovable** e **Claude Code** usando un progetto di sviluppo come filo conduttore. Entrambi possono aiutare a trasformare un’idea in un **prototipo**, ma richiedono scelte diverse per quanto riguarda configurazione, controllo e lavoro successivo.

## Prima pianificare, poi costruire

Lovable offre un’interfaccia orientata alla creazione di applicazioni tramite richieste in linguaggio naturale. Nella dimostrazione ho distinto una fase di **pianificazione** da quella di costruzione: prima si chiariscono obiettivi e funzionalità, poi si passa all’implementazione. Le domande iniziali aiutano a esplicitare dettagli che spesso nel primo prompt mancano.

Anche con Claude Code ho seguito un processo di chiarimento, usando una skill di brainstorming per raccogliere contesto e definire le scelte del progetto. Il principio è lo stesso: un piano rende più facile individuare incomprensioni prima che diventino codice da correggere.

## Prototipo e progetto da mantenere

Lovable può essere comodo per ottenere rapidamente una prima versione, anche per chi non scrive codice ogni giorno. Quando il progetto richiede integrazioni, autenticazione, dati o distribuzione, però, capire l’architettura diventa importante. Con Claude Code si può lavorare più direttamente sulla **codebase** e sulle configurazioni, a costo di maggiori scelte tecniche.

Nel confronto ho considerato anche un flusso misto: partire da un prototipo e proseguire sul codice con un coding agent. La rapidità iniziale non sostituisce la verifica delle funzionalità e delle configurazioni necessarie per rendere l’applicazione utilizzabile.

## Che cosa chiarire prima di generare

Per confrontare i due strumenti ho usato la stessa idea di piattaforma per lo studio. Nella dimostrazione con Lovable, la fase iniziale ha fatto emergere domande sul pubblico, sulle funzioni e sullo stile dell’interfaccia. Ho chiesto un risultato dall’aspetto più professionale e meno riconducibile a un template generico. Approvare il piano prima della costruzione dava un punto di controllo sulle scelte iniziali.

La generazione ha coinvolto più componenti: database, autenticazione, archiviazione e interfaccia. Durante la live ho sottolineato che il primo risultato può comunque contenere pagine vuote, errori o funzioni da rivedere. Per questo la prova utile non si esaurisce nella schermata iniziale: bisogna aprire le sezioni, seguire i percorsi previsti e verificare cosa succede quando un utente prova davvero a utilizzarli.

## Il controllo successivo con Claude Code

Nel secondo approccio, la skill di brainstorming ha posto domande sul contesto formativo e sulle funzionalità desiderate. Dopo la generazione ho usato un’anteprima per verificare il prodotto e affrontare problemi emersi nel quiz e nella videochiamata. L’agente ha creato un utente di test per eseguire le prove: è un esempio di iterazione, non una garanzia che ogni comportamento sia stato coperto.

Ho chiesto anche un README con componenti e stack e un documento sulle configurazioni necessarie al deployment. Documentare ciò che manca è particolarmente utile quando si passa dal prototipo alla fase successiva: aiuta a distinguere una funzione dimostrata da una dipendenza che deve ancora essere configurata.

## Controllare i componenti del prototipo

Nella prova su Lovable la piattaforma di studio comprendeva più elementi oltre alla pagina iniziale: database, autenticazione, archiviazione e funzionalità dell’app. Durante la live ho sottolineato che possono comparire pagine vuote o errori anche se la prima schermata sembra completa. Un controllo utile consiste nel ripercorrere le operazioni previste per l’utente e verificare ogni schermata collegata al flusso.

Con Claude Code ho affrontato problemi relativi a quiz e videochiamata attraverso un’anteprima. La creazione di un utente di test serviva a osservare il comportamento dell’applicazione, non soltanto il codice generato. A quel punto il feedback poteva essere specifico: quale funzione non si comportava come previsto e in quale punto del percorso.

Il README e le note di deployment raccolgono un altro tipo di informazioni: componenti, stack e impostazioni che serviranno successivamente. Sono utili per riprendere il lavoro, ma vanno confrontati con lo stato effettivo del progetto prima di considerarli una descrizione definitiva.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=NlNx-PaZRoY)

## Continua a leggere

- [Claude Chat, Cowork, Code e Design: come cambiano i flussi di lavoro](06-ecosistema-claude.html)
- [Claude Cowork e Design: dai dati a una dashboard e a un prototipo](11-claude-cowork-design.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
