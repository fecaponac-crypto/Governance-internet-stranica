# Specifikacija projekta — Data Governance Signal

> Naziv: **Data Governance Signal** (datagovernancesignal.com)
> Podnaslov: *What matters in data governance, and why.*
> Status: v0.2 — naziv odabran, katalog izvora v0.1 izrađen
> Jezik portala: engleski · Jezik projektne dokumentacije: hrvatski

---

## 1. Dogovorene odluke

| # | Tema | Odluka |
|---|------|--------|
| 1 | Niša | Uži fokus na **Data Governance**, uz zasebnu širu rubriku **Data & AI** |
| 2 | Cilj | **Portal kojem se vjeruje** u području Data Governancea; dugoročno **prihod** |
| 3 | Redoslijed | **Portal je glavni proizvod.** Prijava na newsletter postoji od prvog dana, a slanje počinje kad se skupi publika |
| 4 | Tehnologija | **Kod** (statična stranica + automatizacija na GitHubu) |
| 5 | Uredničko vrijeme | Nije ograničenje: svaka vijest prolazi ručno odobrenje |
| 6 | Proračun | Do ~30 € mjesečno u prvoj fazi |
| 7 | AI | Ništa se ne objavljuje bez odobrenja urednika; uloga AI-ja je javno navedena |
| 8 | Naziv i domena | **Data Governance Signal**, `datagovernancesignal.com` (kratko: DG Signal) |
| 10 | Newsletter | **Za sada bez newslettera** (odluka 28. 10. 2026.): portal ne prikuplja e-mail adrese; umjesto prijave svugdje je kontakt s urednikom. **Odluka o uvođenju nakon 4 tjedna od lansiranja (~27. 11.)** prema posjetima (Web Analytics, trend), povratnim posjetima, javljanjima čitatelja i 👍/👎; prije uvođenja riješiti voditelja obrade (Privacy). Vraća se postavkom `SITE.newsletter = true` |
| 9 | Jezik | **Samo engleski** (odluka 27. 10. 2026.). Drugi jezik tek ako analitika nakon 2–3 mjeseca pokaže veliku jezičnu skupinu čitatelja (npr. >20 %); tada prvo newsletter na tom jeziku. Hrvatsko tržište eventualno kao zaseban projekt, ne prijevod portala |

---

## 2. Vizija

> **Misija (25. 10. 2026.):** jedini izvor koji spaja **regulaciju, AI governance i praktični data management** (MDM, kvaliteta podataka, metapodaci i katalozi) za ljude koji to provode u organizacijama. Svaka vijest odgovara na tri pitanja: što se promijenilo, je li to već obveza, što treba provjeriti.
>
> *Mission (EN):* Regulation, AI governance and practical data management — connected, for the people who make it work.
>
> **Cilj:** biti br. 1 u toj niši po povjerenju i korisnosti. Mjerila su u odjeljku 11.

Međunarodni stručni portal na engleskom koji prati područje Data Governancea, izdvaja ono što je stvarno važno i objašnjava **zašto je važno i na koga utječe**.

Ne natječemo se brojem objava. Natječemo se:
- **pouzdanošću**: svaka vijest ima izvor, a sažetak je provjeren,
- **uštedom vremena**: urednički odabir umjesto poplave vijesti,
- **kontekstom**: poslovni utjecaj, pogođeno područje governancea, povezane vijesti.

## 3. Publika

**Primarna publika (uži fokus):**
- voditelji Data Governancea i Data Management uredi
- Chief Data Officeri (CDO) i Chief Data & Analytics Officeri
- data stewardi i data owneri
- stručnjaci za privatnost, usklađenost i rizike (DPO, compliance, risk)
- konzultanti za podatke i upravljanje podacima

**Sekundarna publika (širi dio):**
- data arhitekti, data inženjeri, analitičari i AI/ML timovi koje zanima governance kontekst

## 4. Struktura sadržaja

### 4.1 Uži fokus — Data Governance (glavne kategorije)

| Kategorija (EN) | Što pokriva |
|-----------------|-------------|
| Governance Strategy & Operating Models | okviri (DAMA-DMBOK, DCAM…), organizacija, uloge, zrelost |
| Data Quality | alati, metodologije, mjerenje kvalitete, incidenti |
| Metadata, Catalogs & Lineage | data katalozi, poslovni rječnici, lineage, data marketplace |
| Privacy & Data Protection | GDPR, prava ispitanika, anonimizacija, privacy engineering |
| Regulation & Compliance | EU AI Act, Data Act, Data Governance Act, DORA, NIS2, sektorski propisi |
| AI Governance | upravljanje AI modelima, odgovorni AI, AI rizici, standardi (ISO/IEC 42001) |
| Master & Reference Data | MDM, referentni podaci, data products |
| Security & Access | upravljanje pristupom, klasifikacija podataka, DSPM |
| Vendors & Market | lansiranja proizvoda, akvizicije, investicije, analitička izvješća |

### 4.2 Šira rubrika — Data & AI
- Data Platforms & Architecture (lakehouse, data mesh, data fabric)
- Analytics & BI
- AI Industry (samo vijesti s utjecajem na podatke i governance)

Šira rubrika ima **viši prag relevantnosti** kako ne bi zagušila glavni fokus.

### 4.3 Vrste sadržaja (oznake)
`Regulation` · `Product launch` · `Acquisition / Funding` · `Research / Report` · `Standard / Framework` · `Case study` · `Incident / Fine` · `Event`

### 4.4 Format vijesti

Svaka objavljena vijest ima:

1. **Naslov**: vlastiti, informativan, bez clickbaita
2. **Sažetak**: 80–150 riječi, vlastitim riječima
3. **Why it matters**: 2–4 rečenice o poslovnom značenju
4. **Governance area affected**: jedna ili više kategorija iz 4.1
5. **Who should care**: uloge na koje vijest utječe (npr. CDO, DPO, steward)
6. **Importance**: 1–5 (urednička ocjena, AI predlaže)
7. **Sources**: svi izvori s poveznicama i originalnim datumom
8. **Related**: povezane ranije vijesti

