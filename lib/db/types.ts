export type Lead = {
  _id?: string;
  phone: string;
  createdAt?: Date;
  source?: 'hero' | 'import' | 'api';
  status?: 'new' | 'called' | 'qualified' | 'failed';
};


