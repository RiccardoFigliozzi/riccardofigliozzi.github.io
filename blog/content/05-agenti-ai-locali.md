# Agenti AI in locale: da dove iniziare

Eseguire un **agente AI** sul proprio computer permette di sperimentare con modelli e strumenti senza affidare necessariamente ogni passaggio a un servizio remoto. Nella live ho mostrato alcune prove con agenti e **modelli locali**, confrontandole con l’esperienza di strumenti cloud.

## Modello e agente non sono la stessa cosa

Il modello genera risposte; un agente può usarlo insieme a strumenti per svolgere una sequenza di azioni. Nell’esempio discusso, l’agente poteva leggere file e mantenere una memoria delle sessioni. Perché funzioni, il modello scelto deve supportare le operazioni richieste, incluso l’uso degli strumenti quando previsto.

Tra gli strumenti presentati c’era Hermes Agent, utilizzabile con modelli locali. Nella dimostrazione ho discusso anche la possibilità di conservare una **memoria persistente** e di collegare l’agente a canali di messaggistica, ad esempio installandolo su un server. Un server remoto, però, è una scelta diversa dall’esecuzione sul proprio computer: la posizione dei dati va valutata in base alla configurazione effettiva.

## Il limite pratico: le risorse

La scelta del modello dipende dall’**hardware** e dal tempo a disposizione. In una prova con un modello più grande, l’esecuzione è diventata tanto lenta da rendere poco utile attendere il completamento. Questo è un confronto da fare sul proprio caso d’uso: un modello che entra in memoria non è necessariamente abbastanza veloce per il lavoro quotidiano.

## Un esperimento alla volta

Per iniziare conviene scegliere un compito delimitato, osservare quali file e strumenti sono accessibili e confrontare qualità e tempi con quelli di altre soluzioni. Locale può offrire maggiore controllo sull’ambiente, ma **permessi**, connessioni e servizi configurati restano parte del progetto.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=A8IH7335DGc)

## Continua a leggere

- [Interrogare un database con un agente AI in n8n](03-agente-database-n8n.html)
- [OpenClaw e agenti AI: autonomia, integrazioni e sicurezza](12-openclaw-agenti-sicurezza.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
