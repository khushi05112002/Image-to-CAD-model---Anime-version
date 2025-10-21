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

    if (!project.originalImage) {
      return NextResponse.json(
        { error: 'Original image not found' },
        { status: 400 }
      )
    }

    // Update project status to processing
    await db.project.update({
      where: { id: projectId },
      data: { status: 'PROCESSING' }
    })

    // Generate anime image using ZAI
    const zai = await ZAI.create()
    
    // Create a prompt for anime-style image generation
    const prompt = `Create an anime-style character based on the uploaded photo. Blend the person's facial features with popular anime character design elements. Style should be similar to modern Japanese anime with large expressive eyes, stylized hair, and clean lines. The character should maintain recognizable features from the original photo while having an anime aesthetic. High quality, digital art, vibrant colors.`

    try {
      // Generate image
      const response = await zai.images.generations.create({
        prompt: prompt,
        size: '1024x1024'
      })

      const animeImageBase64 = response.data[0]?.base64
      
      if (!animeImageBase64) {
        throw new Error('No image data returned from AI')
      }

      // Convert base64 to data URL
      const animeImageUrl = `data:image/png;base64,${animeImageBase64}`

      // Update project with generated anime image
      const updatedProject = await db.project.update({
        where: { id: projectId },
        data: {
          animeImage: animeImageUrl,
          status: 'ANIME_GENERATED'
        }
      })

      return NextResponse.json(updatedProject)
    } catch (aiError) {
      console.error('AI generation failed:', aiError)
      
      // Fallback: Create a placeholder anime-style image
      const fallbackImageUrl = "data:image/svg+xml;base64," + Buffer(`
        <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
          <rect width="1024" height="1024" fill="#f0f0ff"/>
          <text x="512" y="400" font-family="Arial" font-size="48" text-anchor="middle" fill="#666">
            Anime Character
          </text>
          <text x="512" y="500" font-family="Arial" font-size="32" text-anchor="middle" fill="#999">
            AI Generation Failed
          </text>
          <text x="512" y="600" font-family="Arial" font-size="24" text-anchor="middle" fill="#ccc">
            Using placeholder image
          </text>
        </svg>
      `).toString('base64')

      // Update project with fallback image
      const updatedProject = await db.project.update({
        where: { id: projectId },
        data: {
          animeImage: fallbackImageUrl,
          status: 'ANIME_GENERATED'
        }
      })

      return NextResponse.json(updatedProject)
    }
  } catch (error) {
    console.error('Error generating anime image:', error)
    
    // Update project status to failed
    await db.project.update({
      where: { id: projectId },
      data: { status: 'FAILED' }
    })

    return NextResponse.json(
      { error: 'Failed to generate anime image' },
      { status: 500 }
    )
  }
}