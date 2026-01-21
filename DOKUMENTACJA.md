# Dokumentacja API


## Auth

### POST /api/auth/register
**Opis:** Tworzy nowego użytkownika.  
**Publiczny:** Tak

### POST /api/auth/login
**Opis:** Logowanie użytkownika. Wymaga Basic Auth w nagłówku (`Authorization: Basic base64(email:password)`).  
**Publiczny:** Tak  
**Zwraca:** JWT w ciasteczku `access_token`

### POST /api/auth/logout
**Opis:** Wylogowanie użytkownika, usuwa ciasteczko `access_token`.  
**Autoryzacja:** Wymagany JWT

### GET /api/auth/me
**Opis:** Zwraca dane zalogowanego użytkownika.  
**Autoryzacja:** Wymagany JWT

---

## Vehicles

### POST /api/vehicles
**Opis:** Dodanie nowego pojazdu

### GET /api/vehicles
**Opis:** Pobranie wszystkich pojazdów

### GET /api/vehicles/search
**Opis:** Wyszukiwanie pojazdów z filtrami

### GET /api/vehicles/random
**Opis:** Pobranie losowego pojazdu

### GET /api/vehicles/:id
**Opis:** Pobranie pojazdu po ID

### PATCH /api/vehicles/:id
**Opis:** Aktualizacja pojazdu

### DELETE /api/vehicles/:id
**Opis:** Usunięcie pojazdu

---

## Brand

### POST /api/brand
**Opis:** Dodanie marki

### GET /api/brand
**Opis:** Pobranie wszystkich marek

### GET /api/brand/:id
**Opis:** Pobranie marki po ID

---

## Model

### POST /api/models
**Opis:** Dodanie modelu

### GET /api/models
**Opis:** Pobranie wszystkich modeli

### GET /api/models/:id
**Opis:** Pobranie modelu po ID

---

## Photo

### POST /api/vehicles/:vehicleId/photos
**Opis:** Dodanie zdjęć do pojazdu  
**Autoryzacja:** Wymagany JWT

### DELETE /api/vehicles/:vehicleId/photos
**Opis:** Usunięcie wszystkich zdjęć pojazdu  
**Autoryzacja:** Wymagany JWT

### GET /api/vehicles/:vehicleId/photos
**Opis:** Pobranie wszystkich zdjęć pojazdu

### GET /api/vehicles/:vehicleId/photos/main
**Opis:** Pobranie głównego zdjęcia pojazdu

### GET /api/vehicles/:vehicleId/photos/:id
**Opis:** Pobranie konkretnego zdjęcia

---

## Location

### POST /api/locations
**Opis:** Dodanie lokalizacji

### GET /api/locations
**Opis:** Pobranie wszystkich lokalizacji

### GET /api/locations/:id
**Opis:** Pobranie lokalizacji po ID

---

## Likes

### POST /api/likes
**Opis:** Dodanie polubienia

### GET /api/likes
**Opis:** Pobranie wszystkich polubień

### GET /api/likes/:id
**Opis:** Pobranie polubienia po ID

### DELETE /api/likes/:vehicleId
**Opis:** Usunięcie polubienia pojazdu
