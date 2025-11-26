import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { BlogPostContent } from "@/components/blog-post-content"
import { blogPosts, getBlogBySlug } from "@/lib/blog"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = getBlogBySlug(slug)

  if (!post) {
    return { title: "Article Not Found" }
  }

  return {
    title: `${post.title} | ESKAJEBE Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <BlogPostContent post={post} />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
