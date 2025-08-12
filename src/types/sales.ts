import type { ILinks, IMeta } from './api-response'

export interface ISalesResponse {
    data:  ISalesDatum[];
    links: ILinks;
    meta:  IMeta;
}

export interface ISalesDatum {
    g_number:            string;
    date:                Date;
    last_change_date:    Date;
    supplier_article:    string;
    tech_size:           string;
    barcode:             number;
    total_price:         string;
    discount_percent:    string;
    is_supply:           boolean;
    is_realization:      boolean;
    promo_code_discount: null;
    warehouse_name:      string;
    country_name:        string;
    oblast_okrug_name:   string;
    region_name:         string;
    income_id:           number;
    sale_id:             string;
    odid:                null;
    spp:                 string;
    for_pay:             string;
    finished_price:      string;
    price_with_disc:     string;
    nm_id:               number;
    subject:             string;
    category:            string;
    brand:               string;
    is_storno:           null;
} 