import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import RoleSwitcher from '@/components/RoleSwitcher';
import { LogOut, Settings, Package, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold">Loading your profile...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Urban Jungle</h1>
            <img src="/logo.png" alt="Urban Jungle Logo" className="h-8 w-8" />
            <p className="text-sm text-muted-foreground">Welcome back, {profile.full_name || user?.email}</p>
          </div>

          <div className="flex items-center gap-4">
            <RoleSwitcher />
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.active_role === 'product_provider' ? (
            <>
              {/* Product Provider Dashboard */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    My Products
                  </CardTitle>
                  <CardDescription>
                    Manage your product listings and inventory
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">View Products</Button>
                </CardContent>
              </Card>


              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Orders
                  </CardTitle>
                  <CardDescription>
                    Track and manage customer orders
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">View Orders</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Provider Settings
                  </CardTitle>
                  <CardDescription>
                    Manage your business profile and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">Settings</Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* Product User Dashboard */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Browse Products!!
                  </CardTitle>
                  <CardDescription>
                    Discover amazing products from our providers
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Browse Catalog</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    My Orders
                  </CardTitle>
                  <CardDescription>
                    Track your orders and purchase history
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">View Orders</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Account Settings
                  </CardTitle>
                  <CardDescription>
                    Manage your profile and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">Settings</Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Role-specific content area */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>
                {profile.active_role === 'product_provider' ? 'Provider Dashboard' : 'User Dashboard'}
              </CardTitle>
              <CardDescription>
                {profile.active_role === 'product_provider'
                  ? 'Complete separate functionality for managing your business'
                  : 'Complete separate functionality for shopping and managing orders'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                This is where role-specific functionality would be implemented.
                Each role has completely separate features and interfaces.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;
