"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, CreditCard, Award, MapPin, Bell, LogOut, Edit, Save, X, User, Home, Users } from "lucide-react"
import { useRouter } from "next/navigation"

interface StudentProfile {
  name: string
  belt: string
  beltColor: string
  nextBelt: string
  progress: number
  joinDate: string
  avatar: string
}

interface UpcomingClass {
  id: string
  name: string
  instructor: string
  time: string
  date: string
  location: string
}

interface Payment {
  id: string
  amount: number
  dueDate: string
  status: "paid" | "pending" | "overdue"
  description: string
}

const mockProfile: StudentProfile = {
  name: "Alex Johnson",
  belt: "Blue Belt",
  beltColor: "bg-blue-500",
  nextBelt: "Purple Belt",
  progress: 65,
  joinDate: "January 2023",
  avatar: "/placeholder.svg?height=80&width=80",
}

const mockClasses: UpcomingClass[] = [
  {
    id: "1",
    name: "Advanced Karate",
    instructor: "Sensei Martinez",
    time: "6:00 PM",
    date: "Today",
    location: "Main Dojo",
  },
  {
    id: "2",
    name: "Sparring Practice",
    instructor: "Sensei Chen",
    time: "7:30 PM",
    date: "Tomorrow",
    location: "Training Room B",
  },
]

const mockPayments: Payment[] = [
  {
    id: "1",
    amount: 120,
    dueDate: "Dec 15, 2024",
    status: "pending",
    description: "Monthly Tuition",
  },
  {
    id: "2",
    amount: 45,
    dueDate: "Nov 15, 2024",
    status: "paid",
    description: "Equipment Fee",
  },
]

