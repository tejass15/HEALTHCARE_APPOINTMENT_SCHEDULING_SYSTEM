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
-- Table structure for table `medical_reports`
--

DROP TABLE IF EXISTS `medical_reports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medical_reports` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `patient_id` bigint DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  `report_name` varchar(255) DEFAULT NULL,
  `advice` varchar(3000) DEFAULT NULL,
  `disease` varchar(255) DEFAULT NULL,
  `medicines` varchar(3000) DEFAULT NULL,
  `next_visit_date` date DEFAULT NULL,
  `report_date` date DEFAULT NULL,
  `symptoms` varchar(2000) DEFAULT NULL,
  `tests` varchar(2000) DEFAULT NULL,
  `doctor_id` bigint DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKsmw3a424l6h5pqs9qda468ypt` (`patient_id`),
  KEY `FKmt5hdpnieomiictnjo7c3i8nb` (`doctor_id`),
  CONSTRAINT `FKmt5hdpnieomiictnjo7c3i8nb` FOREIGN KEY (`doctor_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKsmw3a424l6h5pqs9qda468ypt` FOREIGN KEY (`patient_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `medical_reports`
--

LOCK TABLES `medical_reports` WRITE;
/*!40000 ALTER TABLE `medical_reports` DISABLE KEYS */;
INSERT INTO `medical_reports` VALUES (1,18,NULL,NULL,'NOT TO GO PUBLIC PLACE STAY HOME','COVID','PARACITOMAL','2026-05-30','2026-05-22','FEVER ','URHENRUGTV HR',19,NULL,'2026-05-22 13:58:59.762292'),(2,21,NULL,NULL,'btytrynt','COVID','vrtr','2026-05-23',NULL,'rvtrrvt','vrtr',19,'2026-05-23 11:20:43.930224',NULL),(3,22,NULL,NULL,'Open sores, ulcers, or lesions that are slow to heal.Eczema flares that disrupt your sleep or daily work despite moisturizing.Any mole or skin tag that changes in size, color, or shape over time.Persistent acne or rashes that do not improve after 8–12 weeks.','Bacteria trapped in your pores or hair follicles. Conditions that affect your thyroid, kidneys or immune system.','Tretinoin, Adapalene, Hydrocortisone','2026-06-27',NULL,'Discolored skin patches (abnormal pigmentation).\nDry skin.\nOpen sores, lesions or ulcers.\nPeeling skin.','Biopsy, removing a small piece of skin to examine under a microscope.\nCulture, taking a skin sample to test for bacteria, fungus or viruses.\nSkin patch test, applying small amounts of substances to test for allergic reactions.\nBlack light examination (Wood light test), using an ultraviolet (UV) light to view your skin’s pigment more clearly.',19,'2026-05-27 12:15:38.354617','2026-05-27 12:19:50.761650');
/*!40000 ALTER TABLE `medical_reports` ENABLE KEYS */;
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
