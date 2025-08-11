//spu模块接口

import request from '@/utils/request'
import type { SpuData, HasSpuResponseData, AllTradeMark, SpuHasImg, SaleAttrResponseData, HasSaleAttrResponsedata, SkuData, SkuInfoData } from './type'
enum API {
  //获取已有spu的数据
  HASSPU_SPU = '/admin/product/',
  //获取全部品牌的数据
  ALLTRADEMARK_URL = '/admin/product/baseTrademark/getTrademarkList',
  //获取某个spu下的商品的图片数据
  IMAGR_URL = '/admin/product/spuImageList/',
  //获取某个spu下的销售属性
  SPUHASSALEATTR_URL = '/admin/product/spuSaleAttrList/',
  //获取整个项目全部的销售属性
  ALLSALEATTR_URL = '/admin/product/baseSaleAttrList',
  //追加一个新的SPU
  ADDAPU_URL = '/admin/product/saveSpuInfo',
  //更新SPU
  UPDATEAPU_URL = '/admin/product/updateSpuInfo',
  //追加一个新的SKU地址
  ADDSKU_URL = '/admin/product/saveSkuInfo',
  //查看某个已有SPU下全部售卖的商品
  SKUINFO_URL = '/admin/product/findBySpuId/',
  //删除已有的SPU
  REMOVESPU_URL = '/admin/product/deleteSpu/'
}

export const reqHasSpu = (page: number, limit: number, category3Id: string | number) => request.get<any, HasSpuResponseData>(API.HASSPU_SPU + `${page}/${limit}?category3Id=${category3Id}`);

export const reqAllTradeMark = () => request.get<any, AllTradeMark>(API.ALLTRADEMARK_URL)

export const reqSpuImageList = (spuId: number) => request.get<any, SpuHasImg>(API.IMAGR_URL + spuId)

export const reqSpuHasSaleAttr = (spuId: number) => request.get<any, SaleAttrResponseData>(API.SPUHASSALEATTR_URL + spuId)

export const reqAllSaleAttr = () => request.get<any, HasSaleAttrResponsedata>(API.ALLSALEATTR_URL)

export const reqAddOrUpdateSpu = (data: SpuData) => {
  if (data.id) {
    return request.post(API.UPDATEAPU_URL, data)
  } else {
    return request.post(API.ADDAPU_URL, data)
  }
}

export const reqAddSku = (data: SkuData) => request.post<any, any>(API.ADDSKU_URL, data)

export const reqSkuList = (spuId: number | string) => request.get<any, SkuInfoData>(API.SKUINFO_URL + spuId)

export const reqRemoveSpu = (spuId: number | string) => request.delete<any, any>(API.REMOVESPU_URL + spuId)