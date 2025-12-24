// src/components/OrganisationList.jsx
const OrganisationList = ({ organisations, currentUserId, onEdit, onDelete }) => {
    if (organisations.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
                No organisations found.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organisations.map((org) => (
                <div
                    key={org.id}
                    className="bg-white rounded-xl shadow hover:shadow-lg transition duration-200 flex flex-col"
                >
                    {/* CARD HEADER */}
                    <div className="p-5 border-b">
                        <h3 className="text-xl font-bold text-gray-800">
                            {org.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            {org.type} • {org.country}
                        </p>
                    </div>

                    {/* CARD BODY */}
                    <div className="p-5 flex-1">
                        <p className="text-gray-600 text-sm mb-3 line-clamp-4">
                            {org.description}
                        </p>

                        <div className="text-sm text-gray-500 space-y-1">
                            <p>
                                <span className="font-medium">Founded:</span>{' '}
                                {org.founded_year}
                            </p>
                            <p>
                                <span className="font-medium">Owner:</span>{' '}
                                {org.user?.name ?? 'Unknown'}
                            </p>
                        </div>
                    </div>

                    {/* CARD FOOTER */}
                    {org.user?.id === currentUserId && (
                        <div className="p-4 border-t flex justify-end space-x-2">
                            <button
                                onClick={() => onEdit(org)}
                                className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(org.slug)}
                                className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default OrganisationList;
