'use client';

import { useState, useEffect } from 'react';
import { accountService, Account } from '../../services/accountService';
import MainLayout from '../../components/layout/MainLayout';
import { Plus, DollarSign, CreditCard, PiggyBank, TrendingUp, Edit, Trash2 } from 'lucide-react';

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const data = await accountService.getAccounts();
      setAccounts(data);
    } catch (err: any) {
      setError('Error al cargar las cuentas');
    } finally {
      setLoading(false);
    }
  };

  const getAccountIcon = (type: Account['type']) => {
    switch (type) {
      case 'checking':
        return <DollarSign className="w-6 h-6 text-blue-600" />;
      case 'savings':
        return <PiggyBank className="w-6 h-6 text-green-600" />;
      case 'credit':
        return <CreditCard className="w-6 h-6 text-purple-600" />;
      case 'investment':
        return <TrendingUp className="w-6 h-6 text-orange-600" />;
      default:
        return <DollarSign className="w-6 h-6 text-gray-600" />;
    }
  };

  const getAccountTypeName = (type: Account['type']) => {
    switch (type) {
      case 'checking':
        return 'Cuenta Corriente';
      case 'savings':
        return 'Cuenta de Ahorro';
      case 'credit':
        return 'Tarjeta de Crédito';
      case 'investment':
        return 'Cuenta de Inversión';
      default:
        return type;
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const handleDeleteAccount = async (accountId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta cuenta?')) return;
    
    try {
      await accountService.deleteAccount(accountId);
      setAccounts(accounts.filter(account => account.id !== accountId));
    } catch (err: any) {
      setError('Error al eliminar la cuenta');
    }
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  if (loading) {
    return (
      <MainLayout currentView="accounts">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout currentView="accounts">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Mis Cuentas</h2>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Nueva Cuenta
          </button>
        </div>

        {showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Agregar Nueva Cuenta</h3>
            <p className="text-gray-500">Formulario de creación de cuenta (implementar conexión con backend)</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Balance Total</h3>
            <p className="text-3xl font-bold text-blue-600">
              {formatCurrency(totalBalance, accounts[0]?.currency || 'USD')}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {accounts.length === 0 ? (
            <div className="text-center py-8">
              <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No tienes cuentas registradas</p>
              <button 
                onClick={() => setShowAddForm(true)}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Crea tu primera cuenta
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {accounts.map((account) => (
                <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getAccountIcon(account.type)}
                      <div>
                        <h4 className="font-semibold text-gray-800">{account.name}</h4>
                        <p className="text-sm text-gray-500">{account.bank}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteAccount(account.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">{getAccountTypeName(account.type)}</p>
                    <p className="text-xl font-bold text-gray-800">
                      {formatCurrency(account.balance, account.currency)}
                    </p>
                    <p className="text-xs text-gray-400">
                      Actualizado: {new Date(account.lastUpdated).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
