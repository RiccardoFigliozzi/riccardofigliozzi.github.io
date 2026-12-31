# Agenti AI in locale: da dove iniziare

Eseguire un **agente AI** sul proprio computer permette di sperimentare con modelli e strumenti senza affidare necessariamente ogni passaggio a un servizio remoto. Nella live ho mostrato alcune prove con agenti e **modelli locali**, confrontandole con l’esperienza di strumenti cloud.

## Modello e agente non sono la stessa cosa

Il modello genera risposte; un agente può usarlo insieme a strumenti per svolgere una sequenza di azioni. Nell’esempio discusso, l’agente poteva leggere file e mantenere una memoria delle sessioni. Perché funzioni, il modello scelto deve supportare le operazioni richieste, incluso l’uso degli strumenti quando previsto.

Tra gli strumenti presentati c’era Hermes Agent, utilizzabile con modelli locali. Nella dimostrazione ho discusso anche la possibilità di conservare una **memoria persistente** e di collegare l’agente a canali di messaggistica, ad esempio installandolo su un server. Un server remoto, però, è una scelta diversa dall’esecuzione sul proprio computer: la posizione dei dati va valutata in base alla configurazione effettiva.

## Il limite pratico: le risorse

La scelta del modello dipende dall’**hardware** e dal tempo a disposizione. In una prova con un modello più grande, l’esecuzione è diventata tanto lenta da rendere poco utile attendere il completamento. Questo è un confronto da fare sul proprio caso d’uso: un modello che entra in memoria non è necessariamente abbastanza veloce per il lavoro quotidiano.

## Un esperimento alla volta

Per iniziare conviene scegliere un compito delimitato, osservare quali file e strumenti sono accessibili e confrontare qualità e tempi con quelli di altre soluzioni. Locale può offrire maggiore controllo sull’ambiente, ma **permessi**, connessioni e servizi configurati restano parte del progetto.

## Un brief come banco di prova

Per confrontare i modelli ho usato tre documenti con ruoli diversi: un brief del cliente, un piano tecnico e un registro dei rischi. La richiesta era produrre un **brief operativo per una revisione interna**, mettendo in evidenza informazioni, rischi e azioni. Prima ho creato un risultato di riferimento con uno strumento cloud; poi ho ripetuto il compito con l’agente e modelli locali.

Questo tipo di prova è più informativo di una domanda generica in chat. Per confrontare due risultati bisogna controllare che abbiano ricevuto gli stessi documenti, che siano stati letti e che il brief non trascuri una fonte importante. Nel video ho mostrato il piano di lavoro dell’agente e il ricorso a un’operazione di lettura dei file. Un testo scorrevole, da solo, non dimostra che ogni documento sia stato interpretato correttamente.

## Modelli locali, componenti e integrazioni

Il termine «locale» va riferito alle singole componenti. Il modello può girare sul computer, ma l’agente può avere plugin, connettori o servizi che introducono comunicazioni esterne. Allo stesso modo, installare l’agente su una VPS può renderlo raggiungibile per un bot di messaggistica, ma significa spostare l’esecuzione su un server remoto. Prima di scegliere l’architettura conviene individuare dove risiedono modello, memoria, file e servizi collegati.

Nelle prove ho mostrato anche un piccolo CRM locale generato da un modello, con operazioni sui contatti ed esportazione. Il confronto con un risultato ottenuto tramite un altro modello riguardava sia la velocità sia l’output. È un modo pratico per valutare l’intero compito: non solo se il modello parte, ma se completa le azioni richieste in un tempo accettabile e produce qualcosa che può essere verificato.

## Cosa confrontare nel brief

Nel test con i tre documenti, il risultato di riferimento e quello locale dovevano affrontare lo stesso compito: leggere il brief del cliente, il piano tecnico e il registro dei rischi per preparare una revisione interna. La comparazione può partire da domande semplici: il risultato identifica i rischi presenti nei documenti? Distingue ciò che è scritto dalle azioni suggerite? Riporta elementi sufficienti perché chi legge possa tornare alla fonte?

Nella live ho mostrato che l’agente pianificava la lettura e richiamava uno strumento per aprire i file. È utile controllare quel passaggio prima ancora di discutere la qualità della sintesi: se un allegato non è stato letto, anche un testo ben scritto può essere incompleto. Nel confronto dei tempi va considerata l’intera operazione, compresa l’attesa per il caricamento del modello.

L’esperimento con il CRM proponeva un altro criterio: le funzioni dichiarate devono essere provate. Aggiungere, modificare o esportare contatti sono operazioni diverse; il fatto che l’interfaccia mostri un pulsante non dimostra da solo che ogni azione funzioni.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=A8IH7335DGc)

## Continua a leggere

- [Interrogare un database con un agente AI in n8n](03-agente-database-n8n.html)
- [OpenClaw e agenti AI: autonomia, integrazioni e sicurezza](12-openclaw-agenti-sicurezza.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