Točke 3–5 su naša razlika u odnosu na generičke agregatore.

## 5. Načela povjerenja (urednička politika)

Budući da je glavni cilj **portal kojem se vjeruje**, ova pravila vrijede od prvog dana i bit će javno objavljena na stranici *Editorial Policy*:

1. **Izvor uz svaku vijest**: uvijek poveznica na original; primarni izvori imaju prednost pred prepričavanjem.
2. **Ljudsko odobrenje**: AI priprema nacrte, a urednik odobrava, uređuje ili odbacuje svaku objavu.
3. **Transparentnost o AI-ju**: jasno navedeno kako se AI koristi u pripremi sadržaja.
4. **Bez kopiranja**: samo vlastiti sažeci, bez preuzimanja cijelih tekstova i tuđih slika.
5. **Ispravci**: javna politika ispravaka; ispravljeni članci imaju vidljivu napomenu.
6. **Odvojenost komercijalnog sadržaja**: sponzorirani sadržaj uvijek je jasno označen i nikad ne utječe na uredničku ocjenu važnosti ni na redoslijed vijesti.
7. **Neovisnost o dobavljačima**: vijesti o dobavljačima ocjenjuju se po stvarnom utjecaju, a ne po njihovom marketingu.

## 6. Model prihoda (faze)

Prihod dolazi **nakon** što portal ima publiku i ugled. Prerana komercijalizacija ugrožava povjerenje.

| Faza | Uvjet | Izvor prihoda |
|------|-------|---------------|
| 0 | lansiranje | nema; gradi se sadržaj, SEO i lista pretplatnika |
| 1 | stalna publika i aktivan newsletter | sponzorirani slot u newsletteru (jasno označen) |
| 2 | prepoznatljivost u niši | imenik dobavljača / alata (označene plaćene pozicije), oglasi za poslove |
| 3 | ugled i arhiva podataka | premium izvješća, tržišne analize, plaćeni pregledi trendova |

Cilj prve godine je publika i povjerenje, ne prihod.

## 7. Newsletter

- **Obrazac za prijavu na portalu od prvog dana** (početna stranica, dno svakog članka).
- Newsletter se zove **The Monday Signal** i izlazi **ponedjeljkom** (odluka 25. 10. 2026.): urednikova kolumna + najvažnije vijesti prošlog tjedna. Kolumna se uvijek objavljuje i na portalu (`/monday-signal/`); slanje e-mailom ručno iz Buttondowna (tekst je gotov u PR-u) dok ne uvedemo automatsko slanje.
- Alat: neki od servisa s besplatnim početnim paketom (npr. Buttondown, Beehiiv); odluka u fazi 2.

## 8. Tehnička arhitektura (MVP)

```mermaid
flowchart LR
    A["GitHub Actions<br/>raspored 2-3x dnevno"] --> B["Dohvat izvora<br/>RSS / API / scraping"]
    B --> C["Uklanjanje duplikata<br/>URL + sličnost sadržaja"]
    C --> D["AI ocjena relevantnosti<br/>jeftini model"]
    D -->|ispod praga| E["Zapis u arhivu odbijenih"]
    D -->|iznad praga| F["AI sažetak i analiza<br/>jači model"]
    F --> G["Nacrt kao Pull Request"]
    G --> H{"Urednik"}
    H -->|uredi / odobri = merge| I["Automatski build<br/>i objava stranice"]
    H -->|odbaci = close| E
```

| Sloj | Izbor | Napomena |
|------|-------|----------|
| Web | **Astro** (statična stranica) | brzo, jeftino, odlično za SEO |
| Sadržaj | Markdown datoteke u repozitoriju | svaka vijest = jedna datoteka, puna povijest izmjena |
| Pretraživanje | **Pagefind** | statično pretraživanje, bez servera |
| Hosting | Cloudflare Pages ili Netlify | besplatni paket, HTTPS uključen |
| Automatizacija | **GitHub Actions** (cron) | dohvat, AI obrada, otvaranje nacrta |
| Stanje obrade | JSON/SQLite u repozitoriju | već viđene vijesti, log grešaka, potrošnja AI-ja; baza se uvodi tek ako zatreba |
| AI | API velikog jezičnog modela | dva modela: jeftini za ocjenu, jači za sažetke; dobavljač se bira u fazi 4 |
| Uredničko odobrenje | **Pull Request na GitHubu** | pregled, izmjena i odobrenje i s mobitela (GitHub aplikacija) |
| Analitika | Cloudflare Web Analytics ili Plausible | bez kolačića, u skladu s GDPR-om |

**Zašto PR kao urednički alat:** nema dodatnog admin sučelja ni troška, svaka izmjena je zabilježena, a odobrenje je jedan klik. Ako se pokaže nepraktičnim, kasnije se može dodati jednostavno urednično sučelje.

**Dogovoreni urednički tijek (odluka 24. 10. 2026.):**
- jedan Pull Request po vijesti, naslov `Draft: <naslov> — Importance N`
- obavijest u GitHub aplikaciji na mobitelu (urednik ju je instalirao)
- **Merge** = objava · **Close** = odbacivanje · uređivanje datoteke u PR-u = ispravak prije objave
- u opisu PR-a: sažetak, Why it matters, Who should care, kategorije, prijedlog kartice, izvori i AI obrazloženje ocjene
- ako se nakon 1–2 tjedna pokaže nespretnim → vlastita urednička stranica (`/editor`, zaštićena prijavom)

**Kontrola troškova:** dnevni i mjesečni limit potrošnje AI-ja u kodu; obrada staje i javlja grešku kad se limit dosegne.

## 9. Katalog izvora

**v0.2:** 53 izvora — 39 RSS, 7 čitanje stranice, 6 ručno, 1 neaktivan. Prikupljanje i AI obrada rade automatski svaka 3 sata (`pipeline/ingest.py`, izvještaj u `data/reports/latest.md`). Pregled je u [katalog-izvora.md](katalog-izvora.md), a podaci u [`data/sources.yaml`](../data/sources.yaml).

