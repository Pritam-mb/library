import { CalendarClock, Star } from 'lucide-react'
import BookCover from '@/components/BookCover'

export interface BookItem {
  id: number
  title: string
  author: string
  genre: string
  rating: number
  cover: string
  isLoaned?: boolean
  daysLeft?: number
}

const BOOKS: BookItem[] = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic Fiction',
    rating: 4.8,
    cover: '/images/gatsby.jpg',
    isLoaned: false,
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Classic',
    rating: 4.9,
    cover: '/images/mockingbird.jpg',
    isLoaned: true,
    daysLeft: 2,
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    rating: 4.7,
    cover: '/images/1984.jpg',
    isLoaned: true,
    daysLeft: 6,
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    rating: 4.8,
    cover: '/images/pride-and-prejudice.jpg',
    isLoaned: false,
  },
]

function getReturnReminderText(daysLeft?: number) {
  if (daysLeft === undefined) return 'Currently on loan'
  if (daysLeft <= 0) return 'Due today — please return'
  if (daysLeft === 1) return '1 day left to return'
  return `${daysLeft} days left to return`
}

function Booklist({ books = BOOKS }: { books?: BookItem[] }) {
  const loanedCount = books.filter((book) => book.isLoaned).length

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight">Popular Books</h2>
          {loanedCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
              <CalendarClock className="size-3.5" />
              {loanedCount} on loan
            </span>
          )}
        </div>
        <span className="text-sm text-muted-foreground">
          {books.length} books
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => {
          const isLoaned = Boolean(book.isLoaned)
          const isUrgent = isLoaned && book.daysLeft !== undefined && book.daysLeft <= 2

          return (
            <article
              key={book.id}
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${
                isLoaned
                  ? isUrgent
                    ? 'border-rose-500/60 bg-rose-50/50 ring-1 ring-rose-500/20 dark:border-rose-400/50 dark:bg-rose-950/20 dark:ring-rose-400/20'
                    : 'border-amber-500/60 bg-amber-50/50 ring-1 ring-amber-500/20 dark:border-amber-400/50 dark:bg-amber-950/20 dark:ring-amber-400/20'
                  : 'border-border bg-card'
              }`}
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
                <BookCover
                  src={book.cover}
                  alt={`${book.title} cover`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex rounded-full bg-black/65 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                  {book.genre}
                </span>
                {isLoaned && (
                  <span
                    className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm ${
                      isUrgent ? 'bg-rose-600/95' : 'bg-amber-600/95'
                    }`}
                  >
                    <CalendarClock className="size-3" />
                    Loaned
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-1">
                  <h3 className="line-clamp-1 font-semibold tracking-tight">
                    {book.title}
                  </h3>
                  <p className="line-clamp-1 text-sm text-muted-foreground">
                    {book.author}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-medium text-foreground">{book.rating}</span>
                    <span>/ 5</span>
                  </div>

                  {isLoaned && (
                    <div
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium ${
                        isUrgent
                          ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                          : 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      <CalendarClock className="size-3.5 shrink-0" />
                      <span>{getReturnReminderText(book.daysLeft)}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Booklist
