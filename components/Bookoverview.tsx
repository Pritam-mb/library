import { BookOpen, Star } from 'lucide-react'
import BookCover from '@/components/BookCover'
import { Button } from '@/components/ui/button'

interface Book {
  id?: number
  title?: string
  author?: string
  summary?: string
  category?: string
  pages?: number
  image?: string
}

export default function BookOverview({
  title = 'The Great Gatsby',
  author = 'F. Scott Fitzgerald',
  summary = "This section provides a comprehensive overview of the selected book, including its title, author, publication date, and a brief summary. You can also find information about the book's genre, page count, and any awards it may have received.",
  category = 'Classic Fiction',
  pages = 180,
  image,
}: Book) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row md:gap-12">
        <div className="flex flex-1 flex-col items-start gap-4">
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Featured Book
          </span>

          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="text-base font-medium text-muted-foreground">
              by <span className="text-foreground">{author}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-foreground">4.8</span> / 5
            </span>
            <span>Category: {category}</span>
            <span>{pages} pages</span>
            <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Available (4 copies)
            </span>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {summary}
          </p>

          <Button size="lg" className="mt-2 gap-2 px-5">
            <BookOpen className="size-4" />
            Borrow Request
          </Button>
        </div>

        <div className="relative aspect-[2/3] w-[220px] shrink-0 overflow-hidden rounded-xl border border-border/60 bg-muted shadow-lg">
          <BookCover
            src={image}
            alt={`${title} book cover`}
            sizes="220px"
            priority
          />
        </div>
      </div>
    </section>
  )
}