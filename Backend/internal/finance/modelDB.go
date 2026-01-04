package finance

import "time"

type Category struct {
	ID     uint   `gorm:"primary_key" json:"id"`
	UserID uint   `gorm:"index" json:"user_id"`
	Name   string `gorm:"size:255;not null" json:"name"`
	Type   string `gorm:"size:255;not null" json:"type"`
	Bucket string `gorm:"size:255;not null" json:"bucket"`
}

type Transaction struct {
	ID          uint      `gorm:"primary_key" json:"id"`
	UserID      uint      `gorm:"index" json:"user_id"`
	CategoryID  uint      `gorm:"index" json:"category_id"`
	Category    Category  `gorm:"foreignkey:CategoryID" json:"category"`
	Date        time.Time `gorm:"not null" json:"date"`
	Amount      float64   `gorm:"not null" json:"amount"`
	Source      string    `gorm:"size:255" json:"source"`
	Description string    `gorm:"size:255;" json:"description"`
}

type Goal struct {
	ID           uint      `gorm:"primary_key" json:"id"`
	UserID       uint      `gorm:"index" json:"user_id"`
	Name         string    `gorm:"size:255;not null" json:"name"`
	TargetAmount float64   `gorm:"not null" json:"target_amount"`
	SavedAmount  float64   `gorm:"not null" json:"saved_amount"`
	TargetDaily  float64   `gorm:"not null" json:"target_daily"`
	Status       string    `gorm:"size:255;default:'active'" json:"status"`
	Description  string    `gorm:"size:255;" json:"description"`
	Deadline     time.Time `json:"deadline"`
}
