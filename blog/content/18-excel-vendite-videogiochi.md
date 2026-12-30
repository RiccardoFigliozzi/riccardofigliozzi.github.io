# Analizzare le vendite di videogiochi con Excel

In questa esercitazione ho usato un dataset di **vendite di videogiochi** per mostrare un percorso introduttivo in **Excel**: importare, controllare, aggregare e visualizzare i dati.

## Controllare i dati importati

Il dataset comprendeva titoli, piattaforme, anni e misure di vendita. Durante l’esplorazione abbiamo incontrato **valori mancanti** nell’anno e un problema di interpretazione dei tipi: il nome di una piattaforma numerica poteva essere trattato come numero, pur rappresentando una categoria. Impostare il tipo corretto evita aggregazioni fuorvianti.

Per gli anni mancanti abbiamo discusso più possibilità, dal recupero dell’informazione alla conservazione del valore mancante con una nota. Sostituirlo con una media può sembrare comodo, ma introduce un’informazione inventata: la scelta va motivata in base all’analisi.

## Tabelle pivot e grafici

Le **tabelle pivot** permettono di riassumere rapidamente le vendite per piattaforma, anno o titolo. Si possono cambiare campi e aggregazioni, ad esempio dalla somma alla media, verificando ogni volta che la misura abbia senso per la domanda.

Dai riepiloghi si possono creare grafici e disporli in una **dashboard**. La forma visiva aiuta a confrontare le categorie, ma il risultato resta legato ai controlli fatti prima: un grafico ordinato non corregge dati importati o interpretati male.

[Guarda il video su Data Masters](https://www.youtube.com/watch?v=-rLVr7bMpm4)

## Continua a leggere

- [Una dashboard sulle vendite di videogiochi con Looker Studio](17-looker-videogiochi.html)
- [Data visualization con Python: scegliere il grafico giusto](14-data-visualization-python.html)

Scopri anche i miei [servizi di consulenza e formazione](../index.html#services).
