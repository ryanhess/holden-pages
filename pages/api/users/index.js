import { getAllUserData } from '@/lib/actions/crud';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const userData = await getAllUserData();
    return res.status(200).json(userData || []);
  } catch (e) {
    console.error('Error fetching users:', e);
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
}