export default function DashboardPage() {
  const [profile, setProfile] = useState<StudentProfile>(mockProfile)
  const [classes, setClasses] = useState<UpcomingClass[]>(mockClasses)
  const [payments, setPayments] = useState<Payment[]>(mockPayments)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [editedProfile, setEditedProfile] = useState<StudentProfile>(mockProfile)
  const [activeTab, setActiveTab] = useState<"overview" | "profile" | "belt" | "schedule" | "payments">("overview")
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("selectedOrganization")
    router.push("/")
  }

  const handleEditProfile = () => {
    setEditedProfile(profile)
    setIsEditingProfile(true)
  }

  const handleSaveProfile = () => {
    setProfile(editedProfile)
    setIsEditingProfile(false)
  }

  const handleCancelEdit = () => {
    setEditedProfile(profile)
    setIsEditingProfile(false)
  }

  const getPaymentStatusColor = (status: Payment["status"]) => {
    switch (status) {
      case "paid":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "overdue":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                      {profile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    {isEditingProfile ? (
                      <div className="space-y-2">
                        <div>
                          <Label htmlFor="name" className="text-sm">
                            Name
                          </Label>
                          <Input
                            id="name"
                            value={editedProfile.name}
                            onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <CardTitle className="text-xl">{profile.name}</CardTitle>
                        <CardDescription>Member since {profile.joinDate}</CardDescription>
                      </>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`w-4 h-4 rounded-full ${profile.beltColor}`} />
                      <span className="font-medium">{profile.belt}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {isEditingProfile ? (
                    <>
                      <Button size="sm" onClick={handleSaveProfile}>
                        <Save className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" onClick={handleEditProfile}>
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm text-muted-foreground mt-1">alex.johnson@email.com</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Phone</Label>
                  <p className="text-sm text-muted-foreground mt-1">+1 (555) 123-4567</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Emergency Contact</Label>
                  <p className="text-sm text-muted-foreground mt-1">Sarah Johnson - +1 (555) 987-6543</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case "belt":
        return (
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Belt Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full ${profile.beltColor}`} />
                      <div>
                        <div className="font-medium">Current: {profile.belt}</div>
                        <div className="text-sm text-muted-foreground">Achieved in January 2024</div>
                      </div>
                    </div>
                    <Badge variant="secondary">Current</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500" />
                      <div>
                        <div className="font-medium">Next: {profile.nextBelt}</div>
                        <div className="text-sm text-muted-foreground">Estimated: March 2025</div>
                      </div>
                    </div>
                    <Badge variant="outline">{profile.progress}% Complete</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Requirements for {profile.nextBelt}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Attend 20 classes</span>
                    <Badge variant="secondary">15/20</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Master 5 new techniques</span>
                    <Badge variant="secondary">3/5</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pass sparring assessment</span>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "schedule":
        return (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                School Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {classes.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium text-foreground">{classItem.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {classItem.instructor} • {classItem.date} at {classItem.time}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{classItem.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant="outline">{classItem.date}</Badge>
                      <Button size="sm" variant="secondary">
                        Join
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )

      case "payments":
        return (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payments History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium text-foreground">{payment.description}</h4>
                      <p className="text-sm text-muted-foreground">Due: {payment.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-foreground">${payment.amount}</div>
                      <Badge
                        variant="outline"
                        className={`${getPaymentStatusColor(payment.status)} text-white border-transparent`}
                      >
                        {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button className="w-full mt-4 bg-transparent" variant="outline">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Make Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      default: // overview
        return (
          <div className="space-y-6">
            {/* Hero Profile Card */}
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background backdrop-blur-sm shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-16 translate-x-16" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full translate-y-12 -translate-x-12" />
              
              <CardContent className="relative p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="relative flex-shrink-0">
                    <Avatar className="w-14 h-14 sm:w-16 sm:h-16 border-4 border-white/20 shadow-lg">
                      <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg sm:text-xl font-bold">
                        {profile.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg sm:text-2xl font-bold text-foreground mb-1 leading-tight">Welcome back, {profile.name.split(' ')[0]}! 👋</h2>
                    <div className="flex items-center gap-2 sm:gap-3 mb-3 flex-wrap">
                      <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${profile.beltColor} shadow-sm`} />
                      <span className="text-base sm:text-lg font-semibold text-foreground">{profile.belt}</span>
                      <Badge variant="secondary" className="text-xs hidden sm:inline-flex">
                        Member since {profile.joinDate}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm font-medium text-muted-foreground">Progress to {profile.nextBelt}</span>
                        <span className="text-xs sm:text-sm font-bold text-primary">{profile.progress}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={profile.progress} className="h-2 sm:h-3 bg-white/20" />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50 rounded-full opacity-30" />
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="bg-white/10 hover:bg-white/20 text-foreground border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-105 text-xs sm:text-sm px-2 sm:px-3" 
                    onClick={() => setActiveTab("profile")}
                  >
                    <span className="hidden sm:inline">View Profile</span>
                    <User className="w-4 h-4 sm:hidden" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Stats Grid - Mobile Optimized */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <Card
                className="group relative overflow-hidden border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 hover:from-blue-500/20 hover:to-blue-600/10 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-xl"
                onClick={() => setActiveTab("schedule")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-3 sm:p-5 text-center space-y-2 sm:space-y-3">
                  <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-blue-600 transition-colors">2</div>
                    <div className="text-xs font-medium text-muted-foreground">Classes This Week</div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="group relative overflow-hidden border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 hover:from-green-500/20 hover:to-green-600/10 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-xl"
                onClick={() => setActiveTab("belt")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-3 sm:p-5 text-center space-y-2 sm:space-y-3">
                  <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-green-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-green-600 transition-colors">{profile.progress}%</div>
                    <div className="text-xs font-medium text-muted-foreground">Belt Progress</div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="group relative overflow-hidden border-0 bg-gradient-to-br from-purple-500/10 to-purple-600/5 hover:from-purple-500/20 hover:to-purple-600/10 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-xl"
                onClick={() => setActiveTab("payments")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-3 sm:p-5 text-center space-y-2 sm:space-y-3">
                  <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-purple-600 transition-colors">$120</div>
                    <div className="text-xs font-medium text-muted-foreground">Payment Due</div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="group relative overflow-hidden border-0 bg-gradient-to-br from-orange-500/10 to-orange-600/5 hover:from-orange-500/20 hover:to-orange-600/10 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-xl"
                onClick={() => setActiveTab("belt")}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-3 sm:p-5 text-center space-y-2 sm:space-y-3">
                  <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-orange-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-orange-600 transition-colors">15/20</div>
                    <div className="text-xs font-medium text-muted-foreground">Classes Attended</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Next Class Card */}
            <Card className="group relative overflow-hidden border-0 bg-gradient-to-r from-accent/10 via-background to-primary/10 hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    Next Class
                  </CardTitle>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-700 border-green-500/30">
                    Today
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="relative space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <h4 className="text-lg font-semibold text-foreground">{classes[0]?.name}</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-2 flex-wrap">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{classes[0]?.location} • {classes[0]?.date} at {classes[0]?.time}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      with {classes[0]?.instructor}
                    </p>
                  </div>
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 sm:px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  >
                    Join Class
                  </Button>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-2 border-t border-border/50">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>12 students enrolled</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>Blue Belt Level</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  const getBeltTheme = (beltColor: string) => {
    const beltThemes = {
      'bg-white': 'from-gray-50/30 via-gray-100/20 to-background',
      'bg-yellow-500': 'from-yellow-50/30 via-yellow-100/20 to-background',
      'bg-orange-500': 'from-orange-50/30 via-orange-100/20 to-background',
      'bg-green-500': 'from-green-50/30 via-green-100/20 to-background',
      'bg-blue-500': 'from-blue-50/30 via-blue-100/20 to-background',
      'bg-purple-500': 'from-purple-50/30 via-purple-100/20 to-background',
      'bg-red-500': 'from-red-50/30 via-red-100/20 to-background',
      'bg-black': 'from-slate-100/30 via-slate-200/20 to-background',
    }
    return beltThemes[beltColor] || 'from-background via-muted/30 to-background'
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBeltTheme(profile.beltColor)} pb-20 relative overflow-hidden`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-32 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-40 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
      </div>
      {/* Enhanced Header */}
      <header className="relative bg-card/80 backdrop-blur-xl border-b border-border/30 sticky top-0 z-20 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  {activeTab === "overview" && <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />}
                  {activeTab === "profile" && <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />}
                  {activeTab === "belt" && <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />}
                  {activeTab === "schedule" && <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />}
                  {activeTab === "payments" && <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />}
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-foreground truncate">
                  {activeTab === "overview"
                    ? "Dashboard"
                    : activeTab === "profile"
                      ? "Profile"
                      : activeTab === "belt"
                        ? "Belt Progress"
                        : activeTab === "schedule"
                          ? "Schedule"
                          : "Payments"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <div className="relative">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative hover:bg-primary/10 transition-all duration-300 hover:scale-105 w-9 h-9 sm:w-10 sm:h-10"
                >
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full border border-background flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </div>
                </Button>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleLogout}
                className="hover:bg-red-500/10 hover:text-red-600 transition-all duration-300 hover:scale-105 w-9 h-9 sm:w-10 sm:h-10"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10">{renderTabContent()}</div>

      {/* Enhanced Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border/30 z-20 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="relative flex items-center justify-around py-3 px-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
              activeTab === "overview" 
                ? "text-primary bg-primary/20 shadow-lg scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30 hover:scale-105"
            }`}
          >
            <Home className={`w-5 h-5 transition-transform duration-300 ${activeTab === "overview" ? "scale-110" : ""}`} />
            <span className="text-xs font-medium">Overview</span>
            {activeTab === "overview" && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab("profile")}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
              activeTab === "profile" 
                ? "text-primary bg-primary/20 shadow-lg scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30 hover:scale-105"
            }`}
          >
            <User className={`w-5 h-5 transition-transform duration-300 ${activeTab === "profile" ? "scale-110" : ""}`} />
            <span className="text-xs font-medium">Profile</span>
            {activeTab === "profile" && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab("belt")}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
              activeTab === "belt" 
                ? "text-primary bg-primary/20 shadow-lg scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30 hover:scale-105"
            }`}
          >
            <Award className={`w-5 h-5 transition-transform duration-300 ${activeTab === "belt" ? "scale-110" : ""}`} />
            <span className="text-xs font-medium">Belt</span>
            {activeTab === "belt" && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab("schedule")}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
              activeTab === "schedule" 
                ? "text-primary bg-primary/20 shadow-lg scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30 hover:scale-105"
            }`}
          >
            <Calendar className={`w-5 h-5 transition-transform duration-300 ${activeTab === "schedule" ? "scale-110" : ""}`} />
            <span className="text-xs font-medium">Schedule</span>
            {activeTab === "schedule" && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab("payments")}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
              activeTab === "payments" 
                ? "text-primary bg-primary/20 shadow-lg scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30 hover:scale-105"
            }`}
          >
            <CreditCard className={`w-5 h-5 transition-transform duration-300 ${activeTab === "payments" ? "scale-110" : ""}`} />
            <span className="text-xs font-medium">Payments</span>
            {activeTab === "payments" && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
        </div>
      </nav>
    </div>
  )
}
