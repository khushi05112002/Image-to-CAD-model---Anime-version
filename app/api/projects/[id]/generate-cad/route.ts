import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(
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

    if (!project.animeImage) {
      return NextResponse.json(
        { error: 'Anime image not generated yet' },
        { status: 400 }
      )
    }

    // Update project status to processing
    await db.project.update({
      where: { id: projectId },
      data: { status: 'PROCESSING' }
    })

    // Generate 3D model description using ZAI
    const zai = await ZAI.create()
    
    const prompt = `Based on this anime character image, create a detailed 3D model description suitable for CAD software. The model should be suitable for 3D printing and should include:
    1. Basic geometric shapes and proportions
    2. Key facial features and hair style
    3. Recommended dimensions for a desktop figurine (approximately 10-15cm tall)
    4. Suggestions for 3D modeling approach
    5. Technical specifications for the model

    Provide a comprehensive description that a 3D artist could use to create the model.`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert 3D modeling consultant specializing in character creation for 3D printing.'
        },
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    const modelDescription = completion.choices[0]?.message?.content
    
    if (!modelDescription) {
      throw new Error('Failed to generate 3D model description')
    }

    // For demo purposes, we'll simulate CAD model generation
    // In a real implementation, this would integrate with actual CAD software
    const cadModelUrl = `/api/projects/${projectId}/cad-model`

    // Update project with CAD model information
    const updatedProject = await db.project.update({
      where: { id: projectId },
      data: {
        cadModelUrl: cadModelUrl,
        status: 'COMPLETED'
      }
    })

    return NextResponse.json({
      ...updatedProject,
      modelDescription: modelDescription
    })
  } catch (error) {
    console.error('Error generating CAD model:', error)
    
    // Update project status to failed
    await db.project.update({
      where: { id: projectId },
      data: { status: 'FAILED' }
    })

    return NextResponse.json(
      { error: 'Failed to generate CAD model' },
      { status: 500 }
    )
  }
}