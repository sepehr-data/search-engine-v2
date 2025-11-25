export interface DataItem {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
}

export const dataItems: DataItem[] = [
  {
    id: 1,
    title: 'گزارش مالی سال ۱۴۰۲',
    description: 'گزارش جامع عملکرد مالی سازمان در سال ۱۴۰۲ با جزییات هزینه‌ها و درآمدها.',
    category: 'مالی',
    date: '2024-03-20',
  },
  {
    id: 2,
    title: 'برنامه آموزش منابع انسانی',
    description: 'طرح جامع آموزش و توسعه کارکنان در نیمه اول سال ۱۴۰۳.',
    category: 'منابع انسانی',
    date: '2024-05-15',
  },
  {
    id: 3,
    title: 'گزارش فروش فصل اول ۱۴۰۳',
    description: 'تحلیل عملکرد فروش در سه‌ماهه نخست سال ۱۴۰۳ به تفکیک محصولات.',
    category: 'فروش',
    date: '2024-06-10',
  },
  {
    id: 4,
    title: 'طرح بهبود فرآیند پشتیبانی',
    description: 'پیشنهادها و تغییرات پیشنهادی برای ارتقای کیفیت خدمات پشتیبانی.',
    category: 'پشتیبانی',
    date: '2023-11-01',
  },
  {
    id: 5,
    title: 'گزارش تحقیقات بازار',
    description: 'نتایج نظرسنجی مشتریان و تحلیل روند بازار در حوزه فناوری.',
    category: 'تحقیق و توسعه',
    date: '2024-04-05',
  },
  {
    id: 6,
    title: 'گزارش مالی سال ۱۴۰۲',
    description: 'گزارش جامع عملکرد مالی سازمان در سال ۱۴۰۲ با جزییات هزینه‌ها و درآمدها.',
    category: 'مالی',
    date: '2024-03-20',
  }
];