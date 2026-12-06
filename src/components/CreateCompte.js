import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
    const [solde, setSolde] = useState('');
    const [type, setType] = useState('COURANT');

    const [saveCompte] = useMutation(SAVE_COMPTE, {
        refetchQueries: [{ query: GET_ALL_COMPTES }],
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await saveCompte({
                variables: {
                    compte: {
                        solde: parseFloat(solde),
                        type,
                    },
                },
            });
            setSolde('');
            setType('COURANT');
        } catch (error) {
            console.error('Erreur lors de la création du compte :', error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
            <h2 className="text-2xl font-semibold">Créer un compte</h2>

            <label className="block">
                Solde :
                <input
                    type="number"
                    value={solde}
                    onChange={(e) => setSolde(e.target.value)}
                    required
                    placeholder="Entrez le solde initial"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                />
            </label>

            <label className="block">
                Type :
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    required
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                >
                    <option value="COURANT">Courant</option>
                    <option value="EPARGNE">Épargne</option>
                </select>
            </label>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
                Créer un compte
            </button>
        </form>
    );
};

export default CreateCompte;