# XFFO — strona prezentacyjna systemu

Responsywny landing page dla systemu aplikacji wspierającego akademie piłkarskie. Projekt jest celowo statyczny: składa się wyłącznie z HTML, CSS, JavaScript oraz zasobów SVG, więc można go uruchomić bez kompilacji, instalowania pakietów i backendu.

## Zawartość

- `index.html` — pełna strona po polsku, meta tagi i dane strukturalne,
- `styles.css` — responsywny wygląd desktop, tablet i mobile,
- `script.js` — nawigacja mobilna, przełącznik ról i demonstracyjny formularz,
- `favicon.svg` — wektorowa ikona strony,
- `robots.txt` i `sitemap.xml` — podstawowe pliki SEO,
- `.htaccess` — ustawienia bezpieczeństwa i przekierowania HTTPS dla serwera Apache/OVH.

## Lokalny podgląd

Najprostsza opcja wymaga zainstalowanego Pythona:

```bash
python -m http.server 8000
```

Następnie otwórz `http://localhost:8000`. Można też użyć rozszerzenia VS Code „Live Server” albo dowolnego prostego serwera statycznego. Nie otwieraj pliku podwójnie z dysku, jeśli chcesz testować zachowanie identyczne z hostingiem.

## Wdrożenie na OVH

1. Zaloguj się do panelu OVH i wybierz właściwy hosting WWW oraz katalog domeny `www.xffo.pl`.
2. Otwórz wbudowany menedżer plików OVH albo połącz się klientem SFTP, korzystając z danych dostępu utworzonych w panelu. Nie używaj haseł lub tokenów w repozytorium.
3. W docelowym katalogu publikacji (`www`, zgodnie z konfiguracją hostingu) umieść: `index.html`, `styles.css`, `script.js`, `favicon.svg`, `robots.txt`, `sitemap.xml` i `.htaccess`.
4. Pliki muszą znajdować się bezpośrednio w katalogu publikacji, a nie w dodatkowym podkatalogu.
5. Sprawdź po opublikowaniu: `https://www.xffo.pl/`, `https://www.xffo.pl/robots.txt`, `https://www.xffo.pl/sitemap.xml` i zachowanie na telefonie.
6. Jeśli hosting OVH nie obsługuje pliku `.htaccess` w wybranej konfiguracji, pozostaw stronę bez niego albo skonfiguruj odpowiednik u dostawcy. Sama strona działa bez niego.

Instrukcja nie zmienia konfiguracji DNS ani ustawień domeny w OVH.

## Przed publikacją produkcyjną

- uzupełnić docelowy adres kontaktowy i realny mechanizm wysyłania formularza,
- dodać politykę prywatności oraz zgodę marketingową, jeśli zostanie wprowadzony pomiar lub przetwarzanie danych,
- przygotować obrazy Open Graph dla lepszego wyglądu linku w mediach społecznościowych,
- potwierdzić własność i właściwą zawartość domeny w mapie witryny,
- uruchomić test Lighthouse i kontrolę dostępności na opublikowanej stronie.

Obecny formularz jest jawnie oznaczony jako wersja demonstracyjna: obsługuje wysłanie lokalnie tylko po to, aby pokazać stan interfejsu, a następnie informuje, że dane nie zostały zapisane ani przekazane.
