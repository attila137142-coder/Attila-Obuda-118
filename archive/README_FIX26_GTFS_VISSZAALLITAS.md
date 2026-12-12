# FIX26 GTFS visszaállítási alap

Ez az ág a jelenlegi `main` ágból készült, a jelenlegi `index.html` módosítása nélkül.

## Archivált, korábbi működő alap
- `archive/ATTILA_KOZLEKEDES_FIX26C_DATUMSZERINTI_MENETREND.html`
- A FIX26C a ZIP-ből beolvassa a `stops.txt`, `routes.txt`, `trips.txt`, `stop_times.txt`, `calendar.txt` és `calendar_dates.txt` fájlokat.
- A szolgáltatási naptár alapján az aktuális napra érvényes járatokat választja ki, és a kiválasztott megálló még hátralévő indulásait jeleníti meg.
- A Gyermekvasút nyolc gyorsmegállójának korábban rögzített azonosítói szerepelnek a fájlban.

## Visszaállítási és ellenőrzési sorrend
1. A BKK/BKV, VOLÁN és MÁV eredeti GTFS ZIP-ek külön példányának felkutatása; a jelenlegi adatokat nem törölni és nem felülírni.
2. ZIP-enként ellenőrizni a kötelező GTFS-fájlokat, a dátumérvényességet, a megálló-, járat-, menet- és stop_times-sorok számát.
3. MÁV/Gyermekvasút ellenőrzés: mind a nyolc állomás ID-ja, különösen Hárs-hegy, továbbá az aznapi indulások.
4. Kiemelt állomások ellenőrzése: Csisztapuszta mh., Óbuda, Budapest-Keleti, Budapest-Nyugati, Budapest-Déli és Keszthely.
5. Csak ezután a három külön GTFS-tárhely és a menetrendkereső integrálása az aktuális alkalmazásba.
6. Élő késés és késési ok kizárólag külön, ellenőrzött valós idejű forrásból jeleníthető meg; statikus GTFS-ből nem következtethető ki.

## Biztonsági szabály
Ez az ág csak visszaállítási alap és archivált referencia. Nem történt módosítás a `main/index.html` fájlban, nem történt Vercel élesítés, és a korábbi GTFS ZIP-ek tartalma még nincs igazolva.
