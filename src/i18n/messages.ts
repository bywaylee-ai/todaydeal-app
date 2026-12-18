// 화면 글자 사전. 한국어(ko)가 기준이고, 다른 언어는 같은 키를 모두 채워야 합니다(타입으로 검사).
// {name} 자리는 t('key', { name: '값' })으로 채웁니다.

const ko = {
  'preview.colors': '색',
  'preview.type': '글자',
  'preview.icons': '아이콘',
  'preview.sample': '믿고 사고파는 중고거래',
};

export type MessageKey = keyof typeof ko;
export type Messages = Record<MessageKey, string>;

const en: Messages = {
  'preview.colors': 'Colors',
  'preview.type': 'Type',
  'preview.icons': 'Icons',
  'preview.sample': 'Buy and sell secondhand with trust',
};

const vi: Messages = {
  'preview.colors': 'Màu sắc',
  'preview.type': 'Kiểu chữ',
  'preview.icons': 'Biểu tượng',
  'preview.sample': 'Mua bán đồ cũ an tâm',
};

const ru: Messages = {
  'preview.colors': 'Цвета',
  'preview.type': 'Шрифты',
  'preview.icons': 'Иконки',
  'preview.sample': 'Надёжная покупка и продажа б/у вещей',
};

export const messages = { ko, en, vi, ru } as const;
