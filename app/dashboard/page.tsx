"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Download, QrCode, Copy, User, Eye, EyeOff } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function DashboardPage() {
  const { toast } = useToast()
  const [showConfig, setShowConfig] = useState<{ [key: number]: boolean }>({})

  // Mock user data
  const user = {
    name: "علی احمدی",
    email: "ali@example.com",
    phone: "09123456789",
    joinDate: "1403/01/15",
  }

  // Mock purchased configs
  const purchasedConfigs = [
    {
      id: 1,
      name: "کانفیگ پریمیم آلمان",
      country: "آلمان",
      protocol: "VMess",
      purchaseDate: "1403/02/10",
      expiryDate: "1403/03/10",
      status: "فعال",
      price: 50000,
      config: {
        address: "de1.example.com",
        port: "443",
        userId: "12345678-1234-1234-1234-123456789abc",
        alterId: "0",
        security: "TLS",
        network: "ws",
        path: "/v2ray",
        host: "de1.example.com",
      },
    },
    {
      id: 2,
      name: "کانفیگ ویژه هلند",
      country: "هلند",
      protocol: "VLess",
      purchaseDate: "1403/01/25",
      expiryDate: "1403/02/25",
      status: "منقضی شده",
      price: 75000,
      config: {
        address: "nl1.example.com",
        port: "443",
        userId: "87654321-4321-4321-4321-cba987654321",
        alterId: "0",
        security: "TLS",
        network: "ws",
        path: "/v2ray",
        host: "nl1.example.com",
      },
    },
  ]

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "کپی شد",
      description: `${label} در کلیپ بورد کپی شد`,
    })
  }

  const toggleConfigVisibility = (configId: number) => {
    setShowConfig((prev) => ({
      ...prev,
      [configId]: !prev[configId],
    }))
  }

  const downloadConfig = (config: any) => {
    const configJson = {
      v: "2",
      ps: config.name,
      add: config.config.address,
      port: config.config.port,
      id: config.config.userId,
      aid: config.config.alterId,
      net: config.config.network,
      type: "none",
      host: config.config.host,
      path: config.config.path,
      tls: config.config.security === "TLS" ? "tls" : "",
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(configJson, null, 2))
    const downloadAnchorNode = document.createElement("a")
    downloadAnchorNode.setAttribute("href", dataStr)
    downloadAnchorNode.setAttribute("download", `${config.name}.json`)
    document.body.appendChild(downloadAnchorNode)
    downloadAnchorNode.click()
    downloadAnchorNode.remove()
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">پنل کاربری</h1>
          <p className="text-muted-foreground">مدیریت کانفیگ ها و تنظیمات حساب کاربری</p>
        </div>

        <Tabs defaultValue="configs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="configs">کانفیگ های من</TabsTrigger>
            <TabsTrigger value="orders">سفارشات</TabsTrigger>
            <TabsTrigger value="profile">پروفایل</TabsTrigger>
            <TabsTrigger value="settings">تنظیمات</TabsTrigger>
          </TabsList>

          <TabsContent value="configs" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">کل کانفیگ ها</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{purchasedConfigs.length}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">کانفیگ های فعال</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {purchasedConfigs.filter((c) => c.status === "فعال").length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">کانفیگ های منقضی</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    {purchasedConfigs.filter((c) => c.status === "منقضی شده").length}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              {purchasedConfigs.map((config) => (
                <Card key={config.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{config.name}</CardTitle>
                        <div className="flex items-center space-x-2 space-x-reverse mt-2">
                          <Badge variant="outline">{config.country}</Badge>
                          <Badge variant="secondary">{config.protocol}</Badge>
                          <Badge variant={config.status === "فعال" ? "default" : "destructive"}>{config.status}</Badge>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">تاریخ انقضا</p>
                        <p className="font-medium">{config.expiryDate}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">تاریخ خرید</p>
                        <p className="font-medium">{config.purchaseDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">قیمت</p>
                        <p className="font-medium">{config.price.toLocaleString("fa-IR")} تومان</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">وضعیت</p>
                        <p className="font-medium">{config.status}</p>
                      </div>
                    </div>

                    {config.status === "فعال" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">جزئیات کانفیگ</h4>
                          <Button variant="outline" size="sm" onClick={() => toggleConfigVisibility(config.id)}>
                            {showConfig[config.id] ? (
                              <>
                                <EyeOff className="h-4 w-4 ml-2" />
                                مخفی کردن
                              </>
                            ) : (
                              <>
                                <Eye className="h-4 w-4 ml-2" />
                                نمایش
                              </>
                            )}
                          </Button>
                        </div>

                        {showConfig[config.id] && (
                          <div className="space-y-3 p-4 bg-secondary/20 rounded-lg">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-sm font-medium">آدرس سرور</label>
                                <div className="flex items-center space-x-2 space-x-reverse">
                                  <code className="flex-1 p-2 bg-background rounded text-sm">
                                    {config.config.address}
                                  </code>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => copyToClipboard(config.config.address, "آدرس سرور")}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium">پورت</label>
                                <div className="flex items-center space-x-2 space-x-reverse">
                                  <code className="flex-1 p-2 bg-background rounded text-sm">{config.config.port}</code>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => copyToClipboard(config.config.port, "پورت")}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium">User ID</label>
                                <div className="flex items-center space-x-2 space-x-reverse">
                                  <code className="flex-1 p-2 bg-background rounded text-sm">
                                    {config.config.userId}
                                  </code>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => copyToClipboard(config.config.userId, "User ID")}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium">مسیر</label>
                                <div className="flex items-center space-x-2 space-x-reverse">
                                  <code className="flex-1 p-2 bg-background rounded text-sm">{config.config.path}</code>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => copyToClipboard(config.config.path, "مسیر")}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="flex space-x-2 space-x-reverse">
                          <Button onClick={() => downloadConfig(config)}>
                            <Download className="h-4 w-4 ml-2" />
                            دانلود JSON
                          </Button>
                          <Button variant="outline">
                            <QrCode className="h-4 w-4 ml-2" />
                            QR Code
                          </Button>
                        </div>
                      </div>
                    )}

                    {config.status === "منقضی شده" && (
                      <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                        <p className="text-sm text-red-600 dark:text-red-400 mb-2">این کانفیگ منقضی شده است</p>
                        <Button size="sm">تمدید کانفیگ</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>تاریخچه سفارشات</CardTitle>
                <CardDescription>لیست تمام سفارشات شما</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>شماره سفارش</TableHead>
                      <TableHead>محصول</TableHead>
                      <TableHead>تاریخ</TableHead>
                      <TableHead>مبلغ</TableHead>
                      <TableHead>وضعیت</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">#1001</TableCell>
                      <TableCell>کانفیگ پریمیم آلمان</TableCell>
                      <TableCell>1403/02/10</TableCell>
                      <TableCell>50,000 تومان</TableCell>
                      <TableCell>
                        <Badge variant="default">تکمیل شده</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">#1002</TableCell>
                      <TableCell>کانفیگ ویژه هلند</TableCell>
                      <TableCell>1403/01/25</TableCell>
                      <TableCell>75,000 تومان</TableCell>
                      <TableCell>
                        <Badge variant="default">تکمیل شده</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>اطلاعات حساب کاربری</CardTitle>
                <CardDescription>مشاهده و ویرایش اطلاعات شخصی</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className="text-lg">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">{user.name}</h3>
                    <p className="text-muted-foreground">{user.email}</p>
                    <p className="text-sm text-muted-foreground">عضو از {user.joinDate}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">نام و نام خانوادگی</label>
                    <p className="p-2 bg-secondary rounded">{user.name}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ایمیل</label>
                    <p className="p-2 bg-secondary rounded">{user.email}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">شماره تلفن</label>
                    <p className="p-2 bg-secondary rounded">{user.phone}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">تاریخ عضویت</label>
                    <p className="p-2 bg-secondary rounded">{user.joinDate}</p>
                  </div>
                </div>

                <Button>
                  <User className="h-4 w-4 ml-2" />
                  ویرایش اطلاعات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>تنظیمات حساب</CardTitle>
                <CardDescription>مدیریت تنظیمات امنیتی و ترجیحات</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">تغییر رمز عبور</h4>
                      <p className="text-sm text-muted-foreground">برای امنیت بیشتر رمز عبور خود را تغییر دهید</p>
                    </div>
                    <Button variant="outline">تغییر رمز</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">احراز هویت دو مرحله ای</h4>
                      <p className="text-sm text-muted-foreground">امنیت اضافی برای حساب کاربری شما</p>
                    </div>
                    <Button variant="outline">فعال سازی</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">اعلان های ایمیل</h4>
                      <p className="text-sm text-muted-foreground">دریافت اطلاعیه ها از طریق ایمیل</p>
                    </div>
                    <Button variant="outline">تنظیمات</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">حذف حساب کاربری</h4>
                      <p className="text-sm text-muted-foreground">حذف دائمی حساب کاربری و تمام اطلاعات</p>
                    </div>
                    <Button variant="destructive">حذف حساب</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  )
}
