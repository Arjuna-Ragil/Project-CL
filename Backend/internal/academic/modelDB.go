package academic

import "time"

type Subject struct {
	ID    uint   `gorm:"primaryKey" json:"id"`
	Code  string `gorm:"size:10;not null;unique" json:"code"`
	Name  string `gorm:"size:255;not null" json:"name"`
	Color string `gorm:"size:255;not null" json:"color"`
}

type Task struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	SubjectID   *uint     `json:"subject_id"`
	Subject     Subject   `gorm:"foreignKey:SubjectID; constraint:OnUpdate:CASCADE,OnDelete:SET NULL;" json:"subject"`
	Title       string    `gorm:"size:255;not null" json:"title"`
	Description string    `gorm:"size:text" json:"description"`
	Notes       string    `gorm:"size:text" json:"notes"`
	Status      string    `gorm:"size:5;not null" json:"status"`
	Priority    int       `gorm:"not null;default:1" json:"priority"`
	Deadline    time.Time `json:"deadline"`
}
