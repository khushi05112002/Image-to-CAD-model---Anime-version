'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Upload, Sparkles, Cpu, Download, ArrowRight, Users, Target, Clock } from 'lucide-react'
import ImageUpload from '@/components/ImageUpload'
import Link from 'next/link'

export default function Home() {
  const [showUpload, setShowUpload] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8">
              <img
                src="/logo.png"
                alt="Chibi-Chitra Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Chibi-Chitra
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-purple-600 transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-purple-600 transition-colors">
              How It Works
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-purple-600 transition-colors">
              About
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors">
              Dashboard
            </Link>
          </nav>
          <Button 
            onClick={() => setShowUpload(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-purple-600 border-purple-200">
            🎨 AI-Powered CAD Generation
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Transform Your Photos into Anime 3D Models
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Experience the innovative fusion of AI and additive manufacturing. 
            Convert your photos into unique anime-styled 3D CAD models ready for 3D printing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => setShowUpload(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-3"
            >
              <Upload className="w-5 h-5 mr-2" />
              Upload Your Photo
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Powerful Features</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cutting-edge technology combined with user-friendly interface for seamless 3D model creation
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-purple-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>AI-Powered Generation</CardTitle>
              <CardDescription>
                Advanced AI algorithms blend your facial features with anime character styles
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-pink-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-pink-600" />
              </div>
              <CardTitle>3D CAD Modeling</CardTitle>
              <CardDescription>
                High-quality 3D model generation optimized for additive manufacturing
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-purple-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>Ready for 3D Printing</CardTitle>
              <CardDescription>
                Export models in STL/OBJ formats compatible with most 3D printers
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How It Works</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple 4-step process to create your anime 3D model
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold mb-2">Upload Photo</h4>
              <p className="text-gray-600 text-sm">Upload your photo in any standard format</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold mb-2">AI Processing</h4>
              <p className="text-gray-600 text-sm">AI creates anime hybrid character</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold mb-2">3D Generation</h4>
              <p className="text-gray-600 text-sm">Convert to 3D CAD model</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold mb-2">Download</h4>
              <p className="text-gray-600 text-sm">Get your 3D printable model</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">About Chibi-Chitra</h3>
            <p className="text-gray-600">
              Team Project by Divyanshu Dev Awasthi & Khushi
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Team Based</CardTitle>
                <CardDescription>
                  Developed by dedicated team members with expertise in AI and CAD
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Target className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Research Driven</CardTitle>
                <CardDescription>
                  Based on comprehensive literature review and cutting-edge research
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <CardTitle className="text-lg">12 Week Development</CardTitle>
                <CardDescription>
                  Iterative prototyping and testing for optimal results
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-100">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Project Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Literature Review</h4>
                    <p className="text-sm text-gray-600">Analysis of 4+ research papers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">AI Hybrid Generation</h4>
                    <p className="text-sm text-gray-600">Combine human and anime features</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">3D CAD Conversion</h4>
                    <p className="text-sm text-gray-600">Transform images to 3D models</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Manufacturing Ready</h4>
                    <p className="text-sm text-gray-600">Optimized for 3D printing</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Create Your Anime 3D Model?
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Join the innovative fusion of AI and additive manufacturing. 
            Start creating your unique anime-styled 3D models today.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => setShowUpload(true)}
            className="text-lg px-8 py-3"
          >
            <Upload className="w-5 h-5 mr-2" />
            Start Creating Now
          </Button>
        </div>
      </section>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold">Create Your Anime 3D Model</h3>
                <Button 
                  variant="ghost" 
                  onClick={() => setShowUpload(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </div>
              <ImageUpload onClose={() => setShowUpload(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}