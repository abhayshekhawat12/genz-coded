# Supabase Authentication Setup Guide

To enable Google Authentication in GenZ Coded, you need to configure a Supabase project and provide the appropriate credentials.

## Step 1: Create a Supabase Project
1. Go to [Supabase](https://supabase.com/) and sign in.
2. Click **New Project** and select your organization.
3. Name your project (e.g., `genz-coded`), set a strong database password, and select a region closest to your users.
4. Click **Create new project** and wait a few minutes for the database to provision.

## Step 2: Configure Google OAuth Credentials
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project or select an existing one.
3. Go to **APIs & Services > Credentials**.
4. Click **Create Credentials** -> **OAuth client ID**.
5. Select **Web application** as the Application type.
6. Under **Authorized JavaScript origins**, add your local URL:
   - `http://localhost:8080` (or whichever port you are using)
   - Your production URL (e.g., `https://your-app.com`)
7. Under **Authorized redirect URIs**, add the callback URL from your Supabase project:
   - Go to your Supabase Dashboard -> **Authentication** -> **Providers** -> **Google**.
   - Copy the **Callback URL (for OAuth)** (e.g., `https://[YOUR_PROJECT_REF].supabase.co/auth/v1/callback`).
   - Paste this URL in the Google Cloud Console.
8. Click **Create** and copy your **Client ID** and **Client Secret**.

## Step 3: Enable Google Provider in Supabase
1. Go back to your Supabase Dashboard -> **Authentication** -> **Providers**.
2. Select **Google** and enable it.
3. Paste the **Client ID** and **Client Secret** you got from Google.
4. Click **Save**.

## Step 4: Create the `.env` File
1. In the root folder of your `genz-coded` project (where `index.html` is located), create a new file named `.env`.
2. Go to your Supabase Dashboard -> **Project Settings** -> **API**.
3. Copy the **Project URL** and the **anon** / **public** key.
4. Add them to your `.env` file like this:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...your-anon-key...
```

*(Note: Do not commit the `.env` file to public repositories. It is excluded by `.gitignore`.)*

## Step 5: Setup Database (Optional but Recommended)
To sync user data automatically when they sign in, run this SQL in your Supabase SQL Editor:

```sql
create table profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  target_career text,
  skills jsonb,
  badges jsonb,
  projects jsonb,
  readiness_store jsonb,
  lakshya_store jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_login timestamp with time zone
);

alter table profiles enable row level security;

create policy "Allow individual profile read/write"
  on profiles for all
  using ( auth.uid() = id );
```

## Step 6: Test Login
1. Start your local server (`npm run dev` or `python3 -m http.server 8080`).
2. Open the app and click the **Continue with Google** button in the top navigation.
3. You should be redirected to Google, authenticate, and return to GenZ Coded logged in!
