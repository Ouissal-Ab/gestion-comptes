import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionList = () => {
    const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;

    return (
        <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-semibold mb-4">Historique des transactions</h2>
            {data.allTransactions.length === 0 ? (
                <p className="text-gray-500">Aucune transaction.</p>
            ) : (
                data.allTransactions.map((t) => (
                    <div key={t.id} className="border-b py-2 flex justify-between">
                        <div>
                            <p>Compte #{t.compte?.id}</p>
                            <p className="text-sm text-gray-500">{new Date(t.date).toLocaleDateString()}</p>
                        </div>
                        <p className={t.type === 'DEPOT' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                            {t.type === 'DEPOT' ? '+' : '-'} {t.montant}€
                        </p>
                    </div>
                ))
            )}
        </div>
    );
};

export default TransactionList;