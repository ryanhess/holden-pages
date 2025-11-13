# Migration from App Router to Pages Router

This project has been migrated from Next.js App Router to the older Pages Router with client-side rendering.

## Key Changes

### 1. Directory Structure
- **Before**: `app/` directory with server components
- **After**: `pages/` directory with client-side rendering

### 2. Layout
- **Before**: `app/layout.js` with Server Component
- **After**: `pages/_app.js` with standard React component

### 3. Data Fetching
- **Before**: Server Actions in `lib/actions/crud.js` with `'use server'`
- **After**: API Routes in `pages/api/users/` with client-side fetch

### 4. Page Structure

#### Home Page
- **Location**: `pages/index.js`
- **Changes**: Removed metadata export and Server Component patterns

#### Users List Page
- **Location**: `pages/users/index.js`
- **Changes**:
  - Added `useState` and `useEffect` for client-side data fetching
  - Fetches from `/api/users` endpoint
  - Includes loading and error states

#### User Profile Page
- **Location**: `pages/users/[id].js`
- **Changes**:
  - Uses `useRouter` hook to get dynamic `id` parameter
  - Fetches from `/api/users/[id]` endpoint
  - Client-side data loading

#### Contraction Timer
- **Location**: `pages/tools/ctxtimer/index.js`
- **Changes**: Minimal - just removed metadata export

#### New User Page
- **Location**: `pages/users/new.js`
- **Changes**: Minimal - stub page remains

### 5. API Routes

Created new API routes to replace server actions:

- **`pages/api/users/index.js`**: GET endpoint for all users
- **`pages/api/users/[id].js`**: GET endpoint for single user by ID

These routes interact with MongoDB using the same connection logic from `lib/db/mongo-conn.js`.

### 6. Styling
- **Location**: `styles/globals.css`
- **Changes**: Moved from `app/globals.css` to `styles/globals.css`

### 7. Components
All client components remain the same:
- `VirtualUsersList.js` - Virtualized user list
- `ContractionTimer.js` - Contraction timer with state management

## Running the Migrated App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your `.env.local` file with MongoDB connection string:
   ```
   MONGODB_URI=your_mongodb_connection_string
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Differences from App Router

1. **All rendering is client-side** - No more automatic server component optimization
2. **SEO considerations** - Pages are rendered on the client, which may impact SEO
3. **Data fetching** - Uses traditional `useEffect` + `fetch` pattern instead of async server components
4. **Loading states** - Must manually manage loading and error states
5. **API routes required** - Database operations must go through API routes instead of server actions

## Benefits of This Migration

- Simpler mental model - everything renders on the client
- Compatible with older Next.js patterns
- Easier to understand for developers familiar with traditional React SPAs
- No server component / client component boundary confusion

## Trade-offs

- Less optimal performance compared to server components
- More client-side JavaScript to download
- Manual loading state management
- Potential SEO challenges for dynamic content
