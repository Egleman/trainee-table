export interface IApiResponse {
    data:  any[];
    links: ILinks;
    meta:  IMeta;
}

export interface ILinks {
    first: string;
    last:  string;
    prev:  null;
    next:  string;
}

export interface IMeta {
    current_page: number;
    from:         number;
    last_page:    number;
    links:        ILink[];
    path:         string;
    per_page:     string;
    to:           number;
    total:        number;
}

export interface ILink {
    url:    null | string;
    label:  string;
    active: boolean;
}
