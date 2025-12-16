Gobackendqardawim

Backend-i nece ise salinir

1. Ilk olaraq repository-ni yukle ( 1-3 arasi cmd yaz)
git clone https://github.com/hummxt/gobackendqardawim
cd gobackendqardawim

2. Requirments yukle :
go mod tidy

3. Serveri ise sal:
go run main.go

Server http://localhost:7777 unvaninda ise dusur.

Backend API-ləri

1. Login

POST /login
Body (JSON):
{
  "email": "hummet@example.com",
  "password": "hummet"
}
Cavab (JSON):
{
  "access_token": "jwt_token",
  "refresh_token": "refresh_token",
  "user": {
    "id": 1,
    "email": "hummet@example.com",
    "name": "Hummet",
    "role": "admin",
    "university": "ADA Universiteti",
    "specialty": "Software Engineering",
    "age": 24,
    "phone": "+994555555555"
  }
}

2. Refresh

POST /refresh (URL: http://localhost:7777/refresh)
Body (JSON):
{
  "refresh_token": "refresh_token"
}
Cavab (JSON):
{
  "access_token": "yeni_jwt_token",
  "refresh_token": "yeni_refresh_token"
}



Frontend nece qosuruq

1. Login üçün `/login` endpointinə POST request göndərin. (localda qaldiranda URL: http://localhost:7777/login)
2. Cavabdan `access_token` və `refresh_token` alın və yadda saxlayın (frontend yaddaşda saxlayır, page refresh olarsa logout olacaq).  
3. Hər hansı bir backend sorğusu üçün `Authorization: Bearer <access_token>` header istifadə edin.  
4. Access token bitərsə, `/refresh` endpointinə refresh token göndərərək yeni token alın.  
5. Refresh token yalnız bir dəfə istifadə oluna bilər; çox sayda sorğu olduqda mutex ilə qorunur, yalnız biri uğurla refresh alacaq.  
6. Frontend-də `fetch` və ya `axios` ilə request göndərərkən bu tokenləri istifadə edin.  
7. Fake istifadəçilər test üçün:  
   - hummet@example.com / hummet
   - filankes@example.com / filankes

Qeyd: Database yoxdur, hamisi models/user.go-da fake data olaraq yaradilib. Etrafli frontend-e nece qosmaq olar ucun hummetden_inciler folderine baxa bilersiniz. Daxilinde api-lerin nece qosuldugu haqda kodlar yazilib. HTML faylinda gosterilib.
