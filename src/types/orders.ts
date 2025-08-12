import type { ILinks, IMeta } from './api-response'

export interface IOrdersResponse {
    data:  IOrderDatum[];
    links: ILinks;
    meta:  IMeta;
}

export interface IOrderDatum {
    g_number:         string;
    date:             Date;
    last_change_date: Date;
    supplier_article: string;
    tech_size:        string;
    barcode:          number;
    total_price:      string;
    discount_percent: number;
    warehouse_name:   string;
    oblast:           string;
    income_id:        number;
    odid:             string;
    nm_id:            number;
    subject:          string;
    category:         string;
    brand:            string;
    is_cancel:        boolean;
    cancel_dt:        null;
}
