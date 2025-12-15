package controllers

import (
    "encoding/json"
    "net/http"
    "sync"
    "gobackendqardawim/models"
    "gobackendqardawim/utils"
    "gobackendqardawim/config"
)

var refreshLock sync.Mutex

func Login(w http.ResponseWriter, r *http.Request) {
    var creds struct {
        Email    string `json:"email"`
        Password string `json:"password"`
    }
    json.NewDecoder(r.Body).Decode(&creds)
    for _, u := range models.Users {
        if u.Email == creds.Email && u.Password == creds.Password {
            token, _ := utils.GenerateJWT(u.ID)
            refreshToken := "refresh_" + token
            config.RefreshTokens[refreshToken] = true
            json.NewEncoder(w).Encode(map[string]interface{}{
                "access_token":  token,
                "refresh_token": refreshToken,
                "user": map[string]interface{}{
                    "id":    u.ID,
                    "email": u.Email,
                    "name":  u.Name,
                    "role":  u.Role,
                },
            })
            return
        }
    }
    http.Error(w, "invalid credentials", http.StatusUnauthorized)
}

func Refresh(w http.ResponseWriter, r *http.Request) {
    refreshLock.Lock()
    defer refreshLock.Unlock()
    var body struct {
        RefreshToken string `json:"refresh_token"`
    }
    json.NewDecoder(r.Body).Decode(&body)
    if _, ok := config.RefreshTokens[body.RefreshToken]; !ok {
        http.Error(w, "invalid or used refresh token", http.StatusUnauthorized)
        return
    }
    delete(config.RefreshTokens, body.RefreshToken)
    token, _ := utils.GenerateJWT(1)
    refreshToken := "refresh_" + token
    config.RefreshTokens[refreshToken] = true
    json.NewEncoder(w).Encode(map[string]string{
        "access_token":  token,
        "refresh_token": refreshToken,
    })
}
