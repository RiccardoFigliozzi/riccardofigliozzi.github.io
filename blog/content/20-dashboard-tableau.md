# Creare una dashboard sportiva con Tableau

**Tableau** permette di combinare fogli, grafici e filtri in una **dashboard interattiva**. Nella live ho mostrato un esempio basato su dati di giocatori, passando da singole visualizzazioni a una pagina organizzata per la lettura.

## Costruire i fogli

Il lavoro parte dalla scelta delle **misure e delle dimensioni**. Nell’esempio ho creato una tabella con statistiche dei giocatori e indicatori dedicati a gol, assist e minuti. Dare nomi riconoscibili ai fogli aiuta a ritrovarli quando si compone la dashboard.

Ho applicato anche un **filtro** per concentrarmi su un gruppo di giocatori. Duplicare un foglio può essere utile quando si vuole mantenere la stessa impostazione e sostituire soltanto la misura, ma occorre controllare che il filtro resti coerente con l’indicatore.

## Comporre la dashboard

Una volta preparati i fogli, li ho inseriti in **contenitori** della dashboard. Un contenitore orizzontale, per esempio, permette di affiancare i KPI e distribuirli in modo uniforme. Titoli e formattazione possono poi essere adattati per rendere chiara la gerarchia della pagina.

La parte estetica conta, ma viene dopo la verifica dei dati e delle aggregazioni: un indicatore ben posizionato deve anche misurare ciò che il lettore pensa che misuri. Il risultato migliore nasce dall’equilibrio tra chiarezza della domanda, correttezza dei calcoli e leggibilità.

## Costruire e ordinare una prima vista

La dimostrazione partiva da dati sui giocatori. In Tableau ho selezionato i campi necessari a una prima visualizzazione e mostrato come applicare un filtro per restringere il numero di nomi, ad esempio ai primi dieci. Un elenco filtrato va poi ordinato secondo la misura che interessa: un top per gol non coincide necessariamente con un top per minuti giocati.

Ho anche mostrato il cambio di orientamento di un grafico a barre. L’operazione può sembrare estetica, ma influenza la leggibilità: quando i nomi sono lunghi, le barre orizzontali possono lasciare più spazio alle etichette. La scelta va comunque controllata rispetto alla misura rappresentata e ai filtri attivi.

## KPI, dettagli e contenitori

Per gli indicatori ho creato fogli separati, ad esempio per gol, assist e minuti, assegnando nomi riconoscibili. Duplicare un foglio può accelerare la costruzione di un indicatore simile, ma richiede di verificare che filtri e aggregazioni ereditati siano ancora appropriati. Anche i dettagli mostrati passando il puntatore possono aiutare, purché il lettore capisca a quale elemento si riferiscono.

Nella dashboard ho usato contenitori verticali e orizzontali per disporre titolo, KPI e grafici. Un contenitore orizzontale permette di affiancare gli indicatori e distribuirli in modo uniforme; uno verticale aiuta a organizzare blocchi successivi. Nella live ho infine modificato etichette e colori, per esempio associando i cartellini alle rispettive tonalità. Sono dettagli utili quando rafforzano la lettura, dopo aver controllato i dati sottostanti.

## Dalla selezione dei giocatori alla dashboard

Nel foglio iniziale ho applicato un filtro sui giocatori e mostrato l’ordinamento crescente o decrescente. Se si seleziona un gruppo «top», occorre chiarire secondo quale misura viene definito: il filtro e la misura visualizzata concorrono entrambi al risultato. Il cambio tra barre verticali e orizzontali consente poi di adattare la vista allo spazio e alle etichette.

Un secondo esempio riguardava i cartellini. Ho mostrato come cambiare tipo di grafico e colori, mantenendo le stesse misure. La differenza importante è la domanda che la vista aiuta a porre: una rappresentazione può rendere immediato il confronto tra categorie, un’altra evidenziare meglio la distribuzione. Il tooltip può aggiungere dettagli, ma non dovrebbe essere l’unico luogo in cui chiarire una misura fondamentale.

Infine, nella pagina della dashboard, ho inserito i fogli in contenitori. La disposizione verticale organizza i blocchi dall’alto in basso; quella orizzontale affianca, per esempio, i KPI. Controllare la dimensione dei fogli e rimuovere titoli ripetitivi rende più chiaro il percorso di lettura senza modificare i calcoli.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=Kzc2-YTEC4s)

## Continua a leggere

- [Data analysis e business intelligence con Looker Studio](21-looker-studio-calcio.html)
- [Una dashboard sulle vendite di videogiochi con Looker Studio](17-looker-videogiochi.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
