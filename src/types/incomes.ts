import type { ILinks, IMeta } from './api-response'

export interface IIncomesResponse {
    data:  IIncomeDatum[];
    links: ILinks;
    meta:  IMeta;
}

export interface IIncomeDatum {
    income_id:        number;
    number:           string;
    date:             Date;
    last_change_date: Date;
    supplier_article: string;
    tech_size:        string;
    barcode:          number;
    quantity:         number;
    total_price:      string;
    date_close:       Date;
    warehouse_name:   string;
    nm_id:            number;
} 