import { ObjectId } from 'mongodb';
import { client } from '@/lib/db/mongo-conn';
import { dbnames } from '@/lib/globals/db_names';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;

  try {
    const coll = client.db(dbnames.MAIN_DB).collection(dbnames.USERS_COLL);
    const data = await coll.findOne({ _id: ObjectId.createFromHexString(id) });

    if (data) {
      // Clean the data to encapsulate-out the Mongo datatypes
      data._id = data._id.toString();
      return res.status(200).json(data);
    } else {
      return res.status(404).json({ error: 'User not found' });
    }
  } catch (e) {
    console.error('Error fetching user:', e);
    return res.status(500).json({ error: 'Failed to fetch user' });
  }
}
