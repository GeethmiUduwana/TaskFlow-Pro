-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: sakura.proxy.rlwy.net    Database: railway
-- ------------------------------------------------------
-- Server version	9.4.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `tasks`
--

DROP TABLE IF EXISTS `tasks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tasks` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `priority` enum('LOW','MEDIUM','HIGH') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'MEDIUM',
  `status` enum('PENDING','IN_PROGRESS','COMPLETED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `dueDate` datetime(3) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  KEY `tasks_userId_idx` (`userId`),
  KEY `tasks_status_idx` (`status`),
  KEY `tasks_priority_idx` (`priority`),
  CONSTRAINT `tasks_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tasks`
--

LOCK TABLES `tasks` WRITE;
/*!40000 ALTER TABLE `tasks` DISABLE KEYS */;
INSERT INTO `tasks` VALUES ('128ac132-349c-4d63-abc5-2e4bc86634a9','Write Unit Tests for Service Layer','Add Jest unit tests covering core business logic and validators.','LOW','PENDING','2026-07-30 11:11:32.357','2026-07-23 11:11:32.359','2026-07-23 11:11:32.359','49735a7e-8e12-4ac2-8e67-e793228199c5'),('3cfd40ab-6270-4924-bc95-b45f303494a4','Design Database Schema','Define Prisma models and relationships for User and Task entities.','HIGH','COMPLETED','2026-07-22 11:11:32.357','2026-07-23 11:11:32.359','2026-07-23 11:11:32.359','49735a7e-8e12-4ac2-8e67-e793228199c5'),('ae5c7e18-5c30-4f35-8967-5afe19996347','Implement JWT Authentication Middleware','Secure API endpoints with access and refresh tokens validation.','HIGH','IN_PROGRESS','2026-07-24 11:11:32.357','2026-07-23 11:11:32.359','2026-07-23 11:11:32.359','49735a7e-8e12-4ac2-8e67-e793228199c5'),('ae91429b-24e5-436f-80dd-33ae35fa9aff','Build React Dashboard Analytics','Display interactive summary cards for total, pending, in-progress, and overdue tasks.','MEDIUM','PENDING','2026-07-30 11:11:32.357','2026-07-23 11:11:32.359','2026-07-23 11:11:32.359','49735a7e-8e12-4ac2-8e67-e793228199c5'),('be9522b0-b5f7-43e6-9bfd-f29f0456768b','Fix API Error Handling','Improve backend API responses by adding proper validation and error messages.','HIGH','PENDING','2026-07-29 00:00:00.000','2026-07-23 11:21:50.202','2026-07-23 11:21:50.202','49735a7e-8e12-4ac2-8e67-e793228199c5');
/*!40000 ALTER TABLE `tasks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refreshToken` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('49735a7e-8e12-4ac2-8e67-e793228199c5','System Admin','admin@test.com','$2b$10$BtJFGiC/NvaV639CGVMv6OzmcMS2BTV/1wbyfFKmD9Eke7Qf.sHAC','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0OTczNWE3ZS04ZTEyLTRhYzItOGU2Ny1lNzkzMjI4MTk5YzUiLCJlbWFpbCI6ImFkbWluQHRlc3QuY29tIiwibmFtZSI6IlN5c3RlbSBBZG1pbiIsImlhdCI6MTc4NDgwNTk4NCwiZXhwIjoxNzg1NDEwNzg0fQ.P_YIa_QEZyVuIdkZn-47_laDb4-LmI0Rmu-QRrH030E','2026-07-23 11:11:28.117','2026-07-23 11:26:24.868');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'railway'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-23 16:59:36
