package auth

type User struct {
	ID           uint   `gorm:"primary_key;AUTO_INCREMENT" json:"id"`
	Username     string `gorm:"size:255;not null" json:"username"`
	Email        string `gorm:"size:255;not null" json:"email"`
	Password     string `json:"-"`
	TeleUsername string `gorm:"size:255" json:"tele_username"`
}
