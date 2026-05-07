export type TReceiptItem = {
  name: string;
  cost: number;
};
  
export type TReceiptExtractionResponse = {
  id: string;
  date: string;
  currency: string;
  vendorName: string;
  items: TReceiptItem[];
  tax: number;
  total: number;
  imageUrl: string;
};

export const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:56789';