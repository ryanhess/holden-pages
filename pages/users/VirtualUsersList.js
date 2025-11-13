import { Virtuoso } from 'react-virtuoso';
import Link from 'next/link';
import { routes } from '@/lib/globals/routes';
import virtuosoStyles from '@/styles/virtuoso.module.css';

export default function VirtualUsersList({ users }) {
    return (
        <div className='flex flex-col h-full'>
            <h2 className="text-xl font-bold">Users ({users.length})</h2>
            <Virtuoso
                className={`flex-1 ${virtuosoStyles.virtuosoScroller}`}
                data={users}
                itemContent={(index, user) => (
                    <div className="border-b border-gray-700 px-4 py-2 hover:bg-gray-800">
                        <Link href={routes.users.profile(user._id)}>
                            UserID: {user._id}. Baby Name: {user.babyName}
                        </Link>
                    </div>
                )}
            />
        </div>
    );
}