Cilj: **30–50 izvora** u prvoj verziji. Za svaki izvor bilježimo:

| Polje | Primjer |
|-------|---------|
| Naziv | — |
| URL | — |
| Vrsta | regulator / dobavljač / analitičar / udruga / medij / blog / istraživanje |
| Kategorije | iz 4.1 / 4.2 |
| Način dohvata | RSS / API / scraping / ručno |
| Pouzdanost | 1–3 (primarni izvor = 3) |
| Prioritet | visok / srednji / nizak |
| Napomena | npr. uvjeti korištenja, učestalost objava |

Okvirne skupine izvora:
- **Regulatori i institucije:** Europska komisija, EDPB, nacionalna tijela za zaštitu podataka, ENISA, NIST, ISO
- **Stručne udruge:** DAMA International, EDM Council, IAPP
- **Analitičke kuće:** javno dostupni sažeci i priopćenja
- **Dobavljači:** vodeći alati za governance, katalog, kvalitetu i privatnost (blogovi i priopćenja)
- **Stručni mediji i blogovi:** specijalizirani portali i autori iz područja

## 10. Revidirane faze

| Faza | Sadržaj | Rezultat |
|------|---------|----------|
| 1 ✅ | Specifikacija + katalog izvora | ovaj dokument + `data/sources.yaml` |
| 2 ✅ | Kostur portala: početna, kategorije, članak, pretraživanje, Editorial Policy, prijava na newsletter | portal s probnim vijestima (lokalno / testna adresa) |
| 3 ✅ | Dohvat izvora, duplikati, log grešaka | automatski dotok vijesti u arhivu |
| 4 | AI ocjena, sažetak, „why it matters", nacrti kao PR | AI priprema nacrte za odobrenje |
| 5 | Interni pilot 2 tjedna: točnost, duplikati, troškovi, ispadi izvora | pouzdan proces |
| 6 | Naziv, domena, HTTPS, SEO, analitika, početni sadržaj | javno lansiranje |

## 10a. Plan faze 4 (dogovoreno, čeka 3–5 dana podataka iz prikupljanja)

1. ✅ **Dobavljač AI modela** — Anthropic Claude (Haiku 5.5 za trijažu, Opus 5.5 za nacrte); API ključ u GitHub secretu, mjesečni limit 25 $ u kodu (do 7. 11. 2026. 12 $). Procjena ~8–10 $/mj.; prvo pokretanje 24. 10.: 5 stavki, 1 nacrt, 0,04 $.
2. ✅ **AI obrada** (`pipeline/draft.py`) — ocjena relevantnosti (jeftini model), nacrt članka u dogovorenom formatu (jači model): sažetak, Why it matters, Who should care, kategorije, važnost, prijedlog kartice; povezivanje iste vijesti iz više izvora.
3. ✅ **Nacrti kao Pull Requestovi** (push obavijest uredniku potvrđena 24. 10.) — jedan PR po vijesti, urednik je zatražen kao recenzent i dodijeljen (obavijest u GitHub aplikaciji).
4. ⏸️ **Newsletteri kao izvori** (odgođeno 24. 10. na odluku urednika; `sources@` i pohrana ostaju aktivni, automatska obrada nije uključena) — adresa `sources@datagovernancesignal.com`; Cloudflare Email Worker sprema izdanja, automatizacija vadi poveznice. Članci se pišu iz izvornog članka, uz navod „via …” za newsletter. Prvi: newsletter Nenada Bakića (Substack) — `sources@` pretplaćen 24. 10. 2026., izdanja nedjeljom ujutro. Poveznice u e-mailu idu preko Substack/Mailgun preusmjeravanja (`email.mg-d0.substack.com/c/…`) — pipeline ih mora razriješiti do izvornog članka i preskočiti odjavu i interne Substack poveznice.
5. ✅ **Substack izvori** (EU AI Act Newsletter, Modern Data 101) — dohvat preko Cloudflare posrednika `/feeds/<id>` (samo ta dva feeda).
6. **AI ilustracije** za vijesti važnosti 4–5 (opcija C), uz odobrenje urednika.
7. ✅ **Stranica Privacy** — `/privacy/`; prije lansiranja dopuniti pravni naziv voditelja obrade i servis za newsletter.

## 10a-2. The Monday Signal (odluka 25. 10. 2026.)

- **Tjedna kolumna urednika** svakog ponedjeljka: komentar prošlog tjedna, predviđanja i provjera ranijih predviđanja. Označena kao *Opinion*.
- **Potpis: pseudonim „The Steward”** (urednik je zaposlen u struci). Na About i uz kolumnu jasno piše da je pseudonim praktičara (MDM od 2011., data governance od 2019., governance i AI governance uloge), bez podataka koji identificiraju osobu; sukob interesa se navodi. Pseudonim je postavka `COLUMN.author` u `src/data/site.ts`.
- **Tracker predviđanja** (`/predictions/`, podaci u `data/predictions.yaml`): naša predviđanja (s postotkom vjerojatnosti i rokom) i predviđanja drugih (regulatori, tvrtke, analitičari — uvijek doslovni citat i poveznica). Na rok urednik označi ishod (*came true / partly / did not happen / void*) s dokazom. Objavljeno se ne mijenja. Prikazuje se postotak pogodaka i Brierova ocjena.
- **Automatizacija:** ponedjeljkom u 05:47 UTC (06:47 po zimskom, 07:47 po ljetnom vremenu) Cloudflare Cron pokreće `.github/workflows/monday.yml` → `pipeline/monday.py` otvara PR „Monday Signal YYYY-MM-DD: …” s nacrtom kolumne (iz vijesti objavljenih u proteklih 7 dana), predloženim predviđanjima (tuđa samo ako se citat doslovno nalazi u izvoru), predviđanjima kojima ističe rok i tekstom newslettera. Urednik prepiše kolumnu svojim glasom, uredi predviđanja, spoji (= objava) i pošalje newsletter. Trošak ≈ 0,3–0,6 $ tjedno, unutar mjesečnog limita.
- Ishod Cloudflare pokretanja: KV ključ `cron:last-monday` (za prikupljanje `cron:last`).

