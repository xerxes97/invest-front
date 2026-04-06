import api from './api';

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  currency: string;
  bank: string;
  lastUpdated: string;
}

export interface CreateAccountData {
  name: string;
  type: Account['type'];
  balance: number;
  currency: string;
  bank: string;
}

export const accountService = {
  async getAccounts(): Promise<Account[]> {
    const response = await api.get('/accounts');
    return response.data;
  },

  async getAccount(id: string): Promise<Account> {
    const response = await api.get(`/accounts/${id}`);
    return response.data;
  },

  async createAccount(data: CreateAccountData): Promise<Account> {
    const response = await api.post('/accounts', data);
    return response.data;
  },

  async updateAccount(id: string, data: Partial<CreateAccountData>): Promise<Account> {
    const response = await api.put(`/accounts/${id}`, data);
    return response.data;
  },

  async deleteAccount(id: string): Promise<void> {
    await api.delete(`/accounts/${id}`);
  }
};
