import { useState, useEffect } from 'react';
import VirtualUsersList from './VirtualUsersList';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('/api/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  useEffect(() => {
    // Save original styles
    const originalOverflow = document.body.style.overflow;

    // Apply new styles
    document.body.style.overflow = 'hidden';

    // Restore original styles on unmount
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (loading) {
    return <div>Loading Users list...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return <VirtualUsersList users={users} />;
}