## 10a-3. Institucije (odluka 25. 10. 2026.)

- Uz teme (kategorije) svaka vijest ima i **institucije koje su djelovale** (odlučile, kaznile, presudile, donijele, objavile), a ne izvor preko kojeg smo vijest našli. Popis: `src/data/institutions.ts` (31 institucija u 5 skupina), proširuje se po potrebi.
- Stranice `/institutions/` i `/institutions/<id>/` prikazuju samo institucije s barem jednom objavljenom vijesti.
- AI kod pisanja nacrta bira institucije s popisa; urednik ih vidi u PR-u („Institutions”) i ispravlja u polju `institutions:`.
- Kasnije: praćenje pojedine institucije u newsletteru (kandidat za premium).

## 10a-4. Glavna vijest na početnoj (odluka 27. 10. 2026.)

- Glavna vijest = najveći zbroj **važnost − 0,5 × starost u danima** (vijesti do 14 dana). Kritična vijest ostaje na vrhu oko 2 dana, važna oko 1 dan, osim ako stigne nešto jednako važno.
- **Izmjena glavnih vijesti:** uz glavnu se izmjenjuju (svakih 10 s) još najviše dvije vijesti važnosti 4–5 iz zadnjih 7 dana; točkice „Top stories” iznad vijesti, pauza na mišu/fokusu i gumbom, bez automatske izmjene uz „smanji pokrete”.
- **Ručno prikvačivanje:** u PR-u dodati `featuredUntil: GGGG-MM-DD`; vijest je glavna do tog datuma (uključivo).
- Stranica se ponovno gradi pri svakom spajanju i **svako jutro** (prvo prikupljanje u 06 UTC), pa se vrh i kalendar rokova mijenjaju i u mirnim danima.

## 10a-5. Tracker kazni i odluka (1. 11. 2026.)

- Stranica `/enforcement/`: kazne, nagodbe, sudske odluke, naredbe, istrage i pritužbe (tko, protiv koga, iznos, zakon, okvir, nadležnost, datum), s filtrima po zakonu i vrsti mjere; strukturirani podaci (schema.org Dataset).
- Podaci su u polju `enforcement` vijesti; AI ga popunjava u nacrtu (samo iz izvora), provjera činjenica ga pokriva, a urednik ga vidi u PR-u („Enforcement tracker”). Pritužbe i istrage jasno su odvojene od odluka.
- Na vijesti je okvir „Enforcement” u desnom stupcu; na početnoj blok „Latest enforcement”; poveznica u podnožju.
- **Slučajevi:** vijesti o istoj stvari dijele `enforcement.case`; tracker prikazuje jedan redak po slučaju (zadnja faza, status Open/Closed, vremenska crta). Closed = nagodba ili korak označen `final: true` (žalba isključena, pravomoćno). AI u nacrtu predlaže postojeći slučaj ili novi; u PR-u piše „Update to case …: staro → novo”. Monday paket navodi otvorene slučajeve bez novosti 90+ dana.
- **Ukori (3. 11. 2026.):** vrsta odluke `Reprimand` za utvrđenu povredu bez kazne ili naredbe (česta GDPR odluka, npr. berlinsko tijelo i IMY). Kad jedna odluka kombinira mjere, bilježi se najjača (kazna → naredba → ukor), a u `parties` piše tko je dobio što. Ukori se prikazuju i u bloku „Latest enforcement” na početnoj.

## 10a-6. Podešavanje trijaže (2. 11. 2026.)

- Zakonodavni postupci (prijedlog Komisije, stav Vijeća ili Parlamenta, trijalog, savjetovanje, organizirano protivljenje industrije ili regulatora) za zakone o podacima, privatnosti, cloudu i AI-ju ocjenjuju se najmanje 3, a veliki dosjei 4.
- Praktični stručni tekstovi o kvaliteti podataka, MDM-u, metapodacima, katalozima, lineageu i operativnim modelima iz stručnih medija, udruga ili analitičara: 3 kad daju konkretne, primjenjive smjernice; općeniti komentari ostaju 1–2.

## 10a-7. Tracker zakonodavstva (2. 11. 2026.)

- `/legislation/` i stranica po zakonu `/legislation/<id>/`: traka faza **Proposal ▸ Negotiation ▸ Adopted ▸ In force ▸ Applies** (+ završeci Withdrawn / Struck down), napomena o trenutnom stanju, službeni izvor, ključni datumi iz povezanih vijesti i vremenska crta svih naših vijesti o zakonu (sa statusom svake vijesti).
- Popis zakona je u `data/legislation.yaml`; vijest se povezuje poljem `legislation: [id]`. Na vijesti se u bočnom stupcu prikazuje kutija „Legislation tracker”, na naslovnici „Laws in motion”.
- AI predlaže povezivanje vijesti sa zakonom, novu fazu (samo kad izvori to pokazuju) i novi zakon za praćenje. Promjena faze upisuje se u `data/legislation.yaml` **u istom PR-u** i vidljiva je u opisu PR-a — urednik je potvrđuje spajanjem ili ispravlja datoteku. Novi zakon urednik dodaje ručno.
- Ne uvodimo poseban status „debata”: postojeći statusi vijesti (Consultation, Proposal, Council position…) već to opisuju.

## 10a-8. Automatska ispravka provjere činjenica (3. 11. 2026.)

