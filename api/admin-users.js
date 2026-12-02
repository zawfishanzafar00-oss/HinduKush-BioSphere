/**
 * Secure, read-only admin account overview.
 * Required Vercel environment variables:
 * SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
 * Never expose SUPABASE_SERVICE_ROLE_KEY to browser code.
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !anonKey || !serviceKey) {
    return res.status(503).json({ error: 'Admin dashboard is not configured yet. Add the three Supabase environment variables in Vercel.' });
  }

  const authorization = req.headers.authorization || '';
  const accessToken = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!accessToken) return res.status(401).json({ error: 'Please log in first.' });

  try {
    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${accessToken}` }
    });
    if (!userResponse.ok) return res.status(401).json({ error: 'Your session is invalid or has expired. Please log in again.' });
    const user = await userResponse.json();

    const adminResponse = await fetch(
      `${supabaseUrl}/rest/v1/biosphere_admins?user_id=eq.${encodeURIComponent(user.id)}&select=user_id`,
      { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } }
    );
    if (!adminResponse.ok) return res.status(503).json({ error: 'Could not verify administrator permissions. Check the database setup.' });
    const adminRows = await adminResponse.json();
    if (!Array.isArray(adminRows) || adminRows.length === 0) {
      return res.status(403).json({ isAdmin: false, error: 'Administrator access is required.' });
    }

    const usersResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users?page=1&per_page=1000`, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }
    });
    if (!usersResponse.ok) return res.status(502).json({ error: 'Could not retrieve registered accounts.' });
    const usersPayload = await usersResponse.json();
    const users = (usersPayload.users || []).map(account => ({
      email: account.email || null,
      created_at: account.created_at,
      email_confirmed_at: account.email_confirmed_at || null,
      last_sign_in_at: account.last_sign_in_at || null
    }));
    const confirmedUsers = users.filter(account => account.email_confirmed_at).length;

    const countResponse = await fetch(`${supabaseUrl}/rest/v1/biosphere_admins?select=user_id`, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, Prefer: 'count=exact', Range: '0-999' }
    });
    let adminCount = 1;
    if (countResponse.ok) {
      const range = countResponse.headers.get('content-range');
      const match = range && range.match(/\/(\d+)$/);
      if (match) adminCount = Number(match[1]);
    }

    return res.status(200).json({
      isAdmin: true,
      totalUsers: usersPayload.total ?? users.length,
      confirmedUsers,
      adminCount,
      users
    });
  } catch (error) {
    console.error('Admin dashboard request failed:', error);
    return res.status(500).json({ error: 'The admin dashboard could not be loaded. Please try again later.' });
  }
}
