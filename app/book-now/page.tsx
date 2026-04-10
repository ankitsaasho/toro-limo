import BookNowPageClient from '@/components/book-now/BookNowPageClient'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Toronto Limousines Rental | Book Party Bus & Limo in Halton Hills, ON',
  description:
    'Book limousine and party bus services in Halton Hills, ON for weddings, corporate events, airport transfers, and celebrations.',
  keywords: [
    'book limo Halton Hills',
    'party bus Halton Hills',
    'limo booking Halton Hills',
  ],
  pathname: '/book-now',
})

const BookNowPage = () => {
  return <BookNowPageClient />
}

export default BookNowPage
