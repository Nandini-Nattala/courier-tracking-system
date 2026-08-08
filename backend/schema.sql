-- Courier Tracking System Database Schema
-- Run this in your MySQL database client (e.g. phpMyAdmin, MySQL Workbench, or mysql-cli)

CREATE DATABASE IF NOT EXISTS `courier_db`;
USE `courier_db`;

DROP TABLE IF EXISTS `shipments`;

CREATE TABLE `shipments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tracking_id` VARCHAR(50) NOT NULL UNIQUE,
  `sender_name` VARCHAR(255) NOT NULL,
  `sender_address` TEXT NOT NULL,
  `receiver_name` VARCHAR(255) NOT NULL,
  `receiver_address` TEXT NOT NULL,
  `shipment_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `delivery_status` ENUM('Pending', 'Picked Up', 'In Transit', 'Out For Delivery', 'Delivered') NOT NULL DEFAULT 'Pending',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_tracking_id` (`tracking_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) NOT NULL DEFAULT 'admin',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
