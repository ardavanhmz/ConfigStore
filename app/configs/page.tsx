"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { CheckCircle, Search } from "lucide-react"
import Link from "next/link"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default function ConfigsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("popular")
  const [filterBy, setFilterBy] = useState("all")

  const configs = [
    {
      id: 1,
      name: "کانفیگ پریمیم آلمان",
      price: 50000,
      country: "آلمان",
      speed: "100 Mbps",
      users: 1,
      protocol: "VMess",
      popular: true,
      description: "کانفیگ پرسرعت و پایدار برای استفاده روزانه",
    },
    {
      id: 2,
      name: "کانفیگ ویژه هلند",
      price: 75000,
      country: "هلند",
      speed: "200 Mbps",
      users: 2,
      protocol: "VLess",
      popular: true,
      description: "کانفیگ حرفه ای با سرعت بالا برای کاربران پیشرفته",
    },
    {
      id: 3,
      name: "کانفیگ فوق العاده آمریکا",
      price: 100000,
      country: "آمریکا",
      speed: "500 Mbps",
      users: 5,
      protocol: "VMess",
      popular: false,
      description: "کانفیگ پرقدرت برای استفاده سنگین و چندین کاربر",
    },
    {
      id: 4,
      name: "کانفیگ اقتصادی کانادا",
      price: 35000,
      country: "کانادا",
      speed: "50 Mbps",
      users: 1,
      protocol: "VMess",
      popular: false,
      description: "کانفیگ مقرون به صرفه برای استفاده عادی",
    },
    {
      id: 5,
      name: "کانفیگ پیشرفته سنگاپور",
      price: 90000,
      country: "سنگاپور",
      speed: "300 Mbps",
      users: 3,
      protocol: "VLess",
      popular: true,
      description: "کانفیگ با کیفیت بالا و پینگ پایین برای گیمرها",
    },
    {
      id: 6,
      name: "کانفیگ استاندارد انگلیس",
      price: 60000,
      country: "انگلیس",
      speed: "150 Mbps",
      users: 2,
      protocol: "VMess",
      popular: false,
      description: "کانفیگ قابل اعتماد با سرعت مناسب",
    },
  ]

  const filteredConfigs = configs
    .filter((config) => {
      const matchesSearch =
        config.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        config.country.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesFilter =
        filterBy === "all" ||
        (filterBy === "popular" && config.popular) ||
        (filterBy === "vmess" && config.protocol === "VMess") ||
        (filterBy === "vless" && config.protocol === "VLess")
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "speed":
          return Number.parseInt(b.speed) - Number.parseInt(a.speed)
        default:
          return b.popular ? 1 : -1
      }
    })

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">کانفیگ های V2rayNG</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            بهترین کانفیگ های V2rayNG را با کیفیت بالا و قیمت مناسب انتخاب کنید
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-secondary/20 rounded-lg">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="جستجو در کانفیگ ها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="مرتب سازی" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">محبوب ترین</SelectItem>
              <SelectItem value="price-low">قیمت: کم به زیاد</SelectItem>
              <SelectItem value="price-high">قیمت: زیاد به کم</SelectItem>
              <SelectItem value="speed">سرعت</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterBy} onValueChange={setFilterBy}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="فیلتر" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه</SelectItem>
              <SelectItem value="popular">محبوب</SelectItem>
              <SelectItem value="vmess">VMess</SelectItem>
              <SelectItem value="vless">VLess</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Configs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConfigs.map((config) => (
            <Card key={config.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2">{config.name}</CardTitle>
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <Badge variant="outline">{config.country}</Badge>
                      <Badge variant="secondary">{config.protocol}</Badge>
                      {config.popular && <Badge className="bg-orange-500">محبوب</Badge>}
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-primary">{config.price.toLocaleString("fa-IR")}</div>
                    <div className="text-sm text-muted-foreground">تومان</div>
                  </div>
                </div>
                <CardDescription className="text-sm leading-relaxed">{config.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>سرعت: {config.speed}</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{config.users} کاربر</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>پشتیبانی 24/7</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>آپتایم 99.9%</span>
                  </div>
                </div>
                <div className="flex space-x-2 space-x-reverse pt-4">
                  <Link href={`/configs/${config.id}`} className="flex-1">
                    <Button className="w-full">مشاهده جزئیات</Button>
                  </Link>
                  <AddToCartButton
                    config={{
                      id: config.id,
                      name: config.name,
                      price: config.price,
                      country: config.country,
                      protocol: config.protocol,
                      speed: config.speed,
                      users: config.users,
                      description: config.description,
                    }}
                    variant="outline"
                    className="flex-1"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredConfigs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">هیچ کانفیگی یافت نشد</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
