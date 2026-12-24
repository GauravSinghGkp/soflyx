import type { ImageMetadata } from 'astro';
import dextoIcon from '../assets/apps/dexto/icon.png';
import add from '../assets/apps/paisanote/add.png';
import analysis from '../assets/apps/paisanote/analysis.png';
import budgets from '../assets/apps/paisanote/budgets.png';
import icon from '../assets/apps/paisanote/icon.png';
import records from '../assets/apps/paisanote/records.png';

export interface Screen {
  image: ImageMetadata;
  alt: string;
  title: string;
  text: string;
}

/** The featured product. What it says here matches what dexto.in says it does today. */
export const dexto = {
  id: 'dexto',
  name: 'Dexto',
  subtitle: 'Distribution management and field sales platform',
  summary:
    'Dexto is the order book, bill book and dues register for distributors. Sales reps take orders at the shop, the office bills and delivers them, and the owner always knows who owes what.',
  icon: dextoIcon,
  url: 'https://dexto.in/',

  features: [
    { title: 'Orders from the shop', text: 'Reps take orders on their phones at the counter. The office can enter orders too.' },
    { title: 'An invoice for every order', text: 'With the business’s own name, address and numbering, ready to print, save or share.' },
    { title: 'Dues for every shop', text: 'Record cash, UPI and cheque payments, and see what each shop still owes.' },
    { title: 'Stock that keeps up', text: 'Every order and delivery updates the stock, and what’s running low stands out.' },
    { title: 'Offers that apply themselves', text: 'Set an offer once, such as 10 + 1 free, and orders that qualify get it.' },
    { title: 'Targets for the team', text: 'Each rep sees their own progress for the month. The owner sees everyone’s.' },
  ],
};

export const paisaNote = {
  id: 'paisanote',
  name: 'PaisaNote',
  subtitle: 'Expense tracker for Android, made for India',
  summary:
    'Note every rupee in seconds. PaisaNote is a daily expense tracker and budget planner that works offline, with no login and no bank connection.',
  icon,
  playUrl: 'https://play.google.com/store/apps/details?id=com.gauravdev.spendwise',
  // The app and its Google Play listing link to this page, so its address must not change.
  privacyUrl: '/spend-wise-privacy-policy/',

  screens: {
    add: {
      image: add,
      alt: 'PaisaNote’s Add Record screen: ₹120 for chai and samosa, under Food & Dining, with a calculator keypad.',
      title: 'Note it in seconds',
      text: 'Type the amount, pick a category and save. The keypad is a calculator too.',
    },
    records: {
      image: records,
      alt: 'PaisaNote’s Records screen: the month’s expense, income and total above a list of expenses by day.',
      title: 'See the whole month',
      text: 'Expenses and income listed by day, with the month’s totals at the top.',
    },
    analysis: {
      image: analysis,
      alt: 'PaisaNote’s Analysis screen: a chart of the month’s spending split by category.',
      title: 'Find where it goes',
      text: 'Charts by category and by account, and trends over six months.',
    },
    budgets: {
      image: budgets,
      alt: 'PaisaNote’s Budgets screen: progress bars for food, groceries and shopping budgets.',
      title: 'Keep to a budget',
      text: 'Set a monthly limit for each category and see what’s left.',
    },
  } satisfies Record<string, Screen>,

  features: [
    { title: 'Works offline', text: 'No internet, account or sign-up needed to track your money.' },
    { title: 'Locks with your fingerprint', text: 'Or your face. It locks again when you leave the app.' },
    { title: 'Every way you pay', text: 'Cash, card, bank and UPI, each with its own balance.' },
    { title: 'Your data, your files', text: 'Export to Excel, or back up to a folder you choose.' },
    { title: 'Made for rupees', text: 'Indian number format (₹1,00,000), and 30 currencies in all.' },
    { title: 'A daily reminder', text: 'A nudge in the evening, so nothing goes unnoted.' },
  ],
};
