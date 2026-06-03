"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Edit,
  Save,
  X,
  Shield,
  Bell,
  Eye,
  EyeOff,
  Camera,
  Settings,
  CreditCard,
  Download,
  Star,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ProfilePage() {
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Mock user data
  const [userInfo, setUserInfo] = useState({
    name: "علی احمدی",
    email: "ali.ahmadi@example.com",
    phone: "09123456789",
    bio: "توسعه‌دهنده نرم‌افزار و علاقه‌مند به تکنولوژی",
    location: "تهران، ایران",
    joinDate: "1403/01/15",
    birthDate: "1375/05/12",
    website: "https://ali-ahmadi.dev",
    company: "شرکت فناوری پیشرو",
    position: "توسعه‌دهنده ارشد",
  })

  const [accountSettings, setAccountSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    securityAlerts: true,
    profileVisibility: "private",
    twoFactorAuth: false,
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  // Mock statistics
  const userStats = {
    totalPurchases: 12,
    totalSpent: 850000,
    activeConfigs: 3,
    memberSince: "8 ماه",
    lastLogin: "امروز، 14:30",
    accountStatus: "فعال",
  }

  const handleSaveProfile = () => {
    // Handle profile save
    toast({
      title: "پروفایل به‌روزرسانی شد",
      description: "اطلاعات پروفایل شما با موفقیت ذخیره شد",
    })
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    // Reset form data if needed
  }

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "خطا",
        description: "رمز عبور جدید و تکرار آن یکسان نیستند",
        variant: "destructive",
      })
      return
    }

    // Handle password change
    toast({
      title: "رمز عبور تغییر کرد",
      description: "رمز عبور شما با موفقیت تغییر یافت",
    })

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    })
  }

  const handleSettingChange = (setting: string, value: boolean) => {
    setAccountSettings((prev) => ({
      ...prev,
      [setting]: value,
    }))

    toast({
      title: "تنظیمات به‌روزرسانی شد",
      description: "تغییرات شما ذخیره شد",
    })
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">پروفایل کاربری</h1>
          <p className="text-muted-foreground">مدیریت اطلاعات شخصی و تنظیمات حساب کاربری</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <Avatar className="h-24 w-24 mx-auto">
                      <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                        {userInfo.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="sm"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                      variant="secondary"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">{userInfo.name}</h3>
                    <p className="text-sm text-muted-foreground">{userInfo.email}</p>
                    <Badge variant="secondary" className="mt-2">
                      {userStats.accountStatus}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">{userStats.totalPurchases}</div>
                      <div className="text-xs text-muted-foreground">خرید</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">{userStats.activeConfigs}</div>
                      <div className="text-xs text-muted-foreground">کانفیگ فعال</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">آمار سریع</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">کل خرید</span>
                  <span className="font-medium">{userStats.totalSpent.toLocaleString("fa-IR")} تومان</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">عضویت</span>
                  <span className="font-medium">{userStats.memberSince}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">آخرین ورود</span>
                  <span className="font-medium">{userStats.lastLogin}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">اطلاعات شخصی</TabsTrigger>
                <TabsTrigger value="security">امنیت</TabsTrigger>
                <TabsTrigger value="settings">تنظیمات</TabsTrigger>
                <TabsTrigger value="activity">فعالیت</TabsTrigger>
              </TabsList>

              {/* Profile Information */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>اطلاعات شخصی</CardTitle>
                      <CardDescription>مدیریت اطلاعات پروفایل شما</CardDescription>
                    </div>
                    <div className="flex space-x-2 space-x-reverse">
                      {isEditing ? (
                        <>
                          <Button onClick={handleSaveProfile} size="sm">
                            <Save className="h-4 w-4 ml-2" />
                            ذخیره
                          </Button>
                          <Button onClick={handleCancelEdit} variant="outline" size="sm">
                            <X className="h-4 w-4 ml-2" />
                            لغو
                          </Button>
                        </>
                      ) : (
                        <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                          <Edit className="h-4 w-4 ml-2" />
                          ویرایش
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">نام و نام خانوادگی</Label>
                        {isEditing ? (
                          <Input
                            id="name"
                            value={userInfo.name}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, name: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{userInfo.name}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">ایمیل</Label>
                        {isEditing ? (
                          <Input
                            id="email"
                            type="email"
                            value={userInfo.email}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, email: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{userInfo.email}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">شماره تلفن</Label>
                        {isEditing ? (
                          <Input
                            id="phone"
                            value={userInfo.phone}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, phone: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{userInfo.phone}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="birthDate">تاریخ تولد</Label>
                        {isEditing ? (
                          <Input
                            id="birthDate"
                            value={userInfo.birthDate}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, birthDate: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>{userInfo.birthDate}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">موقعیت</Label>
                        {isEditing ? (
                          <Input
                            id="location"
                            value={userInfo.location}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, location: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{userInfo.location}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="website">وب‌سایت</Label>
                        {isEditing ? (
                          <Input
                            id="website"
                            value={userInfo.website}
                            onChange={(e) => setUserInfo((prev) => ({ ...prev, website: e.target.value }))}
                          />
                        ) : (
                          <div className="flex items-center space-x-2 space-x-reverse p-2 bg-secondary/20 rounded">
                            <span>{userInfo.website}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">درباره من</Label>
                      {isEditing ? (
                        <Textarea
                          id="bio"
                          rows={3}
                          value={userInfo.bio}
                          onChange={(e) => setUserInfo((prev) => ({ ...prev, bio: e.target.value }))}
                        />
                      ) : (
                        <div className="p-3 bg-secondary/20 rounded">
                          <span>{userInfo.bio}</span>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>شرکت</Label>
                        <div className="p-2 bg-secondary/20 rounded">
                          <span>{userInfo.company}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>سمت</Label>
                        <div className="p-2 bg-secondary/20 rounded">
                          <span>{userInfo.position}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Shield className="h-5 w-5" />
                      <span>تغییر رمز عبور</span>
                    </CardTitle>
                    <CardDescription>برای امنیت بیشتر رمز عبور خود را به‌روزرسانی کنید</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">رمز عبور فعلی</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showPassword ? "text" : "password"}
                          value={passwordData.currentPassword}
                          onChange={(e) => setPasswordData((prev) => ({ ...prev, currentPassword: e.target.value }))}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute left-0 top-0 h-full px-3"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">رمز عبور جدید</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData((prev) => ({ ...prev, newPassword: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">تکرار رمز عبور جدید</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                      />
                    </div>

                    <Button onClick={handlePasswordChange} className="w-full">
                      تغییر رمز عبور
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>احراز هویت دو مرحله‌ای</CardTitle>
                    <CardDescription>امنیت اضافی برای حساب کاربری شما</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">فعال‌سازی 2FA</h4>
                        <p className="text-sm text-muted-foreground">استفاده از اپلیکیشن احراز هویت</p>
                      </div>
                      <Switch
                        checked={accountSettings.twoFactorAuth}
                        onCheckedChange={(checked) => handleSettingChange("twoFactorAuth", checked)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings */}
              <TabsContent value="settings" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Bell className="h-5 w-5" />
                      <span>تنظیمات اعلان‌ها</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">اعلان‌های ایمیل</h4>
                        <p className="text-sm text-muted-foreground">دریافت اطلاعیه‌ها از طریق ایمیل</p>
                      </div>
                      <Switch
                        checked={accountSettings.emailNotifications}
                        onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">اعلان‌های پیامکی</h4>
                        <p className="text-sm text-muted-foreground">دریافت اطلاعیه‌ها از طریق SMS</p>
                      </div>
                      <Switch
                        checked={accountSettings.smsNotifications}
                        onCheckedChange={(checked) => handleSettingChange("smsNotifications", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">ایمیل‌های بازاریابی</h4>
                        <p className="text-sm text-muted-foreground">دریافت پیشنهادات و تخفیف‌ها</p>
                      </div>
                      <Switch
                        checked={accountSettings.marketingEmails}
                        onCheckedChange={(checked) => handleSettingChange("marketingEmails", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">هشدارهای امنیتی</h4>
                        <p className="text-sm text-muted-foreground">اطلاع‌رسانی فعالیت‌های مشکوک</p>
                      </div>
                      <Switch
                        checked={accountSettings.securityAlerts}
                        onCheckedChange={(checked) => handleSettingChange("securityAlerts", checked)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>حریم خصوصی</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">نمایش پروفایل</h4>
                      <p className="text-sm text-muted-foreground mb-4">تنظیم نحوه نمایش پروفایل شما</p>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2 space-x-reverse">
                          <input
                            type="radio"
                            name="profileVisibility"
                            value="private"
                            checked={accountSettings.profileVisibility === "private"}
                            onChange={(e) => handleSettingChange("profileVisibility", e.target.value === "private")}
                          />
                          <span className="text-sm">خصوصی</span>
                        </label>
                        <label className="flex items-center space-x-2 space-x-reverse">
                          <input
                            type="radio"
                            name="profileVisibility"
                            value="public"
                            checked={accountSettings.profileVisibility === "public"}
                            onChange={(e) => handleSettingChange("profileVisibility", e.target.value === "public")}
                          />
                          <span className="text-sm">عمومی</span>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity */}
              <TabsContent value="activity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>فعالیت‌های اخیر</CardTitle>
                    <CardDescription>تاریخچه فعالیت‌های حساب کاربری شما</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { action: "ورود به حساب کاربری", time: "امروز، 14:30", icon: <User className="h-4 w-4" /> },
                        {
                          action: "خرید کانفیگ پریمیم آلمان",
                          time: "دی��وز، 10:15",
                          icon: <CreditCard className="h-4 w-4" />,
                        },
                        {
                          action: "دانلود فایل کانفیگ",
                          time: "2 روز پیش، 16:45",
                          icon: <Download className="h-4 w-4" />,
                        },
                        { action: "ثبت نظر برای کانفیگ", time: "3 روز پیش، 12:20", icon: <Star className="h-4 w-4" /> },
                        { action: "تغییر رمز عبور", time: "1 هفته پیش، 09:30", icon: <Settings className="h-4 w-4" /> },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg">
                          <div className="text-primary">{activity.icon}</div>
                          <div className="flex-1">
                            <p className="font-medium">{activity.action}</p>
                            <p className="text-sm text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>دانلود اطلاعات</CardTitle>
                    <CardDescription>دانلود کپی از اطلاعات حساب کاربری شما</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 ml-2" />
                      دانلود اطلاعات حساب
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
