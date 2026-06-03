"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { addComment } from "@/lib/comments"
import type { Comment } from "@/lib/comments"

interface CommentFormProps {
  configId: number
  onCommentAdded?: (comment: Comment) => void
}

export function CommentForm({ configId, onCommentAdded }: CommentFormProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    userName: "",
    content: "",
    rating: 0,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleRatingClick = (rating: number) => {
    setFormData((prev) => ({ ...prev, rating }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.userName.trim() || !formData.content.trim() || formData.rating === 0) {
      toast({
        title: "خطا",
        description: "لطفاً تمام فیلدها را تکمیل کنید",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newComment = addComment({
        configId,
        userName: formData.userName.trim(),
        content: formData.content.trim(),
        rating: formData.rating,
      })

      toast({
        title: "نظر شما ثبت شد",
        description: "نظر شما با موفقیت ثبت شد و پس از بررسی نمایش داده خواهد شد",
      })

      // Reset form
      setFormData({
        userName: "",
        content: "",
        rating: 0,
      })

      // Notify parent component
      onCommentAdded?.(newComment)
    } catch (error) {
      toast({
        title: "خطا",
        description: "خطا در ثبت نظر. لطفاً دوباره تلاش کنید",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>نظر خود را بنویسید</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userName">نام شما *</Label>
            <Input
              id="userName"
              placeholder="نام و نام خانوادگی"
              value={formData.userName}
              onChange={(e) => setFormData((prev) => ({ ...prev, userName: e.target.value }))}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label>امتیاز شما *</Label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingClick(star)}
                  className="p-1 hover:scale-110 transition-transform"
                  disabled={isSubmitting}
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= formData.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300 hover:text-yellow-400"
                    }`}
                  />
                </button>
              ))}
              {formData.rating > 0 && (
                <span className="mr-2 text-sm text-muted-foreground">({formData.rating} از 5)</span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">نظر شما *</Label>
            <Textarea
              id="content"
              placeholder="نظر خود را در مورد این کانفیگ بنویسید..."
              rows={4}
              value={formData.content}
              onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
              disabled={isSubmitting}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
                در حال ارسال...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 ml-2" />
                ثبت نظر
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
