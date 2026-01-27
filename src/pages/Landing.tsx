import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, ShoppingBag, Leaf as LeafIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen" style={{ backgroundColor: '#F9FBF9' }}>
            {/* Navigation Header */}
            <header className="sticky top-0 z-50 border-b" style={{ borderColor: '#E1EBE2', backgroundColor: 'rgba(249, 251, 249, 0.95)' }}>
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <Leaf className="h-8 w-8" style={{ color: '#2D3A27' }} />
                            <span className="text-xl font-bold" style={{ color: '#2D3A27' }}>Urban Jungle</span>
                        </div>

                        {/* Navigation Links */}
                        <nav className="hidden md:flex items-center gap-8">
                            <a href="#services" className="text-sm font-medium transition" style={{ color: '#1E2923' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#8FB89C'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#1E2923'}>
                                Services
                            </a>
                            <a href="#plants" className="text-sm font-medium transition" style={{ color: '#1E2923' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#8FB89C'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#1E2923'}>
                                Plants
                            </a>
                            <a href="#blog" className="text-sm font-medium transition" style={{ color: '#1E2923' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#8FB89C'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#1E2923'}>
                                Blog
                            </a>
                            <a href="#more" className="text-sm font-medium transition" style={{ color: '#1E2923' }} onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#8FB89C'} onMouseLeave={(e) => (e.target as HTMLElement).style.color = '#1E2923'}>
                                More
                            </a>
                        </nav>

                        {/* Auth Button */}
                        <Button
                            onClick={() => {
                                console.log('Login button clicked, navigating to /auth');
                                navigate('/auth');
                            }}
                            className="text-white"
                            style={{ backgroundColor: '#2D3A27' }}
                            onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#1E2923'}
                            onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#2D3A27'}
                        >
                            Login/Sign Up
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-16 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="order-2 md:order-1">
                        <div className="rounded-3xl overflow-hidden h-96 md:h-96 flex items-center justify-center" style={{ backgroundColor: '#E1EBE2' }}>
                            <div className="text-center">
                                <LeafIcon className="h-32 w-32 mx-auto opacity-50" style={{ color: '#8FB89C' }} />
                                <p className="text-gray-500 mt-4">Plant Image Placeholder</p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="order-1 md:order-2">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1E2923' }}>
                            Nurture Your Urban Oasis
                        </h1>
                        <p className="text-lg mb-8" style={{ color: '#2D3A27' }}>
                            Transform your space into a thriving garden with expert guidance and premium quality plants.
                            Every leaf tells a story of care and nature.
                        </p>
                        <div className="flex gap-4">
                            <Button
                                size="lg"
                                className="text-white"
                                style={{ backgroundColor: '#2D3A27' }}
                                onClick={() => navigate('/auth')}
                            >
                                Explore Services
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                style={{ borderColor: '#2D3A27', color: '#2D3A27' }}
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Services Section */}
            <section id="services" className="py-16 md:py-24" style={{ backgroundColor: '#F9FBF9' }}>
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ color: '#1E2923' }}>Featured Services</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Service Card 1 */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition" style={{ backgroundColor: '#F9FBF9' }}>
                            <CardHeader>
                                <div className="h-12 w-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#E1EBE2' }}>
                                    <Leaf className="h-6 w-6" style={{ color: '#2D3A27' }} />
                                </div>
                                <CardTitle className="text-xl" style={{ color: '#1E2923' }}>Home Marvel</CardTitle>
                                <CardDescription style={{ color: '#2D3A27' }}>
                                    Transform any living space into a green sanctuary with our curated plant collections
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button variant="link" className="p-0" style={{ color: '#2D3A27' }}>
                                    View Details →
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Service Card 2 */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition" style={{ backgroundColor: '#F9FBF9' }}>
                            <CardHeader>
                                <div className="h-12 w-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#E1EBE2' }}>
                                    <ShoppingBag className="h-6 w-6" style={{ color: '#2D3A27' }} />
                                </div>
                                <CardTitle className="text-xl" style={{ color: '#1E2923' }}>Lide Vilut</CardTitle>
                                <CardDescription style={{ color: '#2D3A27' }}>
                                    Professional plant care services and maintenance plans designed for urban living
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button variant="link" className="p-0" style={{ color: '#2D3A27' }}>
                                    View Details →
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Service Card 3 - Sale */}
                        <Card className="border-0 shadow-lg hover:shadow-xl transition relative overflow-hidden" style={{ backgroundColor: '#F9FBF9' }}>
                            <div className="absolute top-4 right-4 text-white px-3 py-1 rounded text-sm font-bold rotate-12" style={{ backgroundColor: '#D27D56' }}>
                                SALE!
                            </div>
                            <CardHeader>
                                <div className="h-32 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#E1EBE2' }}>
                                    <LeafIcon className="h-16 w-16" style={{ color: '#D27D56' }} />
                                </div>
                                <CardTitle className="text-xl" style={{ color: '#1E2923' }}>Limited Time Offer</CardTitle>
                                <CardDescription style={{ color: '#2D3A27' }}>
                                    Special discounts on selected premium plants and services
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="w-full text-white" style={{ backgroundColor: '#D27D56' }}>
                                    Shop Now
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="text-white py-16" style={{ backgroundColor: '#2D3A27' }}>
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-5 gap-12 mb-12">
                        {/* About Us */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">About Us</h3>
                            <p style={{ color: '#8FB89C' }}>
                                Urban Jungle is dedicated to bringing nature closer to you with premium quality plants and expert care services for modern living.
                            </p>
                        </div>

                        {/* Quick Links 1 */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Home</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Products</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Services</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">Support</h3>
                            <ul className="space-y-2">
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">About</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Blog</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">FAQ</a></li>
                                <li><a href="#" style={{ color: '#8FB89C' }} className="hover:text-white transition">Support</a></li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">Newsletter</h3>
                            <p style={{ color: '#8FB89C' }} className="mb-4">
                                Subscribe to get tips and updates on your favorite plants.
                            </p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 px-3 py-2 text-gray-900 rounded-l"
                                />
                                <Button className="rounded-r text-white" style={{ backgroundColor: '#D27D56' }}>
                                    Sign Up
                                </Button>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">Social Media</h3>
                            <div className="flex gap-4">
                                <a href="#" className="h-10 w-10 rounded-full flex items-center justify-center transition text-white" style={{ backgroundColor: '#D27D56' }}>
                                    f
                                </a>
                                <a href="#" className="h-10 w-10 rounded-full flex items-center justify-center transition text-white" style={{ backgroundColor: '#D27D56' }}>
                                    in
                                </a>
                                <a href="#" className="h-10 w-10 rounded-full flex items-center justify-center transition text-white" style={{ backgroundColor: '#D27D56' }}>
                                    ▶
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="border-t pt-8 text-center" style={{ borderColor: '#1E2923', color: '#8FB89C' }}>
                        <p>&copy; 2026 Urban Jungle. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
