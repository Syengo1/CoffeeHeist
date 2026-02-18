export interface Review {
  id: string;
  user: string;
  rating: number; // 1-5 Stars
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    user: 'Nairobi Fan',
    rating: 5,
    content: 'The Professor’s Latte is pure genius. Detailed, smooth, and hits you when you least expect it.',
    status: 'approved',
    date: '2023-10-24',
  },
  {
    id: '2',
    user: 'Arturo R.',
    rating: 2,
    content: 'I demanded a refund and they gave me a origami bird. Unacceptable service!',
    status: 'pending', // Needs moderation
    date: '2023-10-25',
  },
  {
    id: '3',
    user: 'Helsinki',
    rating: 5,
    content: 'Big portions. Good spice. I approve.',
    status: 'approved',
    date: '2023-10-26',
  },
  {
    id: '4',
    user: 'Inspectora',
    rating: 3,
    content: 'Coffee is good, but the music is too loud. Hard to concentrate on the case.',
    status: 'pending',
    date: '2023-10-27',
  },
];