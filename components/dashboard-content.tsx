"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Package, Heart, MapPin, Settings, LogOut, ChevronRight, Edit2, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useWishlist } from "@/lib/wishlist-context"
import { formatPrice } from "@/lib/products"
import { cn } from "@/lib/utils"

const sampleOrders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "Delivered",
    total: 378000,
    items: [{ name: "Essential Oversized Tee", size: "L", qty: 2, image: "/placeholder.svg?height=80&width=80" }],
  },
  {
    id: "ORD-002",
    date: "2024-01-10",
    status: "Processing",
    total: 349000,
    items: [{ name: "Retro Wave Hoodie", size: "XL", qty: 1, image: "/placeholder.svg?height=80&width=80" }],
  },
  {
    id: "ORD-003",
    date: "2024-01-05",
    status: "Shipped",
    total: 259000,
    items: [
      { name: "Street Cap Classic", size: "One Size", qty: 1, image: "/placeholder.svg?height=80&width=80" },
      { name: "Chain Necklace Set", size: "One Size", qty: 1, image: "/placeholder.svg?height=80&width=80" },
    ],
  },
]

export function DashboardContent() {
  const { user, logout, updateProfile } = useAuth()
  const { items: wishlistItems, removeItem } = useWishlist()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: user?.city || "",
    province: user?.province || "",
    postalCode: user?.postalCode || "",
  })

  const handleSaveProfile = () => {
    updateProfile(profileData)
    setIsEditing(false)
  }

  const statusColors: Record<string, string> = {
    Delivered: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    Processing: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
    Shipped: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-muted overflow-hidden">
              <Image
                src={user?.avatar || "/placeholder.svg?height=80&width=80"}
                alt={user?.name || "User"}
                width={80}
                height={80}
                className="object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-foreground text-background hover:bg-foreground/90">
              <Camera className="h-3 w-3" />
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-muted-foreground">{user?.email}</p>
            <p className="text-sm text-muted-foreground">Member since {user?.joinedAt}</p>
          </div>
        </div>
        <Button variant="outline" onClick={logout} className="gap-2 bg-transparent">
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="orders" className="space-y-8">
        <TabsList className="grid w-full max-w-lg grid-cols-4">
          <TabsTrigger value="orders" className="gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Orders</span>
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="gap-2">
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Wishlist</span>
          </TabsTrigger>
          <TabsTrigger value="address" className="gap-2">
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Address</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <h2 className="text-xl font-bold">Order History</h2>
          {sampleOrders.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-2xl">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No orders yet</p>
              <Button className="mt-4" asChild>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {sampleOrders.map((order) => (
                <div key={order.id} className="border border-border rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="font-semibold">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn("px-3 py-1 rounded-full text-xs font-medium", statusColors[order.status])}>
                        {order.status}
                      </span>
                      <p className="font-bold">{formatPrice(order.total)}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-lg bg-muted overflow-hidden shrink-0">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            width={64}
                            height={64}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Size: {item.size} • Qty: {item.qty}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end mt-4 pt-4 border-t border-border">
                    <Button variant="outline" size="sm">
                      View Details
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Wishlist Tab */}
        <TabsContent value="wishlist" className="space-y-6">
          <h2 className="text-xl font-bold">My Wishlist</h2>
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-2xl">
              <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Your wishlist is empty</p>
              <Button className="mt-4" asChild>
                <Link href="/shop">Explore Products</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="group">
                  <Link href={`/shop/${item.id}`}>
                    <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-muted mb-3">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          removeItem(item.id)
                        }}
                        className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
                      >
                        <Heart className="h-4 w-4 fill-current text-red-500" />
                      </button>
                    </div>
                    <h3 className="font-medium text-sm truncate">{item.name}</h3>
                    <p className="font-bold text-sm">{formatPrice(item.price)}</p>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Address Tab */}
        <TabsContent value="address" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Shipping Address</h2>
            <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
              <Edit2 className="h-4 w-4 mr-2" />
              {isEditing ? "Cancel" : "Edit"}
            </Button>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input
                    value={profileData.address}
                    onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Province</Label>
                    <Input
                      value={profileData.province}
                      onChange={(e) => setProfileData({ ...profileData, province: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Postal Code</Label>
                    <Input
                      value={profileData.postalCode}
                      onChange={(e) => setProfileData({ ...profileData, postalCode: e.target.value })}
                    />
                  </div>
                </div>
                <Button onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-muted-foreground">{user?.phone || "No phone number"}</p>
                <p className="text-muted-foreground">
                  {user?.address || "No address"}
                  {user?.address && ","}
                  <br />
                  {user?.city}
                  {user?.city && ","} {user?.province} {user?.postalCode}
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <h2 className="text-xl font-bold">Account Settings</h2>

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Email Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Updates</p>
                    <p className="text-sm text-muted-foreground">Receive updates about your orders</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enabled
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Promotional Emails</p>
                    <p className="text-sm text-muted-foreground">Get notified about sales and new products</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enabled
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Security</h3>
              <div className="space-y-4">
                <Button variant="outline">Change Password</Button>
              </div>
            </div>

            <div className="bg-card border border-destructive/50 rounded-2xl p-6">
              <h3 className="font-semibold text-destructive mb-4">Danger Zone</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button variant="destructive">Delete Account</Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
