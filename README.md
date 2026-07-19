# Khidma — MVP

Plateforme de mise en relation entre particuliers et professionnels de confiance à Alexandrie, Égypte.

## État actuel

Cette version contient **l'application complète et navigable**, avec des données de démonstration (`/lib/data/mock.ts`), afin que tu puisses visiter chaque écran sans configurer quoi que ce soit :

- Accueil / recherche (`/`)
- Résultats de recherche (`/search`)
- Fiche prestataire (`/providers/[id]`)
- Réservation & paiement simulé (`/booking/[serviceId]`)
- Messagerie (`/messages/[bookingId]`)
- Profil client (`/profile`)
- Onboarding prestataire (`/pro/onboarding`)
- Dashboard prestataire (`/pro/dashboard`)
- Dashboard admin (`/admin/dashboard`)

Le paiement est **simulé** (`/lib/payments/index.ts`) : il fonctionne réellement dans l'app (statut "en séquestre") mais ne débite personne. Idem pour l'authentification, qui n'est pas encore branchée.

## Lancer le projet en local

```bash
npm install
npm run dev
```
Puis ouvrir http://localhost:3000

## Brancher les vrais services (quand tu es prête)

### 1. Base de données (Supabase)
1. Créer un projet sur https://supabase.com
2. Copier l'URL de connexion Postgres dans `.env.local` → `DATABASE_URL`
3. Copier l'URL du projet et la clé `anon` → `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Lancer :
   ```bash
   npx prisma migrate dev --name init
   ```
   Cela crée toutes les tables définies dans `prisma/schema.prisma`.

### 2. Paiement (Paymob — Égypte)
1. Créer un compte sur https://paymob.com
2. Renseigner `PAYMOB_API_KEY`, `PAYMOB_INTEGRATION_ID`, `PAYMOB_HMAC_SECRET` dans `.env.local`
3. Remplacer le contenu de `createPaymentIntent` dans `/lib/payments/index.ts` par les appels réels à l'API Paymob — aucune page de l'app n'a besoin d'être modifiée, tout passe déjà par cette fonction.

Tant que ces clés ne sont pas renseignées, l'app continue de fonctionner en mode démonstration automatiquement.

## Déployer

### Option recommandée : Vercel
Next.js est fait par la même équipe — le déploiement est automatique dès qu'on connecte le dépôt GitHub, sans configuration supplémentaire.

1. Pousser ce projet sur GitHub
2. Sur https://vercel.com → "Add New Project" → sélectionner le dépôt
3. Renseigner les variables d'environnement (`.env.example` liste tout ce qui est nécessaire)
4. Déployer

### Option alternative : Netlify
Netlify fonctionne aussi avec Next.js via son adaptateur officiel (`@netlify/plugin-nextjs`), installé automatiquement.

1. Pousser ce projet sur GitHub
2. Sur https://app.netlify.com → "Add new site" → "Import an existing project"
3. Build command : `npm run build` — Publish directory : `.next`
4. Renseigner les mêmes variables d'environnement que ci-dessus
5. Déployer

## Structure du projet

```
/app        → pages (App Router Next.js)
/components → composants réutilisables (BeaconBadge, ProviderCard, BottomNav)
/lib/data   → données de démonstration
/lib/payments → abstraction paiement (mock + Paymob)
/lib/supabase → client Supabase (à activer)
/prisma     → schéma de base de données
```

## Documents de référence

Le cahier des charges, l'architecture, l'UX et le design system complets sont dans les documents Khidma partagés séparément (`01` à `06`).
