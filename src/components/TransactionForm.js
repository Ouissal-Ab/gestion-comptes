import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionForm = () => {
    const [compteId, setCompteId] = useState('');
    const [type, setType] = useState('DEPOT');
    const [montant, setMontant] = useState('');
    const [message, setMessage] = useState(null);

    const { data } = useQuery(GET_ALL_COMPTES);

    const [addTransaction] = useMutation(ADD_TRANSACTION, {
        refetchQueries: [{ query: GET_ALL_TRANSACTIONS }, { query: GET_ALL_COMPTES }],
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            await addTransaction({
                variables: {
                    transactionRequest: {
                        compteId,
                        type,
                        montant: parseFloat(montant),
                    },
                },
            });
            setMontant('');
            setMessage({ ok: true, text: 'Transaction ajoutée avec succès.' });
        } catch (error) {
            console.error("Erreur lors de l'ajout de la transaction :", error);
            setMessage({ ok: false, text: `Erreur : ${error.message}` });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
            <h2 className="text-2xl font-semibold">Nouvelle transaction</h2>

            <label className="block">
                Compte :
                <select
                    value={compteId}
                    onChange={(e) => setCompteId(e.target.value)}
                    required
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                >
                    <option value="">-- Choisir un compte --</option>
                    {data?.allComptes.map((c) => (
                        <option key={c.id} value={c.id}>
                            Compte #{c.id} ({c.type}) - {c.solde}€
                        </option>
                    ))}
                </select>
            </label>

            <label className="block">
                Type :
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                >
                    <option value="DEPOT">Dépôt</option>
                    <option value="RETRAIT">Retrait</option>
                </select>
            </label>

            <label className="block">
                Montant :
                <input
                    type="number"
                    value={montant}
                    onChange={(e) => setMontant(e.target.value)}
                    required
                    placeholder="Entrez le montant"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                />
            </label>

            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg">
                Ajouter la transaction
            </button>

            {message && (
                <p className={`text-sm px-3 py-2 rounded-lg ${message.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {message.text}
                </p>
            )}
        </form>
    );
};

export default TransactionForm;