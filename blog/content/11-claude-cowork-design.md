# Claude Cowork e Design: dai dati a una dashboard e a un prototipo

Nella live ho esplorato due attività diverse: usare **Claude Cowork** per lavorare su dati e documenti e usare **Claude Design** per impostare un’interfaccia. Il punto comune è trasformare una richiesta in una sequenza di lavoro verificabile.

## Analizzare file con Cowork

Nell’esempio ho assegnato a Cowork una cartella contenente dati e chiesto di produrre analisi, report e **dashboard**. Il risultato includeva filtri e una visualizzazione delle attività organizzata come una **bacheca Kanban**. Il sistema ha lavorato per fasi, rendendo visibili i passaggi durante l’esecuzione.

Un output apparentemente completo va comunque controllato: quali file sono stati letti? Le metriche rispecchiano i dati? I filtri funzionano? È utile tornare in conversazione con correzioni puntuali e verificare la nuova versione.

## Preparare l’ambiente

Durante una prova ho incontrato problemi nella configurazione dell’**ambiente**. Ho mostrato come controllare la disponibilità dello spazio e verificare che l’ambiente necessario alle operazioni fosse utilizzabile. Un controllo iniziale può evitare tentativi ripetuti e consumo inutile di risorse.

## Progettare con Design

Design affronta invece un problema visivo: definire struttura, componenti e aspetto di un’interfaccia. Le domande iniziali aiutano a precisare il contesto prima di generare una proposta. Che si tratti di un report o di un mockup, il lavoro non finisce con la prima generazione: osservare il risultato, chiarire cosa non funziona e iterare fa parte del processo.

## Preparare la cartella e controllare il piano

Nel caso mostrato ho dato a Cowork una cartella locale che conteneva CSV. Prima dell’accesso, l’interfaccia avvertiva che l’applicazione avrebbe potuto operare sui file della cartella. Questo dettaglio cambia il modo di preparare il lavoro: conviene sapere quali documenti sono inclusi e quali autorizzazioni si concedono. Nel video ho mostrato la scelta tra approvare una singola operazione e consentire comportamenti più automatici.

La richiesta comprendeva analisi dei dati, produzione di un report e successiva dashboard. Cowork ha organizzato il compito in passaggi. Un piano aiuta a vedere che cosa il sistema intende fare, ma va letto insieme ai risultati: se il report usa un indicatore inatteso o un filtro non restituisce i valori previsti, occorre tornare sulla richiesta e controllare i dati di partenza.

## Iterare sulla dashboard e affrontare gli errori

Dopo il report, ho chiesto una dashboard con filtri per anno e metrica, ad esempio fatturato e ordini. In una fase successiva ho richiesto una vista Kanban per organizzare le attività nei mesi successivi. La sequenza mostra un vantaggio del lavoro iterativo: si può partire dall’analisi, verificare ciò che emerge e aggiungere un’interfaccia solo quando è chiaro quali informazioni devono comparire.

Nel corso della prova l’ambiente di esecuzione non era pronto. Ho mostrato la verifica dello spazio disponibile e il controllo della possibilità di usare l’ambiente necessario alle librerie. Se l’applicazione ripete tentativi senza progredire, può essere utile interrompere e controllare queste condizioni prima di continuare: è diverso dal chiedere semplicemente un altro output.

## Quali risultati chiedere e come verificarli

Nella prova sui CSV, il report doveva spiegare i passaggi dell’analisi e raccogliere informazioni rilevanti; solo in seguito ho chiesto una dashboard. Separare le richieste consente di controllare una prima versione prima di aggiungere filtri, grafici e viste operative. Se la dashboard mostra fatturato e ordini, per esempio, il lettore deve poter capire a quali dati e periodo si riferiscono quelle misure.

La vista Kanban è stata aggiunta dopo la dashboard, con attività distribuibili nel tempo. Anche qui è utile distinguere una proposta generata da un piano già approvato: prima di usarla occorre controllare attività, priorità e date. La dimostrazione di Design affrontava invece l’aspetto dell’interfaccia; è una fase diversa dal verificare la correttezza dei dati nel report.

I controlli sull’ambiente mostravano un ultimo aspetto pratico: se non c’è spazio sufficiente o l’ambiente non è pronto, l’attività può fermarsi prima dell’analisi. Verificare questi prerequisiti e i permessi della cartella aiuta a capire se il problema riguarda la configurazione oppure il contenuto della richiesta.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=qyRQ-9vISag)

## Continua a leggere

- [Claude Chat, Cowork, Code e Design: come cambiano i flussi di lavoro](06-ecosistema-claude.html)
- [Lovable e Claude Code: due modi per passare da un’idea a un’app](08-lovable-claude-code.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
