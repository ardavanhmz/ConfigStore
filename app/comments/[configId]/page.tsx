"use client"

import { useState, useEffect } from "react"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MessageSquare, Filter, SortDesc } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CommentCard } from "@/components/comments/comment-card"
import { CommentForm } from "@/components/comments/comment-form"
import { getCommentsByConfigId } from "@/lib/comments"
import type { Comment } from "@/lib/comments"

export default function CommentsPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const configId = Number(params.configId)
  const configName = searchParams.get("name") || "کانفیگ"

  const [comments, setComments] = useState<Comment[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalComments, setTotalComments] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [sortBy, setSortBy] = useState("newest")
  const [filterBy, setFilterBy] = useState("all")
  const [highlightedCommentId, setHighlightedCommentId] = useState<string | null>(null)

  const loadComments = async (page = 1) => {
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const result = getCommentsByConfigId(configId, page, 10)

      if (page === 1) {
        setComments(result.comments)
      } else {
        setComments((prev) => [...prev, ...result.comments])
      }

      setTotalPages(result.totalPages)
      setTotalComments(result.totalComments)
      setCurrentPage(page)
      setIsLoading(false)
    }, 500)
  }

  useEffect(() => {
    loadComments(1)
  }, [configId, sortBy, filterBy])

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      loadComments(currentPage + 1)
    }
  }

  const handleCommentAdded = (newComment: Comment) => {
    setComments((prev) => [newComment, ...prev])
    setTotalComments((prev) => prev + 1)
    setHighlightedCommentId(newComment.id)

    // Remove highlight after 3 seconds
    setTimeout(() => {
      setHighlightedCommentId(null)
    }, 3000)
  }

  const handleBackToConfig = () => {
    router.push(`/configs/${configId}`)
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="outline" onClick={handleBackToConfig} className="mb-4">
            <ArrowRight className="h-4 w-4 ml-2" />
            بازگشت به کانفیگ
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">نظرات کاربران</h1>
              <p className="text-muted-foreground">{configName}</p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {totalComments} نظر
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Comments List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <SortDesc className="h-4 w-4 text-muted-foreground" />
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">جدیدترین</SelectItem>
                        <SelectItem value="oldest">قدیمی‌ترین</SelectItem>
                        <SelectItem value="highest">بالاترین امتیاز</SelectItem>
                        <SelectItem value="lowest">پایین‌ترین امتیاز</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <Select value={filterBy} onValueChange={setFilterBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">همه نظرات</SelectItem>
                        <SelectItem value="verified">تایید شده</SelectItem>
                        <SelectItem value="5star">5 ستاره</SelectItem>
                        <SelectItem value="4star">4 ستاره</SelectItem>
                        <SelectItem value="3star">3 ستاره و پایین‌تر</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments */}
            <div className="space-y-4">
              {isLoading && comments.length === 0 ? (
                // Loading skeleton
                [...Array(5)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-full"></div>
                          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : comments.length > 0 ? (
                comments.map((comment, index) => (
                  <div
                    key={comment.id}
                    className="animate-in fade-in-50 duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CommentCard comment={comment} isHighlighted={comment.id === highlightedCommentId} />
                  </div>
                ))
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">هنوز نظری ثبت نشده</h3>
                    <p className="text-muted-foreground">اولین نفری باشید که نظر می‌دهد</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Load More */}
            {currentPage < totalPages && (
              <div className="text-center">
                <Button
                  onClick={handleLoadMore}
                  variant="outline"
                  size="lg"
                  disabled={isLoading}
                  className="min-w-[200px]"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current ml-2"></div>
                      در حال بارگذاری...
                    </>
                  ) : (
                    `نمایش نظرات بیشتر (${totalComments - comments.length} باقی مانده)`
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Comment Form Sidebar */}
          <div className="space-y-6">
            <CommentForm configId={configId} onCommentAdded={handleCommentAdded} />

            {/* Stats Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">آمار نظرات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>کل نظرات</span>
                  <Badge variant="secondary">{totalComments}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>تایید شده</span>
                  <Badge variant="secondary">{comments.filter((c) => c.isVerified).length}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>میانگین امتیاز</span>
                  <Badge variant="secondary">
                    {comments.length > 0
                      ? (comments.reduce((sum, c) => sum + c.rating, 0) / comments.length).toFixed(1)
                      : "0"}{" "}
                    ⭐
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Back to Config */}
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/20">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold mb-2">بازگشت به صفحه کانفیگ</h3>
                <p className="text-sm text-muted-foreground mb-4">برای مشاهده جزئیات کامل و خرید کانفیگ</p>
                <Button onClick={handleBackToConfig} className="w-full">
                  <ArrowRight className="h-4 w-4 ml-2" />
                  بازگشت به {configName}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
