'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Upload, Image as ImageIcon, Sparkles, Download, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

interface Project {
  id: string
  name: string
  status: 'PENDING' | 'PROCESSING' | 'ANIME_GENERATED' | 'CAD_GENERATED' | 'COMPLETED' | 'FAILED'
  originalImage?: string
  animeImage?: string
  cadModelUrl?: string
}

interface ImageUploadProps {
  onClose: () => void
}

export default function ImageUpload({ onClose }: ImageUploadProps) {
  const [projectName, setProjectName] = useState('')
  const [description, setDescription] = useState('')
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentProject, setCurrentProject] = useState<Project | null>(null)
  const [progress, setProgress] = useState(0)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    maxFiles: 1
  })

  const handleStartProcessing = async () => {
    if (!projectName || !uploadedImage) {
      toast({
        title: "Missing Information",
        description: "Please provide a project name and upload an image.",
        variant: "destructive"
      })
      return
    }

    setIsProcessing(true)
    setProgress(0)

    try {
      // Create project
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: projectName,
          description,
          originalImage: uploadedImage
        })
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create project')
      }

      const project = await response.json()
      setCurrentProject(project)

      // Start processing steps
      await processProject(project.id)
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to start processing. Please try again.'
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      })
      setIsProcessing(false)
    }
  }

  const processProject = async (projectId: string) => {
    try {
      console.log('Starting project processing for:', projectId)
      
      // Start polling for progress updates
      const pollInterval = setInterval(async () => {
        try {
          const statusResponse = await fetch(`/api/projects/${projectId}/status`)
          if (statusResponse.ok) {
            const statusData = await statusResponse.json()
            setProgress(statusData.progress)
            setCurrentProject(prev => prev ? { ...prev, ...statusData.project, status: statusData.status } : null)
            
            if (statusData.status === 'COMPLETED') {
              clearInterval(pollInterval)
              toast({
                title: "Success!",
                description: "Your anime 3D model has been created successfully.",
              })
              setIsProcessing(false)
            } else if (statusData.status === 'FAILED') {
              clearInterval(pollInterval)
              toast({
                title: "Processing Failed",
                description: "Failed to create your 3D model. Please try again.",
                variant: "destructive"
              })
              setIsProcessing(false)
            }
          }
        } catch (error) {
          console.error('Error polling status:', error)
        }
      }, 2000) // Poll every 2 seconds
      
      // Step 1: Generate anime image
      console.log('Step 1: Setting progress to 25%')
      setProgress(25)
      await generateAnimeImage(projectId)

      // Step 2: Generate 3D model
      console.log('Step 2: Setting progress to 50%')
      setProgress(50)
      await generate3DModel(projectId)

      // Step 3: Complete processing
      console.log('Step 3: Setting progress to 100%')
      setProgress(100)
      
      // Clear polling when done
      setTimeout(() => {
        clearInterval(pollInterval)
      }, 1000)

    } catch (error) {
      console.error('Processing error:', error)
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
      toast({
        title: "Processing Failed",
        description: errorMessage,
        variant: "destructive"
      })
      setIsProcessing(false)
    }
  }

  const generateAnimeImage = async (projectId: string) => {
    try {
      console.log('Starting anime image generation for project:', projectId)
      const response = await fetch(`/api/projects/${projectId}/generate-anime`, {
        method: 'POST'
      })
      
      console.log('Anime generation response status:', response.status)
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate anime image')
      }
      
      const updatedProject = await response.json()
      console.log('Anime generation successful, project status:', updatedProject.status)
      setCurrentProject(updatedProject)
    } catch (error) {
      console.error('Error in generateAnimeImage:', error)
      throw error
    }
  }

  const generate3DModel = async (projectId: string) => {
    try {
      console.log('Starting 3D model generation for project:', projectId)
      const response = await fetch(`/api/projects/${projectId}/generate-cad`, {
        method: 'POST'
      })
      
      console.log('3D model generation response status:', response.status)
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate 3D model')
      }
      
      const updatedProject = await response.json()
      console.log('3D model generation successful, project status:', updatedProject.status)
      setCurrentProject(updatedProject)
    } catch (error) {
      console.error('Error in generate3DModel:', error)
      throw error
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PENDING: { label: 'Pending', variant: 'secondary' as const },
      PROCESSING: { label: 'Processing', variant: 'default' as const },
      ANIME_GENERATED: { label: 'Anime Generated', variant: 'secondary' as const },
      CAD_GENERATED: { label: '3D Model Generated', variant: 'secondary' as const },
      COMPLETED: { label: 'Completed', variant: 'default' as const },
      FAILED: { label: 'Failed', variant: 'destructive' as const }
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.PENDING
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  if (isProcessing && currentProject) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">Processing Your Project</h3>
          <p className="text-gray-600 mb-4">{currentProject.name}</p>
          {getStatusBadge(currentProject.status)}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-gray-600">{progress}%</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className={currentProject.status !== 'PENDING' ? 'border-green-200 bg-green-50' : ''}>
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                {currentProject.status !== 'PENDING' ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                )}
              </div>
              <h4 className="font-medium text-sm">Upload Complete</h4>
            </CardContent>
          </Card>

          <Card className={currentProject.status === 'ANIME_GENERATED' || currentProject.status === 'CAD_GENERATED' || currentProject.status === 'COMPLETED' ? 'border-green-200 bg-green-50' : ''}>
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                {currentProject.status === 'ANIME_GENERATED' || currentProject.status === 'CAD_GENERATED' || currentProject.status === 'COMPLETED' ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : currentProject.status === 'PROCESSING' ? (
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                )}
              </div>
              <h4 className="font-medium text-sm">AI Generation</h4>
            </CardContent>
          </Card>

          <Card className={currentProject.status === 'COMPLETED' ? 'border-green-200 bg-green-50' : ''}>
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                {currentProject.status === 'COMPLETED' ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : currentProject.status === 'CAD_GENERATED' ? (
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                )}
              </div>
              <h4 className="font-medium text-sm">3D Model Ready</h4>
            </CardContent>
          </Card>
        </div>

        {currentProject.status === 'COMPLETED' && (
          <div className="text-center space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {currentProject.animeImage && (
                <div>
                  <h4 className="font-medium mb-2">Generated Anime Image</h4>
                  <img 
                    src={currentProject.animeImage} 
                    alt="Generated anime" 
                    className="w-full rounded-lg border"
                  />
                </div>
              )}
              {currentProject.cadModelUrl && (
                <div>
                  <h4 className="font-medium mb-2">3D Model Preview</h4>
                  <div className="w-full h-48 bg-gray-100 rounded-lg border flex items-center justify-center">
                    <span className="text-gray-500">3D Model Preview</span>
                  </div>
                </div>
              )}
            </div>
            <Button 
              onClick={async () => {
                try {
                  const response = await fetch(currentProject.cadModelUrl!)
                  if (response.ok) {
                    const blob = await response.blob()
                    const url = window.URL.createObjectURL(blob)
                    const link = document.createElement('a')
                    link.href = url
                    link.download = `${currentProject.name.replace(/\s+/g, '-').toLowerCase()}.stl`
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                    window.URL.revokeObjectURL(url)
                  } else {
                    throw new Error('Failed to download file')
                  }
                } catch (error) {
                  console.error('Download error:', error)
                  toast({
                    title: "Download Failed",
                    description: "Failed to download the 3D model file.",
                    variant: "destructive"
                  })
                }
              }}
              className="w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Download 3D Model
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="project-name">Project Name *</Label>
          <Input
            id="project-name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="My Anime 3D Model"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your project..."
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <Label>Upload Your Photo *</Label>
        <div
          {...getRootProps()}
          className={`mt-1 border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive 
              ? 'border-purple-400 bg-purple-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          
          {uploadedImage ? (
            <div className="space-y-4">
              <img 
                src={uploadedImage} 
                alt="Uploaded" 
                className="max-h-64 mx-auto rounded-lg"
              />
              <p className="text-sm text-gray-600">
                Click or drag to replace image
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <p className="text-lg font-medium">
                  {isDragActive ? 'Drop your image here' : 'Drop your image here, or click to browse'}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Supports: JPEG, PNG, GIF, BMP, WebP (Max 10MB)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {uploadedImage && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">What happens next?</h4>
              <ul className="text-sm text-blue-800 mt-1 space-y-1">
                <li>• AI will analyze your photo and create an anime-styled version</li>
                <li>• The anime image will be converted into a 3D CAD model</li>
                <li>• You'll be able to download the 3D model for printing</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button 
          onClick={handleStartProcessing}
          disabled={!projectName || !uploadedImage}
          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <ArrowRight className="w-4 h-4 mr-2" />
          Start Processing
        </Button>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  )
}