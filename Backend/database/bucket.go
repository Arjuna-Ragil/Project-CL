package database

import (
	"log"

	"github.com/minio/minio-go/v7"
	"github.com/minio/minio-go/v7/pkg/credentials"
)

func InitBucket() *minio.Client {
	endpoint := "127.0.0.1:8333"
	accessKeyID := ""
	secretAccessKey := ""
	useSSL := false

	minioClient, err := minio.New(endpoint, &minio.Options{
		Creds:  credentials.NewStaticV4(accessKeyID, secretAccessKey, ""),
		Secure: useSSL,
	})
	if err != nil {
		log.Fatalln("Failed to initialize minio client:", err)
	}
	log.Println("Successfully connected to Minio")
	return minioClient
}
