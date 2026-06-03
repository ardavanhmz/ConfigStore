"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, ArrowLeft } from "lucide-react"
import { CommentCard } from "./comment-card"
import { getRecentComments } from "@/lib/comments"
import type { Comment } from "@/lib/comments"
import Link from "next/link"

interface CommentsSectionProps {
  configId: number
  configName: string
}

export function CommentsSection({ configId, configName }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const recentComments = getRecentComments(configId, 3)
      setComments(recentComments)
      setIsLoading(false)
    }, 500)
  }, [configId])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 space-x-reverse">
            <MessageSquare className="h-5 w-5" />
            <span>نظرات کاربران</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-start space-x-3 space-x-reverse">
                <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2 space-x-reverse">
            <MessageSquare className="h-5 w-5" />
            <span>نظرات کاربران</span>
            <Badge variant="secondary">{comments.length}+</Badge>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {comments.length > 0 ? (
          <>
            <div className="space-y-4">
              {comments.map((comment, index) => (
                <div
                  key={comment.id}
                  className="animate-in fade-in-50 duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CommentCard comment={comment} />
                </div>
              ))}
            </div>

            {/* Make the button more prominent */}
            <div className="pt-6 border-t">
              <Link href={`/comments/${configId}?name=${encodeURIComponent(configName)}`}>
                <Button variant="default" className="w-full" size="lg">
                  <ArrowLeft className="h-4 w-4 ml-2" />
                  مشاهده‌ی همه نظرات
                </Button>
              </Link>
              <p className="text-center text-sm text-muted-foreground mt-2">مشاهده تمام نظرات و ثبت نظر جدید</p>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">هنوز نظری ثبت نشده است</p>
            <Link href={`/comments/${configId}?name=${encodeURIComponent(configName)}`}>
              <Button variant="outline" className="mt-4">
                اولین نظر را بنویسید
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
