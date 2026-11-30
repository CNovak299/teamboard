# Konzept: TeamBoard

## 1. Ziel

TeamBoard ist ein leicht verständliches Ticketsystem für Teams. Aufgaben werden als Tickets erfasst und können einer Person zugewiesen, im Status aktualisiert und mit anderen Tickets verknüpft werden. So ist erkennbar, was zu tun ist, wer es bearbeitet und ob die Arbeit auf Rückmeldung oder eine andere Aufgabe wartet.

## 2. Nutzer

Teammitglieder können Tickets ansehen, erstellen und bearbeiten. Bearbeiter werden aus einer gepflegten Liste von Teammitgliedern ausgewählt. Die Spezifikation sieht keine unterschiedlichen Rollen oder Zugriffsrechte vor.

## 3. Ticketdaten 7890

| Feld         | Beschreibung                                                                        |
| ------------ | ----------------------------------------------------------------------------------- |
| Titel        | Kurze Bezeichnung der Aufgabe                                                       |
| Bearbeiter   | Zuständiges Teammitglied; kann geändert werden                                      |
| Status       | Aktueller Bearbeitungsstand des Tickets                                             |
| Beschreibung | Details und ergänzende Informationen zur Aufgabe                                    |
| Abhängigkeit | Verknüpfung zu einem oder mehreren anderen Tickets, von denen dieses Ticket abhängt |

Jedes Ticket erhält zusätzlich eine eindeutige Kennung, damit es zuverlässig gefunden und als Abhängigkeit referenziert werden kann.

## 4. Statuswerte

- **Offen** – Die Aufgabe ist erfasst und noch nicht in Bearbeitung.
- **In Bearbeitung** – Die Aufgabe wird aktiv bearbeitet.
- **Erledigt** – Die Aufgabe ist abgeschlossen.
- **Auf Rückmeldung wartend** – Die Bearbeitung wartet auf eine Rückmeldung.
- **Abhängig von anderem Ticket** – Die Bearbeitung kann erst fortgesetzt werden, wenn ein verknüpftes Ticket weiterbearbeitet oder abgeschlossen wurde.

Der Status wird von einem Teammitglied am Ticket geändert. Ein neu erstelltes Ticket startet standardmäßig mit **Offen**.

## 5. Kernfunktionen

### Tickets erstellen und ansehen

Teammitglieder können ein Ticket mit Titel, Beschreibung, Bearbeiter, Status und optionaler Abhängigkeit erfassen. Die Ticketübersicht zeigt mindestens Titel, Bearbeiter und Status; ein Ticket kann geöffnet werden, um alle Angaben einzusehen.

### Ticketstatus bearbeiten

Der Status eines Tickets kann auf einen der fünf vorgesehenen Statuswerte gesetzt werden. Die Änderung wird anschließend in der Übersicht sichtbar.

### Bearbeiter zuweisen oder ändern

Ein Ticket kann einer Person aus dem Team zugewiesen werden. Die zuständige Person kann bei Bedarf geändert werden. Tickets ohne Bearbeiter werden entsprechend als nicht zugewiesen angezeigt.

### Beschreibung bearbeiten

Die Beschreibung kann nach dem Erstellen angepasst werden, damit der aktuelle Kontext und die Aufgabeninformationen erhalten bleiben.

### Abhängigkeiten bearbeiten

Tickets können mit anderen Tickets verknüpft werden, von denen ihre Bearbeitung abhängt. Abhängigkeiten lassen sich nachträglich ergänzen, ändern oder entfernen. Die verknüpften Tickets müssen in der Detailansicht erkennbar sein.

## 6. Typischer Ablauf

1. Ein Teammitglied erstellt ein Ticket und beschreibt die Aufgabe.
2. Das Ticket wird bei Bedarf einer Person zugewiesen und mit relevanten anderen Tickets verknüpft.
3. Der Bearbeiter setzt den Status auf **In Bearbeitung**, sobald die Arbeit beginnt.
4. Muss die Arbeit pausieren, wird der passende Status **Auf Rückmeldung wartend** oder **Abhängig von anderem Ticket** gesetzt.
5. Nach Abschluss wird der Status auf **Erledigt** geändert.
6. Änderungen an Bearbeiter, Beschreibung, Status oder Abhängigkeiten werden in der Ticketansicht angezeigt.

## 7. Ansichten und Bedienung

- **Ticketübersicht:** zentrale Liste aller Tickets mit Titel, Bearbeiter und Status.
- **Ticketdetail:** vollständige Ticketinformationen einschließlich Beschreibung und Abhängigkeiten.
- **Erstellen/Bearbeiten:** Formular für die Ticketfelder; Status und Bearbeiter können in der Ticketansicht angepasst werden.
- Statuswerte sollen visuell unterscheidbar und in der Übersicht leicht erkennbar sein.
- Verknüpfte Abhängigkeiten sollen direkt zur jeweiligen Ticketdetailansicht führen.

## 8. Qualitätsanforderungen

- Ein Ticket muss einen Titel haben.
- Bei Änderungen muss klar erkennbar sein, ob das Speichern erfolgreich war.
- Speicherfehler werden verständlich angezeigt; Änderungen dürfen nicht stillschweigend verloren gehen.
- Ticketkennungen müssen eindeutig sein, damit Abhängigkeiten nicht auf ein falsches Ticket verweisen.
- Die Oberfläche soll auf Desktop- und Mobilbildschirmen verwendbar sein.

## 9. Abnahmekriterien

- Teammitglieder können Tickets erstellen und deren Titel, Beschreibung, Bearbeiter, Status und Abhängigkeiten einsehen.
- Der Status eines Tickets kann auf jeden der fünf festgelegten Werte geändert werden.
- Der Bearbeiter und die Beschreibung eines Tickets können nachträglich angepasst werden.
- Abhängigkeiten können hinzugefügt, angepasst und entfernt werden.
- In der Übersicht sind mindestens Titel, Bearbeiter und Status sichtbar.
- Tickets ohne Titel können nicht gespeichert werden und die fehlende Eingabe wird verständlich kenntlich gemacht.
