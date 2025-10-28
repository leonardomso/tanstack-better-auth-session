# TanStack Start + Better Auth - Issue Reproduction

A minimal reproduction repository demonstrating an issue with Better Auth session cookies when using the `reactStartCookies` plugin with session-related plugins in TanStack Start.

## Issue

**Session token cookie not set when using `reactStartCookies` plugin with session-related plugins in TanStack Start**

The session token cookie is not properly set in the browser when combining the `reactStartCookies` plugin with other session-related plugins (`multiSession`, `lastLoginMethod`, `oneTap`) and/or enabling session cookie cache.

See [auth.ts](src/lib/auth.ts) for the configuration and inline comments describing the issue.

## Prerequisites

- [Bun](https://bun.sh/) (or Node.js 18+)
- PostgreSQL database

## Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd tanstack-better-auth-test
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env` and fill in the required values:

   ```bash
   cp .env.example .env
   ```

   Required environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: Secret key for Better Auth (minimum 32 characters)
   - `VITE_BASE_URL`: Base URL for your app (e.g., `http://localhost:3000`)
   - `GOOGLE_CLIENT_ID`: Google OAuth client ID
   - `GOOGLE_CLIENT_SECRET`: Google OAuth client secret

4. **Set up Google OAuth**

   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
   - Copy the client ID and secret to your `.env` file

5. **Set up the database**

   Create a PostgreSQL database:

   ```bash
   createdb better_auth_test
   ```

   Apply the database schema using Better Auth CLI:

   ```bash
   npx @better-auth/cli migrate
   # or
   npx drizzle-kit push
   ```

6. **Run the development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Reproducing the Issue

1. Start the development server
2. Navigate to the authentication page
3. Click "Sign in with Google"
4. Complete the Google OAuth flow
5. Open browser DevTools > Application > Cookies
6. **Expected**: Session token cookie should be present
7. **Actual**: Session token cookie is missing

### Testing Different Configurations

The issue can be reproduced by uncommenting different sections in [src/lib/auth.ts](src/lib/auth.ts):

**Configuration 1: All plugins enabled (current state)**
- Lines 30-33: `multiSession()`, `lastLoginMethod()`, `oneTap()`, `reactStartCookies()`
- Result: ❌ Session cookie not set

**Configuration 2: With session cache**
- Uncomment lines 55-60 (session.cookieCache)
- Result: ❌ Session cookie not set

**Configuration 3: Only reactStartCookies (workaround)**
- Comment out lines 30-32 (keep only `reactStartCookies()`)
- Result: ✅ Session cookie works

## Environment

- **Better Auth**: v1.3.33
- **TanStack Start**: v1.133.34
- **TanStack React Router**: v1.133.32
- **React**: v19.2.0
- **Drizzle ORM**: v0.44.7
- **PostgreSQL**: Latest
- **Runtime**: Bun (or Node.js)

## Project Structure

```
src/
├── lib/
│   ├── auth.ts          # Better Auth configuration (issue reproduction)
│   ├── db.ts            # Drizzle database instance
│   └── db/
│       └── schema.ts    # Database schema (user, session, account, verification)
└── routes/              # TanStack Start routes
```

## Related Files

- [src/lib/auth.ts](src/lib/auth.ts) - Better Auth configuration with issue documentation
- [src/lib/db/schema.ts](src/lib/db/schema.ts) - Database schema definitions

## Contributing

If you have insights or potential fixes for this issue, please feel free to open a PR or discussion.

## License

MIT