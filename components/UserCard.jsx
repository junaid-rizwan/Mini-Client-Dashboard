import { getUserStatus } from '../lib/api';

export default function UserCard({ user, onClick }) {
  const status = getUserStatus(user.id);
  const isActive = status === 'Active';

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 cursor-pointer hover:shadow-md hover:border-primary-300 dark:hover:border-primary-600 transition-smooth"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {user.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            isActive
              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
          }`}
        >
          {status}
        </span>
      </div>
      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">Click to view details</p>
      </div>
    </div>
  );
}