- Kad provjera činjenica označi tvrdnje (partly / unsupported), pisac jednom prepravlja nacrt prema dokazima iz provjere (doda ograničenje, ispravi pripisivanje ili izbaci tvrdnju), a ispravljeni nacrt se ponovno provjerava. Zadržava se ispravljena verzija samo ako ima manje označenih tvrdnji.
- Ako nacrt prekrši pravilo duljine (npr. opis kartice dulji od 90 znakova ili broj na kartici dulji od 22), pisac ga jednom skraćuje umjesto da se nacrt odbaci (od 26. 11. 2026.); tek ako i ispravljena verzija krši pravilo, nacrt se bilježi kao neuspio.
- Vijesti koje urednik doda u `data/inbox.yaml` zaustavlja samo stroga provjera duplikata (isti slučaj ili gotovo isti naslov), a ne pravilo „ista institucija ili zakon u zadnjih 21 dan” (od 27. 11. 2026.): urednik je već procijenio da je riječ o drugoj priči.
- Dvije kazne ili druge mjere istog regulatora s različitim ključem slučaja (radnja, datum, tijelo) nisu duplikat čak ni kad se naslovi preklapaju („Garante fines … EUR …”), od 3. 12. 2026.; pravilo „ista institucija u zadnjih 21 dan” tada se ne primjenjuje, a stroga provjera (gotovo isti naslov ili isti slučaj) ostaje.
- PR prikazuje što je ispravljeno (✏️, sklopivi popis) i samo preostale tvrdnje za urednika (⚠️). Trošak: ~2 dodatna poziva po označenom nacrtu.
- Razlog: urednik često nema vremena čitati upozorenja; 3. 11. su dvije neprovjerene tvrdnje objavljene i naknadno ispravljene.

## 10a-9. Dosezanje publike (4. 11. 2026.)

- **Kraj vijesti:** blok „Follow this story” (zakon u trackeru, slučaj u trackeru kazni, institucije, teme, ključni datumi), povezane vijesti rangirane po zajedničkom zakonu, slučaju, instituciji i temi, te 4 najnovije vijesti. Razlog: čitatelji s Googlea pročitaju 1 stranicu i odu.
- **Bluesky i Mastodon:** `pipeline/social.py` (workflow `social.yml`, nakon svakog spajanja i svako jutro u 06:41 UTC preko Cloudflare Worker crona za zakazane eseje; GitHubov raspored u 09:41 UTC samo kao rezerva) objavljuje nove vijesti, Opinion i Monday Signal, i to tek kad stranica odgovara 200. Stanje u `data/state/social.json`; postojeći sadržaj na dan uvođenja je zabilježen bez objave. Računi kroz tajne `BLUESKY_HANDLE`, `BLUESKY_APP_PASSWORD`, `MASTODON_INSTANCE`, `MASTODON_TOKEN`; bez njih se nove vijesti samo bilježe. Ako objava ne uspije, pokretanje je crveno (GitHub javlja vlasniku) i pokušava se ponovno.

## 10a-10. Svježina vijesti (5. 11. 2026.)

