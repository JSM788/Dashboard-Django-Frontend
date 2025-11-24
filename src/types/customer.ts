export interface Customer {
  id: number;
  full_name: string;
  company: string;
  birth_date_formatted: string;
  last_interaction_formatted: string;
  sales_representative: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
  };
  birth_date?: string; 
  last_interaction_date?: string | null;
  last_interaction_type?: string | null;
}
