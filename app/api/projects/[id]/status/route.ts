import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: projectId } = await params

    // Get project from database
    const project = await db.project.findUnique({
      where: { id: projectId }
    })

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    // Calculate progress based on status
    let progress = 0
    let currentStep = 'pending'
    
    switch (project.status) {
      case 'PENDING':
        progress = 0
        currentStep = 'pending'
        break
      case 'PROCESSING':
        progress = 25
        currentStep = 'processing_anime'
        break
      case 'ANIME_GENERATED':
        progress = 50
        currentStep = 'anime_completed'
        break
      case 'CAD_GENERATED':
        progress = 75
        currentStep = 'processing_cad'
        break
      case 'COMPLETED':
        progress = 100
        currentStep = 'completed'
        break
      case 'FAILED':
        progress = 0
        currentStep = 'failed'
        break
    }

    return NextResponse.json({
      status: project.status,
      progress,
      currentStep,
      project: {
        id: project.id,
        name: project.name,
        animeImage: project.animeImage,
        cadModelUrl: project.cadModelUrl
      }
    })
  } catch (error) {
    console.error('Error getting project status:', error)
    return NextResponse.json(
      { error: 'Failed to get project status' },
      { status: 500 }
    )
  }
}