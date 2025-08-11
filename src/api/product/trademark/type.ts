export interface ResponseData {
  code: number,
  message: string,
  ok: boolean
}

//已有的 品牌的数据类型
export interface Trademark {
  id?: number,
  tmName: string,
  logoUrl: string
}
//包含全部品牌数据的类型
export type Records = Trademark[];

//获取的 已有全部品牌的数据ts类型（类型全
export interface TrademarkResponseData extends ResponseData {
  data: {
    records: Records,
    total: number,
    size: number,
    current: number,
    searchCount: boolean,
    pages: number,
  }
}