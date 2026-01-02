package academic

import "time"

type Subject struct {
	ID       uint   `gorm:"primaryKey" json:"id"`
	Category string `gorm:"size:255" json:"category"`
	Name     string `gorm:"size:255;not null" json:"name"`
	Dosen    string `gorm:"size:255;not null" json:"dosen"`
	Room     string `gorm:"size:255;not null" json:"room"`
	Schedule string `gorm:"size:255;not null" json:"schedule"`
	Status   string `gorm:"size:255;not null" json:"status"`
	Grade    string `gorm:"size:255" json:"grade"`
	SKS      string `gorm:"size:255;not null" json:"sks"`
	Semester string `gorm:"size:255;not null" json:"semester"`
	Color    string `gorm:"size:255;not null" json:"color"`
	UserID   uint   `gorm:"index" json:"user_id"`
}

type Note struct {
	ID          uint   `gorm:"primaryKey" json:"id"`
	TaskID      uint   `json:"task_id"`
	Task        Task   `gorm:"foreignKey:TaskID; constraint:OnUpdate:CASCADE,OnDelete:SET NULL;" json:"task"`
	Title       string `gorm:"size:255;not null" json:"title"`
	Description string `gorm:"size:255;not null" json:"description"`
	UserID      uint   `gorm:"index" json:"user_id"`
}

type Task struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	SubjectID   *uint     `json:"subject_id"`
	Subject     Subject   `gorm:"foreignKey:SubjectID; constraint:OnUpdate:CASCADE,OnDelete:SET NULL;" json:"subject"`
	Title       string    `gorm:"size:255;not null" json:"title"`
	Type        string    `gorm:"size:255;not null" json:"type"`
	Description string    `gorm:"size:text" json:"description"`
	Notes       string    `gorm:"size:text" json:"notes"`
	Status      string    `gorm:"size:50;not null" json:"status"`
	Priority    int       `gorm:"not null;default:1" json:"priority"`
	Deadline    time.Time `json:"deadline"`
	UserID      uint      `gorm:"index" json:"user_id"`
}
