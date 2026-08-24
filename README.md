# NOVUS STORE SERVICE — MVP complet

## Ce qui est inclus
- Next.js + TypeScript
- Design responsive mobile-first
- Séparation produits locaux / importation
- Tarifs : maritime 450 $/CBM, express 25 $/kg, cargo 20 $/kg
- Checkout avec Airtel Money, M-Pesa, carte bancaire et paiement à la livraison conditionnel
- COD uniquement Lubumbashi + produits locaux
- Téléphone importé : acompte 50 %
- Autres produits importés : paiement 100 %
- Numéro de commande et suivi
- Base SQLite + Prisma
- Tableau de bord admin
- Produits / commandes / paramètres
- Tarifs modifiables depuis l'administration
- Journal d'audit de création de commande

## Installation
1. Copier `.env.example` vers `.env`.
2. `npm install`
3. `npx prisma generate`
4. `npm run db:push`
5. `npm run db:seed`
6. `npm run dev`

## Important avant production
Les paiements Airtel Money, M-Pesa et cartes bancaires sont ici des choix de checkout, pas encore des transactions réelles. Il faut connecter les APIs/gateways officiels, leurs webhooks, une authentification admin sécurisée + 2FA, validation serveur complète, protection CSRF/rate limiting, stockage d'images, notifications et HTTPS avant d'encaisser de l'argent réel.
