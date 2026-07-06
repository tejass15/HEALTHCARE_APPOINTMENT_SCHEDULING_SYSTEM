-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: healthcare_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `age` int DEFAULT NULL,
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `gender` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `specialization` varchar(255) DEFAULT NULL,
  `role` enum('ADMIN','DOCTOR','PATIENT') DEFAULT NULL,
  `consultation_fee` double DEFAULT NULL,
  `experience` varchar(255) DEFAULT NULL,
  `hospital_name` varchar(255) DEFAULT NULL,
  `qualification` varchar(255) DEFAULT NULL,
  `active` bit(1) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (40,1,'Pune','doctor@gmail.com','Dr Amit','Male','$2a$10$pQ.IGQC23B6YI4GLOvdR1e9mOe9bjm0Wxi.kIlXMuPGttsHOWkEP.','9999999999','Cardiologist','DOCTOR',NULL,NULL,NULL,NULL,_binary '\0'),(23,4,'Rozoda','tejas5@gmail.com','Tejas Lidhure','Male','$2a$10$/aENwNYFeHJt.U4q9rV1uugJP1cnCXZwMe/rP2y9IntnJj8pdoMhi','1234567890',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary '\0'),(34,5,'Navhi','v@gmail.com','Vedant','Male','$2a$10$Xggdh75mb0aBBRgoiTBTnuYCorRdYuhUPXwId50D/qcMD7LfqNQTu','1234567890','MD','DOCTOR',NULL,NULL,NULL,NULL,_binary '\0'),(23,6,'Pune Maharashtra','tejass5@gmail.com','Tejas Lidhure','Male','$2a$10$yT8Xu4i9SEru4nnH5bMPVOKF6EnH45o.o4ezKEuDSlYppSmUFRfl6','9876543210',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary '\0'),(32,8,'Rozoda','tejaslidhure00@gmail.com','Tejas Lidhure','Male','$2a$10$04yBu47uwHiwHcJ.GSkwuOinAlEjS8QTGXbkkSAQZweh9VgRoFKq2','1234567890',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary '\0'),(33,9,'Rozoda','rohit@gmail.com','Dr. Rohit','Male','$2a$10$jLmVH9Txz95hkc.rwxB6XeLEJ9Mu4YIIRumkfyUd36Q0cCWN5KbV2','1234567890','Endocrinologists','DOCTOR',500,'3','swami','MBBS',_binary ''),(30,12,'Admin Office','admin@gmail.com','Admin','Male','$2a$10$zGIDBvWSH0BjqY349jgd9.L2iu0WS5vQuLBsI34PQ9L6Q8.BSVoO2','9999999999',NULL,'ADMIN',NULL,NULL,NULL,NULL,_binary ''),(25,15,'wagholi','rutika939@healthcare.com','Rutika','Female','$2a$10$hWFNd9yBobM4xv0MVqnX9uhnOSc6DXT8/h52Zs..y8ox41JpwFtQi','1234567890','Dermatology','DOCTOR',500,'3','city ','MBBS',_binary ''),(23,16,'Nhavi','vedantzope0@healthcare.com','Vedant Zope','Male','$2a$10$zjeG1gVLB/1l4m7.yprUNuSBNU/ZsQJW1o07Vk2duc3Ej8HjJAEDK','1234567890','Endocrinologists','DOCTOR',300,'2','swami','MBBS',_binary ''),(25,18,'wagholi','Rutu@gmail.com','Rutika','Female','$2a$10$6r.glT/ioSHj1wr37/Gly.pWrZ6L8nnCHJnyAQ.LmCTGOeL1K/Bfy','1234567890',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary ''),(23,19,'Malkapur','dr.gajanan440@healthcare.com','DR. Gajanan','Male','$2a$10$yQ9ZUjSJAlUdcWMWxTz9q.ZYGFWn0CPeMr.DTnjc7vjEWrcsYaY6W','1234567890','Dermatology','DOCTOR',500,'3','','MBBS',_binary ''),(22,21,'none','r@gmail.com','Rohit','Male','$2a$10$Q.nHD2awG5G4UiiTD9EMPeMJtij6UYzn5LV82QpXlTdUTJ/hVoCWC','5478659021',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary ''),(23,22,'Rozoda','tejass1505@gmail.com','Tejas Lidhure','Male','$2a$10$cBGKBmY9z6XU.7cQty1IN.gvDPGx6YCzusmCBIRPMXfkONOZsyHbu','8530492950',NULL,'PATIENT',NULL,NULL,NULL,NULL,_binary ''),(35,23,'savda','harshal813@healthcare.com','Harshal','Male','$2a$10$29DK1wWkqOgpavf6idBxLOMpW.4CYKiIAbXsfUPKIJDKH3uNlmzq6','1234567890','Endocrinologists','DOCTOR',302,'3','swami','MBBS',_binary '');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-06 17:22:06
