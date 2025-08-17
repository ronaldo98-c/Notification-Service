# Notification Service - Microservice de Notifications Temps Réel

## Description
Ce service consomme les événements Kafka et diffuse les mises à jour en temps réel aux clients via WebSocket :
- Écoute des topics Kafka (todo-events, person-events)
- Diffusion des événements aux clients connectés
- Connexion WebSocket pour les clients frontend

## Prérequis
- Node.js 18+
- Kafka
- NestJS CLI

## Installation
git clone https://github.com/ronaldo98-c/Notification-Service.git
cd notification-service
npm install