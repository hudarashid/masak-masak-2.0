// app/types/resepiTypes.ts

type Punca = {
    name: string;
};

type Masakan = {
    name: string;
};

type SukatanBahanResepi = {
  bahan: string;
  jenis_sukatan: string;
  sukatan: string;
  optional: boolean;
};

type LangkahLangkah = {
  title: string;
  description: string[];
};

export type IResepi = {
  id: number;
  name?: string;
  punca?: Punca;
  punca_url?: string;
  masakan?: Masakan;
  jenis_diet?: string;
  jenis_hidangan?: string;
  saiz_hidangan?: number;
  sukatan_bahan_resepi?: SukatanBahanResepi[];
  langkah_langkah?: LangkahLangkah[];
};

export type ISenaraiResepi = {
    items: IResepi[];
    count: number;
};


export type IBahan = {
    name: string;
};