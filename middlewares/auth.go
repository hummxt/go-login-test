package middlewares

import (
    "net/http"
    "strings"
    "gobackendqardawim/utils"
)

func AuthMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        token := r.Header.Get("Authorization")
        if token == "" {
            http.Error(w, "missing token", http.StatusUnauthorized)
            return
        }
        parts := strings.Split(token, "Bearer ")
        if len(parts) != 2 {
            http.Error(w, "invalid token", http.StatusUnauthorized)
            return
        }
        _, err := utils.ParseJWT(parts[1])
        if err != nil {
            http.Error(w, "invalid token", http.StatusUnauthorized)
            return
        }
        next.ServeHTTP(w, r)
    })
}