Pravilo: **ne objavljujemo zastarjele vijesti.** (Povod: PR #67 je opisivao zahtjev za hitnu zabranu tri dana nakon što je sud već odlučio.)
- **Provjera prije pisanja:** za svaku vijest stariju od 36 sati AI pretražuje web (do 4 pretrage, ~0,01 $ po pretrazi) što se dogodilo nakon objave izvora (presuda, odluka, usvajanje, povlačenje, novi rok). Ako se nešto dogodilo, izvor novog razvoja se čita i dodaje, a vijest se piše o trenutnom stanju i nosi datum novog razvoja. Prihvaća se samo URL koji je pretraga stvarno vratila.
- **Ako se novi izvor ne može pročitati**, vijest se ne piše; izvještaj navodi „⏰ Not drafted, outdated” s onim što se dogodilo i poveznicom, a urednik je može dodati u `data/inbox.yaml`.
- **Pisac zna današnji datum** i prošle datume ne opisuje kao nadolazeće.
- **Zaštita:** ako svježa vijest (mlađa od 36 sati) ima ključne datume koji su prošli, a status je još „u tijeku” (Alleged, Consultation, Proposal, In negotiation, Investigation, Announced, Preview, Unconfirmed), provjera se pokreće i tada, a vijest se po potrebi piše ponovno. PR uvijek pokazuje ishod: 🔄 ažurirano na najnoviji razvoj, 🔎 provjereno bez promjene, ili ⏰ moguće zastarjelo (i ⏰ u naslovu).
- **Bez duplikata:** prije provjere činjenica nacrt se uspoređuje s objavljenim vijestima, otvorenim PR-ovima i nacrtima iz istog pokretanja (preklapanje naslova ≥ 0,45 ili isti korak u trackeru kazni: vrsta, datum, tijelo). Ako ponavlja postojeću priču, ne otvara se PR; izvještaj navodi „↩️ Not drafted, already covered”. (Povod: 5. 11. objavljene dvije vijesti o istoj presudi; duplikat uklonjen, stara adresa preusmjerena.) Od 19. 11. 2026. dovoljno je i preklapanje naslova ≥ 0,22 kad obje vijesti govore o istom zakonu iz trackera ili istoj instituciji i razmak je do 21 dan (povod: dva nacrta o Digital Fairness Actu i ponovljene smjernice EDPB-a o legitimnom interesu prošli su staru provjeru).

## 10a-11. Zaštita „Was this useful?” i 404 (9. 11. 2026.)

- Netko je sustavno testirao `/api/feedback` (ratelimit-probe, cors-probe, csrf, izmišljene i vrlo duge adrese), pa su brojke za listopad i studeni bile nepouzdane. Od 9. 11. glas se broji samo ako dolazi s našeg portala (Origin), za objavljenu stranicu i najviše 10 puta u minuti po posjetitelju (Cloudflare Rate Limiting, ništa ne spremamo). Tjedni e-mail briše brojače za adrese koje nisu objavljene stranice.
- Worker za nepostojeće adrese vraća našu 404 stranicu, a poveznice sa zagradom, točkom, zarezom ili navodnicima na kraju trajno (301) preusmjerava na pravu stranicu.

## 10a-12. Službeni izvori i kalendar obveza (12. 11. 2026.)

Cilj (odluka urednika): biti najrelevantniji izvor u niši — prednost su provjerenost, trackeri i praktična korist, ne broj vijesti.
- **Službeni izvori:** priopćenja Europske komisije (press corner, stranica traži JavaScript) i dokumenti Federal Registera (CAPTCHA) čitaju se preko njihovih javnih API-ja (Federal Register uz govinfo PDF). Kad članak ne vodi na izvornik, pretraga weba (do 3 pretrage, model za provjere) traži vlastitu objavu tijela; prihvaća se samo URL koji je pretraga vratila i koji nije na stranici samog članka. Isključuje se varijablom `SEARCH_FOR_PRIMARY=0`.
- **Kalendar obveza** (`/deadlines/`): svi datumi iz vijesti po mjesecima, s odbrojavanjem, vrstom (Applies, Comment deadline, Hearing or vote), regijom i poveznicom na zakon u trackeru; filtri po regiji i vrsti. Pretplata preko `/deadlines.ics` (Outlook, Apple, Google) — novi datumi stižu sami.

## 10a-13. Vijesti odvojene od mišljenja i vodiča (12. 11. 2026.)

- Svaki tekst ima `format`: **News** (nešto se dogodilo), **Analysis** (stručno čitanje pravila ili trendova, npr. odvjetnički ured), **Opinion** (autorov stav ili prijedlog), **How-to** (praktični vodič proizvođača ili praktičara). Uz ne-vijesti ide `byline` (tko je autor i što je).
- Glavni tok (naslovnica: glavna vijest, Latest, This week; `/news/`) prikazuje samo News. Ostalo ide na `/analysis/` („Analysis & practice”) i u manji blok na naslovnici; na samom tekstu je istaknuta oznaka s objašnjenjem i autorom. Uredničko mišljenje (Opinion eseji, Monday Signal) ostaje zasebno.
- AI u nacrtu određuje format i autora; PR je označen (🗣️, format u naslovu). Mišljenje o predmetu ne ulazi u tracker kazni. Trijaža: komentar o već pokrivenom razvoju bez nove činjenice nije relevantan; mišljenja i vodiči dobivaju 3 samo kad daju nešto primjenjivo.

## 10a-14. Proširenje trackera zakonodavstva (12. 11. 2026.)

- Zakon u `data/legislation.yaml` može imati vlastite `dates` (primjena, prijenos u nacionalno pravo, faze) — iz službenog teksta, ne iz vijesti. Ti datumi idu na stranicu zakona i u kalendar obveza (`/deadlines/`, `.ics`); datum iz vijesti o istom zakonu i danu ne udvostručuje se.
- **Prva skupina (10 EU zakona), faze i datumi pročitani iz tekstova na poslužitelju Ureda za publikacije EU-a:** GDPR, Data Act, Data Governance Act, DSA, DMA, DORA, NIS 2, Cyber Resilience Act, European Health Data Space, Product Liability Directive. Tracker: 20 zakona. Pravilo: zakon se dodaje tek kad su faza i datumi provjereni u službenom tekstu.
- Pipeline čita EUR-Lex (CELEX poveznice) preko `publications.europa.eu` i zadržava završne odredbe dugih akata, da datumi primjene ne ispadnu.
- Sljedeće skupine: UK (Data (Use and Access) Act), američke savezne države, ostale jurisdikcije — svaka uz provjeru u službenom izvoru.

### Drugi krug: Ujedinjena Kraljevina i SAD (12. 11. 2026.)

Dodano šest zakona (ukupno 26), svaki provjeren u službenom tekstu:

- **UK Data (Use and Access) Act 2025** – legislation.gov.uk: Royal Assent 19. 6. 2025.; datumi iz uredbi o stupanju na snagu (SI 2025/1213, 2026/82, 2026/1015).
- **UK Online Safety Act 2023** – Royal Assent 26. 10. 2023. Datumi pojedinih obveza nisu upisani jer ovise o nizu uredbi i Ofcomovim kodeksima.
- **COPPA Rule (izmjene 2025.)** – Federal Register 2025-05904: na snazi 23. 6. 2025., rok usklađivanja 22. 4. 2026.
- **Texas Responsible AI Governance Act (HB 149)** – Texas Legislature Online: na snazi 1. 1. 2026.
- **CCPA Regulations** – tekst CalPrivacyja na snazi od 1. 1. 2026.: ADMT 1. 1. 2027., procjene rizika 31. 12. 2027., revizije kibernetičke sigurnosti 1. 4. 2028./2029./2030.
- **California Delete Act** – tekst zakona: 1. 8. 2026. (brisanje svakih 45 dana), 1. 1. 2028. (revizija).

Dvije vijesti o CCPA signalima za odjavu povezane su s unosom `california-ccpa-regulations`.

### Treći krug: ostale jurisdikcije (13. 11. 2026.)

Dodano pet zakona (ukupno 31): australski Privacy and Other Legislation Amendment Act 2024 (tablica stupanja na snagu iz teksta zakona; automatizirane odluke 10. 12. 2026.), kanadski PIPEDA, singapurski PDPA, Maryland Online Data Privacy Act (1. 10. 2025. / 1. 4. 2026.) i Minnesota Consumer Data Privacy Act (31. 7. 2025. / 31. 7. 2029.). Brazil (planalto.gov.br) i Indija (meity.gov.in, pib.gov.in) nisu upisani: službene stranice ne dopuštaju automatsko čitanje, a bez provjere u službenom tekstu zakon se ne upisuje.

### Tracker kazni u brojkama (13. 11. 2026.)

Na `/enforcement/` iznad tablice stoji blok „The tracker in numbers”: slučajevi po zakonu, po državi (američke savezne države i sudovi broje se kao United States, tijela EU-a kao EU) i po mjesecu (po godini čim tracker pokrije više od jedne godine), te pet najvećih navedenih iznosa. Iznosi se zbrajaju **po valuti kako su navedeni u izvorima i ne preračunavaju se**; približni tečajevi u `ROUGH_EUR` služe samo za redoslijed. Računa `enforcementTotals()` u `src/utils/articles.ts`.

### Mjesec u brojkama (13. 11. 2026.)

- `/review/` i `/review/GGGG-MM/`: automatski pregled svakog mjeseca u kojem smo objavljivali — broj vijesti, najvažnije vijesti, raspodjela po temi i regiji, koraci provedbe datirani u tom mjesecu (s iznosima po valuti), zakoni iz trackera o kojima smo pisali, datumi iz zakona koji su pali u taj mjesec i datumi sljedećeg mjeseca. Tekući mjesec nosi oznaku „so far” i raste sa svakom objavom.
- Bez AI-ja i bez komentara: sve računa `getMonthReviews()` u `src/utils/review.ts` iz vijesti i dvaju trackera, pa nema troška ni uredničkog rizika.
- Dvije vijesti o istoj odluci (isti slučaj, isti dan, ista vrsta koraka) broje se kao jedan korak (`enforcementCases`), da se iznos ne zbroji dvaput.

### Alati na vidljivom mjestu i upute (13. 11. 2026.)

- Naslovnica ispod glavne vijesti ima traku „Trackers and tools” (`src/components/Tools.astro`): tracker zakona, tracker kazni, kalendar i mjesec u brojkama, svaki sa živom brojkom.
- Glavni izbornik ima stavku **Trackers** (vodi na `/guide/#trackers`), podnožje poveznicu „How to use this site”.
- `/guide/`: što pratimo, alati, kako čitati vijest (važnost, why it matters, what to check, status, izvori, Listen, palac), vrste sadržaja, pretraga, RSS i kalendar, kako radimo.
- Odluka: upute ne idu u prazne rubove naslovnice jer ih na laptopu i mobitelu nema.

### Monday Signal koristi trackere (13. 11. 2026.)

- **Ulaz za pisanje (`pipeline/monday.py`):** puni tekst 10 najvažnijih vijesti tjedna, ostale vijesti tjedna naslovom i sažetkom, oznaka vrste (News / Analysis / Opinion / How-to), uz vijest raniji koraci istog slučaja i faza povezanog zakona, „The week in numbers” iz trackera te datumi sljedećih 60 dana uključujući datume iz `data/legislation.yaml`.
- **Predviđanja:** barem jedno mora biti provjerljivo unutar 8 tjedana; ako nije, PR to označi upozorenjem.
- **Stranica kolumne:** blokovi „The week in numbers” i „Dates in the 30 days after this column” (`WeekNumbers.astro`, `getWeekReview()`), računati bez AI-ja, istim pravilom kao brojke koje dobiva model (datum vijesti i datum koraka u 7 dana prije kolumne).

## 10a-1. Standard točnosti (odluka 25. 10. 2026.)

- Za sekundarne vijesti automatski se traži i čita **primarni izvor** (web ili PDF) i citira se prvi.
- **Provjera činjenica** (svaka tvrdnja prema izvorima) za vijesti **važnosti 4–5** (od 20. 11. 2026. ponovno; od 3. do 19. 11. bila je 3–5). Nacrte važnosti 3 i niže pri pregledu pulla ručno provjerava Claude prema izvorima; PR nosi napomenu da automatska provjera nije pokrenuta.
- **API ključ** (novi od 24. 11. 2026.) istječe **31. 3. 2027.** u 13:00. Tjedan dana prije izvještaj o nacrtima prikazuje upozorenje (`API_KEY_EXPIRES` u `pipeline/draft.py`); Claude ima podsjetnik za 30. 3. 2027. Odbijeni ključ više ne ruši pokretanje: vijesti se spremaju, a pokretanje postaje crveno s porukom što napraviti.
- Mjesečni limit AI troška je **45 $** (12 $, pa 25 $ od 7. 11., 35 $ od 16. 11. i 45 $ od 19. 11. 2026.; stvarni trošak ~30–35 $ mjesečno uz oko 30 vijesti tjedno uz provjeru svježine i automatske ispravke); kad se dosegne, odabrane vijesti čekaju sljedeći mjesec.
- **Modeli (5. 11. 2026.):** trijaža Haiku 5.5, pisanje i automatska ispravka Opus 5.5, provjera činjenica i provjera svježine Sonnet 5.5 (upola jeftiniji od Opusa; odluka urednika radi troška).

## 10b. Pilot (od 24. 10. 2026., 1–2 tjedna) i priprema lansiranja

**Što pratimo:** broj i kvalitetu nacrta, udio objavljenih/odbačenih, točnost u odnosu na izvore, propuštene važne vijesti, potrošnju AI-ja (`data/reports/drafts.md`), ispade izvora (`data/reports/latest.md`).

**Lansirano 29. 10. 2026. oko 20:15 (Zagreb)** — dan ranije od plana, na odluku urednika. (Prvotno planirano: petak 30. 10. u 12:00.) Do tada traka na vrhu svake stranice odbrojava (`SITE.launchAt`).

**Automatski u trenutku lansiranja** (Worker cron `55 10 30 10 *` → `.github/workflows/launch.yml` → `pipeline/launch.py`; rezerva: GitHubov raspored; ručno: *Actions → Public launch → Run workflow*, opcija *now*): skripta čeka do 11:59, postavlja `SITE.preview = false` i briše probne članke, commit i push → Cloudflare objavi za ~1 min. Tada nestaju traka i `noindex`, `robots.txt` otvara stranicu tražilicama uz Sitemap. Ishod pokretanja: KV `cron:last-launch`.

**Kontrolna lista za lansiranje (faza 6):**
- [ ] dotjerati pragove i upute trijaže prema iskustvu iz pilota (nakon lansiranja, s podacima iz pilota)
- [x] `SITE.preview = false`, ukloniti probne članke (`sample: true`) — automatski 30. 10. u 12:00
- [x] `robots.txt`: dopustiti indeksiranje + Sitemap — automatski (generira se iz `SITE.preview`)
- [x] Google Search Console: domena potvrđena, sitemap poslan 29. 10. 2026.
- [x] **Datumi izmjena za tražilice (30. 11. 2026.):** sitemap ima `<lastmod>` za svaku vijest, kolumnu i mišljenje (najkasniji od: `date`, `updated`, datum ispravka u `data/corrections.yaml`); stranice s popisima (naslovnica, News, trackeri) nose datum najnovije vijesti (`src/utils/lastmod.mjs`). Vijest u JSON-LD-u ima `dateModified`, `author` (redakcija ili byline) i `mainEntityOfPage`. **Kad vijesti dodamo „Update”, u front matter upisujemo `updated: GGGG-MM-DD`** — na stranici se tada prikazuje „Updated …”.
- [x] **IndexNow (30. 11. 2026.):** nakon svakog pusha koji objavi, izmijeni ili ukloni vijest (`.github/workflows/indexnow.yml` → `pipeline/indexnow.py`) skripta čeka da nove stranice budu uživo i šalje popis Bingu i ostalim IndexNow tražilicama. Ključ je javan po dizajnu: `public/29730fab06a23b0f6a127fe672f78a91.txt`. Google ne koristi IndexNow; on čita sitemap s `lastmod`.
- [x] **Sigurnost (14. 12. 2026.):**
  - `public/_headers` šalje sigurnosna zaglavlja za sve stranice: HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` i Content-Security-Policy. CSP dopušta ugrađene skripte (Astro ih ubacuje), `wasm-unsafe-eval` za Pagefind, Cloudflare Web Analytics i obrazac prema Buttondownu; vanjske skripte, ugrađivanje stranice u tuđe (`frame-ancestors 'none'`), `object` i promjena `base` su blokirani. **Nakon promjene CSP-a provjeriti stranice, pretragu i gumbe „Was this useful?” u pregledniku.**
  - Ovisnosti: pypdf 6.21.4 i requests 2.33.0 (pip-audit čist), Astro 7.5.1, satori 0.65.0. Preostaje umjerena ranjivost `css-what` kroz Astrov `svgo`; npm nudi samo vraćanje na Astro 5, a koristi se samo pri izgradnji s našim SVG-ovima, pa je prihvaćena dok Astro ne objavi popravak.
  - Već postoji: statična stranica bez baze i korisničkih računa; Worker prima samo glasove s vlastite stranice (provjera `Origin`, 10/min, najviše 1000 bajtova), feedove s popisa i administratorski zahtjev s tajnim tokenom (inače 404); ključevi su tajne na GitHubu i Cloudflareu; GitHub secret scanning i push protection uključeni; svaka vijest prolazi kroz PR prije objave.
  - Za urednika: dvofaktorska prijava na GitHub, Cloudflare i Anthropic račune; uključiti Dependabot security updates.
- [ ] Privacy: identitet voditelja obrade (GDPR čl. 13 traži ime/naziv i kontakt; s pseudonimom otvoreno pitanje — vidi bilješku urednika)
- [x] odabrati i spojiti newsletter servis (obrazac za prijavu) — Buttondown, 25. 10.
- [x] About: kratki opis urednika (pseudonim The Steward)
- [x] provjera žiga (28. 10.): nema žiga „Data Governance Signal”; najbliže UK prijava „THE SIGNAL” (klasa 41, AI publikacije, Through The Noise Media Ltd) — nizak rizik; logo ne smije podsjećati na aplikaciju Signal. TMview (EU, UK, SAD, HR): „signal” u klasi 41 vrlo zasićen (≈95 aktivnih žigova), ništa s „data governance”; u HR samo „OIV Digitalni signali i mreže” (telekom, kl. 9/37/38/42). Registracija (kombinirani žig naziv + logo) kasnije, uz prihod ili prodaju
- [x] ⏸️ newsletter odgođen (odluka 28. 10.) — prijava skrivena, Monday Signal izlazi samo na portalu
- [ ] ⏸️ LinkedIn stranica portala (odvojena od osobnog profila) i prva objava — odgođeno 25. 10. na odluku urednika

## 10c. Ključevi i rokovi obnove

| Ključ | Gdje se koristi | Dozvole | Ističe |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | GitHub secret (AI obrada) | API, mjesečni limit na računu | — |
| `BUTTONDOWN_API_KEY` | GitHub secret (mjesečne brojke) | Subscribers: Read | — |
| `GITHUB_TOKEN` (`dgs-cloudflare-cron`) | Cloudflare Worker secret (okidač svaka 3 sata) | ovaj repozitorij, Actions: Read and write | **25. 10. 2027.** — obnoviti prije isteka |

## 11. Kriteriji uspjeha

**Operativni (od lansiranja):**
- svaka vijest ima izvor i poveznicu
- nula duplikata u objavljenim vijestima
- evidencija neuspjelih obrada i potrošnje AI-ja
- AI troškovi unutar zadanog limita

**Publika i povjerenje (prvih 3–6 mjeseci):**
- broj pretplatnika na newsletter
- udio povratnih posjetitelja
- organski promet za ključne pojmove iz niše
- citiranja i dijeljenja (LinkedIn, poveznice s drugih stranica)

## 12. Otvorena pitanja

- [x] Naziv portala: Data Governance Signal
- [x] Kupljena domena datagovernancesignal.com (Namecheap, 2026-10-24)
- [x] DNS prebačen na Cloudflare (aktivno 2026-10-24)
- [x] E-mail editor@datagovernancesignal.com (Cloudflare Email Routing, prosljeđivanje na Gmail)
- [ ] Provjera žiga (EUIPO/USPTO)
- [ ] Dobavljač AI modela (faza 4)
- [x] Newsletter servis: Buttondown (`buttondown.com/datagovernancesignal`, double opt-in, bez praćenja)
- [x] Statistika posjeta: Cloudflare Web Analytics (bez kolačića)
- [x] Hosting: Cloudflare Pages (statična stranica, Astro)
- [ ] Dopuna kataloga izvorima koje već pratiš (vidi „Što nedostaje” u katalogu)
