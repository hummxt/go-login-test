package models

type User struct {
    ID         int
    Email      string
    Password   string
    Name       string
    Role       string
    University string
    Specialty  string
    Age        int
    Phone      string
}

var Users = []User{
    {ID: 1, Email: "hummet@example.com", Password: "hummet", Name: "Hummet Ezimzade", Role: "user", University: "ADA Universiteti", Specialty: "Software Engineering", Age: 24, Phone: "+994555555555"},
    {ID: 2, Email: "filankes@example.com", Password: "filankes", Name: "Filankes Filankesov", Role: "user", University: "Azərbaycan Dövlət Neft və Sənaye Universiteti", Specialty: "Petroleum Engineering", Age: 28, Phone: "+994555555555"},
}

