import type { ILinks, IMeta } from './api-response'

export interface IStocksResponse {
    data:  IStockDatum[];
    links: ILinks;
    meta:  IMeta;
}

export interface IStockDatum {
    stock_id:     number;
    warehouse:    string;
    product_name: string;
    quantity:     number;
    reserved:     number;
} 