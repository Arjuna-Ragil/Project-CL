package profile

type User struct {
	ID           uint   `gorm:"primary_key;AUTO_INCREMENT" json:"id"`
	Username     string `gorm:"size:255;not null" json:"username"`
	Email        string `gorm:"size:255;not null" json:"email"`
	Password     string `json:"-"`
	FirstName    string `gorm:"size:255" json:"first_name"`
	LastName     string `gorm:"size:255" json:"last_name"`
	PhoneNumber  string `gorm:"size:255" json:"phone_number"`
	Country      string `gorm:"size:255" json:"country"`
	TeleUsername string `gorm:"size:255" json:"tele_username"`
	ProfileURL   string `json:"profile_url"`
}
