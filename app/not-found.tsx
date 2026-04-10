import Link from 'next/link'
import { Button } from '@/components/ui/button'

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] bg-black text-white flex items-center">
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">404</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Page Not Found</h1>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          The page you are looking for does not exist or may have moved. Browse our limousine
          services, fleet, or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/">
            <Button className="bg-white text-black hover:bg-gray-200">Go Home</Button>
          </Link>
          <Link href="/fleet">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              View Fleet
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
