# Supabase setup

1. Create a Supabase project and open its SQL Editor.
2. Run [`schema.sql`](schema.sql) once to create the trip, review, admin, and join-request tables with row-level security enabled.
3. Copy the project URL and public anon key from Project Settings > API into a local `.env.local` file:

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```

4. Restart Vite after changing environment variables. Add the same two public values to the production hosting environment before deploying.
5. Create or invite the administrator in Supabase Authentication. Keep public sign-ups disabled. Find that user's Auth UUID and add it to the admin allowlist from the SQL Editor:

   ```sql
   insert into public.nomad_admins (user_id)
   values ('replace-with-the-auth-user-uuid')
   on conflict (user_id) do nothing;
   ```

6. Use **Admin** on the website to sign in. Add departures as drafts or publish them immediately. Published trips appear in Upcoming trips; visitors can send join requests. New client reviews stay private until an admin publishes them.

Only the Supabase URL and public anon key belong in `VITE_` browser variables. Never put a service-role key or database password in this project. Row-level security in `schema.sql` protects admin actions and private join-request details.
