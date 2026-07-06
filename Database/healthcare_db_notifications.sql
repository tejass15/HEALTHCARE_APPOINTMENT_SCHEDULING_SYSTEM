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
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime(6) DEFAULT NULL,
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `message` varchar(1000) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `appointment_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK9y21adhxn0ayjhfocscqox7bh` (`user_id`),
  CONSTRAINT `FK9y21adhxn0ayjhfocscqox7bh` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (0,'2026-05-22 11:26:52.726645',1,18,'Your appointment with Dr. DR. Gajanan booked successfully for 2026-05-25 at 19:55','Appointment Booked',NULL),(1,'2026-05-22 11:26:52.768607',2,19,'Patient Rutika booked appointment.\nSymptoms:  ertg trgt','New Appointment',NULL),(0,'2026-05-22 11:28:52.441522',3,18,'Dr. DR. Gajanan approved your appointment on 2026-05-25 at 19:55','Appointment Approved',NULL),(0,'2026-05-22 11:46:23.012642',4,18,'Your appointment with Dr. DR. Gajanan completed successfully.','Appointment Completed',NULL),(0,'2026-05-23 11:16:58.466912',5,21,'Your appointment with Dr. DR. Gajanan is confirmed for 2026-05-27 at 10:32','Appointment Booked',NULL),(1,'2026-05-23 11:16:58.473492',6,19,'Patient Rohit booked appointment. Symptoms: cryweyg','New Appointment',NULL),(0,'2026-05-23 16:35:18.361167',7,21,'Doctor rejected your appointment.','Appointment Rejected',8),(0,'2026-05-23 16:35:23.556567',8,18,'Consultation completed successfully.','Appointment Completed',3),(0,'2026-05-27 12:02:29.054337',9,22,'Your appointment with Dr. DR. Gajanan is confirmed.','Appointment Booked',9),(1,'2026-05-27 12:02:29.070273',10,19,'Patient Tejas Lidhure booked appointment.','New Appointment',9),(0,'2026-05-27 12:07:54.174497',11,22,'Doctor approved your appointment.','Appointment Approved',9),(0,'2026-05-27 12:20:40.449039',12,22,'Consultation completed successfully.','Appointment Completed',9);
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-06 17:22:07
